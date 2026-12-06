import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Box sx={{ textAlign: "center", py: 10 }}>
      <Typography variant="h1" color="primary" sx={{ fontSize: { xs: 72, md: 110 } }}>404</Typography>
      <Typography variant="h5" gutterBottom>This page has wilted</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>The page you are looking for does not exist.</Typography>
      <Button component={RouterLink} to="/" variant="contained">Back to home</Button>
    </Box>
  );
}
