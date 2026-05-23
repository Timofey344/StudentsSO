import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHRASES = [
  "Га-га-га! Ты опять прокрастинируешь?",
  "Хонк! Сделай ещё одну сессию, я верю в тебя!",
  "Твой уровень растёт быстрее, чем мои крылья!",
  "Не забудь попить воды, а то я клюну! 💧",
  "Я слежу за тобой через камеру... шутка! Или нет? 👀",
  "Хонк! Ты круче, чем гусь в Google Doodle!",
  "Перерыв окончен! Вставай, солдат! 🪖",
  "Если ты закончишь сессию, я станцую. 💃",
  "Га-га-га! Твой XP пахнет победой!",
  "Я не просто гусь, я твой мотивационный тренер! 🎓",
  "Хонк! Не бойся сложных задач, бойся скуки!",
  "Ты уже выпил 2 стакана воды? Нет? ПИТЬ! 🥛",
  "Твой фокус острее моего клюва! 🗡️",
  "Слушай, а можно мне тоже XP за моральную поддержку?",
  "Га-га-га! Ты почти на уровне 'Мастер'! Ещё чуть-чуть!"
];

function GooseAssistant() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState('');

  const showGoose = useCallback(() => {
    setCurrentPhrase(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 6000);
  }, []);

  useEffect(() => {
    let timer;
    const scheduleNext = () => {
      const delay = 45000 + Math.random() * 75000;
      timer = setTimeout(() => {
        showGoose();
        scheduleNext();
      }, delay);
    };
    timer = setTimeout(() => {
      showGoose();
      scheduleNext();
    }, 15000 + Math.random() * 15000);
    
    return () => clearTimeout(timer);
  }, [showGoose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed right-6 bottom-24 z-40 flex flex-col items-center gap-3 pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass px-5 py-3 rounded-2xl max-w-[260px] text-sm font-medium text-center shadow-xl border border-white/20 relative backdrop-blur-md"
          >
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[var(--glass-bg)] border-r border-b border-white/20 rotate-45" />
            {currentPhrase}
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0], rotate: [0, -2, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 md:w-20 md:h-20 cursor-pointer hover:scale-110 active:scale-95 transition-transform"
            onClick={() => setIsVisible(false)}
            title="Нажми, чтобы прогнать гуся"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
              <path d="M25 75 C15 65, 10 45, 20 35 C18 20, 30 15, 40 20 C45 10, 60 10, 65 20 C80 25, 85 40, 80 55 C75 75, 55 85, 35 80 C25 78, 25 75, 25 75Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5"/>
              <circle cx="48" cy="32" r="3.5" fill="#1E293B"/>
              <circle cx="49" cy="31" r="1" fill="#FFFFFF"/>
              <path d="M58 28 Q70 22 80 28 Q70 34 58 28" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5"/>
              <path d="M40 55 Q30 65 25 70" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none"/>
              <path d="M45 82 L40 92 M55 83 L60 93" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="42" cy="38" r="4" fill="#FECACA" opacity="0.6"/>
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default GooseAssistant;