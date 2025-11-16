'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Timer from '@/components/Timer';
import AudioPlayer from '@/components/AudioPlayer';
import { speakingTasks } from '@/data/speaking-prompts';
import { calculateSpeakingScore } from '@/lib/scoring';

export default function SpeakingPage() {
  const router = useRouter();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [phase, setPhase] = useState<'instruction' | 'reading' | 'listening' | 'prep' | 'response'>('instruction');
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [recordings, setRecordings] = useState<{ taskId: string; duration: number; text: string }[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [recordingStartTime, setRecordingStartTime] = useState<number>(0);
  const [transcription, setTranscription] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const currentTask = speakingTasks[currentTaskIndex];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingStartTime(Date.now());
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check your permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      const duration = Math.floor((Date.now() - recordingStartTime) / 1000);
      
      // Save recording info
      setRecordings([
        ...recordings,
        {
          taskId: currentTask.id,
          duration,
          text: transcription || `Response for Task ${currentTask.taskNumber}`,
        },
      ]);
    }
  };

  const handlePhaseComplete = () => {
    if (phase === 'instruction') {
      if (currentTask.readingText) {
        setPhase('reading');
      } else if (currentTask.listeningText) {
        setPhase('listening');
      } else {
        setPhase('prep');
      }
      setTimerKey((prev) => prev + 1);
      setIsTimerRunning(true);
    } else if (phase === 'reading') {
      if (currentTask.listeningText) {
        setPhase('listening');
      } else {
        setPhase('prep');
      }
      setTimerKey((prev) => prev + 1);
      setIsTimerRunning(true);
    } else if (phase === 'listening') {
      setPhase('prep');
      setTimerKey((prev) => prev + 1);
      setIsTimerRunning(true);
    } else if (phase === 'prep') {
      setPhase('response');
      setTimerKey((prev) => prev + 1);
      setIsTimerRunning(true);
      startRecording();
    } else if (phase === 'response') {
      stopRecording();
      if (currentTaskIndex < speakingTasks.length - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setPhase('instruction');
        setIsTimerRunning(false);
        setRecordedAudio(null);
        setTranscription('');
      } else {
        handleSubmit();
      }
    }
  };

  const handleSubmit = () => {
    // Calculate score based on recordings
    const totalDuration = recordings.reduce((sum, r) => sum + r.duration, 0);
    const avgLength = recordings.reduce((sum, r) => sum + r.text.length, 0) / recordings.length;
    const calculatedScore = calculateSpeakingScore(avgLength, totalDuration / recordings.length);
    setScore(calculatedScore);
    setShowResults(true);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
              Speaking Section Complete!
            </h1>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-8 text-center mb-6">
              <div className="text-6xl font-bold mb-2">{score}</div>
              <div className="text-2xl">out of 30</div>
            </div>
            <div className="space-y-3 text-gray-700 mb-6">
              <p className="flex justify-between">
                <span>Tasks Completed:</span>
                <span className="font-semibold">{recordings.length} / {speakingTasks.length}</span>
              </p>
              <p className="flex justify-between">
                <span>Percentage:</span>
                <span className="font-semibold">{Math.round((score / 30) * 100)}%</span>
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> In a real TOEFL test, your speaking responses would be
                evaluated by trained raters based on delivery, language use, and topic development.
                This is a simplified scoring system.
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
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-colors"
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
    if (phase === 'reading') return 45;
    if (phase === 'prep') return currentTask.prepTime;
    if (phase === 'response') return currentTask.responseTime;
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Speaking Section</h1>
              <p className="text-sm text-gray-600">
                Task {currentTask.taskNumber} of {speakingTasks.length} •{' '}
                {phase === 'instruction' && 'Instructions'}
                {phase === 'reading' && 'Reading Time'}
                {phase === 'listening' && 'Listening'}
                {phase === 'prep' && 'Preparation Time'}
                {phase === 'response' && 'Response Time'}
              </p>
            </div>
            {phase !== 'instruction' && phase !== 'listening' && (
              <Timer
                key={timerKey}
                initialTime={getPhaseTimer()}
                onTimeUp={handlePhaseComplete}
                isRunning={isTimerRunning}
              />
            )}
          </div>
          <div className="mt-3 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-purple-600 h-full transition-all duration-300"
              style={{
                width: `${((currentTaskIndex + (phase === 'response' ? 1 : 0.5)) / speakingTasks.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          {phase === 'instruction' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Task {currentTask.taskNumber}: {currentTask.type === 'independent' ? 'Independent Speaking' : 'Integrated Speaking'}
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 text-lg leading-relaxed">{currentTask.prompt}</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>Instructions:</strong>
                  {currentTask.type === 'independent' ? (
                    <> You will have {currentTask.prepTime} seconds to prepare and {currentTask.responseTime} seconds to speak.</>
                  ) : (
                    <> You will read a passage, listen to a recording, then have {currentTask.prepTime} seconds to prepare and {currentTask.responseTime} seconds to speak.</>
                  )}
                </p>
              </div>
              <button
                onClick={handlePhaseComplete}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {phase === 'reading' && currentTask.readingText && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Reading Time: 45 seconds</h2>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-300">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                  {currentTask.readingText}
                </p>
              </div>
            </div>
          )}

          {phase === 'listening' && currentTask.listeningText && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Now listen to the recording</h2>
              <AudioPlayer text={currentTask.listeningText} onEnded={handlePhaseComplete} autoPlay={true} />
              <div className="mt-6 bg-gray-100 p-6 rounded-lg min-h-[200px]">
                <h3 className="font-semibold text-gray-700 mb-2">Notes:</h3>
                <textarea
                  className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Take notes here..."
                />
              </div>
            </div>
          )}

          {phase === 'prep' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Preparation Time: {currentTask.prepTime} seconds
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 text-lg leading-relaxed">{currentTask.prompt}</p>
              </div>
              <div className="bg-gray-100 p-6 rounded-lg min-h-[300px]">
                <h3 className="font-semibold text-gray-700 mb-2">Prepare your response:</h3>
                <textarea
                  value={transcription}
                  onChange={(e) => setTranscription(e.target.value)}
                  className="w-full h-64 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Organize your thoughts here..."
                />
              </div>
            </div>
          )}

          {phase === 'response' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Response Time: {currentTask.responseTime} seconds
              </h2>
              <div className="bg-red-50 p-6 rounded-lg mb-6 text-center">
                {isRecording ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <p className="text-2xl font-bold text-red-700">Recording...</p>
                    <p className="text-gray-700">Speak clearly into your microphone</p>
                  </div>
                ) : (
                  <p className="text-gray-700">Preparing to record...</p>
                )}
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Speak naturally and clearly. Address all parts of the question.
                  Use specific examples and details to support your response.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
