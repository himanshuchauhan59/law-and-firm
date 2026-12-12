import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { servicesData } from '../../data/servicesData';

export default function ServicesOverviewSection({ onRequestConsultation }) {
  const [expandedId, setExpandedId] = useState(servicesData[0]?.id || null);

  return (
    <section
      id="services-overview"
      className="relative w-full bg-[#F5F2ED] px-6 sm:px-10 lg:px-16 py-24 lg:py-32"
    >
      {/* Asymmetric Split Layout: Sticky Heading Left (5 cols) + Card-Free Hairline Practice Ledger Right (7 cols) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Editorial Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[#8C6B1F]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#8C6B1F]">
              OUR EXPERTISE
            </span>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0D1B1E] tracking-[-0.03em] leading-[1.05]">
            COMPREHENSIVE SOLUTIONS FOR{' '}
            <span className="font-serif-accent italic font-normal text-[#8C6B1F]">
              EVERY PROFESSIONAL NEED.
            </span>
          </h2>

          <p className="font-body text-sm sm:text-base text-[#0D1B1E]/70 font-light leading-relaxed max-w-md">
            End-to-end Chartered Accountancy, taxation, legal counsel, and business structuring managed by dedicated practice partners.
          </p>

          <div className="pt-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors group"
            >
              <span>View All Practice Details</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Open Practice Index Rows (Zero Box Cards) */}
        <div className="lg:col-span-7 divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
          {servicesData.map((service, index) => {
            const isOpen = expandedId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setExpandedId(service.id)}
                className="py-6 sm:py-8 transition-colors duration-200 group"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs font-bold text-[#8C6B1F] flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#0D1B1E]/50 block mb-1">
                        {service.category}
                      </span>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0D1B1E] group-hover:text-[#8C6B1F] tracking-tight transition-colors">
                        <Link to={`/services/${service.slug}`}>{service.title}</Link>
                      </h3>
                    </div>
                  </div>

                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] flex-shrink-0 transition-colors"
                    aria-label={`Explore ${service.title}`}
                  >
                    <span className="hidden sm:inline">Explore</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Single Clean Reveal Strip Without Nested Boxes */}
                <div
                  className={`pl-8 sm:pl-10 pr-2 transition-[max-height,opacity,margin] duration-300 overflow-hidden ${
                    isOpen ? 'max-h-56 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
                  }`}
                >
                  <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/70 leading-relaxed font-light mb-3 max-w-2xl">
                    {service.summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#0D1B1E]/55">
                      {service.scope.slice(0, 2).join(' · ')}
                    </span>
                    <button
                      onClick={() => onRequestConsultation(service.title)}
                      className="text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#8C6B1F] hover:text-[#0D1B1E] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Inquire on Scope
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
