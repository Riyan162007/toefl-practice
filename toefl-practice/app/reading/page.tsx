'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Timer from '@/components/Timer';
import { readingPassages } from '@/data/reading-passages';
import { calculateReadingScore } from '@/lib/scoring';
import { UserAnswer } from '@/lib/types';

export default function ReadingPage() {
  const router = useRouter();
  const [currentPassageIndex, setCurrentPassageIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);

  const currentPassage = readingPassages[currentPassageIndex];
  const currentQuestion = currentPassage.questions[currentQuestionIndex];
  const totalQuestions = readingPassages.reduce((sum, p) => sum + p.questions.length, 0);
  const answeredQuestions = answers.length;

  const handleAnswerSelect = (answer: string) => {
    if (currentQuestion.type === 'summary') {
      // Multiple selection for summary questions
      setSelectedAnswers((prev) => {
        if (prev.includes(answer)) {
          return prev.filter((a) => a !== answer);
        } else if (prev.length < 3) {
          return [...prev, answer];
        }
        return prev;
      });
    } else {
      setSelectedAnswers([answer]);
    }
  };

  const handleNext = () => {
    // Save current answer
    const existingAnswerIndex = answers.findIndex((a) => a.questionId === currentQuestion.id);
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      answer: currentQuestion.type === 'summary' ? selectedAnswers : selectedAnswers[0] || '',
    };

    let newAnswers;
    if (existingAnswerIndex >= 0) {
      newAnswers = [...answers];
      newAnswers[existingAnswerIndex] = newAnswer;
    } else {
      newAnswers = [...answers, newAnswer];
    }
    setAnswers(newAnswers);

    // Move to next question
    if (currentQuestionIndex < currentPassage.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      loadSavedAnswer(currentPassage.questions[currentQuestionIndex + 1].id, newAnswers);
    } else if (currentPassageIndex < readingPassages.length - 1) {
      setCurrentPassageIndex(currentPassageIndex + 1);
      setCurrentQuestionIndex(0);
      loadSavedAnswer(readingPassages[currentPassageIndex + 1].questions[0].id, newAnswers);
    } else {
      handleSubmit(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      loadSavedAnswer(currentPassage.questions[currentQuestionIndex - 1].id, answers);
    } else if (currentPassageIndex > 0) {
      const prevPassage = readingPassages[currentPassageIndex - 1];
      setCurrentPassageIndex(currentPassageIndex - 1);
      setCurrentQuestionIndex(prevPassage.questions.length - 1);
      loadSavedAnswer(
        prevPassage.questions[prevPassage.questions.length - 1].id,
        answers
      );
    }
  };

  const loadSavedAnswer = (questionId: string, currentAnswers: UserAnswer[]) => {
    const savedAnswer = currentAnswers.find((a) => a.questionId === questionId);
    if (savedAnswer) {
      setSelectedAnswers(
        Array.isArray(savedAnswer.answer) ? savedAnswer.answer : [savedAnswer.answer]
      );
    } else {
      setSelectedAnswers([]);
    }
  };

  const handleSubmit = (finalAnswers: UserAnswer[]) => {
    setIsTimerRunning(false);
    const allQuestions = readingPassages.flatMap((p) => p.questions);
    const calculatedScore = calculateReadingScore(allQuestions, finalAnswers);
    setScore(calculatedScore);
    setShowResults(true);
  };

  const handleTimeUp = () => {
    handleSubmit(answers);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
              Reading Section Complete!
            </h1>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-8 text-center mb-6">
              <div className="text-6xl font-bold mb-2">{score}</div>
              <div className="text-2xl">out of 30</div>
            </div>
            <div className="space-y-3 text-gray-700 mb-6">
              <p className="flex justify-between">
                <span>Questions Answered:</span>
                <span className="font-semibold">{answeredQuestions} / {totalQuestions}</span>
              </p>
              <p className="flex justify-between">
                <span>Percentage:</span>
                <span className="font-semibold">{Math.round((score / 30) * 100)}%</span>
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => router.push('/')}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Back to Home
              </button>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Practice Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reading Section</h1>
              <p className="text-sm text-gray-600">
                Passage {currentPassageIndex + 1} of {readingPassages.length} • Question{' '}
                {currentQuestionIndex + 1} of {currentPassage.questions.length}
              </p>
            </div>
            <Timer initialTime={54 * 60} onTimeUp={handleTimeUp} isRunning={isTimerRunning} />
          </div>
          <div className="mt-3 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{
                width: `${(answeredQuestions / totalQuestions) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Passage */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-[calc(100vh-200px)] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {currentPassage.title}
            </h2>
            <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {currentPassage.content}
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-[calc(100vh-200px)] overflow-y-auto">
            <div className="mb-6">
              <div className="text-sm text-gray-600 mb-2">
                Question {currentQuestionIndex + 1} of {currentPassage.questions.length}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {currentQuestion.question}
              </h3>
              {currentQuestion.type === 'summary' && (
                <p className="text-sm text-blue-600 mb-4">
                  Select 3 answer choices
                </p>
              )}
            </div>

            <div className="space-y-3">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswers.includes(option)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswers.includes(option)
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-400'
                      }`}
                    >
                      {selectedAnswers.includes(option) && (
                        <svg
                          className="w-4 h-4 text-white"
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
                    </div>
                    <span className="text-gray-800">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevious}
                disabled={currentPassageIndex === 0 && currentQuestionIndex === 0}
                className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-800 py-3 rounded-lg font-semibold transition-colors"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                {currentPassageIndex === readingPassages.length - 1 &&
                currentQuestionIndex === currentPassage.questions.length - 1
                  ? 'Submit'
                  : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
