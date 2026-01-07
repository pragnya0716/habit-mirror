
import { Habit, DailyLog } from './types';

export const getTodayStr = () => new Date().toISOString().split('T')[0];

export const calculateStreak = (habitId: string, logs: DailyLog[]): number => {
  const habitLogs = logs
    .filter(l => l.habitId === habitId && l.completed)
    .sort((a, b) => b.date.localeCompare(a.date));
  
  if (habitLogs.length === 0) return 0;

  let streak = 0;
  let current = new Date();
  
  // Normalize date to YYYY-MM-DD
  const todayStr = getTodayStr();
  
  // If no log for today, check if yesterday was part of a streak
  let checkDate = todayStr;
  const latestLog = habitLogs[0].date;
  
  if (latestLog !== todayStr) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    checkDate = yesterday.toISOString().split('T')[0];
    if (latestLog !== checkDate) return 0;
  }

  for (let i = 0; i < habitLogs.length; i++) {
    const logDate = habitLogs[i].date;
    if (logDate === checkDate) {
      streak++;
      const nextCheckDate = new Date(checkDate);
      nextCheckDate.setDate(nextCheckDate.getDate() - 1);
      checkDate = nextCheckDate.toISOString().split('T')[0];
    } else {
      break;
    }
  }
  
  return streak;
};

export const getCompletionRate = (habitId: string, logs: DailyLog[], days: number = 7): number => {
  const habitLogs = logs.filter(l => l.habitId === habitId);
  if (habitLogs.length === 0) return 0;
  
  const now = new Date();
  const cutoff = new Date();
  cutoff.setDate(now.getDate() - days);
  const cutoffStr = cutoff.toISOString().split('T')[0];
  
  const recentLogs = habitLogs.filter(l => l.date >= cutoffStr && l.completed);
  return (recentLogs.length / days) * 100;
};
