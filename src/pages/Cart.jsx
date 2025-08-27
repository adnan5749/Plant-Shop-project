import { useDispatch, useSelector } from "react-redux";
import {
  selectItems,
  selectTotalCount,
  selectTotalCost,
  increase,
  decrease,
  remove,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(selectItems);
  const totalCount = useSelector(selectTotalCount);
  const totalCost = useSelector(selectTotalCost);
  const dispatch = useDispatch();

  return (
    <div style={{ maxWidth: 960, margin: "24px auto", padding: "0 16px" }}>
      <h2>Shopping Cart</h2>
      <p>
        Total items: <strong>{totalCount}</strong>
      </p>
      <p>
        Total cost: <strong>${totalCost.toFixed(2)}</strong>
      </p>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr auto",
                alignItems: "center",
                gap: 12,
                padding: 12,
                border: "1px solid #eee",
                borderRadius: 12,
                background: "#fff",
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }}
              />
              <div>
                <div style={{ fontWeight: 700 }}>{item.name}</div>
                <div style={{ opacity: 0.7 }}>${item.price.toFixed(2)} each</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  onClick={() => dispatch(decrease(item.id))}
                  aria-label={`Decrease ${item.name}`}
                  title="Decrease"
                >
                  -
                </button>
                <span style={{ minWidth: 24, textAlign: "center" }}>{item.qty}</span>
                <button
                  onClick={() => dispatch(increase(item.id))}
                  aria-label={`Increase ${item.name}`}
                  title="Increase"
                >
                  +
                </button>
                <button onClick={() => dispatch(remove(item.id))} title="Delete" style={{ marginLeft: 8 }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          onClick={() => alert("Checkout — Coming Soon")}
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid #ddd",
            background: "#10b981",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Checkout
        </button>
        <Link to="/products" style={{ textDecoration: "none" }}>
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
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}
