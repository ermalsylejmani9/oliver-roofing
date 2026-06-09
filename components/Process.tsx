"use client";
import { motion } from "framer-motion";
import { ClipboardCheck, FileText, Hammer, Sparkles } from "lucide-react";

const steps = [
  { n: "01", icon: <ClipboardCheck size={20} />, title: "Free Survey", body: "We come out, inspect the roof properly, and talk you through exactly what needs doing — no jargon, no pressure." },
  { n: "02", icon: <FileText size={20} />, title: "Honest Quote", body: "A clear, fixed, written quote. The price we agree is the price you pay — no surprises halfway through." },
  { n: "03", icon: <Hammer size={20} />, title: "Expert Work", body: "Our team arrives on time and works continuously until the job is finished to a high standard. Built to last." },
  { n: "04", icon: <Sparkles size={20} />, title: "Spotless Finish", body: "We clear away every offcut and leave your property tidier than we found it. The job isn't done until it's clean." },
];

export function Process() {
  return (
    <section id="process" style={{ background: "var(--surface)", padding: "6.5rem 1.5rem", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem", marginBottom: "3.5rem" }}
        >
          <div style={{ maxWidth: 560 }}>
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#1763bd" }}>
              How We Work
            </span>
            <h2 className="font-display" style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500, letterSpacing: "-0.02em",
              color: "var(--ink)", lineHeight: 1.08, marginTop: "1rem",
            }}>
              Straightforward from <span style={{ fontStyle: "italic", color: "var(--navy)" }}>start to finish.</span>
            </h2>
          </div>
          <p style={{ maxWidth: 340, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.7 }}>
            No deposits chased, no jobs abandoned. Just a clear process our customers actually rave about.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }} className="proc-grid">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ padding: "0 1.75rem", position: "relative" }}
              className="proc-cell"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="proc-line" style={{
                  position: "absolute", top: 26, left: "calc(50% + 30px)", right: "calc(-50% + 30px)",
                  height: 2, background: "var(--line)",
                }} />
              )}
              <div style={{
                width: 54, height: 54, borderRadius: 14, marginBottom: "1.5rem",
                background: "#1763bd", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", zIndex: 1,
                boxShadow: "0 8px 20px rgba(23,99,189,0.25)",
              }}>{step.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-faint)", letterSpacing: "0.1em", marginBottom: 6 }}>STEP {step.n}</div>
              <h3 className="font-display" style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--ink)", marginBottom: "0.6rem" }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.65 }}>{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .proc-grid { grid-template-columns: 1fr 1fr !important; gap: 2.5rem 0 !important; }
          .proc-line { display: none; }
        }
        @media (max-width: 520px) {
          .proc-grid { grid-template-columns: 1fr !important; }
          .proc-cell { padding-left: 0 !important; padding-right: 0 !important; }
        }
      `}</style>
    </section>
  );
}
