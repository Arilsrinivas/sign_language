import { useState } from "react";
import { motion } from "framer-motion";

const GESTURES = [
  {
    word: "Hello",
    emoji: "👋",
    description: "Wave your open hand side to side",
    category: "Greetings",
  },
  {
    word: "Thank You",
    emoji: "🙏",
    description: "Touch chin with flat hand, move forward",
    category: "Common",
  },
  {
    word: "Help",
    emoji: "🆘",
    description: "Place fist on open palm and raise up",
    category: "Emergency",
  },
  {
    word: "Yes",
    emoji: "✅",
    description: "Make a fist and nod it up and down",
    category: "Common",
  },
  {
    word: "No",
    emoji: "❌",
    description: "Snap index and middle finger to thumb",
    category: "Common",
  },
  {
    word: "Please",
    emoji: "🤲",
    description: "Circle open hand on chest clockwise",
    category: "Common",
  },
  {
    word: "Love",
    emoji: "❤️",
    description: "Cross both arms over your chest",
    category: "Emotions",
  },
  {
    word: "Friend",
    emoji: "🤝",
    description: "Hook index fingers together and flip",
    category: "Social",
  },
  {
    word: "Sorry",
    emoji: "😔",
    description: "Make a fist and circle it on chest",
    category: "Emotions",
  },
  {
    word: "Good",
    emoji: "👍",
    description: "Touch chin and move hand forward flat",
    category: "Common",
  },
  {
    word: "Bad",
    emoji: "👎",
    description: "Touch chin and flip hand downward",
    category: "Common",
  },
  {
    word: "Water",
    emoji: "💧",
    description: "W-shape hand taps chin twice",
    category: "Essentials",
  },
];

function GestureCard({ gesture, index }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        perspective: "1000px",
        cursor: "pointer",
        minWidth: "220px",
      }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          transformStyle: "preserve-3d",
          position: "relative",
          height: "260px",
        }}
      >
        {/* Front */}
        <motion.div
          className="glass"
          whileHover={{
            scale: 1.04,
            boxShadow: "0 0 40px rgba(139,92,246,0.2)",
            y: -5,
          }}
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            gap: "0.8rem",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              fontSize: "0.6rem",
              color: "#8b5cf6",
              background: "rgba(139,92,246,0.1)",
              padding: "3px 8px",
              borderRadius: "6px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {gesture.category}
          </span>
          <motion.div
            style={{ fontSize: "3.5rem" }}
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {gesture.emoji}
          </motion.div>
          <div
            className="gradient-text font-space"
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
            }}
          >
            {gesture.word}
          </div>
          <div
            style={{
              fontSize: "0.7rem",
              color: "#64748b",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Click to flip
          </div>
        </motion.div>

        {/* Back */}
        <div
          className="glass"
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            textAlign: "center",
            gap: "1rem",
          }}
        >
          <div
            style={{
              fontSize: "0.7rem",
              color: "#14b8a6",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            How to Sign
          </div>
          <div
            className="font-space"
            style={{
              fontSize: "1.6rem",
              fontWeight: 700,
              color: "#f1f5f9",
            }}
          >
            {gesture.word}
          </div>
          <p
            style={{
              fontSize: "0.9rem",
              color: "#94a3b8",
              lineHeight: 1.6,
            }}
          >
            {gesture.description}
          </p>
          <div
            style={{
              fontSize: "0.65rem",
              color: "#64748b",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Click to flip back
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GestureLibrary() {
  return (
    <section
      id="gestures"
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
              color: "#14b8a6",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Gesture Library
          </span>
          <h2
            className="font-space gradient-text"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            Signs We Recognize
          </h2>
          <p
            style={{
              color: "#94a3b8",
              maxWidth: "500px",
              margin: "1rem auto 0",
              lineHeight: 1.7,
            }}
          >
            Click any card to learn how to perform the sign. Our AI model can
            recognize these gestures in real-time.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {GESTURES.map((g, i) => (
            <GestureCard key={g.word} gesture={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
