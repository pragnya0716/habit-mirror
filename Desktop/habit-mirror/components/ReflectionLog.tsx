
import React, { useState } from 'react';
import { getTodayStr } from '../utils';

interface ReflectionLogProps {
  onSave: (content: string, mood: number) => void;
  existingReflections: any[];
}

const ReflectionLog: React.FC<ReflectionLogProps> = ({ onSave, existingReflections }) => {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState(3);
  const today = getTodayStr();

  const handleSave = () => {
    if (!content.trim()) return;
    onSave(content, mood);
    setContent('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-neutral-800">Daily Mirror</h2>
          <p className="text-sm text-neutral-500">How was your day? What felt easy? What felt hard?</p>
        </div>

        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map((m) => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`flex-1 py-4 rounded-2xl text-2xl transition-all ${
                mood === m ? 'bg-indigo-50 border-2 border-indigo-200 scale-105' : 'bg-neutral-50 border-2 border-transparent'
              }`}
            >
              {['😔', '😕', 'neutral_face', '🙂', '🤩'][m-1].replace('neutral_face', '😐')}
            </button>
          ))}
        </div>

        <textarea
          placeholder="Start writing..."
          className="w-full h-40 p-6 rounded-3xl bg-neutral-50 border border-neutral-100 focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all placeholder:text-neutral-300"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          onClick={handleSave}
          className="w-full py-4 bg-neutral-900 text-white rounded-2xl font-bold hover:bg-neutral-800 transition-all"
        >
          Save Reflection
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-neutral-700">Past Reflections</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {existingReflections.slice().reverse().map((r) => (
            <div key={r.id} className="p-6 bg-white rounded-3xl border border-neutral-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-neutral-400">{r.date}</span>
                <span className="text-lg">{['😔', '😕', '😐', '🙂', '🤩'][r.mood-1]}</span>
              </div>
              <p className="text-neutral-600 text-sm line-clamp-3 leading-relaxed">{r.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReflectionLog;
