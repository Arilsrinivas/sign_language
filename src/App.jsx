import "./index.css";
import { useSignSimulation } from "./hooks/useSignSimulation";
import ThreeCanvas from "./components/ThreeCanvas";
import Hero from "./components/Hero";
import LiveDemo from "./components/LiveDemo";
import HowItWorks from "./components/HowItWorks";
import GestureLibrary from "./components/GestureLibrary";
import StatsDashboard from "./components/StatsDashboard";
import AccessibilitySection from "./components/AccessibilitySection";
import CustomCursor from "./components/CustomCursor";
import { Navbar, Footer } from "./components/Layout";

export default function App() {
  const simulation = useSignSimulation();

  return (
    <>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
        <div className="aurora-blob aurora-blob-4" />
      </div>

      {/* Dot matrix overlay */}
      <div className="dot-matrix" />

      {/* 3D Background Canvas */}
      <ThreeCanvas showHand={true} />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main style={{ position: "relative", zIndex: 1, cursor: "none" }}>
        <Hero />
        <LiveDemo simulation={simulation} />
        <HowItWorks />
        <GestureLibrary />
        <StatsDashboard />
        <AccessibilitySection />
      </main>

      <Footer />
    </>
  );
}
