import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GameHUD from "../components/GameHUD";
import BossTimer from "../components/BossTimer";

export default function BossBattle() {
  const navigate = useNavigate();

  // --- ESTADOS ---
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersBuffer, setAnswersBuffer] = useState({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos
  const [isFinished, setIsFinished] = useState(false);
  const [report, setReport] = useState(null);

  // --- LOGICA DE CARGA ---
  useEffect(() => {
    // Simulando carga de preguntas desde Django
    setQuestions([
      {
        id: 101,
        text: "Boss Q1: If I ___ you, I would study harder for the exam.",
        options: [
          { id: 1, text: "was" },
          { id: 2, text: "were" },
        ],
      },
      {
        id: 102,
        text: "Boss Q2: By this time next year, I ___ my B2 certification.",
        options: [
          { id: 3, text: "will get" },
          { id: 4, text: "will have gotten" },
        ],
      },
    ]);
  }, []);

  // --- TIMER ---
  useEffect(() => {
    if (timeLeft > 0 && !isFinished) {
      const timerId = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timerId);
    } else if (timeLeft === 0 && !isFinished) {
      submitExam();
    }
  }, [timeLeft, isFinished]);

  // --- ACCIONES ---
  const handleSelectAnswer = (questionId, optionId) => {
    setAnswersBuffer((prev) => ({ ...prev, [questionId]: optionId }));
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const submitExam = async () => {
    setIsFinished(true);
    // Aquí iría el fetch a Django: axios.post('/api/boss/evaluate', answersBuffer)
    setReport({
      boss_defeated: true,
      score: 85,
      level: "B2 (Solid)",
      feedback: "Great job! Your conditional structures are strong.",
    });
  };

  // --- RENDERIZADO DE RESULTADOS ---
  if (report) {
    return (
      <div className="container text-center mt-5">
        <div
          className={`card border-${
            report.boss_defeated ? "success" : "danger"
          } shadow-lg`}
        >
          <div className="card-body p-5">
            <h2 className="display-4">
              {report.boss_defeated ? "🏆 VICTORY!" : "💀 DEFEAT"}
            </h2>
            <hr />
            <h3>Final Score: {report.score}/100</h3>
            <p className="lead">
              Estimated Level: <strong>{report.level}</strong>
            </p>
            <div className="alert alert-info">{report.feedback}</div>
            <button
              onClick={() => navigate("/dashboard")}
              className="btn btn-primary btn-lg mt-3"
            >
              Back to Map
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0)
    return <div className="text-center mt-5">Loading Boss Battle...</div>;

  const currentQ = questions[currentIndex];

  // --- RENDERIZADO DE BATALLA ---
  return (
    <div className="container mt-4">
      <GameHUD />

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <BossTimer
            timeLeft={timeLeft}
            totalTime={300}
            onTimeUp={submitExam}
          />

          <div className="row align-items-center mb-4 p-3 bg-dark text-white rounded shadow-sm border-start border-danger border-5">
            <div className="col-3 col-md-2 text-center">
              <img
                src="https://api.dicebear.com/9.x/bottts/svg?seed=BOSS&colors=red"
                height="80"
                alt="Boss"
              />
            </div>
            <div className="col-9 col-md-10">
              <h2 className="text-danger mb-0 text-uppercase fw-bold">
                Grammar Overlord
              </h2>
              <p className="text-muted mb-0">
                Final Exam Mode - No Feedback during battle
              </p>
            </div>
          </div>

          <div className="card shadow-lg border-danger">
            <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
              <span className="badge bg-dark px-3 py-2">
                Question {currentIndex + 1} of {questions.length}
              </span>
              {currentIndex === questions.length - 1 && (
                <button
                  onClick={submitExam}
                  className="btn btn-danger fw-bold px-4"
                >
                  FINISH BATTLE
                </button>
              )}
            </div>

            <div className="card-body text-center p-5">
              <h3 className="mb-5">{currentQ.text}</h3>
              <div className="d-grid gap-3 col-md-9 mx-auto">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.id}
                    className={`btn btn-lg py-3 text-start px-4 ${
                      answersBuffer[currentQ.id] === opt.id
                        ? "btn-primary border-3 shadow"
                        : "btn-outline-dark"
                    }`}
                    onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="progress"
              style={{ height: "5px", borderRadius: "0" }}
            >
              <div
                className="progress-bar bg-danger"
                style={{
                  width: `${((currentIndex + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
