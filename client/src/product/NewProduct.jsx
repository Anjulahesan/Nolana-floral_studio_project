import { useNavigate } from "react-router-dom";
import { Paper } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listCategories } from "../category/api-category";
import { createProduct } from "./api-product";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import ProductForm from "./ProductForm";
import { useNotify } from "../core/Notify";

export default function NewProduct() {
  const { data: categories, loading, error } = useFetch(() => listCategories(), []);
  const navigate = useNavigate();
  const notify = useNotify();

  const save = async (data) => {
    await createProduct(data);
    notify("Product created");
    navigate("/admin/products");
  };

  return (
    <>
      <PageHeader title="New product" subtitle="Add a product to the shop" />
      <Paper variant="outlined" sx={{ p: 3, maxWidth: 720 }}>
        <Async loading={loading} error={error}>
          <ProductForm categories={categories || []} submitLabel="Create product" onSubmit={save} />
        </Async>
      </Paper>
    </>
  );
}
