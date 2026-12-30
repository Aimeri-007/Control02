import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchCategories, fetchProducts, LIMIT } from "../api/products";
import FiltersBar from "../components/FiltersBar";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    title: searchParams.get("title") || "",
    categoryId: searchParams.get("categoryId") || "",
    priceMin: searchParams.get("price_min") || "",
    priceMax: searchParams.get("price_max") || "",
    sort: searchParams.get("sort") || "",
    page: Math.max(1, Number(searchParams.get("page")) || 1),
  };

  const offset = (filters.page - 1) * LIMIT;

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const {
    data: rawProducts = [],
    isPending,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "products",
      {
        offset,
        limit: LIMIT,
        title: filters.title,
        categoryId: filters.categoryId,
        priceMin: filters.priceMin,
        priceMax: filters.priceMax,
      },
    ],
    queryFn: () =>
      fetchProducts({
        offset,
        limit: LIMIT,
        title: filters.title,
        categoryId: filters.categoryId,
        priceMin: filters.priceMin,
        priceMax: filters.priceMax,
      }),
    placeholderData: keepPreviousData,
  });

  const products = useMemo(() => {
    const list = [...rawProducts];
    switch (filters.sort) {
      case "price_asc":
        return list.sort((a, b) => a.price - b.price);
      case "price_desc":
        return list.sort((a, b) => b.price - a.price);
      case "title_asc":
        return list.sort((a, b) => a.title.localeCompare(b.title));
      case "title_desc":
        return list.sort((a, b) => b.title.localeCompare(a.title));
      default:
        return list;
    }
  }, [rawProducts, filters.sort]);

  // API возвращает массив без total — конец списка определяем по размеру ответа
  const hasNextPage = rawProducts.length === LIMIT;

  function updateParams(nextValues) {
    const params = new URLSearchParams();
    if (nextValues.title?.trim()) params.set("title", nextValues.title.trim());
    if (nextValues.categoryId) params.set("categoryId", nextValues.categoryId);
    if (nextValues.priceMin !== "") params.set("price_min", nextValues.priceMin);
    if (nextValues.priceMax !== "") params.set("price_max", nextValues.priceMax);
    if (nextValues.sort) params.set("sort", nextValues.sort);
    if (nextValues.page && nextValues.page > 1) {
      params.set("page", String(nextValues.page));
    }
    setSearchParams(params);
  }

  function handleApplyFilters({ title, categoryId, priceMin, priceMax }) {
    updateParams({
      title,
      categoryId,
      priceMin,
      priceMax,
      sort: filters.sort,
      page: 1,
    });
  }

  function handleSortChange(sort) {
    updateParams({ ...filters, sort });
  }

  function handlePageChange(nextPage) {
    updateParams({ ...filters, page: nextPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    setSearchParams({});
  }

  return (
    <div className="page-stack">
      <div className="page-head">
        <div>
          <h1>Каталог товаров</h1>
          <p className="subtitle">
            Фильтры сохраняются в URL • сортировка работает по текущей странице
          </p>
        </div>
        {isFetching && !isPending && (
          <span className="pill">Обновление...</span>
        )}
      </div>

      <FiltersBar
        filters={filters}
        categories={categories}
        onApply={handleApplyFilters}
        onSortChange={handleSortChange}
        onReset={handleReset}
      />

      {isPending && <p className="status">Загрузка товаров...</p>}

      {isError && (
        <p className="error-box">Ошибка загрузки каталога: {error.message}</p>
      )}

      {!isPending && !isError && products.length === 0 && (
        <div className="card status">
          <p>По вашему запросу ничего не найдено.</p>
          <button
            type="button"
            className="secondary-btn"
            style={{ marginTop: 12 }}
            onClick={handleReset}
          >
            Сбросить фильтры
          </button>
        </div>
      )}

      {!isPending && !isError && products.length > 0 && (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            page={filters.page}
            hasNextPage={hasNextPage}
            onPageChange={handlePageChange}
            isFetching={isFetching}
          />
        </>
      )}
    </div>
  );
}