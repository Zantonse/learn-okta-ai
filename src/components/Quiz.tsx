"use client";

import { useState } from "react";

interface QuizOption {
  id: string;
  text: string;
}

interface QuizQuestionData {
  question: string;
  options: QuizOption[];
  correctId: string;
  explanation?: string;
}

interface QuizProps {
  questions: QuizQuestionData[];
  title?: string;
}

export function Quiz({ questions, title = "Knowledge Check" }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = showResults[currentIndex];
  const selectedAnswer = selectedAnswers[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion?.correctId;

  const handleSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentIndex]: optionId }));
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setShowResults((prev) => ({ ...prev, [currentIndex]: true }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults({});
    setCompleted(false);
  };

  const correctCount = questions.filter(
    (_, idx) => selectedAnswers[idx] === questions[idx].correctId
  ).length;

  if (completed) {
    const percentage = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="my-6 sm:my-8 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="text-center">
          <div
            className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mb-4 ${
              percentage >= 70
                ? "bg-green-100 dark:bg-green-900/30"
                : "bg-amber-100 dark:bg-amber-900/30"
            }`}
          >
            {percentage >= 70 ? (
              <svg
                className="w-7 h-7 sm:w-8 sm:h-8 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600 dark:text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Quiz Complete!
          </h3>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {correctCount} / {questions.length}
          </p>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
            {percentage >= 70
              ? "Great job! You have a solid understanding."
              : "Keep learning! Review the material and try again."}
          </p>
          <button
            onClick={handleReset}
            className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-6 sm:my-8 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-4 sm:mb-6">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <p className="text-sm sm:text-base text-gray-900 dark:text-white font-medium mb-4">
        {currentQuestion.question}
      </p>

      <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedAnswer === option.id;
          const isCorrectOption = option.id === currentQuestion.correctId;

          let optionClass =
            "w-full p-3 sm:p-4 text-left rounded-lg border transition-all text-sm sm:text-base ";

          if (isAnswered) {
            if (isCorrectOption) {
              optionClass +=
                "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200";
            } else if (isSelected && !isCorrectOption) {
              optionClass +=
                "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200";
            } else {
              optionClass +=
                "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-500";
            }
          } else {
            if (isSelected) {
              optionClass +=
                "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200";
            } else {
              optionClass +=
                "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 active:bg-gray-100 dark:active:bg-gray-700 cursor-pointer";
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={isAnswered}
              className={optionClass}
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full border border-current text-xs sm:text-sm font-medium">
                  {option.id.toUpperCase()}
                </span>
                <span className="flex-1 text-left">{option.text}</span>
                {isAnswered && isCorrectOption && (
                  <svg
                    className="w-5 h-5 flex-shrink-0 text-green-600 dark:text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                {isAnswered && isSelected && !isCorrectOption && (
                  <svg
                    className="w-5 h-5 flex-shrink-0 text-red-600 dark:text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isAnswered && currentQuestion.explanation && (
        <div
          className={`p-3 sm:p-4 rounded-lg mb-4 ${
            isCorrect
              ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              : "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800"
          }`}
        >
          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Explanation:</span>{" "}
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      <div className="flex justify-end gap-2 sm:gap-3">
        {!isAnswered ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="px-4 sm:px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-4 sm:px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
}
