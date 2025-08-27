import products from "../data/plants";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function Products() {
  const dispatch = useDispatch();
  const cartMap = useSelector((s) => s.cart.items);

  const groups = products.reduce((acc, p) => {
    (acc[p.category] ||= []).push(p);
    return acc;
  }, {});

  return (
    <div style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <h2 style={{ marginBottom: 16 }}>Shop Houseplants</h2>
      <p style={{ opacity: 0.7, marginBottom: 16 }}>
        Browse by category. Add an item once from here (button then disables). Quantities can be adjusted in the cart.
      </p>

      {Object.entries(groups).map(([cat, items]) => (
        <section key={cat} style={{ marginBottom: 32 }}>
          <h3 style={{ margin: "12px 0" }}>{cat}</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {items.map((p) => {
              const already = Boolean(cartMap[p.id]);
              return (
                <div
                  key={p.id}
                  style={{
                    border: "1px solid #eee",
                    borderRadius: 12,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    background: "#fff",
                  }}
                >
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: 160, objectFit: "cover" }} />
                  <div style={{ padding: 12, display: "grid", gap: 8 }}>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ opacity: 0.8 }}>${p.price.toFixed(2)}</div>
                    <button
                      onClick={() => dispatch(addToCart(p))}
                      disabled={already}
                      style={{
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "1px solid #ddd",
                        background: already ? "#f3f4f6" : "#10b981",
                        color: already ? "#777" : "#fff",
                        cursor: already ? "not-allowed" : "pointer",
                        fontWeight: 700,
                      }}
                      aria-label={`Add ${p.name} to cart`}
                    >
                      {already ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div style={{ marginTop: 12 }}>
        <Link to="/cart" style={{ textDecoration: "none" }}>
          <button
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: "1px solid #ddd",
              background: "#fff",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Go to Cart →
          </button>
        </Link>
      </div>
    </div>
  );
}
