import { useState } from "react";
import { Alert, Box, Button, FormControlLabel, IconButton, MenuItem, Stack, Switch, TextField, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { errorText } from "../lib/api-client";


const toList = (text) => text.split(",").map((s) => s.trim()).filter(Boolean);

export default function ProductForm({ initial, categories, submitLabel, onSubmit }) {
  const [v, setV] = useState({
    name: initial?.name || "",
    description: initial?.description || "",
    categoryId: initial?.categoryId?._id || initial?.categoryId || "",
    flowers: (initial?.flowers || []).join(", "),
    colors: (initial?.colors || []).join(", "),
    occasions: (initial?.occasions || []).join(", "),
    images: (initial?.images || []).join(", "),
    isActive: initial?.isActive ?? true,
    sizes: initial?.sizes?.length ? initial.sizes.map((s) => ({ label: s.label, price: String(s.price) })) : [{ label: "Standard", price: "" }],
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (e) => setV({ ...v, [e.target.name]: e.target.value });
  const setSize = (i, key, value) => setV({ ...v, sizes: v.sizes.map((s, idx) => (idx === i ? { ...s, [key]: value } : s)) });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!v.categoryId) return setError("Please choose a category");
    setBusy(true);
    try {
      await onSubmit({
        name: v.name,
        description: v.description,
        categoryId: v.categoryId,
        flowers: toList(v.flowers),
        colors: toList(v.colors),
        occasions: toList(v.occasions),
        images: toList(v.images),
        isActive: v.isActive,
        sizes: v.sizes.filter((s) => s.label.trim()).map((s) => ({ label: s.label.trim(), price: Number(s.price) })),
      });
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <Stack spacing={2.5}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Name" name="name" value={v.name} onChange={set} required fullWidth />
        <TextField label="Description" name="description" value={v.description} onChange={set} multiline minRows={2} fullWidth />
        <TextField select label="Category" name="categoryId" value={v.categoryId} onChange={set} required fullWidth>
          {categories.map((c) => <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>)}
        </TextField>
        <TextField label="Flowers" name="flowers" value={v.flowers} onChange={set} helperText="Separate with commas: Rose, Eucalyptus" fullWidth />
        <TextField label="Colours" name="colors" value={v.colors} onChange={set} helperText="red, green" fullWidth />
        <TextField label="Occasions" name="occasions" value={v.occasions} onChange={set} helperText="Birthday, Anniversary" fullWidth />
        <TextField label="Image URLs (optional)" name="images" value={v.images} onChange={set} helperText="Separate with commas. Leave empty to use the colour tile." fullWidth />

        <Box>
          <Typography variant="subtitle2" gutterBottom>Sizes & prices</Typography>
          <Stack spacing={1.5}>
            {v.sizes.map((s, i) => (
              <Stack key={i} direction="row" spacing={1.5}>
                <TextField label="Size label" value={s.label} onChange={(e) => setSize(i, "label", e.target.value)} required sx={{ flex: 2 }} />
                <TextField label="Price (CAD)" type="number" slotProps={{ htmlInput: { min: 0, step: "0.01" } }} value={s.price} onChange={(e) => setSize(i, "price", e.target.value)} required sx={{ flex: 1 }} />
                <IconButton aria-label="Remove size" disabled={v.sizes.length === 1} onClick={() => setV({ ...v, sizes: v.sizes.filter((_, idx) => idx !== i) })}>
                  <DeleteOutlineIcon />
                </IconButton>
              </Stack>
            ))}
          </Stack>
          <Button startIcon={<AddIcon />} sx={{ mt: 1 }} onClick={() => setV({ ...v, sizes: [...v.sizes, { label: "", price: "" }] })}>Add size</Button>
        </Box>

        <FormControlLabel control={<Switch checked={v.isActive} onChange={(e) => setV({ ...v, isActive: e.target.checked })} />} label="Visible in the shop" />
        <Box><Button type="submit" variant="contained" size="large" disabled={busy}>{busy ? "Saving..." : submitLabel}</Button></Box>
      </Stack>
    </form>
  );
}
