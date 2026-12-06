ManageOrders.jsx
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Button, MenuItem, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import useFetch from "../lib/useFetch";
import { listOrders, updateOrderStatus } from "./api-order";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";
import { ORDER_STATUSES } from "../lib/constants";
import { money, shortDate, statusLabel } from "../lib/format";

// Admin: all orders, filter by status, change status inline
export default function ManageOrders() {
  const [status, setStatus] = useState("");
  const { data, loading, error, reload } = useFetch(() => listOrders({ status }), [status]);
  const notify = useNotify();

  const changeStatus = async (order, next) => {
    try {
      await updateOrderStatus(order._id, next);
      notify(`Order ${order.orderNo} is now ${statusLabel(next).toLowerCase()}`);
      reload();
    } catch (err) {
      notify(errorText(err), "error");
    }
  };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle={data ? `${data.length} orders` : ""}
        action={
          <TextField select label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ minWidth: 200 }}>
            <MenuItem value="">All statuses</MenuItem>
            {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{statusLabel(s)}</MenuItem>)}
          </TextField>
        }
      />
      <Async loading={loading} error={error}>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead><TableRow><TableCell>Order</TableCell><TableCell>Customer</TableCell><TableCell>Delivery</TableCell><TableCell>Payment</TableCell><TableCell align="right">Total</TableCell><TableCell>Status</TableCell><TableCell /></TableRow></TableHead>
            <TableBody>
              {(data || []).map((o) => (
                <TableRow key={o._id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{o.orderNo}</TableCell>
                  <TableCell>{o.userId ? `${o.userId.fname} ${o.userId.lname || ""}` : "-"}</TableCell>
                  <TableCell>{shortDate(o.delivery.date)} {o.delivery.timeSlot}</TableCell>
                  <TableCell>{o.payment?.method} / {o.payment?.status}</TableCell>
                  <TableCell align="right">{money(o.total)}</TableCell>
                  <TableCell>
                    <TextField select size="small" value={o.status} onChange={(e) => changeStatus(o, e.target.value)} sx={{ minWidth: 160 }}>
                      {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{statusLabel(s)}</MenuItem>)}
                    </TextField>
                  </TableCell>
                  <TableCell align="right"><Stack direction="row" justifyContent="flex-end"><Button size="small" component={RouterLink} to={`/admin/orders/${o._id}`}>Open</Button></Stack></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Async>
    </>
  );
}