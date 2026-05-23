import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Crown, TrendingUp } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats'; // Импорт хука

const ranks = [
  { level: 1, title: 'Новичок', minXP: 0, icon: Star, color: 'text-slate-400' },
  { level: 2, title: 'Практик', minXP: 100, icon: Zap, color: 'text-cyan-400' },
  { level: 3, title: 'Мастер', minXP: 300, icon: Crown, color: 'text-purple-400' },
  { level: 4, title: 'Легенда', minXP: 600, icon: Trophy, color: 'text-yellow-400' },
  { level: 5, title: 'Кибер-Бог', minXP: 1000, icon: Crown, color: 'text-accent-pink' },
];

export default function RanksTab() {
  const { xp, level } = useGameStats(); // Получаем данные

  // Вычисляем прогресс
  const currentRank = ranks.find(r => r.level === level) || ranks[0];
  const nextRank = ranks.find(r => r.level === level + 1);
  
  const nextLevelXP = nextRank ? nextRank.minXP : currentRank.minXP + 500;
  const progress = Math.min(((xp - currentRank.minXP) / (nextLevelXP - currentRank.minXP)) * 100, 100);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Твой Ранг</h1>
        <p className="text-slate-400">Прокачивайся за учебные сессии</p>
      </div>

      {/* Текущий уровень */}
      <div className="glass p-8 rounded-3xl border border-accent-purple/30 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center shadow-2xl shadow-accent-purple/40 ring-4 ring-navy-900">
              <span className="text-5xl font-black">{level}</span>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-navy-900 rounded-full p-2 border border-white/10">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gradient mb-2">{currentRank.title}</h2>
            <div className="flex items-center gap-2 text-slate-400 mb-4">
              <TrendingUp className="w-4 h-4" />
              <span>{xp} XP всего</span>
            </div>

            <div className="space-y-2">
              <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{currentRank.minXP} XP</span>
                <span>{nextLevelXP} XP</span>
              </div>
            </div>
          </div>
        </div>
        {/* Background Effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-[80px] pointer-events-none" />
      </div>

      {/* Список всех рангов */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ranks.map((rank) => {
          const isUnlocked = level >= rank.level;
          const Icon = rank.icon;
          return (
            <div key={rank.level} className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${
              isUnlocked ? 'glass border-white/10' : 'bg-white/5 border-white/5 opacity-50 grayscale'
            }`}>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isUnlocked ? rank.color : 'text-slate-600'}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white">{rank.title}</h3>
                <p className="text-xs text-slate-500">Уровень {rank.level} • {rank.minXP} XP</p>
              </div>
              {level === rank.level && <span className="ml-auto text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded">CURRENT</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}