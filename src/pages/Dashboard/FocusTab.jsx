import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Settings, Trophy, Zap, X } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';

export default function FocusTab() {
  const { settings: rawSettings, updateSettings, addSession } = useGameStats();
  const settings = rawSettings || { focusMinutes: 25, breakMinutes: 5 };
  
  const [showSettings, setShowSettings] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.focusMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const xpReward = Math.round(settings.focusMinutes * 1.2); // Динамический XP

  useEffect(() => {
    setTimeLeft(settings.focusMinutes * 60);
  }, [settings.focusMinutes]);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (!isBreak) {
        setShowCelebration(true);
        addSession(settings.focusMinutes, xpReward);
        setTimeout(() => { setShowCelebration(false); setIsBreak(true); setTimeLeft(settings.breakMinutes * 60); }, 2000);
      } else {
        setIsBreak(false);
        setTimeLeft(settings.focusMinutes * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak, settings, addSession, xpReward]);

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  const progress = ((isBreak ? settings.breakMinutes : settings.focusMinutes) * 60 - timeLeft) / ((isBreak ? settings.breakMinutes : settings.focusMinutes) * 60);
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress * circumference);

  return (
    <div className="space-y-8 relative">
      {/* Celebration Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <motion.div 
              animate={{ y: [-20, 0, -20] }} transition={{ repeat: Infinity, duration: 1 }}
              className="glass p-8 rounded-3xl border border-accent-purple/50 shadow-2xl shadow-accent-purple/40 text-center"
            >
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gradient mb-2">Сессия завершена!</h2>
              <p className="text-xl text-accent-cyan font-bold">+{xpReward} XP</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{isBreak ? '☕ Перерыв' : '🎯 Фокус'}</h1>
          <p className="text-slate-400 mt-1">Награда: <span className="text-accent-purple font-bold">+{xpReward} XP</span></p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)} className="glass p-3 rounded-xl hover:bg-white/10 transition-colors">
          <Settings className="w-6 h-6" />
        </button>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="glass p-5 rounded-2xl border border-white/10 mb-6 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1 w-full">
                <label className="text-xs text-slate-400 mb-2 block">Время фокуса (мин)</label>
                <input type="range" min="5" max="60" step="5" value={settings.focusMinutes} onChange={e => updateSettings({ focusMinutes: Number(e.target.value) })} className="w-full accent-accent-purple" />
                <div className="flex justify-between text-xs text-slate-500 mt-1"><span>5</span><span>{settings.focusMinutes} мин</span><span>60</span></div>
              </div>
              <div className="flex-1 w-full">
                <label className="text-xs text-slate-400 mb-2 block">Время перерыва (мин)</label>
                <input type="range" min="1" max="20" step="1" value={settings.breakMinutes} onChange={e => updateSettings({ breakMinutes: Number(e.target.value) })} className="w-full accent-accent-cyan" />
                <div className="flex justify-between text-xs text-slate-500 mt-1"><span>1</span><span>{settings.breakMinutes} мин</span><span>20</span></div>
              </div>
              <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timer Circle */}
      <div className="flex justify-center relative">
        {/* Background Pulse Effect */}
        {isActive && (
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }} 
            transition={{ duration: 3, repeat: Infinity }}
            className={`absolute w-80 h-80 rounded-full blur-3xl ${isBreak ? 'bg-accent-cyan/30' : 'bg-accent-purple/30'}`}
          />
        )}
        <div className="relative w-80 h-80 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="160" cy="160" r="120" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
            <motion.circle
              cx="160" cy="160" r="120"
              stroke={isBreak ? '#06b6d4' : '#7c3aed'}
              strokeWidth="8" fill="none" strokeLinecap="round"
              animate={{ strokeDashoffset }}
              style={{ strokeDasharray: circumference, filter: `drop-shadow(0 0 15px ${isBreak ? '#06b6d4' : '#7c3aed'})` }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-6xl font-bold tabular-nums">{formatTime(timeLeft)}</span>
            <span className="text-slate-400 mt-2">{isBreak ? 'Отдыхай' : 'Работай'}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        <button onClick={() => setIsActive(!isActive)} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all ${isActive ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-gradient-to-r from-accent-purple to-accent-pink text-white shadow-lg shadow-accent-purple/30'}`}>
          {isActive ? <Pause /> : <Play />} {isActive ? 'Пауза' : 'Старт'}
        </button>
        <button onClick={() => { setIsActive(false); setTimeLeft(isBreak ? settings.breakMinutes * 60 : settings.focusMinutes * 60); }} className="flex items-center gap-2 px-6 py-4 rounded-2xl glass font-bold hover:bg-white/10">
          <RotateCcw /> Сброс
        </button>
      </div>
    </div>
  );
}