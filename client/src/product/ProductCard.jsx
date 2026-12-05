import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Card, CardActionArea, CardContent, Chip, Stack, Typography } from "@mui/material";
import ProductImage from "../core/ProductImage";
import { fromPrice, money } from "../lib/format";

export default function ProductCard({ product }) {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column", transition: "box-shadow .2s, transform .2s", "&:hover": { boxShadow: 4, transform: "translateY(-2px)" } }}>
      <CardActionArea component={RouterLink} to={`/product/${product._id}`} sx={{ flexGrow: 1 }}>
        <ProductImage product={product} height={190} />
        <CardContent>
          {product.categoryId?.name && <Chip label={product.categoryId.name} size="small" color="secondary" variant="outlined" sx={{ mb: 1 }} />}
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', lineHeight: 1.25 }}>{product.name}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.description}
          </Typography>
        </CardContent>
      </CardActionArea>
      <Box sx={{ px: 2, pb: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <Typography fontWeight={600} color="primary">
            {product.sizes?.length > 1 ? "From " : ""}{money(fromPrice(product))}
          </Typography>
          <Button component={RouterLink} to={`/product/${product._id}`} size="small" variant="outlined">View</Button>
        </Stack>
      </Box>
    </Card>
  );
}
