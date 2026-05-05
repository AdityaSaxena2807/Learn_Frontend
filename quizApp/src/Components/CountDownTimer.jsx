import React from "react";
import { useState, useEffect } from "react";

function CountDownTimer({ initialSeconds, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp();
      return;
    }

    const timeoutId = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [timeLeft, onTimeUp]);

  function timeFormat(time) {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-950 px-4 py-2 shadow-sm">
      <span className="text-sm font-semibold text-slate-700">Time Left:</span>
      <span className="text-lg font-bold text-slate-600">
        {timeFormat(timeLeft)}
      </span>
    </div>
  );
}

export default CountDownTimer;
