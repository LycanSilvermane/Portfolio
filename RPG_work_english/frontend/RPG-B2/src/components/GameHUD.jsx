import React from "react";
import { useGame } from "../context/GameContext";
import { useAuth } from "../context/AuthContext";

export default function GameHUD() {
  const { playerStats } = useGame();
  const { user } = useAuth();

  // Cálculo de porcentaje para las barras
  const hpPercent = (playerStats.hp / playerStats.maxHp) * 100;
  // Supongamos que cada nivel requiere 1000 XP
  const xpPercent = (playerStats.xp % 1000) / 10;

  return (
    <div className="card bg-dark text-white border-secondary mb-4 shadow">
      <div className="card-body d-flex align-items-center py-2">
        {/* Avatar y Info Básica */}
        <div className="d-flex align-items-center me-4">
          <div className="position-relative">
            <img
              src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${
                user?.username
              }&gender=${playerStats.gender === "M" ? "male" : "female"}`}
              alt="Player Avatar"
              className="rounded-circle bg-light border border-3 border-warning"
              style={{ width: "60px", height: "60px" }}
            />
            <span className="position-absolute bottom-0 end-0 badge rounded-pill bg-warning text-dark border border-dark">
              {playerStats.level}
            </span>
          </div>
          <div className="ms-3">
            <h5 className="mb-0">{user?.username || "Hero"}</h5>
            <small className="text-muted">B2 Rank: Knight</small>
          </div>
        </div>

        {/* Barras de Estado */}
        <div className="flex-grow-1">
          <div className="row g-2 align-items-center">
            <div className="col-12">
              <div className="d-flex justify-content-between mb-1">
                <small className="fw-bold text-danger">HEALTH (HP)</small>
                <small>
                  {playerStats.hp} / {playerStats.maxHp}
                </small>
              </div>
              <div
                className="progress"
                style={{ height: "12px", backgroundColor: "#444" }}
              >
                <div
                  className={`progress-bar ${
                    hpPercent < 30 ? "bg-danger" : "bg-success"
                  } progress-bar-striped progress-bar-animated`}
                  role="progressbar"
                  style={{
                    width: `${hpPercent}%`,
                    transition: "width 0.4s ease-in-out",
                  }}
                ></div>
              </div>
            </div>

            <div className="col-12">
              <div className="d-flex justify-content-between mb-1">
                <small className="fw-bold text-info">EXPERIENCE (XP)</small>
                <small>{playerStats.xp % 1000} / 1000</small>
              </div>
              <div
                className="progress"
                style={{ height: "8px", backgroundColor: "#444" }}
              >
                <div
                  className="progress-bar bg-info"
                  role="progressbar"
                  style={{
                    width: `${xpPercent}%`,
                    transition: "width 1s ease",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
