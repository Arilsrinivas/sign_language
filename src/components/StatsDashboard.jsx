import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BarChart3, Target, Zap, Users, Globe, Award } from "lucide-react";

/* ========== ANIMATED COUNTER ========== */
function AnimatedCounter({ end, duration = 2, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = 0;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
            setCount(Math.floor(eased * (end - start) + start));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="font-space">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ========== MINI CHART ========== */
function MiniChart({ data, color }) {
  const max = Math.max(...data);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "3px",
        height: "40px",
        marginTop: "0.8rem",
      }}
    >
      {data.map((val, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          style={{
            flex: 1,
            height: `${(val / max) * 100}%`,
            background: `linear-gradient(180deg, ${color}, ${color}40)`,
            borderRadius: "2px",
            transformOrigin: "bottom",
            minHeight: "4px",
          }}
        />
      ))}
    </div>
  );
}

const STATS = [
  {
    icon: Target,
    label: "Recognition Accuracy",
    value: 95,
    suffix: "%",
    color: "#14b8a6",
    chart: [65, 72, 78, 82, 88, 91, 93, 95],
  },
  {
    icon: Zap,
    label: "Avg Latency",
    value: 187,
    suffix: "ms",
    prefix: "",
    color: "#8b5cf6",
    chart: [350, 300, 280, 240, 210, 200, 195, 187],
  },
  {
    icon: BarChart3,
    label: "Signs Recognized",
    value: 26,
    suffix: "+",
    color: "#6366f1",
    chart: [5, 8, 12, 15, 18, 21, 24, 26],
  },
  {
    icon: Users,
    label: "Users Helped",
    value: 12400,
    suffix: "+",
    color: "#06b6d4",
    chart: [1200, 2800, 4500, 6200, 7800, 9100, 10800, 12400],
  },
  {
    icon: Globe,
    label: "Languages",
    value: 3,
    suffix: "",
    color: "#ec4899",
    chart: [1, 1, 1, 2, 2, 2, 3, 3],
  },
  {
    icon: Award,
    label: "Model Versions",
    value: 7,
    suffix: "",
    color: "#f59e0b",
    chart: [1, 2, 3, 3, 4, 5, 6, 7],
  },
];

export default function StatsDashboard() {
  return (
    <section
      id="stats"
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
            Impact
          </span>
          <h2
            className="font-space gradient-text"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              marginTop: "0.5rem",
            }}
          >
            By The Numbers
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 0 30px ${stat.color}20`,
                  y: -4,
                }}
                className="glass"
                style={{ padding: "1.5rem", cursor: "default" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "0.8rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: `${stat.color}15`,
                      border: `1px solid ${stat.color}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={18} color={stat.color} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: "#94a3b8",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    color: stat.color,
                  }}
                >
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix || ""}
                  />
                </div>

                <MiniChart data={stat.chart} color={stat.color} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
