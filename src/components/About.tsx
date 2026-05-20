import React from 'react';

export default function About() {
  const iconCards = [
    { icon: '📚', text: 'Quality Learning' },
    { icon: '🌱', text: 'Growth Mindset' },
    { icon: '🏆', text: 'Academic Awards' },
    { icon: '❤️', text: 'Caring Community' },
  ];

  const listItems = [
    "English medium instruction with strong emphasis on Nepali culture and values",
    "Experienced and dedicated teaching staff committed to each student's growth",
    "Regular extracurricular activities: cultural programs, sports day, debate competitions",
    "Affiliated with the Government of Nepal and following the national curriculum",
    "Safe, green, and peaceful campus environment ideal for learning"
  ];

  const valueChips = ["Discipline", "Integrity", "Creativity", "Respect", "Excellence"];

  return (
    <section id="about" className="bg-cream py-12 lg:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="relative reveal order-2 lg:order-1 max-w-sm mx-auto lg:max-w-none w-full">
          <div className="relative bg-navy rounded-lg overflow-hidden aspect-square sm:aspect-[4/3] flex items-center justify-center shadow-2xl">
            <div className="grid grid-cols-2 gap-2 lg:gap-4 p-4 lg:p-10">
              {iconCards.map((card, i) => (
                <div key={i} className="bg-white/5 border border-gold/20 rounded-lg p-3 lg:p-5 text-center transition-all hover:bg-gold/10 hover:-translate-y-1 shadow-inner shadow-gold/5">
                  <div className="text-xl lg:text-3xl mb-1 lg:mb-2">{card.icon}</div>
                  <p className="text-[9px] lg:text-[12px] text-white/60 font-bold uppercase tracking-widest">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 lg:-bottom-5 lg:-right-5 bg-gold text-navy p-4 lg:p-5 rounded-lg text-center shadow-2xl shadow-gold/40 z-10 scale-90 lg:scale-100">
            <span className="font-serif text-3xl lg:text-4xl font-black block leading-none">A+</span>
            <span className="text-[10px] lg:text-sm font-bold block mt-1 uppercase tracking-tight">4.0 GPA</span>
            <small className="text-[9px] lg:text-[11px] font-bold tracking-widest uppercase opacity-80">SEE Results</small>
          </div>
        </div>

        <div className="flex flex-col text-center lg:text-left items-center lg:items-start order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 px-4 py-1.5 rounded-full mb-5 text-[#8B6914] text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            About Our School
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-tight mb-4 reveal delay-100">
            Rooted in <span className="text-gold">Values,</span><br />Driven by Excellence
          </h2>
          <p className="text-base lg:text-lg text-text-mid leading-relaxed mb-8 max-w-xl reveal delay-200">
            Located in the serene hills of Bhimdhunga, Nagarjun 8, Shree Navin Jyoti English School has been a beacon of quality education for the local community since its establishment.
          </p>
          <ul className="flex flex-col gap-4 mb-8 text-left reveal delay-300">
            {listItems.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm lg:text-[15px] leading-relaxed text-text-mid">
                <span className="text-gold shrink-0 mt-1">✦</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 lg:gap-3 reveal delay-300">
            {valueChips.map((chip) => (
              <span key={chip} className="bg-navy text-white px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-medium hover:bg-navy-mid transition-colors cursor-default">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
