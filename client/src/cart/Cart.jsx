import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Divider, Grid, IconButton, Paper, Stack, Typography } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import { useCart } from "./CartContext";
import { lineKey } from "./cart-helper";
import PageHeader from "../core/PageHeader";
import ProductImage from "../core/ProductImage";
import { money } from "../lib/format";
import { FREE_DELIVERY_OVER } from "../lib/constants";
import ShippingIcon from "@mui/icons-material/LocalShipping";


export default function Cart() {
  const { items, update, remove, clear, subtotal, deliveryFee, total } = useCart();

  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <ShippingIcon sx={{ fontSize: 64 }} />
        <Typography variant="h5" gutterBottom>Your cart is empty</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Add some flowers to brighten someone's day.</Typography>
        <Button component={RouterLink} to="/shop" variant="contained">Start shopping</Button>
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader title="Your cart" action={<Button color="inherit" onClick={clear}>Clear cart</Button>} />
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            {items.map((line) => {
              const key = lineKey(line);
              return (
                <Paper key={key} variant="outlined" sx={{ p: 2, display: "flex", gap: 2, alignItems: "center" }}>
                  <ProductImage product={{ name: line.name, images: line.image ? [line.image] : [], colors: line.colors, categoryId: { slug: line.categorySlug } }} height={84} sx={{ width: 84, borderRadius: 2, flexShrink: 0 }} />
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography component={RouterLink} to={`/product/${line.productId}`} sx={{ fontWeight: 600, color: "text.primary", textDecoration: "none" }}>{line.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{line.size} · {money(line.price)}</Typography>
                    <Stack direction="row" alignItems="center" sx={{ mt: 0.5 }}>
                      <IconButton size="small" aria-label="Decrease quantity" onClick={() => update(key, line.qty - 1)}><RemoveIcon fontSize="small" /></IconButton>
                      <Typography sx={{ minWidth: 28, textAlign: "center" }}>{line.qty}</Typography>
                      <IconButton size="small" aria-label="Increase quantity" onClick={() => update(key, line.qty + 1)}><AddIcon fontSize="small" /></IconButton>
                    </Stack>
                  </Box>
                  <Typography fontWeight={600}>{money(line.price * line.qty)}</Typography>
                  <IconButton aria-label={`Remove ${line.name}`} onClick={() => remove(key)}><DeleteOutlineIcon /></IconButton>
                </Paper>
              );
            })}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 3, position: "sticky", top: 90 }}>
            <Typography variant="h6" gutterBottom>Order summary</Typography>
            <Stack spacing={1}>
              <Row label="Subtotal" value={money(subtotal)} />
              <Row label="Delivery" value={deliveryFee === 0 ? "Free" : money(deliveryFee)} />
              {deliveryFee > 0 && <Typography variant="caption" color="text.secondary">Free delivery on orders over {money(FREE_DELIVERY_OVER)}</Typography>}
              <Divider />
              <Row label="Total" value={money(total)} bold />
            </Stack>
            <Button component={RouterLink} to="/checkout" variant="contained" size="large" fullWidth sx={{ mt: 3 }}>Checkout</Button>
            <Button component={RouterLink} to="/shop" fullWidth sx={{ mt: 1 }}>Continue shopping</Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

function Row({ label, value, bold }) {
  return (
    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
      <Typography fontWeight={bold ? 700 : 400}>{label}</Typography>
      <Typography fontWeight={bold ? 700 : 400}>{value}</Typography>
    </Stack>
  );
}