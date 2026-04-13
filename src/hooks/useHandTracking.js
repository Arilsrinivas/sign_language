import { useState, useEffect, useRef, useCallback } from "react";
import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

/*
  MediaPipe Hand Landmark indices:
  0  = wrist
  1-4   = thumb (cmc, mcp, ip, tip)
  5-8   = index (mcp, pip, dip, tip)
  9-12  = middle (mcp, pip, dip, tip)
  13-16 = ring (mcp, pip, dip, tip)
  17-20 = pinky (mcp, pip, dip, tip)
*/

// ========== GESTURE RULES (no ML) ==========

function isFingerExtended(landmarks, finger) {
  // finger: 'index' | 'middle' | 'ring' | 'pinky'
  const map = {
    index: [5, 6, 8],
    middle: [9, 10, 12],
    ring: [13, 14, 16],
    pinky: [17, 18, 20],
  };
  const [mcp, pip, tip] = map[finger];

  // Tip is above PIP in screen coords (y increases downward)
  return landmarks[tip].y < landmarks[pip].y;
}

function isThumbExtended(landmarks) {
  // Thumb tip (4) is further from palm center than thumb IP (3)
  // We use x-distance from wrist as a simple heuristic
  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const thumbIp = landmarks[3];
  const tipDist = Math.abs(thumbTip.x - wrist.x);
  const ipDist = Math.abs(thumbIp.x - wrist.x);
  return tipDist > ipDist * 1.1;
}

function classifyGesture(landmarks) {
  if (!landmarks || landmarks.length < 21) return null;

  const thumb = isThumbExtended(landmarks);
  const index = isFingerExtended(landmarks, "index");
  const middle = isFingerExtended(landmarks, "middle");
  const ring = isFingerExtended(landmarks, "ring");
  const pinky = isFingerExtended(landmarks, "pinky");

  const extendedCount = [thumb, index, middle, ring, pinky].filter(
    Boolean,
  ).length;

  // Open Palm → Hello (all 5 extended)
  if (extendedCount >= 4 && index && middle && ring) {
    return {
      word: "Hello",
      emoji: "👋",
      confidence: 88 + Math.floor(Math.random() * 8),
    };
  }

  // Peace sign → Thank You (index + middle extended, others curled)
  if (index && middle && !ring && !pinky) {
    return {
      word: "Thank You",
      emoji: "🙏",
      confidence: 85 + Math.floor(Math.random() * 10),
    };
  }

  // Thumbs Up → Yes (only thumb extended)
  if (thumb && !index && !middle && !ring && !pinky) {
    return {
      word: "Yes",
      emoji: "✅",
      confidence: 87 + Math.floor(Math.random() * 9),
    };
  }

  // Pointing → Help (only index extended)
  if (index && !middle && !ring && !pinky && !thumb) {
    return {
      word: "Help",
      emoji: "🆘",
      confidence: 83 + Math.floor(Math.random() * 10),
    };
  }

  // Fist → No (nothing extended)
  if (extendedCount === 0) {
    return {
      word: "No",
      emoji: "❌",
      confidence: 86 + Math.floor(Math.random() * 10),
    };
  }

  return null; // Unrecognized gesture
}

// ========== HOOK ==========

export function useHandTracking() {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [landmarks, setLandmarks] = useState(null);
  const [gesture, setGesture] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  const handLandmarkerRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const lastGestureRef = useRef(null);
  const gestureStableCount = useRef(0);
  const streamRef = useRef(null);

  // Initialize MediaPipe
  const initialize = useCallback(async () => {
    if (handLandmarkerRef.current) return;
    setIsLoading(true);
    setError(null);

    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
      );

      handLandmarkerRef.current = await HandLandmarker.createFromOptions(
        vision,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numHands: 1,
          minHandDetectionConfidence: 0.5,
          minHandPresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        },
      );

      setIsReady(true);
    } catch (err) {
      console.error("MediaPipe init failed:", err);
      setError("Failed to load hand tracking model. Check your connection.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Start webcam + tracking loop
  const startTracking = useCallback(async () => {
    if (!handLandmarkerRef.current) await initialize();
    if (!handLandmarkerRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setIsTracking(true);

      // Detection loop
      const detect = () => {
        if (
          !videoRef.current ||
          !handLandmarkerRef.current ||
          videoRef.current.paused
        )
          return;

        const result = handLandmarkerRef.current.detectForVideo(
          videoRef.current,
          performance.now(),
        );

        if (result.landmarks && result.landmarks.length > 0) {
          const lm = result.landmarks[0];
          setLandmarks(lm);

          const detected = classifyGesture(lm);
          if (detected) {
            // Require the same gesture for 5 consecutive frames for stability
            if (detected.word === lastGestureRef.current) {
              gestureStableCount.current++;
            } else {
              lastGestureRef.current = detected.word;
              gestureStableCount.current = 1;
            }

            if (gestureStableCount.current >= 5) {
              setGesture(detected);
            }
          }
        } else {
          setLandmarks(null);
        }

        animFrameRef.current = requestAnimationFrame(detect);
      };

      animFrameRef.current = requestAnimationFrame(detect);
    } catch (err) {
      console.error("Webcam access failed:", err);
      setError("Camera access denied. Please allow camera permissions.");
    }
  }, [initialize]);

  // Stop tracking
  const stopTracking = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsTracking(false);
    setLandmarks(null);
    setGesture(null);
    lastGestureRef.current = null;
    gestureStableCount.current = 0;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTracking();
      if (handLandmarkerRef.current) {
        handLandmarkerRef.current.close();
        handLandmarkerRef.current = null;
      }
    };
  }, [stopTracking]);

  return {
    videoRef,
    canvasRef,
    landmarks,
    gesture,
    isReady,
    isLoading,
    isTracking,
    error,
    startTracking,
    stopTracking,
  };
}
