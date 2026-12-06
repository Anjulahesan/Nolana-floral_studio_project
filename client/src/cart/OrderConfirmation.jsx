import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Button, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import useFetch from "../lib/useFetch";
import { getOrder } from "../order/api-order";
import { Async } from "../core/Loading";
import OrderSummary from "../order/OrderSummary";

export default function OrderConfirmation() {
  const { id } = useParams();
  const { data: order, loading, error } = useFetch(() => getOrder(id), [id]);
  return (
    <Async loading={loading} error={error}>
      {order && (
        <Box sx={{ maxWidth: 820, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <CheckCircleOutlineIcon color="secondary" sx={{ fontSize: 72 }} />
            <Typography variant="h4" gutterBottom>Thank you for your order!</Typography>
            <Typography color="text.secondary">Your order number is <b>{order.orderNo}</b>. We are getting your flowers ready.</Typography>
          </Box>
          <OrderSummary order={order} />
          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4 }}>
            <Button component={RouterLink} to="/account/orders" variant="contained">View my orders</Button>
            <Button component={RouterLink} to="/shop" variant="outlined">Keep shopping</Button>
          </Stack>
        </Box>
      )}
    </Async>
  );
}