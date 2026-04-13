import { useState, useEffect, useCallback, useRef } from "react";

const SIGNS = [
  { word: "Hello", emoji: "👋", description: "Open hand wave gesture" },
  {
    word: "Thank You",
    emoji: "🙏",
    description: "Flat hand from chin moving forward",
  },
  { word: "Help", emoji: "🆘", description: "Fist on open palm, both raised" },
  { word: "Yes", emoji: "✅", description: "Fist nodding up and down" },
  {
    word: "No",
    emoji: "❌",
    description: "Index and middle finger snap to thumb",
  },
  { word: "Please", emoji: "🤲", description: "Open hand circles on chest" },
  { word: "Love", emoji: "❤️", description: "Arms crossed over chest" },
  { word: "Friend", emoji: "🤝", description: "Interlocked index fingers" },
];

const generateConfidence = () => Math.floor(Math.random() * 12) + 85; // 85-96%

export function useSignSimulation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confidence, setConfidence] = useState(92);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedText, setDetectedText] = useState("");
  const [history, setHistory] = useState([]);
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef(null);

  const currentSign = SIGNS[currentIndex];

  const advanceSign = useCallback(() => {
    setIsDetecting(true);

    setTimeout(() => {
      const nextIndex = (currentIndex + 1) % SIGNS.length;
      const newConfidence = generateConfidence();
      const sign = SIGNS[nextIndex];

      setCurrentIndex(nextIndex);
      setConfidence(newConfidence);
      setDetectedText(sign.word);
      setHistory((prev) =>
        [
          { word: sign.word, confidence: newConfidence, timestamp: Date.now() },
          ...prev,
        ].slice(0, 20),
      );

      setTimeout(() => setIsDetecting(false), 600);
    }, 800);
  }, [currentIndex]);

  useEffect(() => {
    if (!isRunning) return;
    timerRef.current = setInterval(advanceSign, 3500);
    return () => clearInterval(timerRef.current);
  }, [advanceSign, isRunning]);

  // Initialize first detection
  useEffect(() => {
    setDetectedText(SIGNS[0].word);
    setHistory([
      { word: SIGNS[0].word, confidence: 92, timestamp: Date.now() },
    ]);
  }, []);

  return {
    currentSign,
    confidence,
    isDetecting,
    detectedText,
    history,
    isRunning,
    setIsRunning,
    signs: SIGNS,
    totalDetections: history.length,
  };
}
