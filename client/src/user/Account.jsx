import { Link as RouterLink, Outlet, useLocation } from "react-router-dom";
import { Box, Tab, Tabs } from "@mui/material";
import PageHeader from "../core/PageHeader";
import { useAuth } from "../auth/AuthContext";

// Layout for the Account section
const TABS = [
  { label: "My Account", to: "/account" },
  { label: "My Orders", to: "/account/orders" },
  { label: "Contacts & Addresses", to: "/account/contacts" },
];

export default function Account() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const current = TABS.find((t) => t.to !== "/account" && pathname.startsWith(t.to))?.to || "/account";

  return (
    <Box>
      <PageHeader title={`Hello, ${user?.fname || "there"}`} subtitle="Manage your profile, orders and delivery details" />
      <Tabs value={current} variant="scrollable" scrollButtons="auto" sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}>
        {TABS.map((t) => <Tab key={t.to} value={t.to} label={t.label} component={RouterLink} to={t.to} />)}
      </Tabs>
      <Outlet />
    </Box>
  );
}
