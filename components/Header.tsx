"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Clock } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How We Work", href: "#process" },
  { label: "Recent Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility strip */}
      <div style={{
        background: "#0f2c47", color: "#cdd9e6",
        fontSize: 12.5, letterSpacing: "0.01em",
      }}>
        <div style={{
          maxWidth: 1180, margin: "0 auto", padding: "0.5rem 1.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
        }}>
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Clock size={13} style={{ color: "#6aa3e0" }} /> Available 24 hours · Colchester &amp; surrounding Essex
          </span>
          <span style={{ display: "none", alignItems: "center", gap: 7 }} className="util-right">
            Fully insured · Free no-obligation quotes
          </span>
        </div>
      </div>

      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        transition: "box-shadow 0.3s, background 0.3s",
        background: scrolled ? "rgba(246,244,239,0.9)" : "var(--paper)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: "1px solid var(--line)",
        boxShadow: scrolled ? "0 8px 30px rgba(15,44,71,0.06)" : "none",
      }}>
        <div style={{
          maxWidth: 1180, margin: "0 auto", padding: "0 1.5rem",
          height: 74, display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          {/* Logo */}
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 10, background: "#0f2c47",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
            }}>
              {/* Roofline mark */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 12L12 5l9 7" stroke="#6aa3e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 11v7h14v-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ lineHeight: 1.1 }}>
              <div className="font-display" style={{ fontSize: 17, fontWeight: 600, color: "var(--ink)" }}>Oliver Roofing</div>
              <div style={{ fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-faint)", fontWeight: 600 }}>Services Ltd</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "0.4rem" }} className="desk-nav">
            {links.map((l) => (
              <a key={l.label} href={l.href} style={{
                color: "var(--ink-soft)", fontSize: 14.5, fontWeight: 500,
                padding: "0.5rem 0.9rem", borderRadius: 8, transition: "color 0.2s, background 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--navy)"; e.currentTarget.style.background = "var(--paper-2)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--ink-soft)"; e.currentTarget.style.background = "transparent"; }}
              >{l.label}</a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <a href="tel:07799832981" className="desk-cta" style={{
              display: "flex", alignItems: "center", gap: 9,
              background: "#1763bd", color: "#fff",
              padding: "0.7rem 1.4rem", borderRadius: 10,
              fontWeight: 600, fontSize: 14.5,
              boxShadow: "0 6px 16px rgba(23,99,189,0.25)",
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#114e96"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#1763bd"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={15} /> 07799 832981
            </a>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="mob-btn" style={{
              background: "none", border: "1px solid var(--line)", borderRadius: 9,
              width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--navy)", cursor: "pointer",
            }}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: "hidden", borderTop: "1px solid var(--line)", background: "var(--paper)" }}
            >
              <div style={{ padding: "1rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: 4 }}>
                {links.map((l) => (
                  <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
                    fontSize: 17, color: "var(--ink)", padding: "0.85rem 0", borderBottom: "1px solid var(--line-soft)",
                    fontWeight: 500,
                  }}>{l.label}</a>
                ))}
                <a href="tel:07799832981" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                  background: "#1763bd", color: "#fff", padding: "1rem", borderRadius: 10,
                  fontWeight: 600, fontSize: 16, marginTop: "0.75rem",
                }}>
                  <Phone size={16} /> Call 07799 832981
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <style>{`
        @media (min-width: 1000px) { .mob-btn { display: none !important; } }
        @media (max-width: 999px) { .desk-nav { display: none !important; } }
        @media (max-width: 600px) { .desk-cta { display: none !important; } }
        @media (min-width: 720px) { .util-right { display: flex !important; } }
      `}</style>
    </>
  );
}
