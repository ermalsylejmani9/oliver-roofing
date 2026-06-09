"use client";
import { Phone, MapPin } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How We Work", href: "#process" },
  { label: "Recent Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--navy-deep)", color: "#fff", padding: "3.5rem 1.5rem 2.5rem" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{
          display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2.5rem",
          paddingBottom: "2.5rem", borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}>
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1rem" }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, background: "rgba(106,163,224,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12L12 5l9 7" stroke="#6aa3e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 11v7h14v-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div style={{ lineHeight: 1.15 }}>
                <div className="font-display" style={{ fontSize: 17, fontWeight: 600 }}>Oliver Roofing</div>
                <div style={{ fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "#7e93a8", fontWeight: 600 }}>Services Ltd</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "#a9bdd0", lineHeight: 1.7 }}>
              Colchester&apos;s trusted roofing specialists. Flat roofs, felt &amp; insulated systems,
              re-roofing and repairs — done properly, the first time.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7e93a8", marginBottom: 4 }}>Explore</div>
            {links.map((l) => (
              <a key={l.label} href={l.href} style={{ fontSize: 14.5, color: "#cdd9e6", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#cdd9e6")}
              >{l.label}</a>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7e93a8", marginBottom: 4 }}>Contact</div>
            <a href="tel:07799832981" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "#cdd9e6" }}>
              <Phone size={15} style={{ color: "#6aa3e0" }} /> 07799 832981
            </a>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14.5, color: "#cdd9e6", maxWidth: 240, lineHeight: 1.6 }}>
              <MapPin size={15} style={{ color: "#6aa3e0", flexShrink: 0, marginTop: 3 }} />
              31 Bullfinch Cl, Longridge Park, Colchester CO4 3FQ
            </div>
            <div style={{ fontSize: 14.5, color: "#cdd9e6" }}>Open 24 hours</div>
          </div>
        </div>

        <div style={{
          paddingTop: "1.75rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between",
          gap: "1rem", fontSize: 13, color: "#7e93a8",
        }}>
          <span>© {year} Oliver Roofing Services Ltd. All rights reserved.</span>
          <span>Colchester &amp; Essex · Fully insured</span>
        </div>
      </div>
    </footer>
  );
}
