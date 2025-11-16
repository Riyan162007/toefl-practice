'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Timer from '@/components/Timer';
import AudioPlayer from '@/components/AudioPlayer';
import { writingTasks } from '@/data/writing-prompts';
import { calculateWritingScore } from '@/lib/scoring';

export default function WritingPage() {
  const router = useRouter();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [phase, setPhase] = useState<'instruction' | 'reading' | 'listening' | 'writing'>('instruction');
  const [essay, setEssay] = useState('');
  const [essays, setEssays] = useState<{ taskId: string; text: string; wordCount: number }[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const currentTask = writingTasks[currentTaskIndex];

  const wordCount = essay.trim().split(/\s+/).filter((word) => word.length > 0).length;

  const handlePhaseComplete = () => {
    if (phase === 'instruction') {
      if (currentTask.readingText) {
        setPhase('reading');
        setTimerKey((prev) => prev + 1);
        setIsTimerRunning(true);
      } else {
        setPhase('writing');
        setTimerKey((prev) => prev + 1);
        setIsTimerRunning(true);
      }
    } else if (phase === 'reading') {
      if (currentTask.listeningText) {
        setPhase('listening');
        setIsTimerRunning(false);
      } else {
        setPhase('writing');
        setTimerKey((prev) => prev + 1);
        setIsTimerRunning(true);
      }
    } else if (phase === 'listening') {
      setPhase('writing');
      setTimerKey((prev) => prev + 1);
      setIsTimerRunning(true);
    }
  };

  const handleSubmitEssay = () => {
    // Save current essay
    setEssays([
      ...essays,
      {
        taskId: currentTask.id,
        text: essay,
        wordCount,
      },
    ]);

    if (currentTaskIndex < writingTasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
      setPhase('instruction');
      setIsTimerRunning(false);
      setEssay('');
    } else {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = () => {
    // Calculate score based on essays
    const finalEssays = [
      ...essays,
      {
        taskId: currentTask.id,
        text: essay,
        wordCount,
      },
    ];

    let totalScore = 0;
    finalEssays.forEach((essayData, index) => {
      const task = writingTasks[index];
      const essayScore = calculateWritingScore(essayData.wordCount, task.minWords, task.type);
      totalScore += essayScore;
    });

    const avgScore = Math.round(totalScore / finalEssays.length);
    setScore(avgScore);
    setShowResults(true);
  };

  const handleTimeUp = () => {
    handleSubmitEssay();
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
              Writing Section Complete!
            </h1>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-8 text-center mb-6">
              <div className="text-6xl font-bold mb-2">{score}</div>
              <div className="text-2xl">out of 30</div>
            </div>
            <div className="space-y-3 text-gray-700 mb-6">
              <p className="flex justify-between">
                <span>Tasks Completed:</span>
                <span className="font-semibold">{essays.length + 1} / {writingTasks.length}</span>
              </p>
              <p className="flex justify-between">
                <span>Percentage:</span>
                <span className="font-semibold">{Math.round((score / 30) * 100)}%</span>
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> In a real TOEFL test, your essays would be evaluated by
                trained raters based on organization, development, language use, and grammar. This
                is a simplified scoring system based on word count.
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
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Practice Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getPhaseTimer = () => {
    if (phase === 'reading') return 180; // 3 minutes
    if (phase === 'writing') return currentTask.timeLimit * 60;
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Writing Section</h1>
              <p className="text-sm text-gray-600">
                Task {currentTaskIndex + 1} of {writingTasks.length} •{' '}
                {currentTask.type === 'integrated' ? 'Integrated Writing' : 'Independent Writing'} •{' '}
                {phase === 'instruction' && 'Instructions'}
                {phase === 'reading' && 'Reading Time'}
                {phase === 'listening' && 'Listening'}
                {phase === 'writing' && `Writing Time (${currentTask.timeLimit} min)`}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {phase === 'writing' && (
                <div className="text-right">
                  <div className="text-sm text-gray-600">Word Count</div>
                  <div className={`text-2xl font-bold ${wordCount >= currentTask.minWords ? 'text-green-600' : 'text-orange-600'}`}>
                    {wordCount}
                  </div>
                  <div className="text-xs text-gray-500">Min: {currentTask.minWords}</div>
                </div>
              )}
              {(phase === 'reading' || phase === 'writing') && (
                <Timer
                  key={timerKey}
                  initialTime={getPhaseTimer()}
                  onTimeUp={phase === 'writing' ? handleTimeUp : handlePhaseComplete}
                  isRunning={isTimerRunning}
                />
              )}
            </div>
          </div>
          <div className="mt-3 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-orange-600 h-full transition-all duration-300"
              style={{
                width: `${((currentTaskIndex + (phase === 'writing' ? 0.5 : 0.25)) / writingTasks.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {phase === 'instruction' && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {currentTask.type === 'integrated' ? 'Integrated Writing Task' : 'Independent Writing Task'}
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 text-lg leading-relaxed">{currentTask.prompt}</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>Instructions:</strong>
                  {currentTask.type === 'integrated' ? (
                    <> You will have 3 minutes to read a passage, then listen to a lecture. You will then have {currentTask.timeLimit} minutes to write your response. Minimum {currentTask.minWords} words.</>
                  ) : (
                    <> You will have {currentTask.timeLimit} minutes to write an essay. Minimum {currentTask.minWords} words. Use specific reasons and examples to support your answer.</>
                  )}
                </p>
              </div>
              <button
                onClick={handlePhaseComplete}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {phase === 'reading' && currentTask.readingText && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Reading Time: 3 minutes</h2>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-300">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                  {currentTask.readingText}
                </p>
              </div>
            </div>
          )}

          {phase === 'listening' && currentTask.listeningText && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Now listen to the lecture</h2>
              <AudioPlayer text={currentTask.listeningText} onEnded={handlePhaseComplete} autoPlay={true} />
              <div className="mt-6 bg-gray-100 p-6 rounded-lg min-h-[200px]">
                <h3 className="font-semibold text-gray-700 mb-2">Notes:</h3>
                <textarea
                  className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Take notes here..."
                />
              </div>
            </div>
          )}

          {phase === 'writing' && (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Reference Material */}
              {(currentTask.readingText || currentTask.listeningText) && (
                <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6 h-[calc(100vh-200px)] overflow-y-auto">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Reference</h3>
                  {currentTask.readingText && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-700 mb-2">Reading Passage:</h4>
                      <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {currentTask.readingText}
                      </div>
                    </div>
                  )}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Task:</strong> {currentTask.prompt}
                    </p>
                  </div>
                </div>
              )}

              {/* Writing Area */}
              <div className={`${currentTask.readingText || currentTask.listeningText ? 'lg:col-span-2' : 'lg:col-span-3'} bg-white rounded-lg shadow-lg p-6`}>
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Your Response</h3>
                  <p className="text-sm text-gray-600">
                    Write your essay below. Minimum {currentTask.minWords} words required.
                  </p>
                </div>
                <textarea
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                  className="w-full h-[calc(100vh-350px)] p-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none font-mono text-base"
                  placeholder="Begin typing your essay here..."
                />
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    {wordCount < currentTask.minWords ? (
                      <span className="text-orange-600 font-semibold">
                        {currentTask.minWords - wordCount} more words needed
                      </span>
                    ) : (
                      <span className="text-green-600 font-semibold">
                        ✓ Minimum word count met
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleSubmitEssay}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                  >
                    {currentTaskIndex < writingTasks.length - 1 ? 'Next Task' : 'Submit'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
