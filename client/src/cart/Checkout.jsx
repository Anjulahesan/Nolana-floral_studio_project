import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Divider, Grid, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import { useCart } from "./CartContext";
import { useAuth } from "../auth/AuthContext";
import { createOrder } from "../order/api-order";
import PageHeader from "../core/PageHeader";
import { errorText } from "../lib/api-client";
import { money, tomorrowISO } from "../lib/format";
import { PAYMENT_METHODS, TIME_SLOTS } from "../lib/constants";

export default function Checkout() {
  const { items, subtotal, deliveryFee, total, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const home = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0];
  const mobile = user?.contacts?.find((c) => ["mobile", "phone", "whatsapp"].includes(c.type));

  const [v, setV] = useState({
    recipientName: "", recipientPhone: mobile?.value || "",
    line1: home?.line1 || "", line2: home?.line2 || "", city: home?.city || "Toronto",
    date: tomorrowISO(), timeSlot: TIME_SLOTS[0], cardMessage: "", method: "cash",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (e) => setV({ ...v, [e.target.name]: e.target.value });

  const useSaved = (e) => {
    const a = user.addresses.find((x) => x._id === e.target.value);
    if (a) setV({ ...v, line1: a.line1, line2: a.line2 || "", city: a.city });
  };

  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h5" gutterBottom>Your cart is empty</Typography>
        <Button component={RouterLink} to="/shop" variant="contained">Go to the shop</Button>
      </Box>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const order = await createOrder({
        items: items.map((l) => ({ productId: l.productId, size: l.size, qty: l.qty })), // the API looks up the real prices
        delivery: {
          recipientName: v.recipientName,
          recipientPhone: v.recipientPhone,
          address: { line1: v.line1, ...(v.line2 && { line2: v.line2 }), city: v.city },
          date: v.date,
          timeSlot: v.timeSlot,
          fee: deliveryFee,
        },
        cardMessage: v.cardMessage || undefined,
        payment: { method: v.method },
      });
      navigate(`/order-confirmation/${order._id}`, { replace: true });
      clear();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <Box>
      <PageHeader title="Checkout" subtitle="Tell us where and when to deliver" />
      <form onSubmit={submit}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Stack spacing={2.5}>
                {error && <Alert severity="error">{error}</Alert>}
                <Typography variant="h6">Recipient</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Recipient name" name="recipientName" value={v.recipientName} onChange={set} required fullWidth /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Recipient phone" name="recipientPhone" value={v.recipientPhone} onChange={set} required fullWidth /></Grid>
                </Grid>

                <Typography variant="h6">Delivery address</Typography>
                {user?.addresses?.length > 0 && (
                  <TextField select label="Use a saved address" defaultValue="" onChange={useSaved} fullWidth>
                    {user.addresses.map((a) => <MenuItem key={a._id} value={a._id}>{a.label ? `${a.label} - ` : ""}{a.line1}, {a.city}</MenuItem>)}
                  </TextField>
                )}
                <TextField label="Address line 1" name="line1" value={v.line1} onChange={set} required fullWidth />
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Address line 2 (optional)" name="line2" value={v.line2} onChange={set} fullWidth /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="City" name="city" value={v.city} onChange={set} required fullWidth /></Grid>
                </Grid>

                <Typography variant="h6">Delivery time</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Date" name="date" type="date" value={v.date} onChange={set} slotProps={{ htmlInput: { min: tomorrowISO() }, inputLabel: { shrink: true } }} required fullWidth /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField select label="Time slot" name="timeSlot" value={v.timeSlot} onChange={set} fullWidth>
                      {TIME_SLOTS.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                    </TextField>
                  </Grid>
                </Grid>

                <Typography variant="h6">Extras</Typography>
                <TextField label="Card message (optional)" name="cardMessage" value={v.cardMessage} onChange={set} slotProps={{ htmlInput: { maxLength: 300 } }} helperText={`${v.cardMessage.length}/300`} multiline minRows={2} fullWidth />
                <TextField select label="Payment method" name="method" value={v.method} onChange={set} fullWidth>
                  {PAYMENT_METHODS.map((m) => <MenuItem key={m.value} value={m.value}>{m.label}</MenuItem>)}
                </TextField>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 3, position: "sticky", top: 90 }}>
              <Typography variant="h6" gutterBottom>Your order</Typography>
              <Stack spacing={1}>
                {items.map((l) => (
                  <Stack key={`${l.productId}${l.size}`} direction="row" sx={{ justifyContent: "space-between" }} spacing={2}>
                    <Typography variant="body2">{l.qty} x {l.name} <Typography component="span" variant="body2" color="text.secondary">({l.size})</Typography></Typography>
                    <Typography variant="body2">{money(l.price * l.qty)}</Typography>
                  </Stack>
                ))}
                <Divider />
                <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography>Subtotal</Typography><Typography>{money(subtotal)}</Typography></Stack>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography>Delivery</Typography><Typography>{deliveryFee === 0 ? "Free" : money(deliveryFee)}</Typography></Stack>
                <Divider />
                <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography fontWeight={700}>Total</Typography><Typography fontWeight={700}>{money(total)}</Typography></Stack>
              </Stack>
              <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 3 }} disabled={busy}>{busy ? "Placing order..." : "Place order"}</Button>
            </Paper>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
