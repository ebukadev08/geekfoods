import { TESTIMONIALS } from "../data/data";

function TestimonialsSection() {
  return (
    <section style={{ background: "#0a0a0a", padding: "100px 6vw", borderTop: "1px solid rgba(255,107,53,0.1)" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#FF6B35", letterSpacing: 3 }}>{"// reviews.log"}</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(28px, 3.5vw, 44px)", color: "#fff", margin: "12px 0 0" }}>From Our Community</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24, maxWidth: 960, margin: "0 auto" }}>
        {TESTIMONIALS.map((t) => (
          <div key={t.name} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px 26px" }}>
            <div style={{ fontSize: 36, color: "rgba(255,107,53,0.25)", marginBottom: 16 }}>"</div>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, lineHeight: 1.7, margin: "0 0 24px" }}>{t.text}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 14 }}>{t.avatar}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>{t.name}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;