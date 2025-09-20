import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, onLogout, wishlistCount, onSearch }) {
  const navigate = useNavigate();

  return (
    <header className="amazon-nav">
      <div className="nav-left">
        <span className="logo-text" onClick={() => navigate("/")}>E-Shop</span>
      </div>

      <div className="nav-search">
        <input
          type="text"
          placeholder="Search products"
          className="search-input"
          onChange={(e) => onSearch(e.target.value)}
        />
        <button className="search-btn">🔍</button>
      </div>

      <div className="nav-right">
        <div className="nav-item">
          <span className="small-text">Hello, {user}</span>
          <button className="link-btn" onClick={onLogout}>Logout</button>
        </div>

        <div className="nav-item cart-link">
          <Link to="/wishlist">
            💖 Wishlist <span className="cart-count">{wishlistCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
