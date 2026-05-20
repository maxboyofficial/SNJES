import React from 'react';

export default function Facilities() {
  const facilities = [
    { emoji: '💻', title: 'Computer Lab', desc: 'Modern computers with internet access for digital literacy training.', delay: '' },
    { emoji: '🔭', title: 'Science Laboratory', desc: 'Equipped lab for practical experiments in Physics, Chemistry & Biology.', delay: 'delay-100' },
    { emoji: '🏟️', title: 'Sports Ground', desc: 'Open playground for football, volleyball, and outdoor activities.', delay: 'delay-200' },
    { emoji: '🍱', title: 'Canteen', desc: 'Hygienic and nutritious meals and snacks for students during school hours.', delay: 'delay-300' },
    { emoji: '🚌', title: 'Transport Service', desc: 'Safe and reliable school bus service covering nearby areas of Nagarjun.', delay: 'delay-400' },
  ];

  return (
    <section id="facilities" className="bg-section-bg py-16 lg:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 px-4 py-1.5 rounded-full mb-5 text-[#8B6914] text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            Our Facilities
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-tight mb-4 reveal delay-100">
            Modern <span className="text-gold">Infrastructure</span>
          </h2>
          <p className="text-text-mid text-base lg:text-lg max-w-lg mx-auto lg:mx-0 mb-10 lg:mb-14 reveal delay-200">
            We provide a conducive learning environment equipped with modern resources.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {facilities.map((f, i) => (
            <div key={i} className={`group bg-white rounded-xl p-5 lg:p-7 flex items-center gap-4 lg:gap-5 border border-black/5 transition-all duration-300 hover:translate-x-1 hover:shadow-xl hover:shadow-black/5 hover:border-l-4 hover:border-l-gold reveal ${f.delay}`}>
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gold/5 border border-gold/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold/15 group-hover:border-gold/30 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.25)] text-2xl lg:text-3xl select-none">
                <span className="transform duration-300 group-hover:rotate-6 inline-block">{f.emoji}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-[15px] lg:text-base font-bold text-text-dark mb-1 transition-colors group-hover:text-gold">{f.title}</h4>
                <p className="text-[12px] lg:text-[13px] text-text-light leading-snug">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
