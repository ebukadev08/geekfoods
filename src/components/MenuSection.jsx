import { useState } from "react";
import { MENU_ITEMS, CATEGORIES } from "../data/data";
import StarRating from "./StarRating";

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filtered = activeCategory === "All" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === activeCategory);
  const addToCart = (id) => setCart((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  return (
    <section id="menu" style={{ background: "#0f0f0f", padding: "100px 6vw", borderTop: "1px solid rgba(255,107,53,0.1)" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#FF6B35", letterSpacing: 3 }}>{"// our menu"}</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 4vw, 52px)", color: "#fff", margin: "12px 0 0" }}>Handpicked for Hackers</h2>
      </div>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setActiveCategory(c)}
            style={{ background: activeCategory === c ? "#FF6B35" : "rgba(255,255,255,0.05)", color: activeCategory === c ? "#fff" : "rgba(255,255,255,0.55)", border: activeCategory === c ? "1.5px solid #FF6B35" : "1.5px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "9px 22px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 28, maxWidth: 1100, margin: "0 auto" }}>
        {filtered.map((item) => (
          <div key={item.id}
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden", transition: "border-color 0.25s, transform 0.25s" }}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = "rgba(255,107,53,0.4)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ height: 140, background: "rgba(255,107,53,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative" }}>
              {item.emoji}
              <span style={{ position: "absolute", top: 12, left: 14, background: item.tagColor, color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100 }}>{item.tag}</span>
            </div>
            <div style={{ padding: "18px 20px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", margin: 0 }}>{item.name}</h3>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#FF6B35" }}>${item.price.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                <StarRating rating={item.rating} />
                <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>{item.rating} ({item.reviews})</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13.5, lineHeight: 1.6, margin: "0 0 18px" }}>{item.desc}</p>
              <button onClick={() => addToCart(item.id)}
                style={{ width: "100%", background: cart.includes(item.id) ? "rgba(255,107,53,0.15)" : "#FF6B35", color: cart.includes(item.id) ? "#FF6B35" : "#fff", border: cart.includes(item.id) ? "1.5px solid #FF6B35" : "none", borderRadius: 8, padding: "12px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                {cart.includes(item.id) ? "✓ Added to Cart" : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MenuSection;