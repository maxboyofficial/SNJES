import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/regenerated_image_1779260778300.jpg';

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: -40,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 bg-navy flex flex-col items-center justify-center z-[9999]"
          id="loader"
        >
          <div className="text-center relative px-6 max-w-md w-full">
            {/* Spinning/pulsing background glow */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [1, 1.08, 1],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -inset-10 bg-gold/15 rounded-full blur-3xl pointer-events-none left-1/2 top-[40px] -translate-x-1/2 -translate-y-1/2"
            />

            <motion.div 
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ 
                type: "spring",
                stiffness: 110,
                damping: 14,
                delay: 0.1 
              }}
              className="relative w-24 h-24 rounded-full bg-white flex items-center justify-center mx-auto mb-6 overflow-hidden shadow-2xl border-4 border-gold p-1"
            >
              <img src={logoImg} alt="SNJES Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="space-y-2"
            >
              <h2 className="font-serif text-lg md:text-xl font-bold text-white tracking-wide">
                Shree Navin Jyoti English School
              </h2>
              <p className="text-[10px] md:text-xs text-gold font-sans tracking-[3px] uppercase font-bold">
                Knowledge Is Power
              </p>
            </motion.div>

            {/* Loader progress indicator line */}
            <div className="w-40 h-[2px] bg-white/10 rounded-full mx-auto mt-8 overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ 
                  duration: 1.5, 
                  ease: "easeInOut",
                  delay: 0.2
                }}
                className="w-full h-full bg-gold"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

