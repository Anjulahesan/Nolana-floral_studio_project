import { Alert, Box, CircularProgress } from "@mui/material";
import { errorText } from "../lib/api-client";

export function Loading() {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
      <CircularProgress color="primary" />
    </Box>
  );
}

export function ErrorBox({ error }) {
  return <Alert severity="error" sx={{ my: 2 }}>{errorText(error)}</Alert>;
}

// Shows error and renders children only when data is ready
export function Async({ loading, error, children }) {
  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} />;
  return children;
}
