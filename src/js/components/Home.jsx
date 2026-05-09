import { useState, useEffect, useRef } from "react";
import "../../styles/index.css";

const BASE_COLORS = ["red", "yellow", "green"];
const COUNTDOWN_SECONDS = 10;

const COLOR_MAP = {
  red: { on: "#FF3B30", off: "#3A1C1A", glow: "0 0 40px #FF3B30, 0 0 80px #FF3B3066" },
  yellow: { on: "#FFD60A", off: "#3A351A", glow: "0 0 40px #FFD60A, 0 0 80px #FFD60A66" },
  green: { on: "#30D158", off: "#1A3A20", glow: "0 0 40px #30D158, 0 0 80px #30D15866" },
  purple: { on: "#BF5AF2", off: "#2A1A3A", glow: "0 0 40px #BF5AF2, 0 0 80px #BF5AF266" },
};

function TrafficLight() {
  const [color, setColor] = useState("red");
  const [colors, setColors] = useState(BASE_COLORS);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const intervalRef = useRef(null);

  useEffect(() => {
    setCountdown(COUNTDOWN_SECONDS);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        console.log("tick, prev:", prev);
        return prev <= 1 ? 0 : prev - 1;
        });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [color]);

  useEffect(() => {
    console.log("countdown actual:", countdown);
    if (countdown <= 0) {
      clearInterval(intervalRef.current);
      const currentIndex = colors.indexOf(color);
      const nextIndex = (currentIndex + 1) % colors.length;
      setColor(colors[nextIndex]);
    }
  }, [countdown]);

  const handleNext = () => {
    const currentIndex = colors.indexOf(color);
    const nextIndex = (currentIndex + 1) % colors.length;
    setColor(colors[nextIndex]);
  };

  const handleAddPurple = () => {
    if (!colors.includes("purple")) {
      setColors([...colors, "purple"]);
    }
  };

  const hasPurple = colors.includes("purple");

  return (
    <div className="traffic-light-page">
      <h1 className="traffic-light-title">Semáforo</h1>

      <div className="traffic-light-housing">
        <div className="pole-top" />

        {colors.map((c) => {
          const isActive = color === c;
          const config = COLOR_MAP[c];
          return (
            <button
              key={c}
              className={`light-bulb ${isActive ? "active" : ""}`}
              onClick={() => setColor(c)}
              style={{
                background: isActive
                  ? `radial-gradient(circle at 35% 35%, ${config.on}ee, ${config.on})`
                  : `radial-gradient(circle at 35% 35%, ${config.off}cc, ${config.off})`,
                boxShadow: isActive ? config.glow : undefined,
              }}
              aria-label={`Luz ${c}`}
            >
              <div className="light-reflection" />
              {isActive && (
                <span className="countdown-text">{countdown}</span>
              )}
            </button>
          );
        })}

        <div className="pole-bottom" />
      </div>

      <div className="controls">
        <button className="btn btn-next" onClick={handleNext}>
          Siguiente →
        </button>

        {!hasPurple && (
          <button className="btn btn-purple" onClick={handleAddPurple}>
            + Púrpura
          </button>
        )}
      </div>

      <p className="state-indicator">
        Activo: <span style={{ color: COLOR_MAP[color].on }}>{color}</span>
      </p>
    </div>
  );
}

export default TrafficLight;