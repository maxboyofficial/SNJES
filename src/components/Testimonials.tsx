import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      stars: '★★★★★',
      text: "My daughter has grown so much — academically and as a person. The teachers are attentive, caring, and truly invested in each child's success. We couldn't be happier.",
      author: 'Sunita Tamang',
      info: 'Parent of Grade 7 student',
      initials: 'ST',
      delay: ''
    },
    {
      stars: '★★★★★',
      text: "The school environment is peaceful and nurturing. My son improved his SEE scores significantly thanks to the dedicated coaching and regular practice sessions here.",
      author: 'Ram Prasad Bhandari',
      info: 'Parent of Grade 10 student',
      initials: 'RP',
      delay: 'delay-100'
    },
    {
      stars: '★★★★★',
      text: "We love how the school balances academics with culture and sports. The annual cultural program and sports day are highlights our family looks forward to every year!",
      author: 'Maya Karki',
      info: 'Parent of Grade 4 student',
      initials: 'MK',
      delay: 'delay-200'
    }
  ];

  return (
    <section id="testimonials" className="bg-warm-white py-16 lg:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 px-4 py-1.5 rounded-full mb-5 text-[#8B6914] text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            Voices
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-tight mb-10 lg:mb-14 reveal delay-100">
            What Parents <span className="text-gold">Say</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {testimonials.map((t, i) => (
            <div key={i} className={`bg-cream rounded-xl p-6 lg:p-9 border border-black/5 relative transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10 reveal ${t.delay}`}>
              <div className="font-serif text-6xl lg:text-8xl text-gold opacity-20 absolute top-2.5 right-6 leading-none">"</div>
              <div className="text-gold text-xs lg:text-sm mb-4">{t.stars}</div>
              <p className="text-sm lg:text-base text-text-mid leading-relaxed mb-6 italic relative z-10">
                {t.text}
              </p>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-navy flex items-center justify-center font-serif text-sm lg:text-base font-bold text-gold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-[13px] lg:text-sm font-bold text-text-dark">{t.author}</p>
                  <small className="text-[11px] lg:text-[12px] text-text-light">{t.info}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
