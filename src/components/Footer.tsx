import React from 'react';
import logoImg from '../assets/images/regenerated_image_1779260778300.jpg';

export default function Footer() {
  const socialLinks = [
    { icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>, href: "https://www.facebook.com/SNJES2050", label: "Facebook" }
  ];

  return (
    <footer className="bg-[#070F1F] text-white/50 pt-20 px-6 md:px-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pb-12 border-b border-white/10 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center p-0.5 overflow-hidden border border-gold/30">
                <img src={logoImg} alt="SNJES Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-white leading-tight">Shree Navin Jyoti English School</div>
                <div className="text-[11px] text-gold tracking-widest uppercase">Est. 2050 B.S.</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm">
              Committed to nurturing bright minds and building responsible citizens in the community of Nagarjun, Bhimdhunga, Kathmandu.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold hover:-translate-y-1 transition-all">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[13px] font-bold text-white uppercase tracking-wider mb-6">Quick Links</h5>
            <ul className="flex flex-col gap-3">
              {['About Us', 'Academic Programs', 'Facilities', 'Testimonials', 'Notice Board'].map(link => (
                <li key={link}><a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm hover:text-gold-light transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[13px] font-bold text-white uppercase tracking-wider mb-6">Programs</h5>
            <ul className="flex flex-col gap-3">
              {['Nursery & KG', 'Primary Level (1–5)', 'Lower Secondary (6–8)', 'Secondary (9–10)', 'Co-Curricular'].map(item => (
                <li key={item}><a href="#programs" className="text-sm hover:text-gold-light transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[13px] font-bold text-white uppercase tracking-wider mb-6">Contact</h5>
            <ul className="flex flex-col gap-3">
              <li className="text-sm">Nagarjun-8, Bhimdhunga</li>
              <li className="text-sm">Kathmandu, Nepal</li>
              <li className="text-sm">9:45 AM – 4 PM (Sun–Fri)</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[13px]">
          <span>© 2083 BS Shree Navin Jyoti English School.</span>
          <span>
            Made with ❤️ for SNJES Community | <a href="https://www.facebook.com/SNJES2050" target="_blank" rel="noreferrer" className="text-gold-light hover:underline">facebook.com/SNJES2050</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
