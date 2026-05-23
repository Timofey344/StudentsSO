import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, TrendingUp, BarChart3, Brain, Droplets } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';

export default function StatsTab() {
  const { xp, level, sessions, moodLogs, health } = useGameStats();

  // Агрегация данных за последние 7 дней
  const weeklyData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({ day: d.toLocaleDateString('ru', { weekday: 'short' }), date: d.toISOString().split('T')[0] });
    }

    return days.map(day => {
      const daySessions = sessions.filter(s => s.date.startsWith(day.date));
      const totalMin = daySessions.reduce((sum, s) => sum + s.duration, 0);
      return { ...day, minutes: totalMin, xp: daySessions.reduce((sum, s) => sum + s.xp, 0) };
    });
  }, [sessions]);

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes), 1);
  const avgMood = moodLogs.length > 0 ? moodLogs.slice(0, 10).reduce((acc, curr) => acc + (curr.mood === 'В ударе' || curr.mood === 'Фокус' ? 2 : curr.mood === 'Спокойный' ? 1 : 0), 0) / Math.min(moodLogs.length, 10) : 0;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">📊 Аналитика</h1>
        <p className="text-slate-400">Твоя продуктивность в цифрах</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Trophy, label: 'Всего XP', value: xp, color: 'text-accent-purple' },
          { icon: TrendingUp, label: 'Уровень', value: level, color: 'text-accent-cyan' },
          { icon: Clock, label: 'Сессий', value: sessions.length, color: 'text-pink-400' },
          { icon: Brain, label: 'Индекс фокуса', value: Math.round(avgMood * 50) + '%', color: 'text-green-400' }
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-5 rounded-2xl border border-white/10 text-center">
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div className="glass p-6 rounded-2xl border border-white/10">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="text-accent-cyan" />
          <h3 className="text-xl font-bold">Активность за неделю</h3>
        </div>
        <div className="flex items-end justify-between gap-2 h-48 md:h-64">
          {weeklyData.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1">
              <motion.div 
                initial={{ height: 0 }} 
                animate={{ height: `${(d.minutes / maxMinutes) * 100}%` }} 
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="w-full bg-gradient-to-t from-accent-purple to-accent-cyan rounded-t-lg relative group cursor-pointer"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                  {d.minutes} мин • {d.xp} XP
                </div>
              </motion.div>
              <span className="text-xs text-slate-500">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Health & Mood Insights */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl border border-white/10">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Droplets className="text-blue-400" /> Здоровье</h3>
          <div className="space-y-3">
            {Object.entries(health).map(([key, val]) => (
              <div key={key} className="flex justify-between items-center text-sm">
                <span className="capitalize text-slate-400">{key === 'water' ? 'Вода' : key === 'sleep' ? 'Сон' : key === 'food' ? 'Еда' : 'Активность'}</span>
                <span className="font-mono text-white">{val} {key === 'water' ? 'ст.' : key === 'sleep' ? 'ч.' : key === 'food' ? 'прием.' : 'мин.'}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/10">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Brain className="text-pink-400" /> Последние настроения</h3>
          <div className="space-y-2">
            {moodLogs.slice(0, 4).map(log => (
              <div key={log.id} className="flex items-center gap-3 text-sm">
                <span className="text-xl">{log.emoji}</span>
                <span className="text-white">{log.mood}</span>
                <span className="ml-auto text-slate-500 text-xs">{log.time}</span>
              </div>
            ))}
            {moodLogs.length === 0 && <p className="text-slate-500 text-sm">Пока нет записей</p>}
          </div>
        </div>
      </div>
    </div>
  );
}