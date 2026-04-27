import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { openCart, selectCartCount } from "../features/cart/cartSlice";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/producers", label: "Farmers" },
  { to: "/checkout", label: "Checkout" },
];

export function Header({ menuOpen, onToggleMenu }) {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="site-header">
      <NavLink to="/" className="brand-mark" onClick={() => menuOpen && onToggleMenu()}>
        <span className="brand-mark__leaf">TBK</span>
        <div>
          <strong>The Bhartiya Kishan</strong>
          <span>Farm to home, without the middle layer.</span>
        </div>
      </NavLink>

      <button className="menu-toggle" onClick={onToggleMenu} aria-label="Toggle navigation">
        {menuOpen ? "Close" : "Menu"}
      </button>

      <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={() => menuOpen && onToggleMenu()}
            className={({ isActive }) => (isActive ? "nav-link nav-link--active" : "nav-link")}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button className="cart-badge" onClick={() => dispatch(openCart())}>
        Cart
        <span>{cartCount}</span>
      </button>
    </header>
  );
}
