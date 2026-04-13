import { motion } from "framer-motion";
import {
  Accessibility,
  Eye,
  Ear,
  MessageCircle,
  MonitorSmartphone,
  Wifi,
} from "lucide-react";

const FEATURES = [
  {
    icon: Accessibility,
    title: "Universal Accessibility",
    description:
      "Designed for everyone — meeting WCAG 2.1 AA standards with high contrast and screen reader support.",
    color: "#8b5cf6",
  },
  {
    icon: Eye,
    title: "Visual Feedback",
    description:
      "Real-time visual indicators ensure deaf users can see exactly what the system is detecting.",
    color: "#14b8a6",
  },
  {
    icon: Ear,
    title: "Speech Synthesis",
    description:
      "Automatic text-to-speech converts recognized signs into natural sounding voice output.",
    color: "#06b6d4",
  },
  {
    icon: MessageCircle,
    title: "Text Display",
    description:
      "Large, clear text output for users who prefer reading over listening to audio.",
    color: "#6366f1",
  },
  {
    icon: MonitorSmartphone,
    title: "Cross-Platform",
    description:
      "Works on desktop, tablet, and mobile — any device with a camera can become an interpreter.",
    color: "#ec4899",
  },
  {
    icon: Wifi,
    title: "Offline Capable",
    description:
      "Core recognition works offline using on-device ML inference — no internet required.",
    color: "#f59e0b",
  },
];

export default function AccessibilitySection() {
  return (
    <section
      id="accessibility"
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
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "#ec4899",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Inclusive Design
          </span>
          <h2
            className="font-space gradient-text-warm"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            Accessibility First
          </h2>
          <p
            style={{
              color: "#94a3b8",
              maxWidth: "500px",
              margin: "1rem auto 0",
              lineHeight: 1.7,
            }}
          >
            Every design decision centers around making communication accessible
            to all, regardless of ability.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 0 30px ${feature.color}20`,
                }}
                className="glass"
                style={{
                  padding: "2rem",
                  cursor: "default",
                  display: "flex",
                  gap: "1.2rem",
                  alignItems: "flex-start",
                }}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    minWidth: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `${feature.color}12`,
                    border: `1px solid ${feature.color}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} color={feature.color} />
                </motion.div>
                <div>
                  <h3
                    className="font-space"
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#f1f5f9",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#94a3b8",
                      lineHeight: 1.6,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
