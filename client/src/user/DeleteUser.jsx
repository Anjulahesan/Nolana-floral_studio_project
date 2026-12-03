import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, IconButton, Tooltip } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ConfirmDialog from "../core/ConfirmDialog";
import { deleteUser } from "./api-user";
import { useAuth } from "../auth/AuthContext";
import { useNotify } from "../core/Notify";
import { errorText } from "../lib/api-client";

// Delete User Account, signs out the user after deleting
export default function DeleteUser({ user, isSelf = false, onDeleted }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const notify = useNotify();

  const confirm = async () => {
    setBusy(true);
    try {
      await deleteUser(user._id);
      setOpen(false);
      if (isSelf) {
        logout();
        notify("Your account has been deleted");
        navigate("/");
      } else {
        notify("User deleted");
        onDeleted?.();
      }
    } catch (err) {
      notify(errorText(err), "error");
      setOpen(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {isSelf ? (
        <Button color="error" variant="outlined" onClick={() => setOpen(true)}>Delete my account</Button>
      ) : (
        <Tooltip title="Delete"><IconButton color="error" onClick={() => setOpen(true)} aria-label={`Delete ${user.fname}`}><DeleteOutlineIcon /></IconButton></Tooltip>
      )}
      <ConfirmDialog open={open} busy={busy} title={isSelf ? "Delete your account?" : "Delete user?"} text={isSelf ? "This cannot be undone." : `Delete ${user.fname} ${user.lname || ""} (${user.email})?`} onConfirm={confirm} onClose={() => setOpen(false)} />
    </>
  );
}
