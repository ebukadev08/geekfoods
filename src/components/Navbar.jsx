import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/data";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.3s",
      background: scrolled ? "rgba(10,10,10,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,107,53,0.15)" : "none",
      padding: "0 2rem", height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 28 }}>🍔</span>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#FF6B35" }}>
          Geek<span style={{ color: "#fff" }}>Foods</span>
        </span>
      </div>

      <ul style={{ display: "flex", gap: 36, listStyle: "none", margin: 0, padding: 0 }} className="nav-links">
        {NAV_LINKS.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500 }}
              onMouseOver={(e) => (e.target.style.color = "#FF6B35")}
              onMouseOut={(e) => (e.target.style.color = "rgba(255,255,255,0.75)")}>{l}</a>
          </li>
        ))}
      </ul>

      <button style={{ background: "#FF6B35", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
        Order Now →
      </button>
    </nav>
  );
}

export default Navbar;