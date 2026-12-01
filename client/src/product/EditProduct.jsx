import { useNavigate, useParams } from "react-router-dom";
import { Paper } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listCategories } from "../category/api-category";
import { getProduct, updateProduct } from "./api-product";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import ProductForm from "./ProductForm";
import { useNotify } from "../core/Notify";

export default function EditProduct() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(() => Promise.all([getProduct(id), listCategories()]), [id]);
  const navigate = useNavigate();
  const notify = useNotify();

  const save = async (values) => {
    await updateProduct(id, values);
    notify("Product updated");
    navigate("/admin/products");
  };

  return (
    <>
      <PageHeader title="Edit product" />
      <Paper variant="outlined" sx={{ p: 3, maxWidth: 720 }}>
        <Async loading={loading} error={error}>
          {data && <ProductForm initial={data[0]} categories={data[1]} submitLabel="Save changes" onSubmit={save} />}
        </Async>
      </Paper>
    </>
  );
}
