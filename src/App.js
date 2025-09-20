import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Safely read user info from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("eshopUser");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) setUser(parsed.name);
      } catch (err) {
        console.warn("Invalid value in localStorage, clearing.");
        localStorage.removeItem("eshopUser");
      }
    }
  }, []);

  // Add product to wishlist
  const addToWishlist = (product) => {
    setWishlist((prev) => [...prev, product]);
  };

  // Logout clears localStorage and resets user
  const logout = () => {
    localStorage.removeItem("eshopUser");
    setUser(null);
  };

  return (
    <Router>
      {user && (
        <Navbar
          user={user}
          onLogout={logout}
          wishlistCount={wishlist.length}
          onSearch={setSearchTerm}
        />
      )}

      <Routes>
        {/* If no user is logged in, always show Login page */}
        {!user ? (
          <Route path="*" element={<Login setUser={setUser} />} />
        ) : (
          <>
            <Route
              path="/"
              element={
                <Home
                  addToWishlist={addToWishlist}
                  searchTerm={searchTerm}
                />
              }
            />
            <Route
              path="/wishlist"
              element={<Wishlist wishlist={wishlist} />}
            />
            <Route path="*" element={<NotFound />} />
          </>
        )}
      </Routes>
    </Router>
  );
}
