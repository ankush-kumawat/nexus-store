import React, { useContext } from "react";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import { Navigate, Route, Routes } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Shop from "../pages/Shop";
import About from "../pages/About";
import Cart from "../pages/Cart";
import ProductDetails from "../pages/ProductDetails";

function RoutesRout() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" replace />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" replace />}
        />

        <Route
          path="/shop"
          element={user ? <Shop /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/about"
          element={user ? <About /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/cart"
          element={user ? <Cart /> : <Navigate to="/login" replace />}
        />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
}

export default RoutesRout;
