"use client";
import { motion } from "framer-motion";
import { Layers, Home, Hammer, Wrench, Warehouse, Droplets, ArrowUpRight } from "lucide-react";

const services = [
  { icon: <Layers size={22} />, title: "Flat Roofs", body: "Specialist flat roof replacement and installation using modern, long-life systems built to outlast the bodge-jobs.", featured: true },
  { icon: <Home size={22} />, title: "Felt & Insulated Roofs", body: "Fully insulated felt roofing for garages, extensions and outbuildings — warmer, drier, and weather-tight." },
  { icon: <Hammer size={22} />, title: "Re-Roofing", body: "Complete tear-off and re-roof for tired or failing roofs. Done once, done right, with minimal disruption." },
  { icon: <Wrench size={22} />, title: "Roof Repairs", body: "Leaks, slipped tiles, storm damage — fast, reliable repairs before a small problem becomes a big one." },
  { icon: <Warehouse size={22} />, title: "Garage Roofs", body: "Hard-wearing garage and outbuilding roofs that stop the drips and stand up to British weather." },
  { icon: <Droplets size={22} />, title: "Guttering & Leadwork", body: "Guttering, fascias, flashing and leadwork finished to a high standard so water goes where it should." },
];

export function Services() {
  return (
    <section id="services" style={{ background: "var(--paper)", padding: "6.5rem 1.5rem" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3.5rem" }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#1763bd" }}>
            What We Do
          </span>
          <h2 className="font-display" style={{
            fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500, letterSpacing: "-0.02em",
            color: "var(--ink)", lineHeight: 1.08, margin: "1rem 0 1rem",
          }}>
            Every kind of roof, <span style={{ fontStyle: "italic", color: "var(--navy)" }}>covered.</span>
          </h2>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", lineHeight: 1.7 }}>
            From a single repair to a full re-roof, we bring the same care and craftsmanship to every job across Colchester and Essex.
          </p>
        </motion.div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem",
        }} className="svc-grid">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: s.featured ? "var(--navy)" : "var(--surface)",
                color: s.featured ? "#fff" : "var(--ink)",
                border: s.featured ? "1px solid var(--navy)" : "1px solid var(--line)",
                borderRadius: 18, padding: "2.25rem",
                position: "relative", cursor: "default",
                transition: "transform 0.25s, box-shadow 0.25s",
                boxShadow: "0 1px 2px rgba(15,44,71,0.04)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px -16px rgba(15,44,71,0.22)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 2px rgba(15,44,71,0.04)"; }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 13, marginBottom: "1.5rem",
                background: s.featured ? "rgba(106,163,224,0.18)" : "var(--accent-soft)",
                color: s.featured ? "#8fc0f5" : "#1763bd",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{s.icon}</div>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <h3 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.6rem" }}>{s.title}</h3>
                <ArrowUpRight size={18} style={{ color: s.featured ? "#6aa3e0" : "var(--ink-faint)", flexShrink: 0, marginTop: 4 }} />
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: s.featured ? "#bcd0e4" : "var(--ink-soft)" }}>{s.body}</p>
              {s.featured && (
                <span style={{
                  display: "inline-block", marginTop: "1.25rem", fontSize: 11, fontWeight: 700,
                  letterSpacing: "0.12em", textTransform: "uppercase", color: "#8fc0f5",
                }}>Our Speciality</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .svc-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 580px) { .svc-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
