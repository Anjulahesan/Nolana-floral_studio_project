import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Grid, Link, Paper, Stack, TextField, Typography } from "@mui/material";
import { signup } from "./api-auth";
import { useAuth } from "./AuthContext";
import { errorText } from "../lib/api-client";
import { useNotify } from "../core/Notify";

export default function Signup() {
  const [values, setValues] = useState({ fname: "", lname: "", email: "", mobile: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const notify = useNotify();

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (values.password.length < 8) return setError("Password must be at least 8 characters");
    if (values.password !== values.confirm) return setError("Passwords do not match");

    setBusy(true);
    try {
      const body = { fname: values.fname, lname: values.lname, email: values.email, password: values.password };
      if (values.mobile.trim()) body.contacts = [{ type: "mobile", value: values.mobile.trim() }];
      const { token, user } = await signup(body);
      login(token, user);
      notify(`Welcome to Nolana, ${user.fname}!`);
      navigate("/", { replace: true });
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: { xs: 4, md: 8 } }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, width: "100%", maxWidth: 520 }}>
        <Typography variant="h4" gutterBottom>
          Create your account
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Save your addresses and follow every order.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="First name" name="fname" value={values.fname} onChange={handleChange} required fullWidth />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Last name" name="lname" value={values.lname} onChange={handleChange} fullWidth />
              </Grid>
            </Grid>
            <TextField label="Email" name="email" type="email" value={values.email} onChange={handleChange} required fullWidth />
            <TextField label="Mobile (optional)" name="mobile" value={values.mobile} onChange={handleChange} fullWidth />
            <TextField label="Password" name="password" type="password" value={values.password} onChange={handleChange} required fullWidth helperText="At least 8 characters" />
            <TextField label="Confirm password" name="confirm" type="password" value={values.confirm} onChange={handleChange} required fullWidth />
            <Button type="submit" variant="contained" size="large" disabled={busy}>
              {busy ? "Creating account..." : "Sign up"}
            </Button>
          </Stack>
        </form>

        <Typography variant="body2" sx={{ mt: 3 }} align="center">
          Already have an account?{" "}
          <Link component={RouterLink} to="/signin">
            Sign in
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
