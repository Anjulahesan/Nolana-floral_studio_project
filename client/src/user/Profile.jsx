import { useState } from "react";
import { Alert, Box, Button, Divider, Grid, Paper, Stack, TextField, Typography, Chip } from "@mui/material";
import { useAuth } from "../auth/AuthContext";
import { updateUser } from "./api-user";
import { changePassword } from "../auth/api-auth";
import DeleteUser from "./DeleteUser";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";
import { shortDate } from "../lib/format";

// My Account (profile) - Read, Update and DeleteUser
export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  return (
    <Stack spacing={3} sx={{ maxWidth: 720 }}>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h6">Profile</Typography>
          {!editing && <Button onClick={() => setEditing(true)}>Edit</Button>}
        </Stack>
        {editing ? (
          <EditProfile onDone={() => setEditing(false)} />
        ) : (
          <Grid container spacing={2}>
            <Info label="First name" value={user.fname} />
            <Info label="Last name" value={user.lname || "-"} />
            <Info label="Email" value={user.email} />
            <Info label="Member since" value={shortDate(user.createdAt)} />
            <Grid size={{ xs: 12 }}><Chip size="small" label={user.role === "admin" ? "Administrator" : "Customer"} color={user.role === "admin" ? "primary" : "default"} /></Grid>
          </Grid>
        )}
      </Paper>

      <ChangePassword />

      <Paper variant="outlined" sx={{ p: 3, borderColor: "error.light" }}>
        <Typography variant="h6" color="error" gutterBottom>Delete account</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          This permanently removes your account. Accounts that have placed orders cannot be deleted.
        </Typography>
        <DeleteUser user={user} isSelf />
      </Paper>
    </Stack>
  );
}

function Info({ label, value }) {
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography>{value}</Typography>
    </Grid>
  );
}

function EditProfile({ onDone }) {
  const { user, updateUser: setUser } = useAuth();
  const [v, setV] = useState({ fname: user.fname, lname: user.lname || "", email: user.email });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notify = useNotify();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const updated = await updateUser(user._id, v);
      setUser(updated);
      notify("Profile updated");
      onDone();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}><TextField label="First name" value={v.fname} onChange={(e) => setV({ ...v, fname: e.target.value })} required fullWidth /></Grid>
          <Grid size={{ xs: 12, sm: 6 }}><TextField label="Last name" value={v.lname} onChange={(e) => setV({ ...v, lname: e.target.value })} fullWidth /></Grid>
        </Grid>
        <TextField label="Email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} required fullWidth />
        <Box>
          <Button type="submit" variant="contained" disabled={busy} sx={{ mr: 1 }}>{busy ? "Saving..." : "Save"}</Button>
          <Button onClick={onDone} disabled={busy}>Cancel</Button>
        </Box>
      </Stack>
    </form>
  );
}

function ChangePassword() {
  const { updateUser: setUser, user } = useAuth();
  const [v, setV] = useState({ currentPassword: "", newPassword: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notify = useNotify();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (v.newPassword.length < 8) return setError("New password must be at least 8 characters");
    setBusy(true);
    try {
      const res = await changePassword(v.currentPassword, v.newPassword);
      setUser(user, res.token);
      setV({ currentPassword: "", newPassword: "" });
      notify("Password updated");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>Change password</Typography>
      <Divider sx={{ mb: 2 }} />
      <form onSubmit={submit}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Current password" type="password" value={v.currentPassword} onChange={(e) => setV({ ...v, currentPassword: e.target.value })} required fullWidth />
          <TextField label="New password" type="password" value={v.newPassword} onChange={(e) => setV({ ...v, newPassword: e.target.value })} required fullWidth helperText="At least 8 characters" />
          <Box><Button type="submit" variant="contained" disabled={busy}>{busy ? "Updating..." : "Update password"}</Button></Box>
        </Stack>
      </form>
    </Paper>
  );
}
