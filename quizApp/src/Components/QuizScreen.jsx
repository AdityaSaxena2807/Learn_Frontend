import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import CountDownTimer from "./CountDownTimer";

function QuizScreen({ showResult }) {
  const [data, setData] = useState([]);
  const [quesNo, setQuesNo] = useState(1);
  const [answerArray, setAnswerArray] = useState([]);
  const [choosenOption, setChoosenOption] = useState("");

  const handleFetchData = async () => {
    try {
      const response = await axios.get("questions.json");
      setData(response?.data || []);
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  useEffect(() => {
    handleFetchData();
  }, []);

  const currentQuestion = data.find((ques) => ques.id === quesNo);

  useEffect(() => {
    const existingAnswer = answerArray.find(
      (item) => item.questionId === quesNo
    );

    if (existingAnswer) {
      setChoosenOption(existingAnswer.selectedAnswer);
    } else {
      setChoosenOption("");
    }
  }, [quesNo, answerArray]);

  function buildUpdatedAnswers(questionId, selectedOption) {
    if (!selectedOption) {
      return answerArray;
    }

    const alreadyExists = answerArray.find(
      (item) => item.questionId === questionId
    );

    if (alreadyExists) {
      return answerArray.map((item) =>
        item.questionId === questionId
          ? { ...item, selectedAnswer: selectedOption }
          : item
      );
    }

    return [
      ...answerArray,
      { questionId: questionId, selectedAnswer: selectedOption },
    ];
  }

  function goNext() {
    if (!currentQuestion) return;

    const updatedAnswers = buildUpdatedAnswers(
      currentQuestion.id,
      choosenOption
    );
    setAnswerArray(updatedAnswers);

    if (quesNo < data.length) {
      setQuesNo((prev) => prev + 1);
    }
  }

  function goPrevious() {
    if (!currentQuestion) return;

    const updatedAnswers = buildUpdatedAnswers(
      currentQuestion.id,
      choosenOption
    );
    setAnswerArray(updatedAnswers);

    if (quesNo > 1) {
      setQuesNo((prev) => prev - 1);
    }
  }

  function submitQuiz() {
    if (!currentQuestion) return;

    const updatedAnswers = buildUpdatedAnswers(
      currentQuestion.id,
      choosenOption
    );
    setAnswerArray(updatedAnswers);
    showResult(updatedAnswers);
  }

  function handleTimeUp() {
    if (!currentQuestion) return;

    const updatedAnswers = buildUpdatedAnswers(
      currentQuestion.id,
      choosenOption
    );
    setAnswerArray(updatedAnswers);

    if (quesNo < data.length) {
      setQuesNo((prev) => prev + 1);
    } else {
      showResult(updatedAnswers);
    }
  }

  function handleChange(option) {
    setChoosenOption(option);
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-6 text-slate-700">
          Loading questions...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6 gap-4">
          <p className="text-sm font-semibold text-slate-500">
            Question {quesNo} / {data.length}
          </p>

          <CountDownTimer
            key={quesNo}
            initialSeconds={60}
            onTimeUp={handleTimeUp}
          />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 leading-relaxed">
            {currentQuestion.questionText}
          </h2>
        </div>

        <ul className="space-y-3 mb-8">
          {currentQuestion.options.map((option, index) => (
            <li key={index}>
              <label className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 cursor-pointer hover:bg-slate-50 transition">
                <input
                  type="radio"
                  name={`answer-${currentQuestion.id}`}
                  checked={choosenOption === option}
                  onChange={() => handleChange(option)}
                  className="h-4 w-4 accent-black"
                />
                <span className="text-slate-700 font-medium">{option}</span>
              </label>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          {quesNo !== 1 && (
            <button
              className="rounded-xl bg-slate-200 text-slate-800 px-5 py-2.5 font-medium hover:bg-slate-300 transition"
              onClick={goPrevious}
            >
              Previous
            </button>
          )}

          {quesNo !== data.length ? (
            <button
              className="rounded-xl bg-black text-white px-5 py-2.5 font-medium hover:bg-slate-800 transition"
              onClick={goNext}
            >
              Next
            </button>
          ) : (
            <button
              className="rounded-xl bg-green-600 text-white px-5 py-2.5 font-medium hover:bg-green-700 transition"
              onClick={submitQuiz}
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizScreen;