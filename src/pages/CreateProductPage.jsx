import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProduct, fetchCategories } from "../api/products";
import ProductForm from "../components/ProductForm";

export default function CreateProductPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: categories = [], isPending: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate(`/products/${created.id}`);
    },
  });

  return (
    <div className="page-stack">
      <Link to="/" className="back-link">
        ← Назад в каталог
      </Link>
      <h1>Создать товар</h1>

      <ProductForm
        initialValues={{
          title: "",
          price: "",
          description: "",
          categoryId: "",
          images: [],
        }}
        categories={categories}
        categoriesLoading={categoriesLoading}
        submitLabel="Создать товар"
        isSubmitting={createMutation.isPending}
        errorMessage={createMutation.error?.message || ""}
        onSubmit={(payload) => createMutation.mutate(payload)}
        showSurnameHint
      />
    </div>
  );
}