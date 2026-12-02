import { useState } from "react";
import {
  Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Paper, Stack, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import useFetch from "../lib/useFetch";
import { createUser, listUsers, updateUser } from "./api-user";
import DeleteUser from "./DeleteUser";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import { useAuth } from "../auth/AuthContext";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";
import { shortDate } from "../lib/format";

// Admin: all users - create / edit / change role / delete
export default function ManageUsers() {
  const { data, loading, error, reload } = useFetch(() => listUsers(), []);
  const { user: me } = useAuth();
  const [editing, setEditing] = useState(null);

  return (
    <>
      <PageHeader title="Users" subtitle={data ? `${data.length} users` : ""} action={<Button variant="contained" startIcon={<AddIcon />} onClick={() => setEditing({})}>New user</Button>} />
      <Async loading={loading} error={error}>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell>Joined</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
              {(data || []).map((u) => (
                <TableRow key={u._id} hover>
                  <TableCell>{u.fname} {u.lname}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell><Chip size="small" label={u.role} color={u.role === "admin" ? "primary" : "default"} /></TableCell>
                  <TableCell>{shortDate(u.createdAt)}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit"><IconButton onClick={() => setEditing(u)} aria-label={`Edit ${u.fname}`}><EditIcon /></IconButton></Tooltip>
                    {u._id !== me._id && <DeleteUser user={u} onDeleted={reload} />}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Async>
      {editing && <UserDialog user={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
    </>
  );
}

function UserDialog({ user, onClose, onSaved }) {
  const isNew = !user._id;
  const [v, setV] = useState({ fname: user.fname || "", lname: user.lname || "", email: user.email || "", role: user.role || "customer", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const notify = useNotify();
  const set = (e) => setV({ ...v, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isNew) await createUser(v);
      else {
        const { password, ...rest } = v; // password cannot be changed from here
        await updateUser(user._id, rest);
      }
      notify(isNew ? "User created" : "User updated");
      onSaved();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={submit}>
        <DialogTitle>{isNew ? "New user" : "Edit user"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="First name" name="fname" value={v.fname} onChange={set} required fullWidth />
            <TextField label="Last name" name="lname" value={v.lname} onChange={set} fullWidth />
            <TextField label="Email" name="email" type="email" value={v.email} onChange={set} required fullWidth />
            {isNew && <TextField label="Password" name="password" type="password" value={v.password} onChange={set} required helperText="At least 8 characters" fullWidth />}
            <TextField select label="Role" name="role" value={v.role} onChange={set} fullWidth>
              <MenuItem value="customer">customer</MenuItem>
              <MenuItem value="admin">admin</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={busy}>{busy ? "Saving..." : "Save"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
