import React from "react";
import CalculateScore from "./CalculateScore";

function ResultScreen({ startScreen, answerArray }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 py-10 px-4">
      <div className="max-w-3xl mx-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-6 md:p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Quiz Results
          </h1>
          <p className="text-slate-500 mt-2">
            Here is your performance summary
          </p>
        </div>

        <CalculateScore answerArray={answerArray} />

        <div className="mt-8 flex justify-center">
          <button
            className="rounded-xl bg-black text-white px-6 py-3 font-semibold hover:bg-slate-800 transition"
            onClick={startScreen}
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultScreen;