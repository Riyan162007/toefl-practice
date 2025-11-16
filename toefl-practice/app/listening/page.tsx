'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Timer from '@/components/Timer';
import AudioPlayer from '@/components/AudioPlayer';
import { listeningContent } from '@/data/listening-content';
import { calculateListeningScore } from '@/lib/scoring';
import { UserAnswer } from '@/lib/types';

export default function ListeningPage() {
  const router = useRouter();
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [audioEnded, setAudioEnded] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);

  const currentContent = listeningContent[currentContentIndex];
  const currentQuestion = showQuestions ? currentContent.questions[currentQuestionIndex] : null;
  const totalQuestions = listeningContent.reduce((sum, c) => sum + c.questions.length, 0);
  const answeredQuestions = answers.length;

  const handleAudioEnded = () => {
    setAudioEnded(true);
    setShowQuestions(true);
  };

  const handleAnswerSelect = (answer: string) => {
    if (currentQuestion?.type === 'multiple-answer') {
      setSelectedAnswers((prev) => {
        if (prev.includes(answer)) {
          return prev.filter((a) => a !== answer);
        } else {
          return [...prev, answer];
        }
      });
    } else {
      setSelectedAnswers([answer]);
    }
  };

  const handleNext = () => {
    if (!currentQuestion) return;

    // Save current answer
    const existingAnswerIndex = answers.findIndex((a) => a.questionId === currentQuestion.id);
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      answer: currentQuestion.type === 'multiple-answer' ? selectedAnswers : selectedAnswers[0] || '',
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
    if (currentQuestionIndex < currentContent.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      loadSavedAnswer(currentContent.questions[currentQuestionIndex + 1].id, newAnswers);
    } else if (currentContentIndex < listeningContent.length - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
      setCurrentQuestionIndex(0);
      setShowQuestions(false);
      setAudioEnded(false);
      setSelectedAnswers([]);
    } else {
      handleSubmit(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      loadSavedAnswer(currentContent.questions[currentQuestionIndex - 1].id, answers);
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
    const allQuestions = listeningContent.flatMap((c) => c.questions);
    const calculatedScore = calculateListeningScore(allQuestions, finalAnswers);
    setScore(calculatedScore);
    setShowResults(true);
  };

  const handleTimeUp = () => {
    handleSubmit(answers);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
              Listening Section Complete!
            </h1>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-8 text-center mb-6">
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
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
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
              <h1 className="text-2xl font-bold text-gray-900">Listening Section</h1>
              <p className="text-sm text-gray-600">
                {currentContent.type === 'conversation' ? 'Conversation' : 'Lecture'}{' '}
                {currentContentIndex + 1} of {listeningContent.length}
                {showQuestions && ` • Question ${currentQuestionIndex + 1} of ${currentContent.questions.length}`}
              </p>
            </div>
            <Timer initialTime={41 * 60} onTimeUp={handleTimeUp} isRunning={isTimerRunning} />
          </div>
          <div className="mt-3 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-600 h-full transition-all duration-300"
              style={{
                width: `${(answeredQuestions / totalQuestions) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {!showQuestions ? (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {currentContent.title}
                </h2>
                <p className="text-gray-600">
                  {currentContent.type === 'conversation'
                    ? 'Listen to a conversation between two people.'
                    : 'Listen to part of a lecture in a university class.'}
                </p>
              </div>

              <AudioPlayer
                text={currentContent.audioText}
                onEnded={handleAudioEnded}
                autoPlay={false}
              />

              <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> You may take notes while listening. After the audio ends,
                  you will answer questions about what you heard.
                </p>
              </div>

              <div className="mt-6 bg-gray-100 p-6 rounded-lg min-h-[200px]">
                <h3 className="font-semibold text-gray-700 mb-2">Notes:</h3>
                <textarea
                  className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Take notes here..."
                />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-2">
                  Question {currentQuestionIndex + 1} of {currentContent.questions.length}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {currentQuestion?.question}
                </h3>
                {currentQuestion?.type === 'multiple-answer' && (
                  <p className="text-sm text-green-600 mb-4">
                    Select all that apply
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {currentQuestion?.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedAnswers.includes(option)
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-300 hover:border-green-400 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswers.includes(option)
                            ? 'border-green-600 bg-green-600'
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
                  disabled={currentQuestionIndex === 0}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-800 py-3 rounded-lg font-semibold transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  {currentContentIndex === listeningContent.length - 1 &&
                  currentQuestionIndex === currentContent.questions.length - 1
                    ? 'Submit'
                    : 'Next'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
