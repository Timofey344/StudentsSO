import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Target, Trophy, Brain, Zap, ArrowRight, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    { icon: Target, title: 'Фокус', desc: 'Таймер Pomodoro с XP наградой' },
    { icon: Trophy, title: 'Ранги', desc: 'Прокачивайся и получай достижения' },
    { icon: Brain, title: 'Настроение', desc: 'Отслеживай своё состояние' },
    { icon: Zap, title: 'Статистика', desc: 'Анализируй свою продуктивность' },
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-slate-100 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-cyan/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      {/* Floating Emblems */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-accent-purple/10"
            style={{
              top: `${15 + i * 15}%`,
              left: `${10 + (i % 3) * 40}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles className="w-12 h-12" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center shadow-2xl shadow-accent-purple/40"
          >
            <span className="text-4xl font-black text-white">F</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-pink bg-clip-text text-transparent">
            FocusOS
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto">
            Твоя операционная система продуктивности
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16 w-full"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-6 rounded-2xl border border-white/10 text-center group hover:border-accent-purple/30 transition-all"
            >
              <feature.icon className="w-10 h-10 mx-auto mb-3 text-accent-cyan group-hover:text-accent-purple transition-colors" />
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(124, 58, 237, 0.5)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/auth')}
            className="group px-10 py-4 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-pink font-bold text-lg text-white shadow-2xl shadow-accent-purple/30 flex items-center gap-3"
          >
            Начать путешествие
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-12 text-sm text-slate-500"
        >
          Создано с 💜 для студентов
        </motion.p>
      </div>
    </div>
  );
}