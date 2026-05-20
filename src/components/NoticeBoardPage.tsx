import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Search, Calendar, Video, Film
} from 'lucide-react';
import logoImg from '../assets/images/regenerated_image_1779260778300.jpg';

interface VideoEntry {
  id: string;
  title: string;
  youtubeId: string;
  desc: string;
  publishedAt: string;
}

interface NoticeBoardPageProps {
  onBackToHome: () => void;
}

export default function NoticeBoardPage({ onBackToHome }: NoticeBoardPageProps) {
  const [videos] = useState<VideoEntry[]>([
    {
      id: 'pre-school-parents-day',
      title: "Pre-School Parent's Day & Exhibition : S.N.J.E.S",
      youtubeId: 'nGICOZzEFmU',
      desc: "Annual pre-school parent's day program and educational exhibition showcasing creative projects from our young learners.",
      publishedAt: 'Feb 1, 2025'
    },
    {
      id: 'abacus-competition',
      title: 'ABACUS Competition - S.N.J.E.S',
      youtubeId: 'W5V1DQd7sJI',
      desc: 'S.N.J.E.S Abacus development program, training young minds for rapid visual computations.',
      publishedAt: 'Mar 6, 2023'
    },
    {
      id: 'silver-jubilee',
      title: 'Shree Navin Jyoti English School - Silver Jublee Program',
      youtubeId: 'IyGXT0uVUuo',
      desc: 'Highlights, student performances, and celebratory milestones of our 25th anniversary program.',
      publishedAt: 'Feb 11, 2020'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  // Clear legacy caches to ensure clean storage
  useEffect(() => {
    localStorage.removeItem('snjes_notices');
    localStorage.removeItem('snjes_videos');
  }, []);

  // Filter videos based on search queries
  const filteredVideos = useMemo(() => {
    return videos.filter(v => {
      const cleanQuery = searchQuery.toLowerCase().trim();
      return !cleanQuery || 
        v.title.toLowerCase().includes(cleanQuery) || 
        v.desc.toLowerCase().includes(cleanQuery);
    });
  }, [videos, searchQuery]);

  return (
    <div className="min-h-screen bg-warm-white text-navy flex flex-col font-sans transition-all duration-300">
      
      {/* Navigation Header */}
      <header className="bg-navy border-b border-white/10 sticky top-0 z-50 shadow-lg px-4 md:px-10 py-3.5 backdrop-blur-md bg-navy/95">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToHome}
              className="group flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 hover:border-gold hover:bg-gold hover:text-navy text-white text-xs md:text-sm font-semibold transition-all shadow-md focus:outline-none cursor-pointer animate-fadeIn"
              id="back-home-btn"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Back to Home
            </button>
            <div className="h-6 w-[1px] bg-white/15 hidden xs:block"></div>
            <div className="flex items-center gap-2 group cursor-pointer" onClick={onBackToHome}>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-0.5 overflow-hidden shadow-inner shrink-0 leading-none">
                <img src={logoImg} alt="SNJES" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="hidden sm:block">
                <h4 className="font-serif text-white font-bold text-xs tracking-tight leading-none">Shree Navin Jyoti English School</h4>
                <span className="text-[9px] text-[#cdd416] font-bold uppercase tracking-widest block mt-0.5">S.N.J.E.S</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-10">
        
        {/* Banner Headers */}
        <div className="mb-10 text-center pb-6 border-b border-navy/5">
          <div className="max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <span className="inline-block px-3 py-1 bg-gold/15 text-gold font-bold text-xs rounded-full uppercase tracking-widest">
                Official Media Bulletins
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-navy leading-tight text-center" id="notices-main-title">
              Notices <span className="text-[#010101]">and Videos</span>
            </h1>
            <p className="text-text-mid text-sm mt-3 leading-relaxed text-center">
              Find official announcements, message updates, and celebrations from the archives of Shree Navin Jyoti English School.
            </p>
          </div>
        </div>

        {/* Notices and Videos Consolidated Layout */}
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Video Highlights Panel */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                  <Video className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h3 className="font-serif text-md font-bold text-navy">Video Highlights & Ceremonies</h3>
                  <p className="text-[10px] text-text-mid font-medium">Annual Day programs, events, and student highlights</p>
                </div>
              </div>

              {/* Video Search input */}
              <div className="relative w-full sm:w-64">
                <input 
                  type="text"
                  placeholder="Search video archives..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-cream placeholder-gray-400 text-navy border-none focus:outline-none rounded-xl py-2.5 pl-9 pr-4 text-xs font-semibold focus:ring-1 focus:ring-gold"
                />
                <Search className="w-3.5 h-3.5 text-gold absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredVideos.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                  key="no-videos"
                >
                  <Film className="w-8 h-8 text-gold-light mx-auto mb-2 stroke-[1.5]" />
                  <p className="text-xs text-text-mid">No videos match your search term.</p>
                </motion.div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6" key="videos-grid">
                  {filteredVideos.map((video) => (
                    <motion.article
                      key={video.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-cream/25 border border-gold/10 rounded-2xl p-1 overflow-hidden hover:shadow-md transition-all flex flex-col h-full"
                    >
                      {/* 16:9 Aspect ratio video player container */}
                      <div className="aspect-video w-full bg-black rounded-xl overflow-hidden relative shadow-sm">
                        <iframe 
                          src={`https://www.youtube.com/embed/${video.youtubeId}?si=tvR4Cp5Wbz4epTA6`}
                          title={video.title}
                          className="w-full h-full border-none"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        ></iframe>
                      </div>

                      {/* Text and publishing info */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[9px] text-navy font-mono font-bold flex items-center gap-1 bg-gold px-2 py-0.5 rounded uppercase">
                              <Calendar className="w-3 h-3 text-navy-dark shrink-0" />
                              <span>{video.publishedAt}</span>
                            </span>
                          </div>

                          <h4 className="font-serif text-sm font-bold text-navy leading-snug">
                            {video.title}
                          </h4>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Facebook community box */}
          <div className="bg-cream border border-gold/10 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h4 className="font-serif font-bold text-base text-navy mb-1">Follow Facebook Community Updates</h4>
              <p className="text-xs text-text-mid max-w-xl">
                We frequently host interactive assemblies, extracurricular activities, and festival celebrations on our offical school profile page.
              </p>
            </div>
            <a 
              href="https://www.facebook.com/SNJES2050" 
              target="_blank" 
              rel="noreferrer" 
              className="bg-navy hover:bg-navy-mid text-white font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap shadow-md cursor-pointer transition-all"
            >
              <span>📘</span> Visit Facebook Profile
            </a>
          </div>

        </div>

      </main>

      {/* Footer Branding Area */}
      <footer className="bg-navy border-t border-white/10 text-white/45 text-center py-6 text-xs mt-auto">
        <p className="font-medium text-white/55">Shree Navin Jyoti English School</p>
        <p className="mt-1">Nagarjun-8, Bhimdhunga, Kathmandu, Nepal</p>
        <div className="text-[10px] text-white/20 mt-2 font-mono">
          © {new Date().getFullYear()} S.N.J.E.S. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
