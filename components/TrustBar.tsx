"use client";
import { motion } from "framer-motion";
import { Clock, ShieldCheck, BadgePoundSterling, MapPin } from "lucide-react";

const items = [
  { icon: <Clock size={20} />, title: "24-Hour Callout", sub: "Emergencies covered, day or night" },
  { icon: <ShieldCheck size={20} />, title: "Fully Insured", sub: "Complete peace of mind on every job" },
  { icon: <BadgePoundSterling size={20} />, title: "Free Quotes", sub: "No-obligation, honest pricing" },
  { icon: <MapPin size={20} />, title: "Local to Colchester", sub: "Based in CO4, serving all of Essex" },
];

export function TrustBar() {
  return (
    <section style={{ background: "var(--navy)", color: "#fff" }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem",
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
      }} className="trust-grid">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              padding: "2.25rem 1.75rem",
              borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.1)",
              display: "flex", gap: 14, alignItems: "flex-start",
            }}
            className="trust-cell"
          >
            <div style={{
              width: 42, height: 42, borderRadius: 10, flexShrink: 0,
              background: "rgba(106,163,224,0.15)", color: "#8fc0f5",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{item.icon}</div>
            <div>
              <div style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 3 }}>{item.title}</div>
              <div style={{ fontSize: 13, color: "#a9bdd0", lineHeight: 1.5 }}>{item.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 880px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .trust-cell:nth-child(3) { border-left: none !important; }
        }
        @media (max-width: 480px) {
          .trust-grid { grid-template-columns: 1fr !important; }
          .trust-cell { border-left: none !important; border-top: 1px solid rgba(255,255,255,0.1); }
          .trust-cell:first-child { border-top: none; }
        }
      `}</style>
    </section>
  );
}
