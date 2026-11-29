import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./core/PrivateRoute";
import Home from "./core/Home";
import NotFound from "./core/NotFound";
import Signin from "./auth/Signin";
import Signup from "./auth/Signup";
import Products from "./product/Products";
import Product from "./product/Product";
import NewProduct from "./product/NewProduct";
import EditProduct from "./product/EditProduct";
import ManageProducts from "./product/ManageProducts";
import Categories from "./category/Categories";
import ManageCategories from "./category/ManageCategories";
import Cart from "./cart/Cart";
import Checkout from "./cart/Checkout";
import OrderConfirmation from "./cart/OrderConfirmation";
import MyOrders from "./order/MyOrders";
import OrderDetail from "./order/OrderDetail";
import ManageOrders from "./order/ManageOrders";
import Account from "./user/Account";
import Profile from "./user/Profile";
import ContactsAddresses from "./user/ContactsAddresses";
import ManageUsers from "./user/ManageUsers";
import AdminLayout from "./admin/AdminLayout";
import Reports from "./admin/Reports";

export default function MainRouter() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Products />} />
      <Route path="/shop/:categorySlug" element={<Products />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />

      {/* Signed-in customers */}
      <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
      <Route path="/order-confirmation/:id" element={<PrivateRoute><OrderConfirmation /></PrivateRoute>} />
      <Route path="/account" element={<PrivateRoute><Account /></PrivateRoute>}>
        <Route index element={<Profile />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="contacts" element={<ContactsAddresses />} />
      </Route>

      {/* Admin only */}
      <Route path="/admin" element={<PrivateRoute adminOnly><AdminLayout /></PrivateRoute>}>
        <Route index element={<Reports />} />
        <Route path="orders" element={<ManageOrders />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="products/new" element={<NewProduct />} />
        <Route path="products/:id/edit" element={<EditProduct />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="users" element={<ManageUsers />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
