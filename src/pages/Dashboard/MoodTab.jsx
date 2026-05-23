import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Save, Trash2 } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';

const moods = [
    { emoji: '🔥', label: 'В ударе', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
    { emoji: '😎', label: 'Спокойный', color: 'text-cyan-500', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
    { emoji: '🤯', label: 'Перегруз', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
    { emoji: '🥱', label: 'Сонный', color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
    { emoji: '🧐', label: 'Фокус', color: 'text-accent-purple', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  ];

const aiResponses = {
  'В ударе': 'Мозг на 500 МГц! Лови поток.',
  'Спокойный': 'Дзен-мастер активирован.',
  'Перегруз': 'Система перегрета. Тащи холодненькое...).',
  'Сонный': 'Батарея 12%. Требуется допинг.',
  'Фокус': 'Режим "Хатико" включен.',
};

export default function MoodTab() {
  // 🔥 ДОБАВИЛ deleteMoodLog
  const { moodLogs, addMoodLog, deleteMoodLog } = useGameStats();
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');

  const handleSave = () => {
    if (!selectedMood) return;
    const log = {
      id: Date.now(),
      mood: selectedMood.label,
      emoji: selectedMood.emoji,
      note,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      aiResponse: aiResponses[selectedMood.label]
    };
    addMoodLog(log);
    setSelectedMood(null);
    setNote('');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Mood Tracker</h1>
        <p className="text-slate-400">Как ты сейчас?</p>
      </div>

      <div className="glass p-6 md:p-8 rounded-3xl border border-white/10">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mb-8">
          {moods.map((m) => (
            <button key={m.label} onClick={() => setSelectedMood(m)} className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all border ${selectedMood?.label === m.label ? `${m.bg} ${m.border} scale-105` : 'bg-white/5 border-transparent hover:bg-white/10'}`}>
              <span className="text-3xl">{m.emoji}</span>
              <span className={`text-xs font-medium ${selectedMood?.label === m.label ? m.color : 'text-slate-400'}`}>{m.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selectedMood && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="p-4 rounded-xl bg-black/20 border border-white/5 mb-4 text-sm text-slate-300 italic">
                "{aiResponses[selectedMood.label]}"
              </div>
              <div className="flex gap-3">
                <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Заметка (почему так?)..." className="flex-1 bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-accent-purple/50 resize-none" rows="2" />
                <button onClick={handleSave} className="flex items-center justify-center w-14 h-14 rounded-xl bg-accent-purple hover:bg-accent-purple/80 transition-colors">
                  <Save className="w-6 h-6 text-white" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2 text-slate-200">
          <Sparkles className="text-accent-cyan" /> История
        </h3>
        {moodLogs.length === 0 ? (
          <div className="text-center py-10 text-slate-500 border border-dashed border-white/10 rounded-2xl">Пока нет записей.</div>
        ) : (
          <div className="grid gap-4">
            {moodLogs.map((entry) => (
              <motion.div 
                key={entry.id} 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                className="glass p-4 rounded-xl flex items-start gap-4 border border-white/5 group"
              >
                <div className="text-3xl">{entry.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white">{entry.mood}</span>
                    <span className="text-xs text-slate-500">{entry.time}</span>
                  </div>
                  <p className="text-sm text-slate-300 italic mb-2">"{entry.aiResponse}"</p>
                  {entry.note && <p className="text-sm text-slate-400 bg-white/5 p-2 rounded-lg">{entry.note}</p>}
                </div>
                
                {/* 🔥 КНОПКА УДАЛЕНИЯ */}
                <button 
                  onClick={() => deleteMoodLog(entry.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                  title="Удалить запись"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}