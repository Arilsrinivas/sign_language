import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, Camera, CameraOff, Loader2 } from "lucide-react";
import { useHandTracking } from "../hooks/useHandTracking";

/* ========== WAVE VISUALIZATION ========== */
function WaveVisualizer({ isActive }) {
  const bars = 32;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "40px",
        gap: "2px",
        padding: "0 1rem",
      }}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            scaleY: isActive ? [0.3, Math.random() * 0.7 + 0.3, 0.3] : 0.15,
          }}
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.03,
          }}
          style={{
            width: "3px",
            height: "100%",
            borderRadius: "2px",
            background: `linear-gradient(180deg, #14b8a6, #8b5cf6)`,
            transformOrigin: "bottom",
          }}
        />
      ))}
    </div>
  );
}

/* ========== HAND LANDMARK CANVAS OVERLAY ========== */
function HandLandmarkOverlay({ landmarks, width, height }) {
  const canvasRef = useRef(null);

  const CONNECTIONS = [
    // Thumb
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    // Index
    [0, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    // Middle
    [0, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    // Ring
    [0, 13],
    [13, 14],
    [14, 15],
    [15, 16],
    // Pinky
    [0, 17],
    [17, 18],
    [18, 19],
    [19, 20],
    // Palm
    [5, 9],
    [9, 13],
    [13, 17],
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !landmarks) return;

    const ctx = canvas.getContext("2d");
    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    ctx.strokeStyle = "rgba(20, 184, 166, 0.6)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(20, 184, 166, 0.5)";
    ctx.shadowBlur = 6;

    for (const [a, b] of CONNECTIONS) {
      const pa = landmarks[a];
      const pb = landmarks[b];
      ctx.beginPath();
      ctx.moveTo(pa.x * width, pa.y * height);
      ctx.lineTo(pb.x * width, pb.y * height);
      ctx.stroke();
    }

    // Draw joints
    ctx.shadowBlur = 10;
    for (let i = 0; i < landmarks.length; i++) {
      const lm = landmarks[i];
      const isTip = [4, 8, 12, 16, 20].includes(i);
      const radius = isTip ? 5 : 3;

      ctx.beginPath();
      ctx.arc(lm.x * width, lm.y * height, radius, 0, Math.PI * 2);

      if (isTip) {
        ctx.fillStyle = "#8b5cf6";
        ctx.shadowColor = "rgba(139, 92, 246, 0.8)";
      } else {
        ctx.fillStyle = "#14b8a6";
        ctx.shadowColor = "rgba(20, 184, 166, 0.8)";
      }
      ctx.fill();
    }

    ctx.shadowBlur = 0;
  }, [landmarks, width, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 3,
      }}
    />
  );
}

/* ========== MOCK HAND SKELETON (SVG, for demo mode) ========== */
function MockHandSkeleton({ isDetecting }) {
  const joints = useMemo(
    () => [
      { x: 35, y: 65 },
      { x: 30, y: 55 },
      { x: 25, y: 45 },
      { x: 22, y: 38 },
      { x: 38, y: 50 },
      { x: 36, y: 38 },
      { x: 35, y: 28 },
      { x: 34, y: 20 },
      { x: 48, y: 48 },
      { x: 48, y: 35 },
      { x: 48, y: 25 },
      { x: 48, y: 16 },
      { x: 58, y: 50 },
      { x: 60, y: 38 },
      { x: 61, y: 28 },
      { x: 62, y: 22 },
      { x: 66, y: 55 },
      { x: 70, y: 45 },
      { x: 73, y: 38 },
      { x: 75, y: 32 },
      { x: 48, y: 70 },
    ],
    [],
  );

  const connections = [
    [0, 1],
    [1, 2],
    [2, 3],
    [4, 5],
    [5, 6],
    [6, 7],
    [8, 9],
    [9, 10],
    [10, 11],
    [12, 13],
    [13, 14],
    [14, 15],
    [16, 17],
    [17, 18],
    [18, 19],
    [20, 0],
    [20, 4],
    [20, 8],
    [20, 12],
    [20, 16],
  ];

  return (
    <motion.svg
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 3,
      }}
      animate={{ opacity: isDetecting ? [0.4, 0.8, 0.4] : 0.5 }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {connections.map(([a, b], i) => (
        <motion.line
          key={`line-${i}`}
          x1={joints[a].x}
          y1={joints[a].y}
          x2={joints[b].x}
          y2={joints[b].y}
          stroke="#14b8a6"
          strokeWidth="0.5"
          strokeOpacity="0.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: i * 0.05 }}
        />
      ))}
      {joints.map((j, i) => (
        <motion.circle
          key={`joint-${i}`}
          cx={j.x}
          cy={j.y}
          r="1.2"
          fill="#14b8a6"
          initial={{ scale: 0 }}
          animate={{ scale: isDetecting ? [1, 1.5, 1] : 1 }}
          transition={{
            duration: 0.8,
            delay: i * 0.03,
            repeat: isDetecting ? Infinity : 0,
          }}
        />
      ))}
    </motion.svg>
  );
}

/* ========== CONFIDENCE METER ========== */
function ConfidenceMeter({ value }) {
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "6px",
          fontSize: "0.75rem",
          color: "#94a3b8",
        }}
      >
        <span>Confidence</span>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            color: "#14b8a6",
            fontWeight: 600,
            fontFamily: "Space Grotesk",
          }}
        >
          {value}%
        </motion.span>
      </div>
      <div className="liquid-fill" style={{ height: "10px", width: "100%" }}>
        <motion.div
          className="liquid-fill-inner"
          animate={{ height: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}
        >
          <div className="liquid-fill-wave" />
        </motion.div>
      </div>
    </div>
  );
}

/* ========== DETECTION ZONES ========== */
function DetectionZones({ isDetecting }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 2,
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          top: "15%",
          left: "18%",
          width: "64%",
          height: "70%",
          border: "1px solid rgba(20,184,166,0.3)",
          borderRadius: "12px",
        }}
        animate={{
          borderColor: isDetecting
            ? [
                "rgba(20,184,166,0.3)",
                "rgba(20,184,166,0.8)",
                "rgba(20,184,166,0.3)",
              ]
            : "rgba(20,184,166,0.2)",
          boxShadow: isDetecting
            ? [
                "0 0 0px rgba(20,184,166,0)",
                "0 0 20px rgba(20,184,166,0.3)",
                "0 0 0px rgba(20,184,166,0)",
              ]
            : "0 0 0px rgba(20,184,166,0)",
        }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        {["top-left", "top-right", "bottom-left", "bottom-right"].map(
          (corner) => {
            const isTop = corner.includes("top");
            const isLeft = corner.includes("left");
            return (
              <div
                key={corner}
                style={{
                  position: "absolute",
                  [isTop ? "top" : "bottom"]: "-1px",
                  [isLeft ? "left" : "right"]: "-1px",
                  width: "16px",
                  height: "16px",
                  borderColor: "#14b8a6",
                  borderStyle: "solid",
                  borderWidth: `${isTop ? "2px" : "0"} ${!isLeft ? "2px" : "0"} ${!isTop ? "2px" : "0"} ${isLeft ? "2px" : "0"}`,
                  borderRadius: `${isTop && isLeft ? "4px" : "0"} ${isTop && !isLeft ? "4px" : "0"} ${!isTop && !isLeft ? "4px" : "0"} ${!isTop && isLeft ? "4px" : "0"}`,
                }}
              />
            );
          },
        )}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "0.6rem",
            color: "#14b8a6",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            background: "rgba(10,10,26,0.8)",
            padding: "2px 8px",
            borderRadius: "4px",
          }}
        >
          Detection Zone
        </div>
      </motion.div>

      {isDetecting && (
        <motion.div
          style={{
            position: "absolute",
            left: "18%",
            width: "64%",
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #14b8a6, transparent)",
          }}
          initial={{ top: "15%", opacity: 0 }}
          animate={{ top: "85%", opacity: [0, 0.6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </div>
  );
}

/* ========== GESTURE GUIDE ========== */
function GestureGuide() {
  const gestures = [
    { emoji: "✋", label: "Open Palm", sign: "Hello" },
    { emoji: "✌️", label: "Peace", sign: "Thank You" },
    { emoji: "👍", label: "Thumbs Up", sign: "Yes" },
    { emoji: "☝️", label: "Point", sign: "Help" },
    { emoji: "✊", label: "Fist", sign: "No" },
  ];

  return (
    <div className="glass" style={{ padding: "1rem" }}>
      <div
        style={{
          fontSize: "0.7rem",
          color: "#8b5cf6",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "0.6rem",
          fontWeight: 600,
        }}
      >
        Gesture Guide
      </div>
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
        {gestures.map((g) => (
          <div
            key={g.sign}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 8px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              fontSize: "0.7rem",
              color: "#94a3b8",
            }}
          >
            <span style={{ fontSize: "0.9rem" }}>{g.emoji}</span>
            <span>{g.sign}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========== MAIN LIVE DEMO ========== */
export default function LiveDemo({ simulation }) {
  const {
    currentSign: mockSign,
    confidence: mockConfidence,
    isDetecting: mockIsDetecting,
    detectedText: mockDetectedText,
    history: mockHistory,
    isRunning,
    setIsRunning,
  } = simulation;

  const handTracking = useHandTracking();
  const {
    videoRef,
    landmarks,
    gesture: realGesture,
    isLoading,
    isTracking,
    error,
    startTracking,
    stopTracking,
  } = handTracking;

  // Which mode are we in?
  const isLiveMode = isTracking;

  // Merge real vs mock data
  const activeGesture = isLiveMode && realGesture ? realGesture : null;
  const displayEmoji = isLiveMode ? realGesture?.emoji || "🔍" : mockSign.emoji;
  const displayConfidence = isLiveMode
    ? realGesture?.confidence || 0
    : mockConfidence;
  const isActiveDetection = isLiveMode ? !!realGesture : mockIsDetecting;

  // Typing effect for detected text
  const [displayedText, setDisplayedText] = useState("");
  const textRef = useRef("");
  const currentWord = isLiveMode
    ? realGesture?.word || "Scanning..."
    : mockDetectedText;

  useEffect(() => {
    if (!currentWord) return;
    if (textRef.current === currentWord) return;
    textRef.current = currentWord;
    setDisplayedText("");
    let i = 0;
    const interval = setInterval(() => {
      if (i < currentWord.length) {
        setDisplayedText(currentWord.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [currentWord]);

  // Live mode history
  const [liveHistory, setLiveHistory] = useState([]);
  useEffect(() => {
    if (isLiveMode && realGesture) {
      setLiveHistory((prev) => {
        if (prev.length > 0 && prev[0].word === realGesture.word) return prev;
        return [
          {
            word: realGesture.word,
            confidence: realGesture.confidence,
            timestamp: Date.now(),
          },
          ...prev,
        ].slice(0, 20);
      });
    }
  }, [isLiveMode, realGesture]);

  const history = isLiveMode ? liveHistory : mockHistory;

  // Toggle camera
  const handleCameraToggle = async () => {
    if (isTracking) {
      stopTracking();
    } else {
      await startTracking();
    }
  };

  // Webcam container dimensions for canvas overlay
  const webcamContainerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({
    width: 640,
    height: 400,
  });

  useEffect(() => {
    if (!webcamContainerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(webcamContainerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="demo"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "6rem 2rem",
      }}
    >
      <div className="section-container">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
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
            Live Recognition
          </span>
          <h2
            className="font-space gradient-text"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            See It In Action
          </h2>
          <p
            style={{
              color: "#94a3b8",
              maxWidth: "520px",
              margin: "0.8rem auto 0",
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            {isLiveMode
              ? "Your webcam is active! Show one of the gestures below to see real-time recognition."
              : "Enable your camera for live hand tracking, or watch the simulated demo."}
          </p>
        </motion.div>

        {/* Mode toggle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.8rem",
            marginBottom: "2rem",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCameraToggle}
            disabled={isLoading}
            style={{
              padding: "10px 24px",
              borderRadius: "12px",
              background: isTracking
                ? "linear-gradient(135deg, #ef4444, #dc2626)"
                : "linear-gradient(135deg, #14b8a6, #0d9488)",
              border: "none",
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: isLoading ? "wait" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? (
              <>
                <Loader2
                  size={16}
                  style={{ animation: "spin 1s linear infinite" }}
                />{" "}
                Loading Model...
              </>
            ) : isTracking ? (
              <>
                <CameraOff size={16} /> Stop Camera
              </>
            ) : (
              <>
                <Camera size={16} /> Enable Camera
              </>
            )}
          </motion.button>

          {!isLiveMode && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(!isRunning)}
              style={{
                padding: "10px 24px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                fontWeight: 500,
                fontSize: "0.9rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {isRunning ? (
                <>
                  <Pause size={16} /> Pause Demo
                </>
              ) : (
                <>
                  <Play size={16} /> Resume Demo
                </>
              )}
            </motion.button>
          )}
        </div>

        {/* Error message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              padding: "10px 20px",
              borderRadius: "12px",
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.2)",
              color: "#fca5a5",
              fontSize: "0.85rem",
              maxWidth: "500px",
              margin: "0 auto 1.5rem",
            }}
          >
            {error}
          </motion.div>
        )}

        {/* Main demo layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            gap: "2rem",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* Left: Webcam / Mock area */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass holo-border"
            ref={webcamContainerRef}
            style={{
              position: "relative",
              aspectRatio: "16/10",
              overflow: "hidden",
              borderRadius: "20px",
            }}
          >
            {/* Real webcam video (hidden unless tracking) */}
            <video
              ref={videoRef}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "18px",
                transform: "scaleX(-1)", // Mirror
                display: isLiveMode ? "block" : "none",
                zIndex: 1,
              }}
              playsInline
              muted
            />

            {/* Real hand landmark overlay */}
            {isLiveMode && landmarks && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "scaleX(-1)", // Mirror to match video
                  zIndex: 3,
                }}
              >
                <HandLandmarkOverlay
                  landmarks={landmarks}
                  width={containerSize.width}
                  height={containerSize.height}
                />
              </div>
            )}

            {/* Mock background (shown when no webcam) */}
            {!isLiveMode && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, #0f0f2e 0%, #1a1a3e 50%, #0d0d2b 100%)",
                  borderRadius: "18px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "radial-gradient(circle, rgba(139,92,246,0.05) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    opacity: 0.5,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "45%",
                    height: "75%",
                    borderRadius: "20px",
                    background:
                      "radial-gradient(ellipse, rgba(139,92,246,0.08), transparent 70%)",
                  }}
                />
              </div>
            )}

            {/* Mock skeleton (only in demo mode) */}
            {!isLiveMode && <MockHandSkeleton isDetecting={mockIsDetecting} />}

            {/* Detection zones */}
            <DetectionZones isDetecting={isActiveDetection} />

            {/* Top bar */}
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                right: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                zIndex: 4,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(0,0,0,0.6)",
                  borderRadius: "8px",
                  padding: "4px 10px",
                  fontSize: "0.7rem",
                  color: "#94a3b8",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: isLiveMode
                      ? "#22c55e"
                      : isRunning
                        ? "#f59e0b"
                        : "#ef4444",
                    boxShadow: `0 0 8px ${isLiveMode ? "rgba(34,197,94,0.5)" : isRunning ? "rgba(245,158,11,0.5)" : "rgba(239,68,68,0.5)"}`,
                  }}
                />
                {isLiveMode
                  ? "LIVE CAMERA"
                  : isRunning
                    ? "DEMO MODE"
                    : "PAUSED"}
              </div>
              <div
                style={{
                  background: "rgba(0,0,0,0.6)",
                  borderRadius: "8px",
                  padding: "4px 10px",
                  fontSize: "0.65rem",
                  color: "#64748b",
                  fontFamily: "Space Grotesk",
                }}
              >
                {isLiveMode ? "640×480 • MediaPipe" : "30 FPS • 1280×720"}
              </div>
            </div>

            {/* Detection pulse */}
            <AnimatePresence>
              {isActiveDetection && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    border: "2px solid rgba(20,184,166,0.4)",
                    borderRadius: "18px",
                    pointerEvents: "none",
                    zIndex: 5,
                  }}
                />
              )}
            </AnimatePresence>

            {/* Loading overlay */}
            {isLoading && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(10,10,26,0.85)",
                  borderRadius: "18px",
                  zIndex: 10,
                  gap: "1rem",
                }}
              >
                <Loader2
                  size={32}
                  color="#14b8a6"
                  style={{ animation: "spin 1s linear infinite" }}
                />
                <span style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                  Loading hand tracking model...
                </span>
              </div>
            )}
          </motion.div>

          {/* Right: Results panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {/* Detected Sign */}
            <div
              className="glass"
              style={{ padding: "1.5rem", textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "#64748b",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.8rem",
                }}
              >
                Detected Sign
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentWord}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "0.3rem" }}>
                    {displayEmoji}
                  </div>
                  <div
                    className="gradient-text font-space"
                    style={{
                      fontSize: "2rem",
                      fontWeight: 700,
                    }}
                  >
                    {displayedText}
                    <span className="typing-cursor" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Confidence */}
            <div className="glass" style={{ padding: "1.2rem" }}>
              <ConfidenceMeter value={displayConfidence} />
            </div>

            {/* Gesture guide (in live mode) */}
            {isLiveMode && <GestureGuide />}

            {/* Speech synthesis wave */}
            <div className="glass" style={{ padding: "1rem" }}>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "#64748b",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Volume2 size={12} /> Speech Output
              </div>
              <WaveVisualizer isActive={isActiveDetection} />
            </div>

            {/* Text output */}
            <div
              className="glass"
              style={{ padding: "1.2rem", flex: 1, minHeight: 0 }}
            >
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "#64748b",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.8rem",
                }}
              >
                Recognition Log
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  maxHeight: "120px",
                  overflowY: "auto",
                  fontSize: "0.85rem",
                }}
              >
                {history.length === 0 && isLiveMode && (
                  <div
                    style={{
                      color: "#475569",
                      fontSize: "0.8rem",
                      textAlign: "center",
                      padding: "1rem 0",
                    }}
                  >
                    Show a gesture to start detecting...
                  </div>
                )}
                {history.slice(0, 8).map((item, i) => (
                  <motion.div
                    key={`${item.timestamp}-${item.word}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      background:
                        i === 0 ? "rgba(20,184,166,0.08)" : "transparent",
                      borderLeft:
                        i === 0 ? "2px solid #14b8a6" : "2px solid transparent",
                    }}
                  >
                    <span style={{ color: i === 0 ? "#f1f5f9" : "#64748b" }}>
                      {item.word}
                    </span>
                    <span
                      style={{
                        color: "#14b8a6",
                        fontFamily: "Space Grotesk",
                        fontSize: "0.75rem",
                      }}
                    >
                      {item.confidence}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Spinning animation keyframe for loader */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
