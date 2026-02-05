import React, { useEffect } from "react";

export default function BossTimer({ timeLeft, totalTime, onTimeUp }) {
  const percentage = (timeLeft / totalTime) * 100;
  const isCritical = timeLeft <= 30;

  // Formateador de segundos a MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp();
    }
  }, [timeLeft, onTimeUp]);

  return (
    <div
      className={`card ${
        isCritical ? "border-danger animate-pulse" : "border-secondary"
      } bg-dark text-white mb-3 shadow`}
    >
      <div className="card-body text-center py-2">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span
            className={`fw-bold ${isCritical ? "text-danger" : "text-warning"}`}
          >
            {isCritical ? "⚠️ TIME RUNNING OUT!" : "BOSS BATTLE TIME"}
          </span>
          <span className="h4 mb-0 font-monospace">{formatTime(timeLeft)}</span>
        </div>

        <div
          className="progress"
          style={{ height: "15px", backgroundColor: "#222" }}
        >
          <div
            className={`progress-bar ${
              isCritical ? "bg-danger" : "bg-warning"
            } ${
              isCritical ? "progress-bar-striped progress-bar-animated" : ""
            }`}
            role="progressbar"
            style={{
              width: `${percentage}%`,
              transition: "width 1s linear",
              boxShadow: isCritical ? "0 0 10px #ff0000" : "none",
            }}
          ></div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        .animate-pulse {
          animation: pulse 1s infinite;
        }
      `}</style>
    </div>
  );
}
