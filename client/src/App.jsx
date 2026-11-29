import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Box, Container } from "@mui/material";
import { AuthProvider } from "./auth/AuthContext";
import { CartProvider } from "./cart/CartContext";
import { NotifyProvider } from "./core/Notify";
import Menu from "./core/Menu";
import Footer from "./core/Footer";
import MainRouter from "./MainRouter";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
  const handleScroll = async () => {
    window.scrollTo(0, 0);
  };
  handleScroll();
}, [pathname]);
}

export default function App() {
  return (
    <NotifyProvider>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <Menu />
            <Container maxWidth="lg" component="main" sx={{ flexGrow: 1, py: { xs: 3, md: 5 } }}>
              <MainRouter />
            </Container>
            <Footer />
          </Box>
        </CartProvider>
      </AuthProvider>
    </NotifyProvider>
  );
}
