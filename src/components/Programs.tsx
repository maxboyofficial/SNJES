import React from 'react';

export default function Programs() {
  const programs = [
    {
      icon: '🌸',
      title: 'Nursery & KG',
      desc: 'A warm and playful environment where young learners develop foundational skills through activity-based learning, rhymes, art, and play.',
      grade: 'Pre-primary Level',
      delay: ''
    },
    {
      icon: '✏️',
      title: 'Primary School',
      desc: 'Building strong literacy, numeracy, and critical thinking skills in a structured yet nurturing classroom environment for grades 1–5.',
      grade: 'Grade 1 – 5',
      delay: 'delay-100'
    },
    {
      icon: '🔬',
      title: 'Lower Secondary',
      desc: 'Expanding knowledge across subjects with Science, Mathematics, Social Studies, and English as core learning pillars.',
      grade: 'Grade 6 – 8',
      delay: 'delay-200'
    },
    {
      icon: '📐',
      title: 'Secondary Level',
      desc: 'Rigorous preparation for SEE examinations with concept-based teaching, regular assessments, and expert guidance.',
      grade: 'Grade 9 – 10 (SEE)',
      delay: 'delay-300'
    },
    {
      icon: '🎨',
      title: 'Arts & Culture',
      desc: 'Music, dance, drawing, drama, and literary arts to develop creativity, self-expression, and cultural appreciation.',
      grade: 'All Levels',
      delay: 'delay-100'
    },
    {
      icon: '⚽',
      title: 'Sports & Fitness',
      desc: 'Physical education, inter-school competitions, yoga, and sports activities to build health, teamwork, and sportsmanship.',
      grade: 'All Levels',
      delay: 'delay-200'
    }
  ];

  return (
    <section id="programs" className="bg-warm-white py-12 lg:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-6 mb-8 lg:mb-16">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 px-4 py-1.5 rounded-full mb-4 lg:mb-5 text-[#8B6914] text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
              <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
              Academic Programs
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-[1.2] lg:leading-[1.1] reveal delay-100">
              What We <span className="text-gold">Offer</span>
            </h2>
          </div>
          <p className="text-text-mid text-sm lg:text-[17px] leading-relaxed max-w-[320px] text-center lg:text-left reveal">
            A comprehensive curriculum from early childhood to secondary level.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {programs.map((p, i) => (
            <div 
              key={i} 
              className={`bg-cream border border-black/5 rounded-xl p-6 lg:p-9 transition-all duration-300 cubic-bezier(0.25,0.8,0.25,1) group relative overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/10 reveal ${p.delay}`}
            >
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-navy flex items-center justify-center text-xl lg:text-2xl mb-4 lg:mb-5 transition-colors duration-300 group-hover:bg-gold">
                {p.icon}
              </div>
              <h3 className="font-serif text-xl lg:text-2xl font-bold text-text-dark mb-2 lg:mb-3">
                {p.title}
              </h3>
              <p className="text-[13px] lg:text-sm text-text-mid leading-relaxed mb-4 lg:mb-5">
                {p.desc}
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                {p.grade}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
