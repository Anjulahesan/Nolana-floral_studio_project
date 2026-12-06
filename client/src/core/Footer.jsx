import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Link, Stack, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8, py: 4, borderTop: 1, borderColor: "divider", bgcolor: "#fff" }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "space-between" }} spacing={2}>
          <Box>
            <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif' }}>Nolana Floral Studio</Typography>
            <Typography variant="body2" color="text.secondary">Fresh flowers, delivered across Toronto.</Typography>
          </Box>
          <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
            <Link component={RouterLink} to="/shop" color="text.secondary" underline="hover">Shop</Link>
            <Link component={RouterLink} to="/categories" color="text.secondary" underline="hover">Categories</Link>
            <Link component={RouterLink} to="/account" color="text.secondary" underline="hover">My account</Link>
          </Stack>
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 3 }}>
          © {new Date().getFullYear()} Nolana Floral Studio · COMP229 Web Application Development · Centennial College
        </Typography>
      </Container>
    </Box>
  );
}
