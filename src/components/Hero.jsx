import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1,
        padding: "2rem",
        overflow: "hidden",
      }}
    >
      {/* Floating decorative elements */}
      <motion.div
        style={{
          position: "absolute",
          top: "12%",
          left: "8%",
          width: 80,
          height: 80,
          borderRadius: "50%",
          border: "1px solid rgba(139,92,246,0.2)",
          background: "rgba(139,92,246,0.04)",
        }}
        animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        style={{
          position: "absolute",
          bottom: "18%",
          right: "12%",
          width: 120,
          height: 120,
          borderRadius: "24px",
          border: "1px solid rgba(20,184,166,0.15)",
          background: "rgba(20,184,166,0.03)",
          transform: "rotate(45deg)",
        }}
        animate={{ y: [0, 15, 0], rotate: [45, 90, 45] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{
          position: "absolute",
          top: "30%",
          right: "20%",
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#14b8a6",
          boxShadow: "0 0 20px rgba(20,184,166,0.6)",
        }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Main heading — unconventional layout */}
      <div style={{ textAlign: "center", maxWidth: "900px" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ marginBottom: "0.5rem" }}
        >
          <span
            className="font-space"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.4rem)",
              color: "#94a3b8",
              fontWeight: 400,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Breaking Barriers With
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-space gradient-text"
          style={{
            fontSize: "clamp(3rem, 8vw, 6.5rem)",
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            marginBottom: "0.8rem",
          }}
        >
          Sign Language
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.2rem",
          }}
        >
          <div
            style={{
              height: "2px",
              width: "60px",
              background: "linear-gradient(90deg, transparent, #8b5cf6)",
            }}
          />
          <span
            className="font-space"
            style={{
              fontSize: "clamp(1.8rem, 5vw, 4rem)",
              fontWeight: 700,
              color: "#f1f5f9",
              letterSpacing: "-0.02em",
            }}
          >
            to <span style={{ color: "#14b8a6" }}>Speech</span> &{" "}
            <span style={{ color: "#8b5cf6" }}>Text</span>
          </span>
          <div
            style={{
              height: "2px",
              width: "60px",
              background: "linear-gradient(90deg, #14b8a6, transparent)",
            }}
          />
        </motion.div>
      </div>

      {/* Sub-description */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        style={{
          marginTop: "2rem",
          fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
          color: "#94a3b8",
          textAlign: "center",
          maxWidth: "600px",
          lineHeight: 1.7,
        }}
      >
        Experience real-time sign language recognition powered by cutting-edge
        neural networks. Bridging communication gaps with the power of AI.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        style={{
          display: "flex",
          gap: "1rem",
          marginTop: "2.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <motion.a
          href="#demo"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 40px rgba(139,92,246,0.4)",
          }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "14px 36px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
            color: "#fff",
            fontWeight: 600,
            fontSize: "1rem",
            textDecoration: "none",
            cursor: "pointer",
            border: "none",
            position: "relative",
            overflow: "hidden",
          }}
        >
          Try Live Demo
        </motion.a>

        <motion.a
          href="#how-it-works"
          whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.08)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "14px 36px",
            borderRadius: "14px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#e2e8f0",
            fontWeight: 500,
            fontSize: "1rem",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          How It Works
        </motion.a>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        style={{
          display: "flex",
          gap: "3rem",
          marginTop: "4rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { value: "26+", label: "ASL Letters" },
          { value: "95%", label: "Accuracy" },
          { value: "<200ms", label: "Latency" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div
              className="gradient-text font-space"
              style={{ fontSize: "1.8rem", fontWeight: 700 }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "#64748b",
                marginTop: "4px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} color="#64748b" />
        </motion.div>
      </motion.div>
    </section>
  );
}
