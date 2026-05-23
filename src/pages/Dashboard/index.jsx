import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import FocusTab from './FocusTab';
import RanksTab from './RanksTab';
import MoodTab from './MoodTab';
import HealthTab from './HealthTab';
import StatsTab from './StatsTab';
import RemindersTab from './RemindersTab';
import GooseAssistant from '../../components/GooseAssistant';
import { 
  LayoutGrid, Target, Trophy, LogOut, User, 
  BarChart3, Brain, HeartPulse, Bell, Edit3, Check,
  Clock, Zap, Moon, BookOpen, Coffee, Dices, Cloud, Stars
} from 'lucide-react';
import { useGameStats } from '../../hooks/useGameStats';
import RippleButton from '../../components/RippleButton';
import QuickNotes from '../../components/QuickNotes';

const navItems = [
  { id: 'focus', icon: Target, label: 'Focus' },
  { id: 'ranks', icon: Trophy, label: 'Ranks' },
  { id: 'mood', icon: Brain, label: 'Mood' },
  { id: 'health', icon: HeartPulse, label: 'Health' },
  { id: 'stats', icon: BarChart3, label: 'Stats' },
  { id: 'reminders', icon: Bell, label: 'Reminders' },
];

const themes = ['dark', 'light', 'cyberpunk', 'pastel'];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('focus');
  const { user, signOut } = useAuth();
  const { username, setUsername, theme, setTheme } = useGameStats();
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(username);

  const handleLogout = async () => {
    try { await signOut(); } catch (error) { console.error('Logout error:', error); }
  };

  const saveName = () => {
    if (tempName.trim()) setUsername(tempName.trim());
    setIsEditingName(false);
  };

  return (
    <div className="flex h-screen overflow-hidden transition-colors duration-500">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 flex-shrink-0 glass border-r border-white/5 flex flex-col justify-between py-6 z-20">
        <div className="flex flex-col gap-6 px-4 lg:px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center shadow-lg shadow-accent-purple/30">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <span className="hidden lg:block font-bold text-lg tracking-tight">FocusOS</span>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <RippleButton
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 border border-accent-purple/30'
                    : 'hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="hidden lg:block font-medium">{item.label}</span>
              </RippleButton>
            ))}
          </nav>
        </div>

        <div className="px-4 lg:px-6 space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden lg:block overflow-hidden flex-1">
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input 
                    value={tempName} 
                    onChange={e => setTempName(e.target.value)}
                    className="bg-transparent text-sm font-medium border-b border-accent-cyan focus:outline-none w-full"
                    autoFocus
                    onKeyDown={e => e.key === 'Enter' && saveName()}
                  />
                  <button onClick={saveName} className="text-accent-cyan"><Check className="w-3 h-3" /></button>
                </div>
              ) : (
                <p 
                  className="text-sm font-medium truncate cursor-pointer hover:text-accent-cyan flex items-center gap-2"
                  onClick={() => { setTempName(username); setIsEditingName(true); }}
                >
                  {username} <Edit3 className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                </p>
              )}
              <p className="text-xs opacity-60">Student</p>
            </div>
          </div>

          <div className="hidden lg:flex gap-2 justify-center">
            {themes.map(t => (
              <button 
                key={t} 
                onClick={() => setTheme(t)}
                className={`w-6 h-6 rounded-full border-2 transition-all ${theme === t ? 'border-current scale-110' : 'border-transparent opacity-40 hover:opacity-100'}`}
                style={{ background: t === 'dark' ? '#0a192f' : t === 'light' ? '#f8fafc' : t === 'cyberpunk' ? '#09090b' : '#fdf4ff' }}
                title={t}
              />
            ))}
          </div>
          
          <RippleButton
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className="hidden lg:block font-medium">Выйти</span>
          </RippleButton>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        {/*  ВОССТАНОВЛЕННЫЕ ЭМБЛЕМЫ */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="relative w-full h-full">
            {[
              { Icon: Brain, pos: { top: '10%', left: '8%' }, color: 'text-accent-purple', blur: 'blur-[2px]', speed: 22, delay: 0 },
              { Icon: Trophy, pos: { top: '25%', right: '12%' }, color: 'text-yellow-400', blur: 'blur-[1px]', speed: 26, delay: 2 },
              { Icon: Clock, pos: { bottom: '20%', left: '15%' }, color: 'text-accent-cyan', blur: 'blur-[3px]', speed: 19, delay: 1 },
              { Icon: Zap, pos: { top: '40%', right: '25%' }, color: 'text-pink-400', blur: 'blur-[2px]', speed: 24, delay: 3 },
              { Icon: Moon, pos: { top: '60%', left: '40%' }, color: 'text-purple-300', blur: 'blur-[1px]', speed: 28, delay: 0.5 },
              { Icon: BookOpen, pos: { bottom: '10%', right: '10%' }, color: 'text-slate-400', blur: 'blur-[2px]', speed: 21, delay: 4 },
              { Icon: Coffee, pos: { top: '15%', left: '50%' }, color: 'text-orange-400', blur: 'blur-[3px]', speed: 25, delay: 1.5 },
              { Icon: Dices, pos: { bottom: '35%', right: '40%' }, color: 'text-cyan-300', blur: 'blur-[1px]', speed: 23, delay: 2.5 },
              { Icon: Cloud, pos: { top: '50%', left: '25%' }, color: 'text-slate-500', blur: 'blur-[4px]', speed: 30, delay: 3.5 },
              { Icon: Stars, pos: { top: '70%', left: '60%' }, color: 'text-yellow-200', blur: 'blur-[2px]', speed: 27, delay: 0.8 },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={`absolute w-16 h-16 md:w-24 md:h-24 ${item.color} opacity-[0.07] ${item.blur}`}
                style={item.pos}
                animate={{
                  y: [0, -40, 20, 0],
                  x: [0, 30, -20, 0],
                  rotate: [0, 12, -8, 0],
                  scale: [1, 1.08, 0.92, 1]
                }}
                transition={{ duration: item.speed, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
              >
                <item.Icon className="w-full h-full" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Контент поверх */}
        <div className="relative z-10 p-6 lg:p-10 max-w-6xl mx-auto min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === 'focus' && <FocusTab />}
              {activeTab === 'ranks' && <RanksTab />}
              {activeTab === 'mood' && <MoodTab />}
              {activeTab === 'health' && <HealthTab />}
              {activeTab === 'stats' && <StatsTab />}
              {activeTab === 'reminders' && <RemindersTab />}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <QuickNotes />
        <GooseAssistant />
      </main>
    </div>
  );
}