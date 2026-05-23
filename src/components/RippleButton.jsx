import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function RippleButton({ children, onClick, className, ...props }) {
  const btnRef = useRef(null);
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const newRipple = { x, y, size, id: Date.now() };
    
    setRipples(prev => [...prev, newRipple]);
    if (onClick) onClick(e);
  };

  return (
    <button 
      ref={btnRef} 
      onClick={handleClick} 
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {ripples.map(r => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 2, opacity: 0 }}
          exit={{ opacity: 0 }}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          className="absolute rounded-full bg-white/30 pointer-events-none"
        />
      ))}
      {children}
    </button>
  );
}