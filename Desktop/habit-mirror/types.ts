
export enum HabitType {
  YES_NO = 'YES_NO',
  QUANTITY = 'QUANTITY',
  TIME = 'TIME'
}

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  goalValue: number; // For YES_NO, this is 1. For others, it's the target.
  unit: string; // e.g., "pages", "minutes"
  createdAt: number;
  color: string;
  paused: boolean;
  difficulty: number; // 1-5, used for growth logic
}

export interface DailyLog {
  id: string;
  date: string; // YYYY-MM-DD
  habitId: string;
  value: number; // Progress made
  completed: boolean;
}

export interface Reflection {
  id: string;
  date: string;
  content: string;
  mood: number; // 1-5
}

export interface FocusSession {
  id: string;
  habitId?: string;
  duration: number; // seconds
  timestamp: number;
}

export interface AppState {
  habits: Habit[];
  logs: DailyLog[];
  reflections: Reflection[];
  focusSessions: FocusSession[];
}
