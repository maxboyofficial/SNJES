import React from 'react';

export default function WhyUs() {
  const points = [
    {
      num: '01',
      title: 'Holistic Education',
      desc: 'Academic achievement paired with emotional, social, and moral development for well-rounded students.',
      delay: ''
    },
    {
      num: '02',
      title: 'Experienced Faculty',
      desc: 'Dedicated educators with years of experience who are passionate about inspiring the next generation.',
      delay: 'delay-100'
    },
    {
      num: '03',
      title: 'Strong Community',
      desc: 'A close-knit school family where every student, parent, and teacher works together toward success.',
      delay: 'delay-200'
    },
    {
      num: '04',
      title: 'Peaceful Location',
      desc: 'Situated in the green hills of Bhimdhunga, away from city noise — an ideal atmosphere for learning.',
      delay: 'delay-300'
    }
  ];

  return (
    <section id="why" className="bg-navy py-16 lg:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 px-4 py-1.5 rounded-full mb-5 text-gold-light text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            Why Choose Us
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 reveal delay-100">
            The <span className="text-gold">SNJES</span> Difference
          </h2>
          <p className="text-white/55 text-base lg:text-lg max-w-lg mx-auto lg:mx-0 mb-12 lg:mb-16 reveal delay-200">
            We go beyond textbooks to prepare students for life's challenges.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-px lg:bg-white/10">
          {points.map((p, i) => (
            <div key={i} className={`bg-white/5 lg:bg-navy/95 border border-white/5 p-7 lg:p-9 rounded-xl lg:rounded-none transition-all duration-300 hover:bg-gold/10 hover:border-gold/20 group reveal ${p.delay}`}>
              <div className="font-serif text-4xl lg:text-5xl font-black text-gold/20 leading-none mb-4 transition-colors duration-300 group-hover:text-gold/50">
                {p.num}
              </div>
              <h4 className="font-serif text-xl font-bold text-white mb-3">
                {p.title}
              </h4>
              <p className="text-sm text-white/50 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
