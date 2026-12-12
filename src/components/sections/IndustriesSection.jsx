import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { industriesData } from '../../data/industriesData';

export default function IndustriesSection({ onRequestConsultation }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = industriesData[activeIndex] || industriesData[0];

  return (
    <section className="relative w-full bg-[#F5F2ED]">
      {/* Full-Bleed Split Interactive Showcase — Replaces 8 Small Cards with One Giant Visual & Hairline Index */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Huge Interactive Sector Photograph (6 cols, flush left/top/bottom) */}
        <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[540px] lg:min-h-[680px] bg-[#0D1B1E] overflow-hidden order-2 lg:order-1">
          <img
            key={activeIndustry.id}
            src={activeIndustry.image}
            alt={activeIndustry.name}
            className="w-full h-full object-cover object-[50%_25%] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060E10] via-[#060E10]/45 to-transparent pointer-events-none" />

          {/* Clean Unboxed Typographic Overlay on Lower Dark Scrim */}
          <div className="absolute bottom-8 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 lg:left-12 lg:right-12 text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-[#C9A84C]">
                {activeIndustry.category}
              </span>
              <span className="text-[11px] font-mono text-white/75">
                {activeIndustry.stats}
              </span>
            </div>

            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
              {activeIndustry.name}
            </h3>

            <p className="font-body text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-xl">
              {activeIndustry.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => onRequestConsultation(`Industry Advisory: ${activeIndustry.name}`)}
                className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.1em] text-[#C9A84C] hover:text-white transition-colors cursor-pointer"
              >
                <span>Advise on This Sector</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Interactive Sector Index (6 cols, Spacious Editorial Pacing) */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-between space-y-10 order-1 lg:order-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-px bg-[#8C6B1F]" />
                <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#8C6B1F]">
                  SECTOR DEPTH
                </span>
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0D1B1E] tracking-[-0.03em] leading-[1.05]">
                INDUSTRIES WE{' '}
                <span className="font-serif-accent italic font-normal text-[#8C6B1F]">
                  SERVE.
                </span>
              </h2>
              <p className="font-body text-sm text-[#0D1B1E]/65 font-light max-w-lg">
                Tailored statutory compliance, tax optimization frameworks, and commercial contracts calibrated to unique industry dynamics.
              </p>
            </div>

            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors flex-shrink-0 group"
            >
              <span>All Sectors</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Open 8-Sector Interactive Hairline Index (Zero Card Grid) */}
          <div className="divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
            {industriesData.map((ind, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full text-left py-4 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold transition-colors ${
                        isActive ? 'text-[#8C6B1F]' : 'text-[#0D1B1E]/40 group-hover:text-[#8C6B1F]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-heading font-bold text-sm sm:text-base tracking-tight truncate transition-colors ${
                        isActive ? 'text-[#8C6B1F]' : 'text-[#0D1B1E] group-hover:text-[#8C6B1F]'
                      }`}
                    >
                      {ind.name}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#0D1B1E]/50 flex-shrink-0 hidden sm:inline">
                    {ind.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
