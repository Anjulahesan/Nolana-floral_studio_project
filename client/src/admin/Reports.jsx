import { Box, Card, CardContent, Chip, Grid, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listOrders, topProducts } from "../order/api-order";
import { listProducts } from "../product/api-product";
import { listUsers } from "../user/api-user";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import { ORDER_STATUSES } from "../lib/constants";
import { money, statusColor, statusLabel } from "../lib/format";

// Admin > Reports
export default function Reports() {
  const { data, loading, error } = useFetch(() => Promise.all([listOrders(), topProducts(5), listProducts(), listUsers("customer")]), []);
  const [orders = [], top = [], products = [], customers = []] = data || [];

  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const byStatus = Object.fromEntries(ORDER_STATUSES.map((s) => [s, orders.filter((o) => o.status === s).length]));
  const maxSold = Math.max(1, ...top.map((t) => t.sold));

  const stats = [
    { label: "Revenue (not cancelled)", value: money(revenue) },
    { label: "Orders", value: orders.length },
    { label: "Products", value: products.length },
    { label: "Customers", value: customers.length },
  ];

  return (
    <>
      <PageHeader title="Reports" subtitle="A quick look at how the studio is doing" />
      <Async loading={loading} error={error}>
        <Grid container spacing={3}>
          {stats.map((s) => (
            <Grid size={{ xs: 6, md: 3 }} key={s.label}>
              <Card><CardContent>
                <Typography variant="body2" color="text.secondary">{s.label}</Typography>
                <Typography variant="h4" color="primary">{s.value}</Typography>
              </CardContent></Card>
            </Grid>
          ))}

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper variant="outlined" sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" gutterBottom>Orders by status</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ rowGap: 1 }}>
                {ORDER_STATUSES.map((s) => <Chip key={s} color={statusColor(s)} label={`${statusLabel(s)}: ${byStatus[s]}`} />)}
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper variant="outlined" sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" gutterBottom>Top selling products</Typography>
              {top.length === 0 && <Typography color="text.secondary">No sales yet.</Typography>}
              <Stack spacing={2}>
                {top.map((t) => (
                  <Box key={t._id}>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography variant="body2">{t.name}</Typography><Typography variant="body2" fontWeight={600}>{t.sold} sold</Typography></Stack>
                    <LinearProgress variant="determinate" value={(t.sold / maxSold) * 100} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Async>
    </>
  );
}
