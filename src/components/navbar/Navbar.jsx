import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useDispatch, useSelector } from "react-redux";
import { getCartProductByUserID } from "../../redux/actions/cart";
import useAuthenticated from "../../hooks/useAuthenticate";

// Icons
import { User } from "lucide-react";

function Navbar() {
  const { user, isAuthenticated } = useAuthenticated();
  const dispatch = useDispatch();

  const cartData = useSelector((state) => state.cart || []);

  /* MOBILE MENU STATE */
  const [menuOpen, setMenuOpen] = useState(false);

  /* FETCH CART */
  useEffect(() => {
    if (user?._id) {
      dispatch(getCartProductByUserID(user._id));
    }
  }, [dispatch, user]);

  /* CART COUNT */
  const cartCount = cartData.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0,
  );

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo">
        <Link to="/">
          <img
            src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772902942/4096a759-fb39-43de-a6da-bb230f97634c_m9ksda_1_-removebg-preview_xpdgex.png"
            alt="Logo"
          />
        </Link>
      </div>

      {/* HAMBURGER MENU */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* NAV LINKS */}
      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact Us
        </Link>
      </nav>

      {/* RIGHT SIDE ICONS */}
      <div className="menu-icons">
        {/* LOGIN / LOGOUT */}
        {isAuthenticated ? (
          <Link
            to="/auth"
            className="login-btn"
            onClick={() => localStorage.clear()}
          >
            Logout
          </Link>
        ) : (
          <Link to="/auth" className="login-btn">
            Login
          </Link>
        )}

        {/* USER AVATAR */}
        {isAuthenticated && (
          <Link to="/" className="avatar-wrapper">
            {user?.avatar ? (
              <img src={user.avatar} alt="User" className="navbar-avatar" />
            ) : (
              <div className="avatar-fallback">
                <User size={20} />
              </div>
            )}
          </Link>
        )}

        {/* CART */}
        <Link to="/cart" className="cart-container">
          <i className="bx bx-cart cartIcon"></i>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
