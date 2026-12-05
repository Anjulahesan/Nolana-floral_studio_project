import { useMemo, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Chip, Grid, InputAdornment, MenuItem, Stack, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import useFetch from "../lib/useFetch";
import { listProducts } from "./api-product";
import { listCategories } from "../category/api-category";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import ProductCard from "./ProductCard";


export default function Products() {
  const { categorySlug } = useParams();
  const [search, setSearch] = useState("");
  const [occasion, setOccasion] = useState("");

  const cats = useFetch(() => listCategories(), []);
  const prods = useFetch(() => listProducts({ category: categorySlug, q: search.trim(), active: "true" }), [categorySlug, search]);

  const occasions = useMemo(() => [...new Set((prods.data || []).flatMap((p) => p.occasions || []))].sort(), [prods.data]);
  const visible = (prods.data || []).filter((p) => !occasion || p.occasions?.includes(occasion));
  const activeCat = cats.data?.find((c) => c.slug === categorySlug);

  return (
    <Box>
      <PageHeader
        title={activeCat ? activeCat.name : "Shop all flowers"}
        subtitle={activeCat?.description || "Hand-made bouquets, wedding flowers and gifts"}
      />

      
      <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: "wrap", rowGap: 1 }}>
        <Chip label="All Products" component={RouterLink} to="/shop" clickable color={!categorySlug ? "primary" : "default"} variant={!categorySlug ? "filled" : "outlined"} />
        {(cats.data || []).filter((c) => c.isActive).map((c) => (
          <Chip key={c._id} label={c.name} component={RouterLink} to={`/shop/${c.slug}`} clickable
            color={categorySlug === c.slug ? "primary" : "default"} variant={categorySlug === c.slug ? "filled" : "outlined"} />
        ))}
      </Stack>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder="Search roses, orchid, birthday..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
        />
        <TextField select label="Occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} sx={{ minWidth: 200 }}>
          <MenuItem value="">Any occasion</MenuItem>
          {occasions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
        </TextField>
      </Stack>

      <Async loading={prods.loading} error={prods.error}>
        {visible.length === 0 ? (
          <Typography color="text.secondary" sx={{ py: 6, textAlign: "center" }}>No products found. Try another search or category.</Typography>
        ) : (
          <Grid container spacing={3}>
            {visible.map((p) => (
              <Grid size={{ xs: 12, sm: 6 }} md={4} lg={3} key={p._id}><ProductCard product={p} /></Grid>
            ))}
          </Grid>
        )}
      </Async>
    </Box>
  );
}