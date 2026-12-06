import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Card, CardActionArea, CardContent, Grid, Stack, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import useFetch from "../lib/useFetch";
import { listProducts } from "../product/api-product";
import { listCategories } from "../category/api-category";
import { CATEGORY_EMOJI } from "../category/Categories";
import ProductCard from "../product/ProductCard";
import { Async } from "../core/Loading";

export default function Home() {
  const cats = useFetch(() => listCategories(), []);
  const prods = useFetch(() => listProducts({ active: "true" }), []);

  return (
    <Box>
      {/* Hero */}
      <Box sx={{ borderRadius: 4, p: { xs: 4, md: 8 }, mb: 6, background: "linear-gradient(135deg, #FBE4EA 0%, #FFF5EE 55%, #E6F0E8 100%)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
        <Box sx={{ maxWidth: 560 }}>
          <Typography variant="overline" color="secondary" sx={{ fontWeight: 600, letterSpacing: 2 }}>Toronto · Fresh daily</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 36, md: 56 }, lineHeight: 1.1, my: 1 }}>Nolana Floral Studio</Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 3 }}>
            Hand-tied bouquets, wedding flowers and thoughtful gifts - designed by florists and delivered to your door.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button component={RouterLink} to="/shop" variant="contained" size="large">Shop flowers</Button>
            <Button component={RouterLink} to="/categories" variant="outlined" size="large">Browse categories</Button>
          </Stack>
        </Box>
        <Box component="img" src="/Nolana_Logo.png" alt="Nolana Floral Studio logo" fetchPriority="high" sx={{ width: 220, height: 220, display: { xs: "none", md: "block" } }} />
      </Box>

      {/* Categories */}
      <Typography variant="h4" sx={{ mb: 3 }}>Shop by category</Typography>
      <Async loading={cats.loading} error={cats.error}>
        <Grid container spacing={2} sx={{ mb: 7 }}>
          {(cats.data || []).filter((c) => c.isActive).map((c) => (
            <Grid size={{ xs: 6, md: 3 }} key={c._id}>
              <Card>
                <CardActionArea component={RouterLink} to={`/shop/${c.slug}`}>
                  <CardContent sx={{ textAlign: "center", py: 3 }}>
                    <Typography sx={{ fontSize: 44 }}>{CATEGORY_EMOJI[c.slug] || "🌸"}</Typography>
                    <Typography variant="h6">{c.name}</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Async>

      {/* Product list (Read) */}
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 3 }}>
        <Typography variant="h4">Our flowers</Typography>
        <Button component={RouterLink} to="/shop">View all</Button>
      </Stack>
      <Async loading={prods.loading} error={prods.error}>
        <Grid container spacing={3}>
          {(prods.data || []).slice(0, 8).map((p) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={p._id}><ProductCard product={p} /></Grid>
          ))}
        </Grid>
      </Async>

      {/* Why us */}
      <Grid container spacing={3} sx={{ mt: 4 }}>
        {[
          { icon: <SpaOutlinedIcon fontSize="large" color="secondary" />, title: "Always fresh", text: "Flowers arranged the day they are delivered." },
          { icon: <LocalShippingOutlinedIcon fontSize="large" color="secondary" />, title: "Delivery across Toronto", text: "Pick a date and time slot. Free delivery over $150." },
          { icon: <CardGiftcardIcon fontSize="large" color="secondary" />, title: "Add a personal note", text: "Every order can include a handwritten card message." },
        ].map((f) => (
          <Grid size={{ xs: 12, md: 4 }} key={f.title}> 
            <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
              {f.icon}
              <Box><Typography variant="h6">{f.title}</Typography><Typography color="text.secondary">{f.text}</Typography></Box>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
