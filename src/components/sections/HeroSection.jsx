import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function HeroSection({ onRequestConsultation }) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const trackRef = useRef(null);

  // Bounded sticky scroll track: scales Hero smoothly from 1 (full fit below 64px Navbar) to 0.84 with 0px edge radius
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 64px', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.84], { clamp: true });
  const opacity = useTransform(scrollYProgress, [0.42, 0.92], [1, 0.3], { clamp: true });

  return (
    <>
      {/* Bounded Scroll Track — stays sticky below the 64px Navbar and never bleeds behind lower sections */}
      <div ref={trackRef} className="relative h-[140vh] bg-[#060E10]">
        <section className="sticky top-16 h-[calc(100dvh-4rem)] w-full flex items-center justify-center overflow-hidden bg-[#060E10]">
          <motion.div
            style={{ scale, opacity }}
            className="relative w-full h-full bg-[#0D1B1E] text-white overflow-hidden rounded-none border border-[#C9A84C]/25 will-change-transform"
          >
            {/* Full-Bleed Architectural Split — Zero Left/Right Dead Margin, Large Hero Imagery on Desktop & Mobile */}
            <div className="relative z-10 w-full h-full grid grid-cols-1 grid-rows-[auto_1fr] lg:grid-rows-none lg:grid-cols-12">
              {/* Left Editorial Column (6 cols desktop, compact top stack mobile) */}
              <div className="lg:col-span-6 relative flex flex-col justify-center px-5 py-6 sm:px-10 sm:py-10 lg:px-14 lg:py-12 bg-[#0D1B1E] border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-55" />
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#C9A84C] via-[#C9A84C]/35 to-transparent pointer-events-none" />

                <div className="relative z-10 space-y-3.5 sm:space-y-5 lg:space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-px bg-[#C9A84C]" />
                    <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#C9A84C]">
                      {siteConfig.brand.descriptor}
                    </span>
                  </div>

                  <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] text-white tracking-[-0.02em] leading-[1.08]">
                    Experienced<br />
                    lawyers are{' '}
                    <span className="font-serif-accent italic font-normal text-[#C9A84C]">
                      ready
                    </span>
                    <br />
                    to help
                  </h1>

                  <p className="font-body text-xs sm:text-base text-white/70 font-light max-w-lg leading-relaxed">
                    Our lawyers are enthusiastic, committed, and flexible.
                  </p>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-0.5 sm:pt-1">
                    <button
                      onClick={onRequestConsultation}
                      className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-none bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer group"
                    >
                      <span>Let's Talk</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </button>

                    <button
                      onClick={() => setIsVideoModalOpen(true)}
                      className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-white/80 hover:text-[#C9A84C] transition-colors duration-200 cursor-pointer group"
                    >
                      <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-none border border-white/25 group-hover:border-[#C9A84C] flex items-center justify-center transition-colors duration-200">
                        <Play className="w-3.5 h-3.5 translate-x-0.5" />
                      </span>
                      <span className="font-medium underline underline-offset-4 decoration-white/30 group-hover:decoration-[#C9A84C]">
                        Watch Video
                      </span>
                    </button>
                  </div>

                  {/* Social Links */}
                  <div className="pt-3 sm:pt-5 border-t border-white/10 flex items-center gap-2.5">
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-none border border-white/15 hover:border-[#C9A84C] bg-white/[0.04] hover:bg-[#C9A84C]/10 flex items-center justify-center text-white/75 hover:text-[#C9A84C] transition-colors duration-200"
                      aria-label="Twitter X"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>

                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-none border border-white/15 hover:border-[#C9A84C] bg-white/[0.04] hover:bg-[#C9A84C]/10 flex items-center justify-center text-white/75 hover:text-[#C9A84C] transition-colors duration-200"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8v-8.37M7.86 6.31a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
                      </svg>
                    </a>

                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-none border border-white/15 hover:border-[#C9A84C] bg-white/[0.04] hover:bg-[#C9A84C]/10 flex items-center justify-center text-white/75 hover:text-[#C9A84C] transition-colors duration-200"
                      aria-label="Telegram / WhatsApp"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
                      </svg>
                    </a>

                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-none border border-white/15 hover:border-[#C9A84C] bg-white/[0.04] hover:bg-[#C9A84C]/10 flex items-center justify-center text-white/75 hover:text-[#C9A84C] transition-colors duration-200"
                      aria-label="Instagram"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Portrait Panel — Full-Bleed Edge-to-Edge, Visible Unclipped Below Navbar on Desktop & Mobile */}
              <div className="lg:col-span-6 relative h-full min-h-[220px] overflow-hidden rounded-none bg-[#13252A]">
                <img
                  src="/images/hero-clean.jpg"
                  alt="Experienced lawyers ready to help"
                  className="w-full h-full object-cover object-top brightness-[0.95] contrast-[1.06] saturate-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B1E]/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E]/65 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* Corporate Overview Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/85">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl bg-[#0D1B1E] border border-white/15 rounded-none overflow-hidden shadow-2xl"
            >
              <div className="h-0.5 bg-gradient-to-r from-[#C9A84C] to-transparent" />
              <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-[#C9A84C]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                    Veritas Juris • Firm Overview & Practice Standards
                  </span>
                </div>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close video"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-video bg-[#060E10] flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
                  alt="Corporate Video Background"
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative z-10 text-center p-6 max-w-lg">
                  <div className="w-14 h-14 bg-[#C9A84C] text-[#0D1B1E] flex items-center justify-center mx-auto mb-5">
                    <Play className="w-6 h-6 translate-x-0.5" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-2">
                    Institutional Legal & Tax Excellence
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Watch our managing partners discuss multidisciplinary corporate advocacy, statutory rigor, and our proactive client advisory framework.
                  </p>
                  <div className="mt-6">
                    <button
                      onClick={() => {
                        setIsVideoModalOpen(false);
                        onRequestConsultation();
                      }}
                      className="px-6 py-3 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    >
                      Schedule Advisory Session Instead
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
