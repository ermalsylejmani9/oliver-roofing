"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { images } from "@/lib/images";

export function Showcase() {
  return (
    <section id="work" style={{ background: "var(--paper)", padding: "6.5rem 1.5rem" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 620, marginBottom: "3.5rem" }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#1763bd" }}>
            Recent Work
          </span>
          <h2 className="font-display" style={{
            fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500, letterSpacing: "-0.02em",
            color: "var(--ink)", lineHeight: 1.08, marginTop: "1rem",
          }}>
            Roofs the neighbours <span style={{ fontStyle: "italic", color: "var(--navy)" }}>notice.</span>
          </h2>
        </motion.div>

        {/* Feature row */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }} className="show-feature">
          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: "relative", borderRadius: 18, overflow: "hidden", aspectRatio: "16 / 11", border: "1px solid var(--line)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.house1} alt="Completed re-roof on a detached home in Colchester" loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <figcaption style={{
              position: "absolute", left: 18, bottom: 18,
              background: "rgba(255,255,255,0.95)", borderRadius: 10, padding: "0.6rem 1rem",
              fontSize: 13, fontWeight: 600, color: "var(--navy)",
              boxShadow: "0 6px 16px rgba(15,44,71,0.12)",
            }}>Full re-roof · Detached home, CO4</figcaption>
          </motion.figure>

          {/* Transformation callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              background: "var(--navy)", color: "#fff", borderRadius: 18, padding: "2.5rem",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
            }}
          >
            <Quote size={30} style={{ color: "#6aa3e0" }} />
            <div>
              <p className="font-display" style={{ fontSize: "1.45rem", fontWeight: 500, lineHeight: 1.4, fontStyle: "italic", margin: "1.25rem 0 1.5rem" }}>
                &ldquo;Replaced our flat roof which had been totally bodged 15 years ago. A perfect job — and they left the space tidier than when they started.&rdquo;
              </p>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Charlotte</div>
              <div style={{ fontSize: 13, color: "#a9bdd0" }}>Flat roof replacement · Colchester</div>
            </div>
          </motion.div>
        </div>

        {/* Secondary row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }} className="show-secondary">
          {[
            { img: images.house2, cap: "New felt garage roof · Longridge Park" },
            { img: images.house3, cap: "Insulated roof system · Essex" },
          ].map((item, i) => (
            <motion.figure
              key={item.cap}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              style={{ position: "relative", borderRadius: 18, overflow: "hidden", aspectRatio: "16 / 10", border: "1px solid var(--line)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.img} alt={item.cap} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <figcaption style={{
                position: "absolute", left: 16, bottom: 16,
                background: "rgba(255,255,255,0.95)", borderRadius: 10, padding: "0.55rem 0.9rem",
                fontSize: 12.5, fontWeight: 600, color: "var(--navy)",
                boxShadow: "0 6px 16px rgba(15,44,71,0.12)",
              }}>{item.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .show-feature { grid-template-columns: 1fr !important; }
          .show-secondary { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
