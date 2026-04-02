import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

// 🔽 Footer Pages
import About from "./pages/About";
import Blog from "./pages/Blog";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";

// 🔽 Main Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// 🔽 Main Pages
import Home from "./pages/Home";
import Providers from "./pages/Providers";
import ProviderDetails from "./pages/ProviderDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

// 🔽 Auth Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* 🔽 Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/providers" element={<Providers />} />

        <Route
          path="/provider/:id"
          element={
            <ProviderDetails cart={cart} setCart={setCart} />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
              orders={orders}
              setOrders={setOrders}
            />
          }
        />

        <Route path="/orders" element={<Orders orders={orders} />} />

        {/* 🔽 Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔽 Footer Pages Routes */}
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;