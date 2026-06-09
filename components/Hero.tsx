"use client";
import { motion } from "framer-motion";
import { Phone, Star, ShieldCheck, ArrowRight } from "lucide-react";
import { images } from "@/lib/images";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section style={{ background: "var(--paper)", position: "relative", overflow: "hidden" }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto", padding: "4.5rem 1.5rem 5rem",
        display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "4rem", alignItems: "center",
      }} className="hero-grid">

        {/* Left: copy */}
        <div>
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show"
            style={{
              display: "inline-flex", alignItems: "center", gap: 9,
              background: "var(--surface)", border: "1px solid var(--line)",
              borderRadius: 999, padding: "0.4rem 0.9rem 0.4rem 0.5rem", marginBottom: "1.75rem",
              boxShadow: "0 2px 10px rgba(15,44,71,0.04)",
            }}>
            <span style={{ display: "flex", gap: 1 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={14} style={{ fill: "#f5a623", color: "#f5a623" }} />)}
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>Rated 5.0 by 100+ Colchester homeowners</span>
          </motion.div>

          <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
            className="font-display"
            style={{
              fontSize: "clamp(2.7rem, 5.2vw, 4.6rem)", fontWeight: 500,
              lineHeight: 1.04, letterSpacing: "-0.02em", color: "var(--ink)", marginBottom: "1.5rem",
            }}>
            Roofs done properly,<br />
            <span style={{ fontStyle: "italic", color: "var(--navy)" }}>the first time.</span>
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show"
            style={{ fontSize: "1.12rem", color: "var(--ink-soft)", lineHeight: 1.7, maxWidth: 480, marginBottom: "2.25rem" }}>
            Colchester&apos;s trusted roofing specialists for flat roofs, felt &amp; insulated
            systems, re-roofing and repairs. On time, on budget, and tidied up after —
            every single job.
          </motion.p>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            <a href="tel:07799832981" style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#1763bd", color: "#fff", padding: "1rem 1.9rem", borderRadius: 12,
              fontWeight: 600, fontSize: 16, boxShadow: "0 10px 24px rgba(23,99,189,0.28)",
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#114e96"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#1763bd"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={17} /> Get a Free Quote
            </a>
            <a href="#work" style={{
              display: "flex", alignItems: "center", gap: 9,
              background: "var(--surface)", color: "var(--navy)", padding: "1rem 1.6rem", borderRadius: 12,
              fontWeight: 600, fontSize: 16, border: "1px solid var(--line)",
              transition: "border-color 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#1763bd"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              See Recent Work <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "flex", alignItems: "center", gap: "1.75rem", flexWrap: "wrap" }}>
            {[
              { icon: <ShieldCheck size={17} />, label: "Fully insured" },
              { icon: <Star size={17} />, label: "5.0 star rated" },
              { icon: <Phone size={17} />, label: "24-hour callout" },
            ].map((t) => (
              <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 9, color: "var(--ink-soft)", fontSize: 14, fontWeight: 500 }}>
                <span style={{ color: "#1763bd" }}>{t.icon}</span>{t.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: image with floating cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative" }}
          className="hero-visual"
        >
          <div style={{
            position: "relative", borderRadius: 20, overflow: "hidden",
            aspectRatio: "4 / 5", boxShadow: "0 30px 60px -20px rgba(15,44,71,0.35)",
            border: "1px solid var(--line)",
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.roofer} alt="Oliver Roofing specialist re-felting a residential roof in Colchester"
              fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,44,71,0.35), transparent 45%)" }} />
          </div>

          {/* Floating rating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            style={{
              position: "absolute", bottom: -22, left: -22,
              background: "var(--surface)", borderRadius: 16, padding: "1.1rem 1.3rem",
              boxShadow: "0 18px 40px -12px rgba(15,44,71,0.3)", border: "1px solid var(--line)",
              display: "flex", alignItems: "center", gap: 14,
            }}
            className="float-card"
          >
            <div className="font-display" style={{ fontSize: "2.6rem", fontWeight: 600, color: "var(--navy)", lineHeight: 1 }}>5.0</div>
            <div>
              <div style={{ display: "flex", gap: 1, marginBottom: 3 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={13} style={{ fill: "#f5a623", color: "#f5a623" }} />)}
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)", fontWeight: 500 }}>100+ five-star reviews</div>
            </div>
          </motion.div>

          {/* Floating badge top-right */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            style={{
              position: "absolute", top: 18, right: -16,
              background: "#0f2c47", color: "#fff", borderRadius: 12, padding: "0.7rem 1rem",
              boxShadow: "0 14px 30px -10px rgba(15,44,71,0.5)",
              display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 600,
            }}
            className="float-badge"
          >
            <ShieldCheck size={16} style={{ color: "#6aa3e0" }} /> Fully Insured
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3.5rem !important; }
          .hero-visual { max-width: 460px; }
        }
      `}</style>
    </section>
  );
}
