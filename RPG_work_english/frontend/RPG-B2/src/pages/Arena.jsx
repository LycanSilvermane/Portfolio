import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import axios from "axios";

export default function Arena() {
  const { playerStats, takeDamage, gainXp, gameState, setGameState } =
    useGame();
  const [monster, setMonster] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchNewMonster();
  }, []);

  const fetchNewMonster = async () => {
    const res = await axios.get("/api/arena/battle");
    setMonster(res.data);

    setMonster({
      name: "Phrasal Verb Ogre",
      hp: 100,
      maxHp: 100,
      image: "imagenes",
      question: {
        text: "I need to ____ (investigate) the problem.",
        options: [
          { id: 1, text: "look into", correct: true },
          { id: 2, text: "look after", correct: false },
        ],
      },
    });
    setFeedback(null);
  };

  const handleAttack = (option) => {
    if (option.correct) {
      setMonster((prev) => ({ ...prev, hp: 0 }));
      gainXp(50);
      setFeedback({
        type: "success",
        msg: "CRITICAL HIT! 'Look into' is correct!",
      });
      setTimeout(fetchNewMonster, 2000);
    } else {
      takeDamage(25);
      setFeedback({ type: "danger", msg: "MISS! You took 25 damage." });
    }
  };

  if (gameState === "GAME_OVER")
    return (
      <div className="text-center mt-5">
        <h1>YOU DIED</h1>
      </div>
    );
  if (!monster) return <div>Loading monster...</div>;

  return (
    <div className="container mt-4">
      <div className="row mb-5">
        <div className="col-5 text-center">
          <h3>
            {playerStats.name} (Lvl {playerStats.lavel})
          </h3>
          <div
            className="progress"
            style={{ height: "30px", border: "2px solid #333" }}
          >
            <div
              className="progress-bar bg-success progress-bar-striped progress-bar-animated"
              role="progressbar"
              style={{
                width: `${(playerStats.hp / playerStats.maxHp) * 100}%`,
                transition: "width 0.5s",
              }}
            >
              {playerStats.hp} HP
            </div>
          </div>
          /* avatar del jugador */
        </div>
        <div className="col-2 dflex align-items-center justify-content-center">
          <h1>VS</h1>
        </div>
        <div className="col-5 text-center">
          <h3>{monster.name}</h3>
          <div
            className="progress"
            style={{ height: "30px", border: "2px solid #333" }}
          >
            <div
              className="progress-bar bg-danger"
              role="progressbar"
              style={{
                width: `${(monster.hp / monster.maxHp) * 100}%`,
                transition: "width 0.5s",
              }}
            >
              {monster.hp} HP
            </div>
          </div>
          <img src={monster.image} height="150" alt="Monster" />
        </div>
      </div>
      <div className="card shadow-lg">
        <div className="card-header bg-dark text-white text-center">
          <h4>{monster.question.text}</h4>
        </div>
        <div className="card-body">
          <div className="d-grid gap-3 col-6 mx-auto">
            {monster.question.options.map((opt) => (
              <button
                key={opt.id}
                className="btn btn-outline-primary btn-lg"
                onClick={() => handleAttack(opt)}
                disabled={feedback !== null}
              >
                {opt.text}
              </button>
            ))}
          </div>
          {feedback && (
            <div className={`alert alert-${feedback.type} mt-3 text-center`}>
              {feedback.msg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
