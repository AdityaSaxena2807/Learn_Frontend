import React from "react";
import { useState } from "react";
import QuizScreen from "./QuizScreen";
import ResultScreen from "./ResultScreen";

function StartScreen() {
  const [screen, setScreen] = useState(0);
  const [answerArrayy, setAnswerArrayy] = useState([]);

  function startQuiz() {
    setAnswerArrayy([]);
    setScreen(1);
  }

  function showResult(answerArray = []) {
    setAnswerArrayy(Array.isArray(answerArray) ? answerArray : []);
    setScreen(2);
  }

  function handleRestart() {
    setAnswerArrayy([]);
    setScreen(0);
  }

  const renderScreen = () => {
    switch (screen) {
      case 0:
        return (
          <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8 text-center border border-slate-200">
              <h1 className="text-3xl font-bold text-slate-800 mb-3">
                Quiz Game
              </h1>
              <p className="text-slate-600 mb-8">
                Test your knowledge with simple questions.
              </p>

              <button
                className="w-full rounded-xl bg-black text-white py-3 font-medium hover:bg-slate-800 transition"
                onClick={startQuiz}
              >
                Start Quiz
              </button>
            </div>
          </div>
        );

      case 1:
        return <QuizScreen showResult={showResult} />;

      case 2:
        return (
          <ResultScreen
            startScreen={handleRestart}
            answerArray={answerArrayy}
          />
        );

      default:
        return null;
    }
  };

  return <>{renderScreen()}</>;
}

export default StartScreen;