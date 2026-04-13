import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";

/* ========== NAVIGATION ========== */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Demo", href: "#demo" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Gestures", href: "#gestures" },
    { label: "Stats", href: "#stats" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 15,
        left: "50%",
        width: "90%",
        maxWidth: "1200px",
        zIndex: 100,
        padding: "0.8rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: "16px",
        background: scrolled
          ? "rgba(10, 10, 26, 0.85)"
          : "rgba(10, 10, 26, 0.4)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: scrolled
          ? "0 8px 32px rgba(0, 0, 0, 0.3)"
          : "0 4px 20px rgba(0, 0, 0, 0.15)",
        transition: "background 0.3s, border 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #8b5cf6, #14b8a6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.2rem",
          }}
        >
          🤟
        </div>
        <span
          className="font-space"
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#f1f5f9",
          }}
        >
          Sign<span style={{ color: "#14b8a6" }}>AI</span>
        </span>
      </motion.div>

      {/* Links */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
        }}
      >
        {links.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            whileHover={{
              color: "#14b8a6",
              background: "rgba(255,255,255,0.05)",
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              color: "#94a3b8",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            {link.label}
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.a
        href="#demo"
        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139,92,246,0.3)" }}
        whileTap={{ scale: 0.95 }}
        style={{
          padding: "8px 20px",
          borderRadius: "10px",
          background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
          color: "#fff",
          textDecoration: "none",
          fontSize: "0.85rem",
          fontWeight: 600,
        }}
      >
        Try Demo
      </motion.a>
    </motion.nav>
  );
}

/* ========== FOOTER ========== */
export function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        padding: "4rem 2rem 2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        className="section-container"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2rem",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #8b5cf6, #14b8a6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.4rem",
            }}
          >
            🤟
          </div>
          <span
            className="font-space"
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
            }}
          >
            Sign<span style={{ color: "#14b8a6" }}>AI</span>
          </span>
        </div>

        <p
          style={{
            fontSize: "0.9rem",
            color: "#64748b",
            textAlign: "center",
            maxWidth: "500px",
            lineHeight: 1.7,
          }}
        >
          Breaking communication barriers through AI-powered sign language
          recognition. Making the world more accessible, one gesture at a time.
        </p>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            "Documentation",
            "API Reference",
            "Research Paper",
            "Community",
          ].map((link) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ color: "#14b8a6" }}
              style={{
                color: "#64748b",
                textDecoration: "none",
                fontSize: "0.85rem",
              }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            maxWidth: "600px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "600px",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "#475569",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            Made with <Heart size={12} color="#ec4899" fill="#ec4899" /> for
            accessibility
          </span>
          <span style={{ fontSize: "0.75rem", color: "#475569" }}>
            © 2026 SignAI Demo — Not a production product
          </span>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(139,92,246,0.3)" }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
          border: "none",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
        }}
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
