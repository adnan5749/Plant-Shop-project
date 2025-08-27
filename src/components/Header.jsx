import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalCount } from "../features/cart/cartSlice";

const navLinkStyle = (active) => ({
  textDecoration: "none",
  color: active ? "#0a7" : "#222",
  fontWeight: 600,
});

export default function Header() {
  const count = useSelector(selectTotalCount);
  const loc = useLocation();
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        height: 64,
        background: "#fff",
        borderBottom: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px",
      }}
    >
      <div style={{ fontWeight: 800, fontSize: 20 }}>Paradise Nursery</div>
      <nav style={{ display: "flex", gap: 16 }}>
        <Link to="/products" style={navLinkStyle(loc.pathname === "/products")}>
          Products
        </Link>
        <Link to="/cart" style={navLinkStyle(loc.pathname === "/cart")}>
          🛒 Cart ({count})
        </Link>
      </nav>
    </header>
  );
}
