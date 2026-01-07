
import React, { useState } from 'react';
import { Habit, HabitType } from '../types';
import ProgressCircle from './ProgressCircle';
import { ICONS } from '../constants';

interface HabitCardProps {
  habit: Habit;
  logValue: number;
  onUpdate: (val: number) => void;
  streak: number;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, logValue, onUpdate, streak }) => {
  const isCompleted = habit.type === HabitType.YES_NO ? logValue === 1 : logValue >= habit.goalValue;
  const progress = Math.min((logValue / habit.goalValue) * 100, 100);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h3 className="font-bold text-neutral-800 text-lg">{habit.name}</h3>
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
            <span className="flex items-center gap-1 text-orange-500">
              🔥 {streak} day streak
            </span>
            <span>•</span>
            <span>{habit.unit}</span>
          </div>
        </div>
        <ProgressCircle progress={progress} color={habit.color} size={48} strokeWidth={5}>
          <div className="text-[10px] font-bold text-neutral-500">{Math.round(progress)}%</div>
        </ProgressCircle>
      </div>

      <div className="flex items-center gap-3">
        {habit.type === HabitType.YES_NO ? (
          <button
            onClick={() => onUpdate(isCompleted ? 0 : 1)}
            className={`flex-1 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
              isCompleted 
                ? 'bg-neutral-100 text-neutral-400' 
                : 'bg-neutral-900 text-white shadow-lg shadow-neutral-200'
            }`}
          >
            {isCompleted ? 'Completed' : 'Complete Task'}
          </button>
        ) : (
          <div className="flex-1 flex items-center gap-2">
            <button
              onClick={() => onUpdate(Math.max(0, logValue - 1))}
              className="p-3 bg-neutral-50 rounded-xl hover:bg-neutral-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" /></svg>
            </button>
            <div className="flex-1 text-center font-bold text-xl tabular-nums">
              {logValue} <span className="text-sm font-normal text-neutral-400">/ {habit.goalValue}</span>
            </div>
            <button
              onClick={() => onUpdate(logValue + 1)}
              className="p-3 bg-neutral-50 rounded-xl hover:bg-neutral-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HabitCard;
