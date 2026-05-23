import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StickyNote, X, Trash2, Plus } from 'lucide-react';
import { useGameStats } from '../hooks/useGameStats';

export default function QuickNotes() {
  const { quickNotes, addQuickNote, deleteQuickNote } = useGameStats();
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    addQuickNote(text);
    setText('');
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass shadow-lg text-accent-purple hover:text-accent-pink transition-colors"
      >
        <StickyNote className="w-6 h-6" />
      </motion.button>

      {/* Notes Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed bottom-24 right-6 z-50 w-80 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[60vh]"
            >
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h3 className="font-bold flex items-center gap-2"><StickyNote className="w-4 h-4" /> Заметки</h3>
                <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-lg"><X className="w-4 h-4" /></button>
              </div>
              
              <div className="p-4 border-b border-white/10 flex gap-2">
                <input 
                  value={text} onChange={e => setText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                  placeholder="Быстрая мысль..." 
                  className="flex-1 bg-transparent border-b border-white/20 text-sm focus:outline-none focus:border-accent-cyan"
                />
                <button onClick={handleAdd} className="text-accent-cyan hover:text-accent-purple"><Plus className="w-5 h-5" /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {quickNotes.map(note => (
                  <motion.div key={note.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-3 bg-white/5 rounded-lg text-sm group relative hover:bg-white/10 transition-colors">
                    <p className="pr-6">{note.text}</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">{note.time}</span>
                    <button onClick={() => deleteQuickNote(note.id)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-opacity">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
                {quickNotes.length === 0 && <p className="text-center text-slate-500 text-xs py-4">Пусто...</p>}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}