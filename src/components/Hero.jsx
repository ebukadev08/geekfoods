import { useState, useEffect } from "react";

function Hero() {
  const [float, setFloat] = useState(0);

  useEffect(() => {
    let t = 0;
    const id = setInterval(() => { t += 0.04; setFloat(Math.sin(t) * 12); }, 16);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a05 50%, #0f0f0f 100%)",
      display: "flex", alignItems: "center",
      padding: "100px 6vw 60px", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,107,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.04) 1px, transparent 1px)`, backgroundSize: "60px 60px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "20%", right: "8%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 680, position: "relative", zIndex: 2 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,107,53,0.12)", border: "1px solid rgba(255,107,53,0.3)", borderRadius: 100, padding: "6px 16px", marginBottom: 28 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF6B35", display: "inline-block", animation: "pulse 1.5s infinite" }} />
          <span style={{ color: "#FF6B35", fontSize: 13, fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>Now serving geeks in 12+ cities</span>
        </div>

        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(42px, 6vw, 76px)", lineHeight: 1.05, color: "#fff", margin: "0 0 24px" }}>
          Food for the{" "}
          <span style={{ color: "#FF6B35", display: "inline-block", position: "relative" }}>
            Nerdy
            <svg viewBox="0 0 200 14" style={{ position: "absolute", bottom: -6, left: 0, right: 0, width: "100%" }}>
              <path d="M0,7 Q50,0 100,7 Q150,14 200,7" stroke="#FF6B35" strokeWidth="2.5" fill="none" opacity="0.6" />
            </svg>
          </span>{" "}Soul
        </h1>

        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 18, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7, maxWidth: 520, margin: "0 0 40px" }}>
          Pixel-perfect flavours crafted for developers, designers & digital dreamers. No bugs. No downtime. Just seriously good food.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button style={{ background: "#FF6B35", color: "#fff", border: "none", borderRadius: 10, padding: "16px 32px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: "0 4px 24px rgba(255,107,53,0.35)" }}
            onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}>
            Explore Menu 🚀
          </button>
          <button style={{ background: "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "16px 32px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer" }}
            onMouseOver={(e) => (e.currentTarget.style.borderColor = "#FF6B35")}
            onMouseOut={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)")}>
            Watch Story ▶
          </button>
        </div>

        <div style={{ display: "flex", gap: 40, marginTop: 56, flexWrap: "wrap" }}>
          {[["10K+", "Happy Devs"], ["50+", "Menu Items"], ["4.9★", "App Rating"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#FF6B35" }}>{num}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", right: "6vw", top: "50%", transform: `translateY(calc(-50% + ${float}px))`, fontSize: 100, filter: "drop-shadow(0 20px 40px rgba(255,107,53,0.3))", userSelect: "none" }}>
        🍔
      </div>
    </section>
  );
}

export default Hero;