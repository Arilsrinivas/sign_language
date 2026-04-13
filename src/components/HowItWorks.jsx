import { motion } from "framer-motion";
import { Camera, Cpu, MessageSquare, Volume2 } from "lucide-react";

const STEPS = [
  {
    icon: Camera,
    title: "Capture",
    description:
      "Webcam captures hand gestures at 30 FPS with real-time processing",
    color: "#8b5cf6",
    glow: "rgba(139,92,246,0.3)",
  },
  {
    icon: Cpu,
    title: "Process",
    description: "Neural network analyzes hand landmarks and gesture patterns",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.3)",
  },
  {
    icon: MessageSquare,
    title: "Recognize",
    description:
      "AI model classifies gestures into known sign language vocabulary",
    color: "#14b8a6",
    glow: "rgba(20,184,166,0.3)",
  },
  {
    icon: Volume2,
    title: "Output",
    description:
      "Converts recognized signs to text display and speech synthesis",
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.3)",
  },
];

function StepCard({ step, index }) {
  const Icon = step.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Step number */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3, type: "spring" }}
        style={{
          position: "absolute",
          top: "-16px",
          right: "10px",
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${step.color}, transparent)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.75rem",
          fontWeight: 700,
          color: "#fff",
          fontFamily: "Space Grotesk",
          zIndex: 2,
        }}
      >
        {index + 1}
      </motion.div>

      {/* Card */}
      <motion.div
        className="glass"
        whileHover={{
          scale: 1.05,
          boxShadow: `0 0 40px ${step.glow}`,
          y: -8,
        }}
        transition={{ duration: 0.3 }}
        style={{
          padding: "2rem 1.5rem",
          textAlign: "center",
          width: "100%",
          cursor: "default",
        }}
      >
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
            border: `1px solid ${step.color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1rem",
          }}
        >
          <Icon size={24} color={step.color} />
        </motion.div>

        <h3
          className="font-space"
          style={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#f1f5f9",
            marginBottom: "0.5rem",
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontSize: "0.85rem",
            color: "#94a3b8",
            lineHeight: 1.6,
          }}
        >
          {step.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ========== CONNECTOR LINE ========== */
function ConnectorLine({ index }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
      style={{
        position: "absolute",
        top: "50%",
        left: "100%",
        width: "100%",
        height: "2px",
        background: `linear-gradient(90deg, ${STEPS[index].color}60, ${STEPS[index + 1]?.color || STEPS[index].color}60)`,
        transformOrigin: "left",
        zIndex: 0,
      }}
    >
      {/* Animated dot traveling along the line */}
      <motion.div
        animate={{ x: [0, 100], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
        style={{
          position: "absolute",
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: STEPS[index].color,
          boxShadow: `0 0 10px ${STEPS[index].glow}`,
          top: "-2px",
        }}
      />
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "6rem 2rem",
      }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "#8b5cf6",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Technology
          </span>
          <h2
            className="font-space gradient-text"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            How It Works
          </h2>
          <p
            style={{
              color: "#94a3b8",
              maxWidth: "500px",
              margin: "1rem auto 0",
              lineHeight: 1.7,
            }}
          >
            From gesture to speech in under 200 milliseconds — powered by
            state-of-the-art deep learning.
          </p>
        </motion.div>

        {/* Flow */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "2rem",
            maxWidth: "1100px",
            margin: "0 auto",
            position: "relative",
          }}
        >
          {STEPS.map((step, i) => (
            <div key={step.title} style={{ position: "relative" }}>
              <StepCard step={step} index={i} />
              {i < STEPS.length - 1 && <ConnectorLine index={i} />}
            </div>
          ))}
        </div>

        {/* Architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass"
          style={{
            maxWidth: "800px",
            margin: "4rem auto 0",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "0.7rem",
              color: "#64748b",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            Model Architecture
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.8rem",
              flexWrap: "wrap",
            }}
          >
            {[
              "Input Layer",
              "Conv2D ×3",
              "BatchNorm",
              "MaxPool",
              "Dense 512",
              "Dropout 0.4",
              "Softmax 26",
            ].map((layer, i) => (
              <motion.div
                key={layer}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  scale: 1.08,
                  background: "rgba(139,92,246,0.12)",
                }}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "0.8rem",
                  color: "#c4b5fd",
                  fontFamily: "Space Grotesk",
                  cursor: "default",
                }}
              >
                {layer}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
