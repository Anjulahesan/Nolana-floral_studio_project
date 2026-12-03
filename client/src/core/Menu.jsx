import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar, Badge, Box, Button, Container, Divider, Drawer, IconButton, List, ListItemButton,
  ListItemText, Toolbar, Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useAuth } from "../auth/AuthContext";
import { useCart } from "../cart/CartContext";

// Highlights the the page the user is on
const isActive = (location, path) =>
  path === "/" ? location.pathname === "/" : location.pathname === path || location.pathname.startsWith(path + "/");

export default function Menu() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { count } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const signOut = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  // Main navigation
  const links = [
    { label: "Shop", to: "/shop" },
    { label: "Categories", to: "/categories" },
  ];
  const rightLinks = isAuthenticated
    ? [
        ...(isAdmin ? [{ label: "Admin", to: "/admin" }] : []),
        { label: `My Profile${user?.fname ? ` (${user.fname})` : ""}`, to: "/account" },
      ]
    : [
        { label: "Sign Up", to: "/signup" },
        { label: "Sign In", to: "/signin" },
      ];

  const navButton = (item) => {
    const active = isActive(location, item.to);
    return (
      <Button
        key={item.to}
        component={RouterLink}
        to={item.to}
        color="inherit"
        sx={{
          color: active ? "primary.main" : "text.primary",
          borderBottom: 2,
          borderColor: active ? "primary.main" : "transparent",
          borderRadius: 0,
          px: 1.5,
        }}
      >
        {item.label}
      </Button>
    );
  };

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "rgba(255,255,255,0.96)" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Box component={RouterLink} to="/" sx={{ display: "flex", alignItems: "center", gap: 1, textDecoration: "none", color: "text.primary", mr: 1 }}>
            <Box component="img" src="/Nolana_Logo.png" alt="Nolana logo" sx={{ width: 36, height: 36 }} />
            <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', display: { xs: "none", sm: "block" } }}>
              Nolana Floral Studio
            </Typography>
          </Box>

          <IconButton component={RouterLink} to="/" aria-label="Home" sx={{ color: isActive(location, "/") ? "primary.main" : "text.secondary" }}>
            <HomeIcon />
          </IconButton>

          {/* Desktop links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1 }}>{links.map(navButton)}</Box>
          <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

          <IconButton
            component={RouterLink}
            to="/cart"
            aria-label="Cart"
            sx={{ color: isActive(location, "/cart") ? "primary.main" : "text.primary" }}
          >
            <Badge badgeContent={count} color="primary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>

          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
            {rightLinks.map(navButton)}
            {isAuthenticated && (
              <Button onClick={signOut} variant="outlined" size="small" sx={{ ml: 1 }}>
                Sign Out
              </Button>
            )}
          </Box>

          {/* Mobile menu button */}
          <IconButton sx={{ display: { md: "none" } }} onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {[{ label: "Home", to: "/" }, ...links, { label: "Cart", to: "/cart" }, ...rightLinks].map((item) => (
              <ListItemButton
                key={item.to}
                component={RouterLink}
                to={item.to}
                selected={isActive(location, item.to)}
                onClick={() => setOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
            {isAuthenticated && (
              <>
                <Divider />
                <ListItemButton onClick={signOut}>
                  <ListItemText primary="Sign Out" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
