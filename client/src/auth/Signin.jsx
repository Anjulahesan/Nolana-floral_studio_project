import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Link, Paper, Stack, TextField, Typography } from "@mui/material";
import { signin } from "./api-auth";
import { useAuth } from "./AuthContext";
import { errorText } from "../lib/api-client";

export default function Signin() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { token, user } = await signin(values.email, values.password);
      login(token, user);
      const from = location.state?.from?.pathname;
      navigate(from || (user.role === "admin" ? "/admin" : "/"), { replace: true });
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: { xs: 4, md: 8 } }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, width: "100%", maxWidth: 440 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Sign in to track orders and check out faster.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {location.state?.from && <Alert severity="info">Please sign in to continue.</Alert>}
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="Email" name="email" type="email" value={values.email} onChange={handleChange} required fullWidth autoFocus />
            <TextField label="Password" name="password" type="password" value={values.password} onChange={handleChange} required fullWidth />
            <Button type="submit" variant="contained" size="large" disabled={busy}>
              {busy ? "Signing in..." : "Sign in"}
            </Button>
          </Stack>
        </form>

        <Typography variant="body2" sx={{ mt: 3 }} align="center">
          New to Nolana?{" "}
          <Link component={RouterLink} to="/signup">
            Create an account
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
