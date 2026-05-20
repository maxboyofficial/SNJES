import React from 'react';

export default function Marquee() {
  const items = [
    "Academic Excellence", "Character Building", "Holistic Development", 
    "Qualified Teachers", "Sports & Culture", "Creative Learning", 
    "Safe Environment", "Community Values"
  ];

  return (
    <div className="bg-gold py-4 overflow-hidden">
      <div className="flex w-fit animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-3 px-10 font-bold text-sm text-navy tracking-wider uppercase">
            {item}
            <span className="w-1.5 h-1.5 bg-navy/40 rounded-full"></span>
          </span>
        ))}
      </div>
    </div>
  );
}
