import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

// Providers
import AppProviders from "./components/AppProviders";

// Layout
import WithHeader from "./components/Layout/WaitHeader";

// Pages
import Checkout from "./components/Checkout/Checkout";
import MainHome from "./components/Home/MainHome";
import Cart from "./components/Cart/Cart";
import Settings from "./components/Settings/Settings";
import UserProfile from "./components/Settings/UserProfile";
import MainOrders from "./components/Order/MainOrders";
import OrderDetails from "./components/Order/OrderDetails";
import Order from "./components/Order/Order";
import ProductView from "./components/View/ProductView";
import Security from "./components/Settings/Security";
import CategoryName from "./components/Home/CategoryName";
import Search from "./components/Search/Search";
import NotFound from "./components/NotFound/NotFound";

// Auth Pages
import SignUp from "./components/Auth/SignUp";
import Login from "./components/Auth/Login";
import Forget from "./components/Auth/Forget";

// Admin
import AdminDashboard from "./components/AdminDashboard/Main/AdminDashboard";
import Products from "./components/AdminDashboard/Inventory/Products";
import CreateProduct from "./components/AdminDashboard/Inventory/CreateProduct";
import Categories from "./components/AdminDashboard/Categories/Categories";
import Users from "./components/AdminDashboard/Users/Users";
import Orders from "./components/AdminDashboard/Orders/Orders";
import AdminRoute from "./components/Auth/AdminRoute";
import ScrollToTop from "./components/Home/ScrollToTop";

export default function App() {
  return (
    <AppProviders>
      <ScrollToTop />
      <Routes>
        {/* ================= AUTH ================= */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget" element={<Forget />} />
        {/* ================= PUBLIC ================= */}
        <Route
          path="/"
          element={
            <WithHeader>
              <MainHome />
            </WithHeader>
          }
        />
        <Route
          path="/home"
          element={
            <WithHeader>
              <MainHome />
            </WithHeader>
          }
        />
        <Route
          path="*"
          element={
            <WithHeader>
              <NotFound />
            </WithHeader>
          }
        />
        <Route
          path="/cart"
          element={
            <WithHeader>
              <Cart />
            </WithHeader>
          }
        />
        <Route
          path="/product/:id"
          element={
            <WithHeader>
              <ProductView />
            </WithHeader>
          }
        />
        <Route
          path="/checkout"
          element={
            <WithHeader>
              <Checkout />
            </WithHeader>
          }
        />
        <Route
          path="/order/:id"
          element={
            <WithHeader>
              <Order />
            </WithHeader>
          }
        />
        <Route
          path="/categories/:categoryName/:id"
          element={
            <WithHeader>
              <CategoryName />
            </WithHeader>
          }
        />
        <Route
          path="/orders/orderDetails/:id"
          element={
            <WithHeader>
              <OrderDetails />
            </WithHeader>
          }
        />
        <Route
          path="/orders"
          element={
            <WithHeader>
              <MainOrders />
            </WithHeader>
          }
        />
        <Route
          path="/settings"
          element={
            <WithHeader>
              <Settings />
            </WithHeader>
          }
        />
        <Route
          path="/settings/userprofile"
          element={
            <WithHeader>
              <UserProfile />
            </WithHeader>
          }
        />
        7
        <Route
          path="/settings/security"
          element={
            <WithHeader>
              <Security />
            </WithHeader>
          }
        />
        <Route
          path="/search/:searchWords"
          element={
            <WithHeader>
              <Search />
            </WithHeader>
          }
        />
        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <WithHeader>
                <AdminDashboard />
              </WithHeader>
            </AdminRoute>
          }
        >
          <Route index element={<Navigate to="categories" replace />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<CreateProduct />} />
          <Route path="products/:id/update" element={<CreateProduct />} />
          <Route path="categories" element={<Categories />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<Orders />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}
