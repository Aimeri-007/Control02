import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchProductById,
  updateProduct,
} from "../api/products";
import { normalizeImages } from "../utils/images";
import ProductForm from "../components/ProductForm";

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: categories = [], isPending: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const {
    data: product,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", String(id)],
    queryFn: () => fetchProductById(id),
  });

  const updateMutation = useMutation({
    mutationFn: (payload) => updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", String(id)] });
      navigate(`/products/${id}`);
    },
  });

  if (isPending) return <p className="status">Загрузка данных товара...</p>;

  if (isError) {
    return (
      <div className="card">
        <p className="error-box">Ошибка загрузки товара: {error.message}</p>
        <Link to="/" className="secondary-btn" style={{ marginTop: 12 }}>
          ← В каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <Link to={`/products/${id}`} className="back-link">
        ← Назад к товару
      </Link>
      <h1>Редактировать товар #{id}</h1>

      <ProductForm
        key={product.id}
        initialValues={{
          title: product.title,
          price: product.price,
          description: product.description,
          categoryId: product.category?.id,
          images: normalizeImages(product.images),
        }}
        categories={categories}
        categoriesLoading={categoriesLoading}
        submitLabel="Сохранить изменения"
        isSubmitting={updateMutation.isPending}
        errorMessage={updateMutation.error?.message || ""}
        onSubmit={(payload) => updateMutation.mutate(payload)}
      />
    </div>
  );
}