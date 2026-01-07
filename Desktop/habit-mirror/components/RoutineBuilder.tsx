
import React, { useState } from 'react';
import { HabitType } from '../types';
import { COLORS, ICONS } from '../constants';

interface RoutineBuilderProps {
  onAdd: (habit: any) => void;
  onClose: () => void;
}

const RoutineBuilder: React.FC<RoutineBuilderProps> = ({ onAdd, onClose }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<HabitType>(HabitType.YES_NO);
  const [goal, setGoal] = useState(1);
  const [unit, setUnit] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onAdd({
      name,
      type,
      goalValue: goal,
      unit: type === HabitType.YES_NO ? 'completion' : unit,
      color,
      difficulty: 2
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">Create New Routine</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
            {ICONS.X}
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-600">Habit Name</label>
            <input
              type="text"
              placeholder="e.g. Morning Jog"
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-600">Format</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: HabitType.YES_NO, label: 'Yes/No' },
                { id: HabitType.QUANTITY, label: 'Quantity' },
                { id: HabitType.TIME, label: 'Time' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id)}
                  className={`py-2 px-1 rounded-lg text-xs font-bold border transition-all ${
                    type === t.id 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                      : 'border-neutral-200 text-neutral-500 hover:border-neutral-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {type !== HabitType.YES_NO && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-neutral-600">Goal</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-neutral-600">Unit</label>
                <input
                  type="text"
                  placeholder="e.g. pages"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-neutral-600">Color Palette</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform active:scale-95 ${
                    color === c ? 'border-neutral-800 scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-neutral-900 text-white py-4 rounded-2xl font-bold hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-200"
          >
            Start Routine
          </button>
        </form>
      </div>
    </div>
  );
};

export default RoutineBuilder;
