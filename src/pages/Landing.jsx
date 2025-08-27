import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)), url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=2070&auto=format&fit=crop)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>Paradise Nursery</h1>
        <p style={{ maxWidth: 720, margin: "0 auto 24px", fontSize: 18, lineHeight: 1.6 }}>
          We curate healthy, elegant houseplants that elevate your space and your mood.
          Shop by category, add to cart, and manage quantities with a clean, responsive UI.
        </p>
        <Link
          to="/products"
          style={{
            display: "inline-block",
            background: "#10b981",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: 8,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Get Started →
        </Link>
      </div>
    </div>
  );
}
