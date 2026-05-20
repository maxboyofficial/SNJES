/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Programs from './components/Programs';
import WhyUs from './components/WhyUs';
import Facilities from './components/Facilities';
import Testimonials from './components/Testimonials';
import NoticeBoardPage from './components/NoticeBoardPage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'notices'>('home');
  
  useReveal([currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#notices' || hash === '#notice-board') {
        setCurrentPage('notices');
        window.scrollTo({ top: 0 });
      } else {
        setCurrentPage('home');
        if (hash) {
          const id = hash.slice(1);
          const element = document.getElementById(id);
          if (element) {
            setTimeout(() => {
              element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (page: 'home' | 'notices') => {
    if (page === 'notices') {
      window.location.hash = '#notices';
    } else {
      window.location.hash = '';
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0 });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-warm-white">
      <Loader />
      
      {currentPage === 'home' ? (
        <>
          <Navbar onOpenNotices={() => navigateToPage('notices')} />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Programs />
            <WhyUs />
            <Facilities />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </>
      ) : (
        <NoticeBoardPage onBackToHome={() => navigateToPage('home')} />
      )}

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-11 h-11 rounded-lg bg-gold text-navy flex items-center justify-center cursor-pointer text-xl z-[99] transition-all duration-300 shadow-2xl shadow-gold/40 border-none ${
          showScrollTop ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-4'
        } hover:-translate-y-1 active:scale-90`}
      >
        ↑
      </button>
    </div>
  );
}
