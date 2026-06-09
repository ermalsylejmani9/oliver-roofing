"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Derek Goodley",
    meta: "Garage roof · Fully insulated felt",
    text: "Have had Oliver Roofing Services come over and provide a fully insulated felt roof on my garage. I found him to be professional, hard working, and did the job within time and budget. His work is of a very high standard and I would highly recommend.",
  },
  {
    name: "Charlotte",
    meta: "Flat roof replacement",
    text: "Replaced our flat roof which had been totally bodged when it was done over 15 years ago by the previous owners. Arrived on time, worked continuously in a heat wave, and have done a perfect job! Also left the space tidier than when they started.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" style={{ background: "var(--surface)", padding: "6.5rem 1.5rem", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3.5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: "1.25rem" }}>
            <span style={{ display: "flex", gap: 2 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={20} style={{ fill: "#f5a623", color: "#f5a623" }} />)}
            </span>
            <span className="font-display" style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--ink)" }}>5.0</span>
          </div>
          <h2 className="font-display" style={{
            fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500, letterSpacing: "-0.02em",
            color: "var(--ink)", lineHeight: 1.08, marginBottom: "1rem",
          }}>
            What our customers <span style={{ fontStyle: "italic", color: "var(--navy)" }}>say.</span>
          </h2>
          <p style={{ fontSize: "1.05rem", color: "var(--ink-soft)", lineHeight: 1.7 }}>
            A perfect 5.0 from 100+ five-star reviews — because we treat every roof like it&apos;s our own.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }} className="rev-grid">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18,
                padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1.5rem",
              }}
            >
              <span style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, j) => <Star key={j} size={16} style={{ fill: "#f5a623", color: "#f5a623" }} />)}
              </span>
              <p className="font-display" style={{ fontSize: "1.2rem", fontWeight: 400, lineHeight: 1.55, color: "var(--ink)", fontStyle: "italic", flex: 1 }}>
                &ldquo;{r.text}&rdquo;
              </p>
              <footer style={{ display: "flex", alignItems: "center", gap: 14, borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
                <div style={{
                  width: 46, height: 46, borderRadius: "50%", background: "var(--navy)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 17, fontWeight: 600, fontFamily: "var(--font-display)",
                }}>{r.name[0]}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{r.name}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{r.meta}</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "2.5rem" }}
        >
          <a href="https://www.google.com/search?q=Oliver+Roofing+Services+Ltd+Colchester" target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              color: "#1763bd", fontWeight: 600, fontSize: 15,
            }}>
            Read our reviews on Google →
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 800px) { .rev-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
