import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, MenuItem, Stack, TextField, Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useFetch from "../lib/useFetch";
import { cancelOrder, deleteOrder, getOrder, updateOrder, updateOrderStatus } from "./api-order";
import { Async } from "../core/Loading";
import ConfirmDialog from "../core/ConfirmDialog";
import PageHeader from "../core/PageHeader";
import OrderSummary from "./OrderSummary";
import { useAuth } from "../auth/AuthContext";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";
import { ORDER_STATUSES, TIME_SLOTS } from "../lib/constants";
import { statusLabel, tomorrowISO } from "../lib/format";

export default function OrderDetail() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const backTo = pathname.startsWith("/admin") ? "/admin/orders" : "/account/orders";
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const notify = useNotify();
  const { data: order, loading, error, reload } = useFetch(() => getOrder(id), [id]);
  const [editOpen, setEditOpen] = useState(false);
  const [confirm, setConfirm] = useState(null); // "cancel" | "delete"
  const [busy, setBusy] = useState(false);

  const run = async (fn, okMsg, after) => {
    setBusy(true);
    try {
      await fn();
      notify(okMsg);
      setConfirm(null);
      after ? after() : reload();
    } catch (err) {
      notify(errorText(err), "error");
      setConfirm(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Async loading={loading} error={error}>
      {order && (
        <>
          <Button component={RouterLink} to={backTo} startIcon={<ArrowBackIcon />} sx={{ mb: 1 }}>Back to orders</Button>
          <PageHeader
            title={`Order ${order.orderNo}`}
            subtitle={isAdmin && order.userId?.fname ? `Customer: ${order.userId.fname} ${order.userId.lname || ""} · ${order.userId.email}` : undefined}
            action={
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {order.status === "pending" && <Button variant="outlined" onClick={() => setEditOpen(true)}>Edit delivery</Button>}
                {order.status === "pending" && <Button color="error" variant="outlined" onClick={() => setConfirm("cancel")}>Cancel order</Button>}
                {isAdmin && (
                  <TextField select size="small" label="Status" value={order.status} sx={{ minWidth: 180 }}
                    onChange={(e) => run(() => updateOrderStatus(order._id, e.target.value), "Status updated")}>
                    {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{statusLabel(s)}</MenuItem>)}
                  </TextField>
                )}
                {isAdmin && <Button color="error" variant="contained" onClick={() => setConfirm("delete")}>Delete</Button>}
              </Stack>
            }
          />
          <OrderSummary order={order} />

          {editOpen && <EditOrderDialog order={order} onClose={() => setEditOpen(false)} onSaved={() => { setEditOpen(false); reload(); }} />}
          <ConfirmDialog open={confirm === "cancel"} busy={busy} confirmLabel="Cancel order" title="Cancel this order?" text="Only pending orders can be cancelled." onConfirm={() => run(() => cancelOrder(order._id), "Order cancelled")} onClose={() => setConfirm(null)} />
          <ConfirmDialog open={confirm === "delete"} busy={busy} title="Delete this order?" text="The order will be permanently removed." onConfirm={() => run(() => deleteOrder(order._id), "Order deleted", () => navigate(backTo))} onClose={() => setConfirm(null)} />
        </>
      )}
    </Async>
  );
}

function EditOrderDialog({ order, onClose, onSaved }) {
  const d = order.delivery;
  const [v, setV] = useState({
    recipientName: d.recipientName, recipientPhone: d.recipientPhone,
    line1: d.address?.line1 || "", line2: d.address?.line2 || "", city: d.address?.city || "",
    date: d.date ? d.date.slice(0, 10) : tomorrowISO(), timeSlot: d.timeSlot || TIME_SLOTS[0], cardMessage: order.cardMessage || "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notify = useNotify();
  const set = (e) => setV({ ...v, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await updateOrder(order._id, {
        delivery: {
          recipientName: v.recipientName, recipientPhone: v.recipientPhone,
          address: { line1: v.line1, line2: v.line2, city: v.city },
          date: v.date, timeSlot: v.timeSlot,
        },
        cardMessage: v.cardMessage,
      });
      notify("Order updated");
      onSaved();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={submit}>
        <DialogTitle>Edit delivery details</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><TextField label="Recipient name" name="recipientName" value={v.recipientName} onChange={set} required fullWidth /></Grid>
              <Grid item xs={12} sm={6}><TextField label="Recipient phone" name="recipientPhone" value={v.recipientPhone} onChange={set} required fullWidth /></Grid>
            </Grid>
            <TextField label="Address line 1" name="line1" value={v.line1} onChange={set} required fullWidth />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><TextField label="Address line 2" name="line2" value={v.line2} onChange={set} fullWidth /></Grid>
              <Grid item xs={12} sm={6}><TextField label="City" name="city" value={v.city} onChange={set} required fullWidth /></Grid>
            </Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><TextField label="Date" type="date" name="date" value={v.date} onChange={set} InputLabelProps={{ shrink: true }} required fullWidth /></Grid>
              <Grid item xs={12} sm={6}>
                <TextField select label="Time slot" name="timeSlot" value={v.timeSlot} onChange={set} fullWidth>
                  {TIME_SLOTS.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </TextField>
              </Grid>
            </Grid>
            <TextField label="Card message" name="cardMessage" value={v.cardMessage} onChange={set} slotProps={{ htmlInput: { maxLength: 300 } }} multiline minRows={2} fullWidth />
            <Typography variant="caption" color="text.secondary">Items and prices cannot be changed here. Cancel the order and place a new one instead.</Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={busy}>Close</Button>
          <Button type="submit" variant="contained" disabled={busy}>{busy ? "Saving..." : "Save changes"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}