import { Link as RouterLink } from "react-router-dom";
import { Button, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listOrders } from "./api-order";
import { Async } from "../core/Loading";
import { money, shortDate, statusColor, statusLabel } from "../lib/format";

export default function MyOrders() {
  const { data, loading, error } = useFetch(() => listOrders(), []);
  return (
    <Async loading={loading} error={error}>
      {data?.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>You have not placed any orders yet.</Typography>
          <Button component={RouterLink} to="/shop" variant="contained">Browse flowers</Button>
        </Box>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead><TableRow><TableCell>Order</TableCell><TableCell>Placed</TableCell><TableCell>Delivery</TableCell><TableCell>Status</TableCell><TableCell align="right">Total</TableCell><TableCell /></TableRow></TableHead>
            <TableBody>
              {(data || []).map((o) => (
                <TableRow key={o._id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{o.orderNo}</TableCell>
                  <TableCell>{shortDate(o.createdAt)}</TableCell>
                  <TableCell>{shortDate(o.delivery.date)}</TableCell>
                  <TableCell><Chip size="small" label={statusLabel(o.status)} color={statusColor(o.status)} /></TableCell>
                  <TableCell align="right">{money(o.total)}</TableCell>
                  <TableCell align="right"><Button size="small" component={RouterLink} to={`/account/orders/${o._id}`}>View</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Async>
  );
}