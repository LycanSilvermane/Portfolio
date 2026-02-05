import { createContext, useState, useContext } from "react";

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [playerStats, setPlayerStats] = useState({
    hp: 100,
    maxHp: 100,
    xp: 0,
    level: 1,
    name: "Hero",
    gender: "M",
  });

  const [gameState, setGameState] = useState("IDLE");

  const takeDamage = (amount) => {
    setPlayerStats((prev) => {
      const newHp = Math.max(0, prev.hp - amount);
      if (newHp === 0) setGameState("GAME_OVER");
      return { ...prev, hp: newHp };
    });
  };

  const gainXp = (amount) => {
    setPlayerStats((prev) => ({ ...prev, xp: prev.xp + amount }));
  };

  return (
    <GameContext.Provider
      value={{ playerStats, gameState, setGameState, takeDamage, gainXp }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
