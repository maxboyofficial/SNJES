import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MoreVertical, X, Facebook, Instagram, Smartphone, Mail, Phone, ExternalLink, MessageSquare } from 'lucide-react';
import logoImg from '../assets/images/regenerated_image_1779260778300.jpg';

interface NavbarProps {
  onOpenNotices: () => void;
}

export default function Navbar({ onOpenNotices }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSocialModal, setShowSocialModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed z-50 left-4 right-4 mx-auto max-w-7xl transition-all duration-400 ease-in-out border border-white/20 shadow-xl ${
          scrolled 
            ? 'bg-white/10 backdrop-blur-xl py-1.5 px-6 md:px-10 rounded-full top-2' 
            : 'bg-white/5 backdrop-blur-lg py-2.5 px-6 md:px-10 rounded-full top-2'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-12">
          <a href="#hero" className="flex items-center gap-3 no-underline group shrink-0">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform duration-300 overflow-hidden border border-gold/30 shadow-md shadow-gold/10">
              <img src={logoImg} alt="SNJES Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="font-serif text-sm lg:text-base font-bold leading-tight flex flex-col">
              <span className="hidden xs:block text-white-blurry-outline">Shree Navin Jyoti School</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] font-bold font-sans text-[#cdd416] w-[53.125px] h-[13.25px] inline-block tracking-widest uppercase hidden sm:block">S.N.J.E.S</span>
                <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block"></span>
                <span className="text-[10px] md:text-xs text-red-500 font-bold font-sans tracking-wide">"Knowledge Is Power"</span>
              </div>
            </div>
          </a>

          <div className="flex items-center gap-4">
            {/* Unified 3-line hamburger button */}
            <button 
              className="w-10 h-10 rounded-full bg-[#4159e6] hover:bg-[#4159e6]/90 active:scale-95 border border-white/10 flex flex-col items-center justify-center gap-1 transition-all duration-200 focus:outline-none shadow-md cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              id="hamburger-nav-btn"
            >
              <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 transform origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 transform origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Unified Overlay dropdown menu (Full width on mobile, stylish right-floated card on desktop) */}
        <div className={`absolute top-[calc(100%+12px)] left-0 w-full md:left-auto md:right-0 md:w-80 bg-navy/95 rounded-2xl transition-all duration-300 transform origin-top-right overflow-hidden ${
          mobileMenuOpen 
            ? 'max-h-[500px] py-6 px-6 border border-white/10 backdrop-blur-2xl opacity-100 scale-100 shadow-2xl z-50' 
            : 'max-h-0 opacity-0 scale-95 pointer-events-none'
        }`}>
          <ul className="flex flex-col items-center md:items-start gap-4">
            {navLinks.map((link) => (
              <li key={link.name} className="w-full text-center md:text-left">
                <a 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white hover:text-gold text-base font-bold tracking-wide transition-colors block py-1.5"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="w-full border-t border-white/10 my-1"></li>
            <li className="w-full text-center md:text-left">
              <button 
                onClick={() => {
                  onOpenNotices();
                  setMobileMenuOpen(false);
                }}
                className="text-gold hover:text-gold-light text-base font-extrabold tracking-wide transition-colors cursor-pointer w-full text-center md:text-left py-1.5 flex items-center justify-center md:justify-start gap-2"
              >
                <span>📢</span> Notices and Videos
              </button>
            </li>
            <li className="w-full text-center md:text-left">
              <button 
                onClick={() => {
                  setShowSocialModal(true);
                  setMobileMenuOpen(false);
                }}
                className="text-white/95 hover:text-gold text-sm font-semibold tracking-wide transition-colors block py-1.5 w-full text-center md:text-left flex items-center justify-center md:justify-start gap-2 cursor-pointer border-none bg-transparent"
              >
                <span>🌐</span> School Social Media
              </button>
            </li>
            <li className="w-full mt-3">
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-gold hover:bg-gold-light text-navy px-6 py-2.5 rounded-xl font-bold text-sm block text-center hover:-translate-y-0.5 transition-all shadow-md"
              >
                Enquire Now
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Social Media Connection Modal / Window Overlay */}
      <AnimatePresence>
        {showSocialModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Glass Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSocialModal(false)}
              className="absolute inset-0 bg-navy/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Card Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="bg-gradient-to-b from-cream to-white border border-gold/30 rounded-2xl p-4 sm:p-5 md:p-6 max-w-[360px] sm:max-w-md w-full shadow-2xl relative overflow-hidden z-10 hover:shadow-gold/10 transition-all duration-500"
              id="social-media-popup"
            >
              {/* Top gradient glowing element */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-gold to-navy"></div>
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none"></div>

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 border border-gold/30 shadow-sm shrink-0">
                    <img src={logoImg} alt="S.N.J.E.S Crest" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-navy leading-none">School Social Hub</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
                      <p className="text-[9px] text-navy/60 font-bold tracking-wider uppercase">Official Directory</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSocialModal(false)}
                  className="w-8 h-8 rounded-full bg-navy/5 hover:bg-navy/10 text-navy flex items-center justify-center transition-all cursor-pointer border-none focus:outline-none hover:rotate-90 active:scale-95"
                  aria-label="Close social media connect modal"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Explanation text */}
              <p className="text-xs text-text-mid leading-relaxed mb-4">
                Stay updated and connected with Shree Navin Jyoti English School. Select a preferred official channel below.
              </p>

              {/* Integration Channels Container */}
              <div className="space-y-2 max-h-[45vh] sm:max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
                {/* Facebook connect */}
                <motion.a 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 }}
                  href="https://www.facebook.com/SNJES2050" 
                  target="_blank" 
                  rel="noreferrer"
                  onClick={() => setShowSocialModal(false)}
                  className="flex items-center justify-between p-3 bg-white/75 hover:bg-[#3b5998]/5 text-navy rounded-xl border border-gray-100 hover:border-[#3b5998]/30 transition-all duration-300 shadow-sm group active:scale-[0.98] min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#3b5998]/10 text-[#3b5998] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform shrink-0">
                      <Facebook className="w-4.5 h-4.5 fill-[#3b5998]/10" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs sm:text-sm text-navy group-hover:text-[#3b5998] transition-colors">Official Facebook</span>
                      <span className="text-[9px] text-[#3b5998] tracking-wide font-medium uppercase mt-0.5 block">@snjes2050</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-[#3b5998]/10 px-2 py-0.5 rounded-full text-[9px] text-[#3b5998] font-bold group-hover:bg-[#3b5998] group-hover:text-white transition-all shrink-0">
                    <span>Follow</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </motion.a>

                {/* Instagram Connect */}
                <motion.a 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  href="https://www.instagram.com/snjes2050/" 
                  target="_blank" 
                  rel="noreferrer"
                  onClick={() => setShowSocialModal(false)}
                  className="flex items-center justify-between p-3 bg-white/75 hover:bg-[#E1306C]/5 text-navy rounded-xl border border-gray-100 hover:border-[#E1306C]/30 transition-all duration-300 shadow-sm group active:scale-[0.98] min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform shrink-0">
                      <Instagram className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs sm:text-sm text-navy group-hover:text-[#E1306C] transition-colors">Official Instagram</span>
                      <span className="text-[9px] text-[#E1306C] tracking-wide font-medium uppercase mt-0.5 block">@snjes2050</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-[#E1306C]/10 px-2 py-0.5 rounded-full text-[9px] text-[#E1306C] font-bold group-hover:bg-[#E1306C] group-hover:text-white transition-all shrink-0">
                    <span>Follow</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </motion.a>

                {/* Play Store App Connect */}
                <motion.a 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  href="https://play.google.com/store/apps/details?id=easysoft.com.easyschool.shreenavinjyoti&pcampaignid=web_share" 
                  target="_blank" 
                  rel="noreferrer"
                  onClick={() => setShowSocialModal(false)}
                  className="flex items-center justify-between p-3 bg-white/75 hover:bg-[#0F9D58]/5 text-navy rounded-xl border border-gray-100 hover:border-[#0F9D58]/30 transition-all duration-300 shadow-sm group active:scale-[0.98] min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0F9D58]/10 text-[#0F9D58] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform shrink-0">
                      <Smartphone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs sm:text-sm text-navy group-hover:text-[#0F9D58] transition-colors">Android Mobile App</span>
                      <span className="text-[9px] text-[#0F9D58] tracking-wide font-medium uppercase mt-0.5 block">EasySchool Portal</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-[#0F9D58]/10 px-2 py-0.5 rounded-full text-[9px] text-[#0F9D58] font-bold group-hover:bg-[#0F9D58] group-hover:text-white transition-all shrink-0">
                    <span>Get App</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </motion.a>

                {/* WhatsApp connect */}
                <motion.a 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  href="https://wa.me/9779849024768" 
                  target="_blank" 
                  rel="noreferrer"
                  onClick={() => setShowSocialModal(false)}
                  className="flex items-center justify-between p-3 bg-white/75 hover:bg-[#25D366]/5 text-navy rounded-xl border border-gray-100 hover:border-[#25D366]/30 transition-all duration-300 shadow-sm group active:scale-[0.98] min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#25D366]/10 text-[#128C7E] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform shrink-0">
                      <MessageSquare className="w-4.5 h-4.5 fill-[#25D366]/10" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs sm:text-sm text-navy group-hover:text-[#128C7E] transition-colors">Direct WhatsApp</span>
                      <span className="text-[9px] text-[#128C7E] tracking-wide font-medium uppercase mt-0.5 block">Chat Helpline</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-[#25D366]/10 px-2 py-0.5 rounded-full text-[9px] text-[#128C7E] font-bold group-hover:bg-[#25D366] group-hover:text-white transition-all shrink-0">
                    <span>Chat</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </motion.a>

                {/* Direct Phone Call */}
                <motion.a 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  href="tel:01-5215213"
                  onClick={() => setShowSocialModal(false)}
                  className="flex items-center justify-between p-3 bg-white/75 hover:bg-gold/5 text-navy rounded-xl border border-gray-100 hover:border-gold/30 transition-all duration-300 shadow-sm group active:scale-[0.98] min-h-[52px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 text-[#8b6914] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform shrink-0">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs sm:text-sm text-navy group-hover:text-gold-light transition-colors">Call Administrator</span>
                      <span className="text-[9px] text-[#8b6914] tracking-wide font-medium uppercase mt-0.5 block">Telephone</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-gold/10 px-2 py-0.5 rounded-full text-[9px] text-[#8b6914] font-bold group-hover:bg-gold-light group-hover:text-navy transition-all shrink-0">
                    <span>Call Now</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                </motion.a>
              </div>

              {/* Footer status label */}
              <div className="mt-4 pt-3 border-t border-navy/5 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[9px] font-mono text-navy/50 font-semibold tracking-wider uppercase">Active Live Helpline</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
