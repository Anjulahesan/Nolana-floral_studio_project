import { Box, Chip, Divider, Grid, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { money, shortDate, statusColor, statusLabel } from "../lib/format";
import { PAYMENT_METHODS } from "../lib/constants";

export default function OrderSummary({ order }) {
  const d = order.delivery;
  const method = PAYMENT_METHODS.find((m) => m.value === order.payment?.method)?.label || order.payment?.method;
  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
        <Chip label={statusLabel(order.status)} color={statusColor(order.status)} />
        <Chip label={`Payment: ${order.payment?.status}`} variant="outlined" size="small" />
        <Typography variant="body2" color="text.secondary">Placed {shortDate(order.createdAt)}</Typography>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>DELIVERY</Typography>
            <Typography fontWeight={600}>{d.recipientName}</Typography>
            <Typography variant="body2">{d.recipientPhone}</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>{d.address?.line1}{d.address?.line2 ? `, ${d.address.line2}` : ""}, {d.address?.city}</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>{shortDate(d.date)} · {d.timeSlot || "Any time"}</Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>PAYMENT & MESSAGE</Typography>
            <Typography variant="body2">Method: {method}</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>Card message:</Typography>
            <Typography variant="body2" sx={{ fontStyle: "italic" }}>{order.cardMessage ? `${order.cardMessage}` : "None"}</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ overflowX: "auto" }}>
        <Table size="small">
          <TableHead><TableRow><TableCell>Item</TableCell><TableCell>Size</TableCell><TableCell align="right">Price</TableCell><TableCell align="right">Qty</TableCell><TableCell align="right">Total</TableCell></TableRow></TableHead>
          <TableBody>
            {order.items.map((i, idx) => (
              <TableRow key={idx}>
                <TableCell>{i.name}</TableCell><TableCell>{i.size}</TableCell>
                <TableCell align="right">{money(i.price)}</TableCell><TableCell align="right">{i.qty}</TableCell>
                <TableCell align="right">{money(i.price * i.qty)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Divider />
        <Box sx={{ p: 2, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 0.5 }}>
          <Typography variant="body2">Subtotal: {money(order.subtotal)}</Typography>
          <Typography variant="body2">Delivery: {money(d.fee)}</Typography>
          <Typography fontWeight={700}>Total: {money(order.total)}</Typography>
        </Box>
      </Paper>
    </Stack>
  );
}