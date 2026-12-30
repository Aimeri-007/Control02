import { useState } from "react";
import { FALLBACK_IMAGE } from "../utils/images";

export default function ProductForm({
  initialValues,
  categories,
  categoriesLoading,
  submitLabel,
  isSubmitting,
  errorMessage,
  onSubmit,
  showSurnameHint = false,
}) {
  const [title, setTitle] = useState(initialValues.title || "");
  const [price, setPrice] = useState(
    initialValues.price !== undefined ? String(initialValues.price) : ""
  );
  const [description, setDescription] = useState(
    initialValues.description || ""
  );
  const [categoryId, setCategoryId] = useState(
    initialValues.categoryId ? String(initialValues.categoryId) : ""
  );
  const [imagesText, setImagesText] = useState(
    (initialValues.images || []).join("\n")
  );
  const [localError, setLocalError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setLocalError("");

    const trimmedTitle = title.trim();
    const numericPrice = Number(price);
    const numericCategoryId = Number(categoryId);

    if (!trimmedTitle) {
      setLocalError("Введите название товара.");
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setLocalError("Цена должна быть числом больше 0.");
      return;
    }
    if (!description.trim()) {
      setLocalError("Введите описание товара.");
      return;
    }
    if (!numericCategoryId) {
      setLocalError("Выберите категорию.");
      return;
    }

    const lines = imagesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const hasInvalidUrl = lines.some((url) => !/^https?:\/\//i.test(url));
    if (hasInvalidUrl) {
      setLocalError("Каждая ссылка на фото должна начинаться с http:// или https://");
      return;
    }

    onSubmit({
      title: trimmedTitle,
      price: numericPrice,
      description: description.trim(),
      categoryId: numericCategoryId,
      images: lines.length > 0 ? lines : [FALLBACK_IMAGE],
    });
  }

  return (
    <form className="card product-form" onSubmit={handleSubmit}>
      {showSurnameHint && (
        <p className="hint-box">
          Публичное API: добавь свою фамилию в название (например,{" "}
          <strong>Ivanov Blue Shirt</strong>), чтобы потом легко найти свой
          товар поиском.
        </p>
      )}

      <label className="field">
        <span>Название</span>
        <input
          type="text"
          placeholder="Например: Ivanov Blue Shirt"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <div className="two-col">
        <label className="field">
          <span>Цена ($)</span>
          <input
            type="number"
            min="1"
            step="any"
            placeholder="99"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Категория</span>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            disabled={categoriesLoading}
            required
          >
            <option value="">
              {categoriesLoading ? "Загрузка..." : "Выберите категорию"}
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Описание</span>
        <textarea
          rows={4}
          placeholder="Подробное описание товара"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>

      <label className="field">
        <span>Ссылки на фото (по одной на строку)</span>
        <textarea
          rows={3}
          placeholder={FALLBACK_IMAGE}
          value={imagesText}
          onChange={(e) => setImagesText(e.target.value)}
        />
        <small className="field-hint">
          Если оставить пустым, подставится {FALLBACK_IMAGE}
        </small>
      </label>

      {(localError || errorMessage) && (
        <p className="error-box">{localError || errorMessage}</p>
      )}

      <button type="submit" className="primary-btn" disabled={isSubmitting}>
        {isSubmitting ? "Сохранение..." : submitLabel}
      </button>
    </form>
  );
}