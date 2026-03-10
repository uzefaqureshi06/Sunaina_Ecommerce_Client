import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import CategoryProducts from "./components/products/CategoryProducts";
import Auth from "./components/auth/Auth";
import useAuthenticated from "./hooks/useAuthenticate";
import "./App.css";
import Home from "./components/Home";
import Checkout from "./components/payment/Checkout";
import Success from "./components/payment/Success";
import Cart from "./components/cart/Cart";
import ContactUs from "./components/contact/ContactUs";
import SuccessPage from "./components/cart/Success";

function App() {
  const { isAuthenticated } = useAuthenticated();
  console.log(isAuthenticated);
  return (
    <>
      {/* TOP */}
      <Navbar />

      {/* PAGES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryId" element={<CategoryProducts />} />
        <Route
          path="/auth"
          element={!isAuthenticated ? <Auth /> : <Navigate to="/" />}
        />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      {/* BOTTOM */}
      <Footer />
    </>
  );
}

export default App;
