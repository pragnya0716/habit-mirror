
import React, { useState, useEffect, useRef } from 'react';
import { ICONS } from '../constants';

interface FocusTimerProps {
  onSessionComplete: (duration: number) => void;
}

const FocusTimer: React.FC<FocusTimerProps> = ({ onSessionComplete }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [totalWork, setTotalWork] = useState(0);
  // Fix: Use ReturnType<typeof setInterval> instead of NodeJS.Timeout to resolve the namespace error in browser environments.
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
        setTotalWork(prev => prev + 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleStop();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleStop = () => {
    setIsActive(false);
    onSessionComplete(totalWork);
    setTotalWork(0);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-neutral-100 text-center space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-neutral-800">Deep Focus</h2>
        <p className="text-neutral-500 text-sm">Silence the world, master the moment.</p>
      </div>

      <div className="relative inline-flex items-center justify-center">
        <div className="w-64 h-64 rounded-full border-[10px] border-neutral-50 flex items-center justify-center">
          <span className="text-6xl font-black tabular-nums tracking-tight text-neutral-800">
            {formatTime(timeLeft)}
          </span>
        </div>
        <div className="absolute inset-0 w-64 h-64 rounded-full border-[10px] border-indigo-500 border-t-transparent animate-spin-slow opacity-20" />
      </div>

      <div className="flex justify-center gap-4">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2"
          >
            Start Focus
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-10 py-4 bg-amber-500 text-white rounded-2xl font-bold shadow-lg shadow-amber-200 hover:bg-amber-600 transition-all"
          >
            Pause
          </button>
        )}
        <button
          onClick={handleStop}
          className="px-6 py-4 bg-neutral-100 text-neutral-600 rounded-2xl font-bold hover:bg-neutral-200 transition-all"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
