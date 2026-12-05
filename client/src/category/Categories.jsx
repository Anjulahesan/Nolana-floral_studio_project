import { Link as RouterLink } from "react-router-dom";
import { Box, Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listCategories } from "./api-category";
import { listProducts } from "../product/api-product";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";

export const CATEGORY_EMOJI = { bouquets: "🌹", wedding: "💐", gifts: "🎁", custom: "🌸" };
const TINTS = ["#FBE4EA", "#E6F0E8", "#FFF1DC", "#EDE6F6"];

// Public Categories page (sitemap: Categories)
export default function Categories() {
  const { data, loading, error } = useFetch(() => Promise.all([listCategories(), listProducts({ active: "true" })]), []);
  const [cats = [], prods = []] = data || [];
  const countFor = (c) => prods.filter((p) => (p.categoryId?._id || p.categoryId) === c._id).length;

  return (
    <Box>
      <PageHeader title="Categories" subtitle="Find the perfect flowers for every moment" />
      <Async loading={loading} error={error}>
        <Grid container spacing={3}>
          {cats.filter((c) => c.isActive).map((c, i) => (
            <Grid size={{ xs: 12, sm: 6 }} key={c._id}>
              <Card sx={{ bgcolor: TINTS[i % TINTS.length], borderColor: "transparent" }}>
                <CardActionArea component={RouterLink} to={`/shop/${c.slug}`} sx={{ p: 1 }}>
                  <CardContent sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                    <Typography sx={{ fontSize: 56 }}>{CATEGORY_EMOJI[c.slug] || "🌸"}</Typography>
                    <Box>
                      <Typography variant="h5">{c.name}</Typography>
                      <Typography color="text.secondary">{c.description}</Typography>
                      <Typography variant="body2" color="primary" sx={{ mt: 1, fontWeight: 600 }}>
                        {countFor(c)} {countFor(c) === 1 ? "product" : "products"} →
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Async>
    </Box>
  );
}