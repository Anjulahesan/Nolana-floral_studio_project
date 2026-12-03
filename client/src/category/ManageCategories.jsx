import { useState } from "react";
import {
  Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton, Paper, Stack,
  Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import useFetch from "../lib/useFetch";
import { createCategory, deleteCategory, listCategories, updateCategory } from "./api-category";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import ConfirmDialog from "../core/ConfirmDialog";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Admin: categories CRUD (create / edit in a dialog, delete with confirmation)
export default function ManageCategories() {
  const { data, loading, error, reload } = useFetch(() => listCategories(), []);
  const [editing, setEditing] = useState(null); // category | {} (new) | null
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const notify = useNotify();

  const remove = async () => {
    setBusy(true);
    try {
      await deleteCategory(deleting._id);
      notify("Category deleted");
      setDeleting(null);
      reload();
    } catch (err) {
      notify(errorText(err), "error"); // e.g. "Category still has products"
      setDeleting(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Categories" action={<Button variant="contained" startIcon={<AddIcon />} onClick={() => setEditing({})}>New category</Button>} />
      <Async loading={loading} error={error}>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Slug</TableCell><TableCell>Description</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
              {(data || []).map((c) => (
                <TableRow key={c._id} hover>
                  <TableCell>{c.name}</TableCell>
                  <TableCell>{c.slug}</TableCell>
                  <TableCell>{c.description}</TableCell>
                  <TableCell><Chip size="small" label={c.isActive ? "Active" : "Hidden"} color={c.isActive ? "success" : "default"} /></TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit"><IconButton onClick={() => setEditing(c)} aria-label={`Edit ${c.name}`}><EditIcon /></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton color="error" onClick={() => setDeleting(c)} aria-label={`Delete ${c.name}`}><DeleteOutlineIcon /></IconButton></Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Async>

      {editing && <CategoryDialog category={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
      <ConfirmDialog open={Boolean(deleting)} busy={busy} title="Delete category?" text={`Delete "${deleting?.name}"? A category that still has products cannot be deleted.`} onConfirm={remove} onClose={() => setDeleting(null)} />
    </>
  );
}

function CategoryDialog({ category, onClose, onSaved }) {
  const isNew = !category._id;
  const [v, setV] = useState({ name: category.name || "", slug: category.slug || "", description: category.description || "", isActive: category.isActive ?? true });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notify = useNotify();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = { ...v, slug: v.slug || slugify(v.name) };
      if (isNew) await createCategory(body);
      else await updateCategory(category._id, body);
      notify(isNew ? "Category created" : "Category updated");
      onSaved();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={submit}>
        <DialogTitle>{isNew ? "New category" : "Edit category"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="Name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value, slug: isNew ? slugify(e.target.value) : v.slug })} required fullWidth />
            <TextField label="Slug" value={v.slug} onChange={(e) => setV({ ...v, slug: e.target.value })} helperText="Used in the page address, e.g. /shop/bouquets" required fullWidth />
            <TextField label="Description" value={v.description} onChange={(e) => setV({ ...v, description: e.target.value })} multiline minRows={2} fullWidth />
            <FormControlLabel control={<Switch checked={v.isActive} onChange={(e) => setV({ ...v, isActive: e.target.checked })} />} label="Active" />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={busy}>{busy ? "Saving..." : "Save"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}