
import React, { useState } from 'react';
import Layout from './components/Layout';
import HabitCard from './components/HabitCard';
import RoutineBuilder from './components/RoutineBuilder';
import FocusTimer from './components/FocusTimer';
import ReflectionLog from './components/ReflectionLog';
import { useAppStore } from './store';
import { getTodayStr, calculateStreak, getCompletionRate } from './utils';
import { ICONS } from './constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const App: React.FC = () => {
  const { state, addHabit, updateLog, addReflection, addFocusSession, deleteHabit } = useAppStore();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'routines' | 'focus' | 'reflections'>('dashboard');
  const [showRoutineBuilder, setShowRoutineBuilder] = useState(false);

  const today = getTodayStr();

  const getTodayLogs = () => {
    return state.habits.map(habit => {
      const log = state.logs.find(l => l.habitId === habit.id && l.date === today);
      return {
        habit,
        value: log?.value || 0,
        completed: log?.completed || false
      };
    });
  };

  const dashboardStats = getTodayLogs();
  const overallProgress = dashboardStats.length > 0 
    ? (dashboardStats.filter(s => s.completed).length / dashboardStats.length) * 100 
    : 0;

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* View Logic */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <header className="flex justify-between items-end">
            <div>
              <p className="text-neutral-400 font-medium">{new Date().toDateString()}</p>
              <h2 className="text-3xl font-bold text-neutral-800">Welcome, Human.</h2>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-indigo-600">{Math.round(overallProgress)}% Done</p>
              <div className="w-32 h-2 bg-neutral-100 rounded-full mt-1 overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-1000" 
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dashboardStats.map(({ habit, value }) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                logValue={value}
                streak={calculateStreak(habit.id, state.logs)}
                onUpdate={(newVal) => updateLog({
                  date: today,
                  habitId: habit.id,
                  value: newVal,
                  completed: habit.type === 'YES_NO' ? newVal === 1 : newVal >= habit.goalValue
                })}
              />
            ))}
            <button 
              onClick={() => setShowRoutineBuilder(true)}
              className="border-2 border-dashed border-neutral-200 rounded-3xl p-6 flex flex-col items-center justify-center gap-2 text-neutral-400 hover:border-indigo-300 hover:text-indigo-500 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-indigo-50">
                {ICONS.Plus}
              </div>
              <span className="font-bold">Add Routine</span>
            </button>
          </section>

          {/* Simple Chart */}
          <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6">Consistency Graph</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={state.logs.slice(-7)}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6366f1" 
                    strokeWidth={4} 
                    dot={{ r: 4, fill: '#6366f1' }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'routines' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Routines</h2>
            <button 
              onClick={() => setShowRoutineBuilder(true)}
              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100"
            >
              {ICONS.Plus} Create
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {state.habits.map(h => (
              <div key={h.id} className="bg-white p-6 rounded-3xl border border-neutral-100 flex justify-between items-center group">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-12 rounded-full" style={{ backgroundColor: h.color }} />
                  <div>
                    <h3 className="font-bold text-lg">{h.name}</h3>
                    <p className="text-sm text-neutral-400">{h.goalValue} {h.unit} per day • {getCompletionRate(h.id, state.logs)}% Completion</p>
                  </div>
                </div>
                <button 
                  onClick={() => deleteHabit(h.id)}
                  className="opacity-0 group-hover:opacity-100 p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 6m-4.74 0-.34-6m4.74-6a45.023 45.023 0 0 0-5.25.168l-1.031.137C4.74 4.072 3 6.097 3 8.344v.657c0 .556.444 1.01 1 1.01m15 0c.556 0 1-.454 1-1.01V8.344c0-2.247-1.74-4.272-3.969-4.343l-1.031-.137a45.008 45.008 0 0 0-5.25-.168m-1.32 0a45.008 45.008 0 0 1 5.25.168l.34 2.144m-10.873 0 1.031 2.144m5.757 2.144H6.75" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'focus' && (
        <div className="max-w-xl mx-auto py-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <FocusTimer onSessionComplete={(dur) => addFocusSession({ duration: dur })} />
        </div>
      )}

      {activeTab === 'reflections' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <ReflectionLog 
            existingReflections={state.reflections} 
            onSave={(content, mood) => addReflection({ content, mood, date: today })} 
          />
        </div>
      )}

      {/* Modals */}
      {showRoutineBuilder && (
        <RoutineBuilder 
          onAdd={addHabit} 
          onClose={() => setShowRoutineBuilder(false)} 
        />
      )}
    </Layout>
  );
};

export default App;
