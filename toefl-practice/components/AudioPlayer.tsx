'use client';

import { useState, useRef, useEffect } from 'react';

interface AudioPlayerProps {
  text: string;
  onEnded?: () => void;
  autoPlay?: boolean;
}

export default function AudioPlayer({ text, onEnded, autoPlay = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (autoPlay && !hasPlayed) {
      handlePlay();
    }
  }, [autoPlay, hasPlayed]);

  const handlePlay = () => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsPlaying(true);
        setHasPlayed(true);
      };

      utterance.onend = () => {
        setIsPlaying(false);
        onEnded?.();
      };

      utterance.onerror = () => {
        setIsPlaying(false);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handlePause = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <div className="flex items-center gap-4">
        <button
          onClick={isPlaying ? handlePause : handlePlay}
          className={`px-6 py-3 rounded-lg font-semibold text-white transition-colors ${
            isPlaying
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isPlaying ? '⏸ Pause' : '▶ Play Audio'}
        </button>
        {isPlaying && (
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-gray-700 font-medium">Playing...</span>
          </div>
        )}
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Note: This uses text-to-speech. In a real TOEFL test, you would hear recorded audio.
      </p>
    </div>
  );
}
