import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Plus, Trash2, Check, Clock, AlertCircle } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';

export default function RemindersTab() {
  const { reminders, addReminder, deleteReminder, toggleReminder, markNotified } = useGameStats();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [permission, setPermission] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default');

  const requestPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      setPermission(perm);
    }
  };

  const sendNotification = (reminder) => {
    if (permission === 'granted' && 'Notification' in window) {
      new Notification('🔔 FocusOS', {
        body: reminder.title,
        icon: '/vite.svg',
        tag: `reminder-${reminder.id}`
      });
      markNotified(reminder.id);
    }
  };

  // Проверка напоминаний каждую минуту
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      reminders.forEach(r => {
        if (!r.completed && !r.notified) {
          const reminderTime = new Date(r.time);
          if (now >= reminderTime && now - reminderTime < 60000) { // Сработало в течение минуты
            sendNotification(r);
          }
        }
      });
    };

    checkReminders();
    const interval = setInterval(checkReminders, 30000); // Проверяем каждые 30 сек
    return () => clearInterval(interval);
  }, [reminders, permission]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !time) return;
    addReminder(title, time);
    setTitle('');
    setTime('');
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const isTomorrow = d.toDateString() === new Date(now.getTime() + 86400000).toDateString();
    const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `Сегодня, ${timeStr}`;
    if (isTomorrow) return `Завтра, ${timeStr}`;
    return d.toLocaleDateString('ru', { day: 'numeric', month: 'short' }) + `, ${timeStr}`;
  };

  const isPast = (iso) => new Date(iso) < new Date();

  const sorted = [...reminders].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.time) - new Date(b.time);
  });

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">🔔 Напоминания</h1>
        <p className="text-slate-400">Не пропусти важное</p>
      </div>

      {permission !== 'granted' && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-xl border border-accent-cyan/30 bg-accent-cyan/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="text-accent-cyan" />
            <span className="text-sm text-slate-300">Включи уведомления, чтобы не пропустить</span>
          </div>
          <button onClick={requestPermission} className="px-4 py-2 rounded-lg bg-accent-cyan hover:bg-accent-cyan/80 text-white text-sm font-medium transition-colors">
            Разрешить
          </button>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="glass p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Что напомнить?" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-accent-purple/50" required />
          <input type="datetime-local" value={time} onChange={e => setTime(e.target.value)} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-purple/50" required />
        </div>
        <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-pink font-bold text-white shadow-lg hover:shadow-accent-purple/40 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> Добавить напоминание
        </button>
      </form>

      <div className="space-y-3">
        <AnimatePresence>
          {sorted.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 text-slate-500 border border-dashed border-white/10 rounded-2xl">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Пока нет напоминаний</p>
            </motion.div>
          ) : (
            sorted.map((r) => (
              <motion.div key={r.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className={`glass p-4 rounded-xl border flex items-start gap-4 transition-all ${r.completed ? 'opacity-60 border-white/5' : isPast(r.time) ? 'border-red-500/30 bg-red-500/5' : 'border-white/10'}`}>
                
                <button onClick={() => toggleReminder(r.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${r.completed ? 'bg-accent-cyan border-accent-cyan' : 'border-slate-500 hover:border-accent-cyan'}`}>
                  {r.completed && <Check className="w-4 h-4 text-navy-900" />}
                </button>

                <div className="flex-1 min-w-0">
                  <p className={`font-medium ${r.completed ? 'line-through text-slate-500' : 'text-white'}`}>{r.title}</p>
                  <div className="flex items-center gap-2 mt-1 text-sm">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className={isPast(r.time) && !r.completed ? 'text-red-400' : 'text-slate-400'}>{formatTime(r.time)}</span>
                    {isPast(r.time) && !r.completed && <span className="flex items-center gap-1 text-red-400 text-xs"><AlertCircle className="w-3 h-3" /> Просрочено</span>}
                    {r.notified && <span className="text-xs text-accent-cyan">✓ Уведомлено</span>}
                  </div>
                </div>

                <button onClick={() => deleteReminder(r.id)} className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}