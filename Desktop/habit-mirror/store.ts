
import { useState, useEffect } from 'react';
import { AppState, Habit, DailyLog, Reflection, FocusSession, HabitType } from './types';

const STORAGE_KEY = 'habit_mirror_data';

const DEFAULT_STATE: AppState = {
  habits: [
    {
      id: '1',
      name: 'Morning Meditation',
      type: HabitType.TIME,
      goalValue: 10,
      unit: 'min',
      createdAt: Date.now(),
      color: '#6366f1',
      paused: false,
      difficulty: 1
    },
    {
      id: '2',
      name: 'Read Books',
      type: HabitType.QUANTITY,
      goalValue: 20,
      unit: 'pages',
      createdAt: Date.now(),
      color: '#22c55e',
      paused: false,
      difficulty: 2
    }
  ],
  logs: [],
  reflections: [],
  focusSessions: []
};

export const useAppStore = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt' | 'paused'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Math.random().toString(36).substring(7),
      createdAt: Date.now(),
      paused: false
    };
    setState(prev => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const deleteHabit = (id: string) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== id),
      logs: prev.logs.filter(l => l.habitId !== id)
    }));
  };

  const updateLog = (log: Omit<DailyLog, 'id'>) => {
    setState(prev => {
      const existingIdx = prev.logs.findIndex(l => l.date === log.date && l.habitId === log.habitId);
      const updatedLogs = [...prev.logs];
      if (existingIdx > -1) {
        updatedLogs[existingIdx] = { ...updatedLogs[existingIdx], ...log };
      } else {
        updatedLogs.push({ ...log, id: Math.random().toString(36).substring(7) });
      }
      return { ...prev, logs: updatedLogs };
    });
  };

  const addReflection = (reflection: Omit<Reflection, 'id'>) => {
    const newReflection: Reflection = {
      ...reflection,
      id: Math.random().toString(36).substring(7)
    };
    setState(prev => ({ ...prev, reflections: [...prev.reflections, newReflection] }));
  };

  const addFocusSession = (session: Omit<FocusSession, 'id' | 'timestamp'>) => {
    const newSession: FocusSession = {
      ...session,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now()
    };
    setState(prev => ({ ...prev, focusSessions: [...prev.focusSessions, newSession] }));
  };

  return { state, addHabit, deleteHabit, updateLog, addReflection, addFocusSession };
};
