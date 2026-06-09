"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, ShieldCheck } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" style={{ background: "var(--navy)", color: "#fff", padding: "6.5rem 1.5rem" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="contact-grid">

          {/* Left: CTA copy + details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6aa3e0" }}>
              Get In Touch
            </span>
            <h2 className="font-display" style={{
              fontSize: "clamp(2.1rem, 4.2vw, 3.4rem)", fontWeight: 500, letterSpacing: "-0.02em",
              lineHeight: 1.06, margin: "1rem 0 1.25rem",
            }}>
              Get a free quote<br /><span style={{ fontStyle: "italic", color: "#9ec5ee" }}>today.</span>
            </h2>
            <p style={{ fontSize: "1.08rem", color: "#bcd0e4", lineHeight: 1.7, maxWidth: 440, marginBottom: "2.5rem" }}>
              Tell us about your roof and we&apos;ll arrange a free, no-obligation survey and quote.
              Available 24 hours for emergencies.
            </p>

            <a href="tel:07799832981" style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              background: "#1763bd", color: "#fff", padding: "1.15rem 2.1rem", borderRadius: 13,
              fontWeight: 600, fontSize: 18, marginBottom: "2.75rem",
              boxShadow: "0 14px 32px rgba(23,99,189,0.4)",
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#2b7ad6"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#1763bd"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={20} /> 07799 832981
            </a>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                { icon: <MapPin size={18} />, label: "31 Bullfinch Cl, Longridge Park, Colchester CO4 3FQ" },
                { icon: <Clock size={18} />, label: "Open 24 hours — emergency callouts welcome" },
                { icon: <ShieldCheck size={18} />, label: "Fully insured · Free quotes · 5.0 star rated" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, color: "#d4dfeb", fontSize: 14.5 }}>
                  <span style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: "rgba(106,163,224,0.15)", color: "#8fc0f5",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", minHeight: 440, boxShadow: "0 30px 60px -25px rgba(0,0,0,0.5)" }}
          >
            <iframe
              title="Oliver Roofing Services location — Colchester CO4 3FQ"
              src="https://www.google.com/maps?q=Bullfinch+Close+Longridge+Park+Colchester+CO4+3FQ&output=embed"
              width="100%" height="100%"
              style={{ border: 0, minHeight: 440 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) { .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }
      `}</style>
    </section>
  );
}
