function Footer() {
  return (
    <footer style={{ background: "#070707", borderTop: "1px solid rgba(255,107,53,0.12)", padding: "60px 6vw 32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 40, marginBottom: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: 22 }}>🍔</span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#FF6B35" }}>Geek<span style={{ color: "#fff" }}>Foods</span></span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>Fuel your builds. One bite at a time.</p>
        </div>
        {[
          { heading: "Company", links: ["About Us", "Careers", "Press", "Blog"] },
          { heading: "Support", links: ["Help Centre", "Track Order", "Returns", "Contact"] },
          { heading: "Legal", links: ["Privacy Policy", "Terms of Use", "Cookie Settings"] },
        ].map((col) => (
          <div key={col.heading}>
            <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16, marginTop: 0 }}>{col.heading}</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {col.links.map((l) => (
                <li key={l}><button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 13.5, cursor: "pointer", padding: 0, font: "inherit" }}
                  onMouseOver={(e) => (e.target.style.color = "#FF6B35")}
                  onMouseOut={(e) => (e.target.style.color = "rgba(255,255,255,0.35)")}>{l}</button></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>© 2026 GeekFoods Inc. All rights reserved.</span>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { name: "Twitter", url: "https://twitter.com" },
            { name: "GitHub", url: "https://github.com" },
            { name: "Discord", url: "https://discord.com" },
            { name: "Instagram", url: "https://instagram.com" },
          ].map((s) => (
            <a key={s.name} href={s.url} style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace", fontSize: 12, textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#FF6B35")}
              onMouseOut={(e) => (e.target.style.color = "rgba(255,255,255,0.25)")}>{s.name}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;