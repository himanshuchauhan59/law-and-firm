import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowUpRight, Check, Shield, Filter } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export default function Services() {
  const { onRequestConsultation } = useOutletContext();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Financial & Accounting',
    'Direct & Indirect Tax',
    'Risk & Verification',
    'Corporate Legal',
    'Secretarial & MCA',
    'Strategic Growth'
  ];

  const filteredServices =
    activeCategory === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#FDFCF9] w-full">
      {/* Full-Bleed Header */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-16 lg:py-20 px-6 sm:px-10 lg:px-16 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Practice Areas & Capabilities
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            MULTIDISCIPLINARY{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              ADVISORY PRACTICES.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Comprehensive Chartered Accountancy, taxation, corporate legal documentation, and business structuring calibrated to statutory frameworks and commercial growth.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge Category Filter Bar */}
      <section className="w-full bg-[#F5F2ED] border-b border-[#DCD6CB] py-3.5 px-6 sm:px-10 lg:px-16 sticky top-16 z-30">
        <div className="w-full flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-[#8C6B1F] flex-shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-none text-[11px] font-heading font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0D1B1E] text-[#C9A84C]'
                  : 'bg-[#FDFCF9] text-[#0D1B1E]/70 hover:bg-[#EAE4D9] hover:text-[#0D1B1E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Open Hairline Services Directory (Zero Card Boxes) */}
      <section className="w-full px-6 sm:px-10 lg:px-16 py-12 lg:py-20 bg-[#FDFCF9]">
        <div className="w-full divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
            >
              {/* Practice Identity (5 cols) */}
              <div className="lg:col-span-5 space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#8C6B1F]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#8C6B1F]">
                    {service.category}
                  </span>
                </div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0D1B1E] tracking-tight group-hover:text-[#8C6B1F] transition-colors">
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </h2>
                <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/65 leading-relaxed font-light max-w-lg">
                  {service.headline}
                </p>
              </div>

              {/* Scope Checklist (5 cols) */}
              <div className="lg:col-span-5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D1B1E]/45 block mb-2">
                  Core Practice Scope
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {service.scope.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#0D1B1E]/75">
                      <Check className="w-3.5 h-3.5 text-[#8C6B1F] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Actions (2 cols) */}
              <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 lg:text-right">
                <Link
                  to={`/services/${service.slug}`}
                  className="font-heading font-bold text-[11px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Detailed Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => onRequestConsultation(service.title)}
                  className="text-xs font-semibold text-[#8C6B1F] hover:underline cursor-pointer"
                >
                  Book Briefing
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Width Regulatory Distinctions Banner */}
      <section className="w-full bg-[#0D1B1E] text-white border-t border-white/10 px-6 sm:px-10 lg:px-16 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h4 className="font-heading font-bold text-base text-[#C9A84C]">
            Professional Boundaries & Regulatory Authorization
          </h4>
          <p className="text-xs text-white/70 leading-relaxed max-w-4xl">
            Services requiring statutory attestation under ICAI regulations are exclusively performed by certified Chartered Accountants. Legal opinions and litigation representations are rendered by licensed Advocates enrolled with the Bar Council of India.
          </p>
        </div>
        <button
          onClick={() => onRequestConsultation()}
          className="px-6 py-3 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] text-[11px] font-heading font-bold uppercase tracking-[0.08em] rounded-none transition-colors flex-shrink-0 cursor-pointer"
        >
          Discuss Engagement
        </button>
      </section>
    </div>
  );
}
