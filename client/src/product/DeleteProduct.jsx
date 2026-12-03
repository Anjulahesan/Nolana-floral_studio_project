import { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ConfirmDialog from "../core/ConfirmDialog";
import { deleteProduct } from "./api-product";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";

// Delete button + confirmation pop-up.  onDeleted() lets the parent reload its list.
export default function DeleteProduct({ product, onDeleted }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const notify = useNotify();

  const confirm = async () => {
    setBusy(true);
    try {
      await deleteProduct(product._id);
      notify("Product deleted");
      setOpen(false);
      onDeleted?.();
    } catch (err) {
      notify(errorText(err), "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Tooltip title="Delete"><IconButton color="error" onClick={() => setOpen(true)} aria-label={`Delete ${product.name}`}><DeleteOutlineIcon /></IconButton></Tooltip>
      <ConfirmDialog open={open} busy={busy} title="Delete product?" text={`"${product.name}" will be removed from the shop. This cannot be undone.`} onConfirm={confirm} onClose={() => setOpen(false)} />
    </>
  );
}

