import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Check, ArrowRight, Layers } from 'lucide-react';
import { industriesData } from '../data/industriesData';

export default function Industries() {
  const { onRequestConsultation } = useOutletContext();

  return (
    <div className="bg-[#FDFCF9] w-full">
      {/* Full-Width Hero */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-16 lg:py-20 px-6 sm:px-10 lg:px-16 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Sector Specialization
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            INDUSTRIES WE{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              COUNSEL.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Every vertical presents distinct supply chain complexities, tax structures, and regulatory bodies. We bring specialized industry acumen to every engagement.
          </p>
        </div>
      </section>

      {/* Unboxed Spacious 2-Column Editorial Features with Large Photography */}
      <section className="w-full px-6 sm:px-10 lg:px-16 py-16 lg:py-24 bg-[#FDFCF9]">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-16 lg:gap-y-20">
          {industriesData.map((ind) => (
            <article key={ind.id} className="group flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="relative h-72 sm:h-80 overflow-hidden bg-[#0D1B1E]">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="w-full h-full object-cover object-[50%_25%] group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E]/90 via-[#0D1B1E]/25 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#C9A84C] block">
                        {ind.category}
                      </span>
                      <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-0.5">
                        {ind.name}
                      </h2>
                    </div>
                    <span className="text-[10px] font-mono text-white/80 flex-shrink-0">
                      {ind.stats}
                    </span>
                  </div>
                </div>

                <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/75 leading-relaxed font-light">
                  {ind.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1">
                  {ind.keyServices.map((svc, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#0D1B1E]/85">
                      <Check className="w-3.5 h-3.5 text-[#8C6B1F] flex-shrink-0" />
                      <span className="truncate">{svc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCD6CB] flex items-center justify-between">
                <span className="text-xs text-[#0D1B1E]/55">
                  Dedicated Sector Partner Oversight
                </span>

                <button
                  onClick={() => onRequestConsultation(`Industry: ${ind.name}`)}
                  className="font-heading font-bold text-[11px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Request Sector Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8C6B1F]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
