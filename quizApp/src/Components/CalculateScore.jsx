import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";

function CalculateScore({ answerArray = [] }) {
  const [score, setScore] = useState(0);
  const [resultData, setResultData] = useState([]);
  const [questions, setQuestions] = useState([]);

  const handleFetchData = async () => {
    try {
      const response = await axios.get("questions.json");
      setQuestions(response?.data || []);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  useEffect(() => {
    handleFetchData();
  }, []);

  useEffect(() => {
    if (questions.length > 0) {
      checkAnswers();
    }
  }, [questions, answerArray]);

  const checkAnswers = () => {
    const safeAnswers = Array.isArray(answerArray) ? answerArray : [];
    let totalScore = 0;

    const comparedData = questions.map((ques) => {
      const matchedAnswer = safeAnswers.find(
        (answer) => answer?.questionId === ques?.id
      );

      const isCorrect =
        matchedAnswer && matchedAnswer.selectedAnswer === ques.correctAnswer;

      if (isCorrect) {
        totalScore++;
      }

      return {
        ...ques,
        selectedAnswer: matchedAnswer
          ? matchedAnswer.selectedAnswer
          : "Not Answered",
        isCorrect: Boolean(isCorrect),
      };
    });

    setScore(totalScore);
    setResultData(comparedData);
  };

  return (
    <>
      <div className="mb-8 rounded-2xl bg-linear-to-r from-green-500 to-emerald-600 text-white p-6 shadow-lg">
        <p className="text-sm uppercase tracking-wider font-semibold opacity-90">
          Your Score
        </p>
        <h2 className="text-4xl font-bold mt-2">
          {score}
          <span className="text-lg font-medium opacity-90">
            {" "}
            / {questions.length}
          </span>
        </h2>
      </div>

      <div className="space-y-5">
        {resultData.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white shadow-md p-5"
          >
            <ul className="space-y-2 text-slate-700">
              <li>
                <span className="font-semibold text-slate-900">
                  Question no:
                </span>{" "}
                {item.id}
              </li>
              <li>
                <span className="font-semibold text-slate-900">Question:</span>{" "}
                {item.questionText}
              </li>
              <li>
                <span className="font-semibold text-slate-900">
                  Selected answer:
                </span>{" "}
                <span className="text-blue-700 font-medium">
                  {item.selectedAnswer}
                </span>
              </li>
              <li>
                <span className="font-semibold text-slate-900">
                  Correct answer:
                </span>{" "}
                <span className="text-green-700 font-medium">
                  {item.correctAnswer}
                </span>
              </li>
              <li>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    item.isCorrect
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.isCorrect ? "Correct" : "Wrong"}
                </span>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default CalculateScore;