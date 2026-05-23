import { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Moon, Utensils, Activity, Plus, Minus, BrainCircuit } from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';

const StatCard = ({ icon: Icon, label, value, unit, color, onInc, onDec, max }) => {
  const progress = Math.min((value / max) * 100, 100);
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="glass p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center">
      <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-opacity-10 ${color.bg}`}>
        <Icon className={`w-7 h-7 ${color.text}`} />
      </div>
      <h3 className="text-slate-400 font-medium mb-2">{label}</h3>
      <div className="text-4xl font-bold text-white mb-1">{value} <span className="text-lg text-slate-500">{unit}</span></div>
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-6">
        <motion.div animate={{ width: `${progress}%` }} className={`h-full rounded-full ${color.bg.replace('/20', '')}`} />
      </div>
      <div className="flex items-center gap-4">
        <button onClick={onDec} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300"><Minus className="w-5 h-5" /></button>
        <button onClick={onInc} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300"><Plus className="w-5 h-5" /></button>
      </div>
    </motion.div>
  );
};

export default function HealthTab() {
  const { health, updateHealth } = useGameStats(); // <-- Хук

  // Умный AI Ассистент
  const getAIAdvice = () => {
    const issues = [];
    if (health.water < 4) issues.push("Обезвоживание! Мозг ссыхается.");
    if (health.sleep < 6) issues.push("Критический недосып. Память отключена.");
    if (health.activity < 20) issues.push("Гиподинамия detected. Встань и походи.");
    if (health.food === 0) issues.push("Топливо не загружено.");
    
    if (issues.length === 0) return "Все системы в норме. Ты машина! 🤖";
    return issues.join(" ");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Health Stats</h1>
        <p className="text-slate-400">Биометрия студента</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Droplets} label="Вода" value={health.water} unit="ст." color={{ bg: 'bg-blue-500/20', text: 'text-blue-400' }} onInc={() => updateHealth('water', health.water + 1)} onDec={() => updateHealth('water', Math.max(0, health.water - 1))} max={12} />
        <StatCard icon={Moon} label="Сон" value={health.sleep} unit="ч." color={{ bg: 'bg-purple-500/20', text: 'text-purple-400' }} onInc={() => updateHealth('sleep', health.sleep + 0.5)} onDec={() => updateHealth('sleep', Math.max(0, health.sleep - 0.5))} max={12} />
        <StatCard icon={Utensils} label="Еда" value={health.food} unit="приема" color={{ bg: 'bg-orange-500/20', text: 'text-orange-400' }} onInc={() => updateHealth('food', health.food + 1)} onDec={() => updateHealth('food', Math.max(0, health.food - 1))} max={6} />
        <StatCard icon={Activity} label="Движение" value={health.activity} unit="мин." color={{ bg: 'bg-green-500/20', text: 'text-green-400' }} onInc={() => updateHealth('activity', health.activity + 10)} onDec={() => updateHealth('activity', Math.max(0, health.activity - 10))} max={120} />
      </div>

      {/* Dynamic AI Advice */}
      <div className="glass p-6 rounded-2xl border border-accent-cyan/30 bg-accent-cyan/5 flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-accent-cyan/20 flex items-center justify-center flex-shrink-0 animate-pulse">
          <BrainCircuit className="w-6 h-6 text-accent-cyan" />
        </div>
        <div>
          <h3 className="font-bold text-accent-cyan mb-1">AI Health Report</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {getAIAdvice()}
          </p>
        </div>
      </div>
    </div>
  );
}