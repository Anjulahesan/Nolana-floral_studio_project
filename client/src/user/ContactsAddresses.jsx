import { useState } from "react";
import {
  Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton, MenuItem,
  Paper, Stack, Switch, TextField, Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { useAuth } from "../auth/AuthContext";
import { addContact, removeContact, updateUser } from "./api-user";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";
import { CONTACT_TYPES } from "../lib/constants";

// Account to Contacts & Addresses
export default function ContactsAddresses() {
  return (
    <Stack spacing={3} sx={{ maxWidth: 720 }}>
      <Contacts />
      <Addresses />
    </Stack>
  );
}

function Contacts() {
  const { user, updateUser: setUser } = useAuth();
  const [type, setType] = useState("mobile");
  const [value, setValue] = useState("");
  const notify = useNotify();

  const add = async (e) => {
    e.preventDefault();
    try {
      const contacts = await addContact(user._id, { type, value });
      setUser({ ...user, contacts });
      setValue("");
      notify("Contact added");
    } catch (err) {
      notify(errorText(err), "error");
    }
  };
  const remove = async (c) => {
    try {
      const contacts = await removeContact(user._id, c._id);
      setUser({ ...user, contacts });
      notify("Contact removed");
    } catch (err) {
      notify(errorText(err), "error");
    }
  };

  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>Contacts</Typography>
      <Stack spacing={1} sx={{ mb: 2 }}>
        {user.contacts?.length ? user.contacts.map((c) => (
          <Stack key={c._id} direction="row" alignItems="center" spacing={1.5}>
            <Chip size="small" label={c.type} />
            <Typography sx={{ flexGrow: 1 }}>{c.value}</Typography>
            <IconButton aria-label="Remove contact" onClick={() => remove(c)}><DeleteOutlineIcon /></IconButton>
          </Stack>
        )) : <Typography color="text.secondary">No contacts saved yet.</Typography>}
      </Stack>
      <form onSubmit={add}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField select label="Type" value={type} onChange={(e) => setType(e.target.value)} sx={{ minWidth: 140 }}>
            {CONTACT_TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </TextField>
          <TextField label="Value" value={value} onChange={(e) => setValue(e.target.value)} required fullWidth />
          <Button type="submit" variant="contained" startIcon={<AddIcon />}>Add</Button>
        </Stack>
      </form>
    </Paper>
  );
}

function Addresses() {
  const { user, updateUser: setUser } = useAuth();
  const [editing, setEditing] = useState(null);
  const notify = useNotify();
  const addresses = user.addresses || [];

  const save = async (next, msg) => {
    try {
      const updated = await updateUser(user._id, { addresses: next });
      setUser(updated);
      notify(msg);
      return true;
    } catch (err) {
      notify(errorText(err), "error");
      return false;
    }
  };

  const onSubmit = async (a) => {
    let next;
    if (a._id) next = addresses.map((x) => (x._id === a._id ? a : x));
    else next = [...addresses, a];
    if (a.isDefault) next = next.map((x) => ({ ...x, isDefault: x === a || x._id === a._id }));
    if (await save(next, a._id ? "Address updated" : "Address added")) setEditing(null);
  };

  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h6">Addresses</Typography>
        <Button startIcon={<AddIcon />} onClick={() => setEditing({ isDefault: addresses.length === 0 })}>Add address</Button>
      </Stack>
      <Stack spacing={1.5}>
        {addresses.length === 0 && <Typography color="text.secondary">No addresses saved yet.</Typography>}
        {addresses.map((a) => (
          <Stack key={a._id} direction="row" alignItems="center" spacing={1} sx={{ p: 1.5, border: 1, borderColor: "divider", borderRadius: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography fontWeight={600}>{a.label || "Address"}</Typography>
                {a.isDefault && <Chip size="small" color="primary" label="Default" />}
              </Stack>
              <Typography variant="body2" color="text.secondary">{a.line1}{a.line2 ? `, ${a.line2}` : ""}, {a.city}</Typography>
            </Box>
            <IconButton aria-label="Edit address" onClick={() => setEditing(a)}><EditIcon /></IconButton>
            <IconButton aria-label="Delete address" onClick={() => save(addresses.filter((x) => x._id !== a._id), "Address removed")}><DeleteOutlineIcon /></IconButton>
          </Stack>
        ))}
      </Stack>
      {editing && <AddressDialog address={editing} onClose={() => setEditing(null)} onSubmit={onSubmit} />}
    </Paper>
  );
}

function AddressDialog({ address, onClose, onSubmit }) {
  const [v, setV] = useState({ label: "", line1: "", line2: "", city: "Toronto", isDefault: false, ...address });
  const [busy, setBusy] = useState(false);
  const set = (e) => setV({ ...v, [e.target.name]: e.target.value });
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={async (e) => { e.preventDefault(); setBusy(true); await onSubmit(v); setBusy(false); }}>
        <DialogTitle>{address._id ? "Edit address" : "Add address"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Label (Home, Work...)" name="label" value={v.label} onChange={set} fullWidth />
            <TextField label="Address line 1" name="line1" value={v.line1} onChange={set} required fullWidth />
            <TextField label="Address line 2" name="line2" value={v.line2} onChange={set} fullWidth />
            <TextField label="City" name="city" value={v.city} onChange={set} required fullWidth />
            <FormControlLabel control={<Switch checked={v.isDefault} onChange={(e) => setV({ ...v, isDefault: e.target.checked })} />} label="Default address" />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={busy}>Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
