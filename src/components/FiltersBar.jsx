import { useEffect, useState } from "react";

export default function FiltersBar({
  filters,
  categories,
  onApply,
  onSortChange,
  onReset,
}) {
  const [title, setTitle] = useState(filters.title);
  const [categoryId, setCategoryId] = useState(filters.categoryId);
  const [priceMin, setPriceMin] = useState(filters.priceMin);
  const [priceMax, setPriceMax] = useState(filters.priceMax);

  useEffect(() => {
    setTitle(filters.title);
    setCategoryId(filters.categoryId);
    setPriceMin(filters.priceMin);
    setPriceMax(filters.priceMax);
  }, [filters.title, filters.categoryId, filters.priceMin, filters.priceMax]);

  function handleSubmit(e) {
    e.preventDefault();
    onApply({ title, categoryId, priceMin, priceMax });
  }

  function handleCategoryChange(e) {
    const nextCategory = e.target.value;
    setCategoryId(nextCategory);
    onApply({ title, categoryId: nextCategory, priceMin, priceMax });
  }

  return (
    <form className="card filters-card" onSubmit={handleSubmit}>
      <div className="filters-grid">
        <label className="field">
          <span>Поиск по названию</span>
          <input
            type="text"
            placeholder="Например: Shirt или ваша фамилия"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Категория</span>
          <select value={categoryId} onChange={handleCategoryChange}>
            <option value="">Все категории</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Цена от ($)</span>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Цена до ($)</span>
          <input
            type="number"
            min="0"
            placeholder="1000"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Сортировка</span>
          <select
            value={filters.sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="">По умолчанию</option>
            <option value="price_asc">Цена: по возрастанию</option>
            <option value="price_desc">Цена: по убыванию</option>
            <option value="title_asc">Название: А → Я / A → Z</option>
            <option value="title_desc">Название: Я → А / Z → A</option>
          </select>
        </label>
      </div>

      <div className="filters-actions">
        <button type="submit" className="primary-btn">
          Применить фильтры
        </button>
        <button type="button" className="secondary-btn" onClick={onReset}>
          Сбросить
        </button>
      </div>
    </form>
  );
}