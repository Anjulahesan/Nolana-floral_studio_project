import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Button, Chip, Grid, Paper, Stack, ToggleButton, ToggleButtonGroup, Typography, Breadcrumbs, Link } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import EditIcon from "@mui/icons-material/Edit";
import useFetch from "../lib/useFetch";
import { getProduct } from "./api-product";
import { Async } from "../core/Loading";
import ProductImage from "../core/ProductImage";
import { useCart } from "../cart/CartContext";
import { useAuth } from "../auth/AuthContext";
import { useNotify } from "../core/Notify";
import { money } from "../lib/format";

// Product Detail page
export default function Product() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(() => getProduct(id), [id]);
  return (
    <Async loading={loading} error={error}>
      {product && <ProductDetail product={product} />}
    </Async>
  );
}

function ProductDetail({ product }) {
  const [size, setSize] = useState(product.sizes[0]?.label);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const { isAdmin } = useAuth();
  const notify = useNotify();
  const selected = product.sizes.find((s) => s.label === size) || product.sizes[0];

  const addToCart = () => {
    add({ productId: product._id, name: product.name, size: selected.label, price: selected.price, image: product.images?.[0], colors: product.colors, categorySlug: product.categoryId?.slug }, qty);
    notify(`${product.name} added to your cart`);
  };

  return (
    <Box>
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link component={RouterLink} to="/shop" underline="hover" color="inherit">Shop</Link>
        {product.categoryId && (
          <Link component={RouterLink} to={`/shop/${product.categoryId.slug}`} underline="hover" color="inherit">{product.categoryId.name}</Link>
        )}
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper variant="outlined" sx={{ overflow: "hidden" }}><ProductImage product={product} height={420} /></Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: 30, md: 40 } }}>{product.name}</Typography>
          <Typography variant="h5" color="primary" sx={{ my: 1.5 }}>{money(selected?.price)}</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{product.description}</Typography>

          {product.sizes.length > 1 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>Size</Typography>
              <ToggleButtonGroup exclusive value={size} onChange={(_, v) => v && setSize(v)} color="primary" size="small">
                {product.sizes.map((s) => <ToggleButton key={s.label} value={s.label}>{s.label} · {money(s.price)}</ToggleButton>)}
              </ToggleButtonGroup>
            </Box>
          )}

          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <ToggleButtonGroup size="small">
              <ToggleButton value="minus" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</ToggleButton>
              <ToggleButton value="qty" disabled sx={{ minWidth: 48, color: "text.primary !important" }}>{qty}</ToggleButton>
              <ToggleButton value="plus" onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Increase quantity">+</ToggleButton>
            </ToggleButtonGroup>
            <Button variant="contained" size="large" startIcon={<AddShoppingCartIcon />} onClick={addToCart}>Add to cart</Button>
            {isAdmin && <Button component={RouterLink} to={`/admin/products/${product._id}/edit`} startIcon={<EditIcon />}>Edit</Button>}
          </Stack>

          <Detail label="Flowers" items={product.flowers} />
          <Detail label="Colours" items={product.colors} />
          <Detail label="Occasions" items={product.occasions} />
        </Grid>
      </Grid>
    </Box>
  );
}

function Detail({ label, items }) {
  if (!items?.length) return null;
  return (
    <Box sx={{ mb: 1.5 }}>
      <Typography variant="subtitle2" gutterBottom>{label}</Typography>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
        {items.map((i) => <Chip key={i} label={i} size="small" variant="outlined" />)}
      </Stack>
    </Box>
  );
}

