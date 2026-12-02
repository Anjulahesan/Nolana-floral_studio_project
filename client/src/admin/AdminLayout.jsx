import { Link as RouterLink, Outlet, useLocation } from "react-router-dom";
import { Box, Tab, Tabs, Typography } from "@mui/material";

// Layout for the Admin section
const TABS = [
  { label: "Reports", to: "/admin" },
  { label: "Orders", to: "/admin/orders" },
  { label: "Products", to: "/admin/products" },
  { label: "Categories", to: "/admin/categories" },
  { label: "Users", to: "/admin/users" },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const current = TABS.find((t) => t.to !== "/admin" && pathname.startsWith(t.to))?.to || "/admin";
  
  return (
    <Box>
      <Typography variant="overline" color="secondary" sx={{ fontWeight: 600, letterSpacing: 2 }}>Admin area</Typography>
      <Tabs value={current} variant="scrollable" scrollButtons="auto" sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}>
        {TABS.map((t) => <Tab key={t.to} value={t.to} label={t.label} component={RouterLink} to={t.to} />)}
      </Tabs>
      <Outlet />
    </Box>
  );
}
