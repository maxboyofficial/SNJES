import React from 'react';
import { motion } from 'motion/react';
import heroImg from '../assets/images/regenerated_image_1779260786040.jpg';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-navy overflow-hidden flex items-center pt-20">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,160,23,0.08)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(21,45,88,0.8)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.1)_0px,rgba(255,255,255,0.1)_1px,transparent_1px,transparent_80px),repeating-linear-gradient(0deg,rgba(255,255,255,0.1)_0px,rgba(255,255,255,0.1)_1px,transparent_1px,transparent_80px)]"></div>
      
      {/* Animated geometric shapes */}
      <div className="absolute w-[500px] h-[500px] -top-[100px] -right-[100px] border border-gold/15 rounded-full animate-hero-rotate"></div>
      <div className="absolute w-[300px] h-[300px] bottom-[50px] right-[100px] border border-gold/15 rounded-full animate-hero-rotate [animation-direction:reverse]"></div>
      <div className="absolute w-[200px] h-[200px] bottom-[100px] left-[100px] border border-gold/15 rounded-full animate-hero-rotate [animation-duration:15s]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 px-4 py-2 rounded-full mb-6 lg:mb-7"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            <span className="text-gold-light text-[10px] lg:text-xs font-medium tracking-widest uppercase">Est. 2050 B.S. — Nagarjun, Kathmandu</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="font-serif text-3xl md:text-6xl lg:text-7xl font-black text-white leading-[1.2] md:leading-[1.15] lg:leading-[1.1] mb-6 tracking-tight"
          >
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="inline-block"
            >
              Shaping
            </motion.span>{" "}
            <motion.span 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-gold inline-block"
            >
              Bright Futures,
            </motion.span>
            <br />
            <motion.span 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="inline-block"
            >
              One Child at a Time
            </motion.span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-base md:text-lg lg:text-xl text-white/70 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-light"
          >
            Welcome to <span className="text-white font-medium">Shree Navin Jyoti English School</span> — 
            a nurturing institution dedicated to holistic education, academic excellence, and character building in the heart of Bhimdhunga, Nagarjun.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 lg:mb-16"
          >
            <a href="#programs" className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy px-8 py-3.5 lg:py-4 rounded font-bold text-base hover:-translate-y-0.5 transition-all duration-300 shadow-xl shadow-gold/20">
              Explore Programs
            </a>
            <a href="#about" className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 lg:py-4 text-white/80 font-medium text-base hover:text-gold-light transition-colors group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 18 18" stroke="currentColor">
                <circle cx="9" cy="9" r="7.5" strokeWidth="1.5" />
                <path d="M6.5 9.5L8 11L11.5 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Learn More
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="grid grid-cols-3 gap-4 md:gap-10 border-t border-white/10 pt-8"
          >
            <div className="text-center lg:text-left">
              <div className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold-light leading-none">30+</div>
              <div className="text-[9px] md:text-xs text-white/50 mt-1 uppercase tracking-wider">Years Exp</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold-light leading-none">1000+</div>
              <div className="text-[9px] md:text-xs text-white/50 mt-1 uppercase tracking-wider">Students</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-gold-light leading-none">40+</div>
              <div className="text-[9px] md:text-xs text-white/50 mt-1 uppercase tracking-wider">Teachers</div>
            </div>
          </motion.div>
        </div>

        <div className="hidden lg:flex justify-center items-center">
          <div className="relative">
            <div className="absolute inset-0 w-[240px] h-[240px] border border-gold/20 rounded-full animate-hero-ring left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute inset-0 w-[290px] h-[290px] border border-gold/20 rounded-full animate-hero-ring [animation-delay:0.5s] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute inset-0 w-[340px] h-[340px] border border-gold/20 rounded-full animate-hero-ring [animation-delay:1s] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 w-[180px] h-[180px] rounded-full bg-white flex items-center justify-center shadow-2xl shadow-gold/30 overflow-hidden border-4 border-gold p-1">
              <img src={heroImg} alt="SNJES Logo" className="w-full h-full object-contain transition-transform duration-500 ease-out hover:scale-112 cursor-pointer" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
