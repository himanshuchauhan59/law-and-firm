import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  const { onRequestConsultation } = useOutletContext();

  const values = [
    {
      title: "Uncompromising Integrity",
      description: "Rooted in our namesake 'Veritas' (Truth) and 'Juris' (Law), our advice prioritizes long-term statutory compliance and ethical soundness over expedient shortcuts."
    },
    {
      title: "Multidisciplinary Synchronization",
      description: "Financial, tax, and legal professionals sitting at the same table to evaluate corporate decisions, guaranteeing zero friction between tax filings and legal covenants."
    },
    {
      title: "Confidentiality & Discretion",
      description: "All client matters, corporate reorganizations, dispute strategies, and financial accounts are handled under strict confidentiality protocols."
    },
    {
      title: "Actionable Commercial Counsel",
      description: "We don't merely highlight legal or tax barriers—we architect legally robust, commercially viable solutions that enable business growth."
    }
  ];

  return (
    <div className="bg-[#FDFCF9] w-full">
      {/* Full-Bleed Editorial Page Hero */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-16 lg:py-24 px-6 sm:px-10 lg:px-16 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              About The Firm
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            INTEGRATED FINANCIAL &{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              LEGAL EXCELLENCE.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Founded in {siteConfig.brand.establishedYear}, {siteConfig.brand.name} serves as a trusted multidisciplinary advisory institution for high-growth enterprises, multinational corporations, promoters, and boards across India.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge 50/50 Story & Large Headquarters Split */}
      <section className="w-full bg-[#FDFCF9]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12">
          {/* Left Narrative (6 cols) */}
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-16 lg:py-24 space-y-6 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-[#8C6B1F]" />
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#8C6B1F]">
                Our Foundation
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0D1B1E] tracking-[-0.03em]">
              Bridging the Divide Between Finance and Commercial Law
            </h2>
            <p className="text-sm sm:text-base text-[#0D1B1E]/75 leading-relaxed font-light">
              Historically, Indian businesses engaged separate Chartered Accounting firms for audit and tax, and distinct law firms for commercial litigation and contracts. However, modern corporate transactions—from mergers and FDI infusions to GST input tax reconciliations—demand continuous synergy between financial ledgers and statutory laws.
            </p>
            <p className="text-sm sm:text-base text-[#0D1B1E]/75 leading-relaxed font-light">
              Veritas Juris & Associates was established to eliminate this structural divide. By housing certified Chartered Accountants (FCA), seasoned High Court Advocates, and Secretarial Governance advisors under a collaborative roof, we deliver seamless, risk-mitigated corporate strategy.
            </p>

            {/* Unboxed Stat Rule Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DCD6CB]">
              <div>
                <span className="font-heading font-black text-3xl text-[#8C6B1F]">18+</span>
                <p className="text-xs text-[#0D1B1E]/65 mt-1 leading-relaxed">Years of advisory excellence in Indian corporate jurisdictions.</p>
              </div>
              <div>
                <span className="font-heading font-black text-3xl text-[#0D1B1E]">1,250+</span>
                <p className="text-xs text-[#0D1B1E]/65 mt-1 leading-relaxed">Institutional and growth-stage corporate clients advised.</p>
              </div>
            </div>
          </div>

          {/* Right Large Full-Bleed Architectural Photo (6 cols) */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[600px] bg-[#0D1B1E] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
              alt="Corporate Headquarters"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E]/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-6 right-6 lg:left-12 lg:right-12 text-white">
              <span className="font-heading font-bold text-lg block">Peninsula Business Park</span>
              <span className="text-xs text-[#C9A84C]">Lower Parel, Mumbai Headquarters</span>
            </div>
          </div>
        </div>
      </section>

      {/* Open Principles Typographic Section (Zero Cards) */}
      <section className="w-full bg-[#0D1B1E] text-white px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="w-full pb-12 mb-12 border-b border-white/10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-[#C9A84C]" />
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
                Governing Principles
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-[-0.03em]">
              Principles That Anchor Every Engagement
            </h2>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {values.map((v, i) => (
            <div key={i} className="pt-6 border-t border-white/15 space-y-3">
              <span className="font-mono text-xs font-bold text-[#C9A84C] block">
                0{i + 1}
              </span>
              <h3 className="font-heading font-bold text-xl text-white">{v.title}</h3>
              <p className="font-body text-xs sm:text-sm text-white/65 leading-relaxed font-light">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open National Offices Strip (Zero Cards) */}
      <section className="w-full bg-[#F5F2ED] px-6 sm:px-10 lg:px-16 py-20 lg:py-24">
        <div className="w-full pb-12 mb-12 border-b border-[#DCD6CB] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-[#8C6B1F]" />
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#8C6B1F]">
                National Presence
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0D1B1E] tracking-[-0.03em]">
              Offices Across Major Financial & Regulatory Hubs
            </h2>
          </div>

          <button
            onClick={() => onRequestConsultation()}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D1B1E] hover:bg-[#1E3338] text-[#F5F2ED] font-heading font-bold text-xs uppercase tracking-[0.1em] rounded-none transition-colors cursor-pointer flex-shrink-0"
          >
            <span>Schedule Partner Consultation</span>
            <ArrowUpRight className="w-4 h-4 text-[#C9A84C]" />
          </button>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {siteConfig.contact.offices.map((office) => (
            <div key={office.city} className="pt-6 border-t border-[#DCD6CB] space-y-2">
              <span className="text-[10px] font-bold text-[#8C6B1F] block uppercase tracking-[0.16em]">{office.type}</span>
              <h3 className="font-heading font-bold text-xl text-[#0D1B1E]">{office.city}</h3>
              <p className="text-xs sm:text-sm text-[#0D1B1E]/65 leading-relaxed">{office.address}, {office.location}</p>
              <div className="pt-1 text-xs text-[#0D1B1E] font-mono font-medium">Tel: {office.phone}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
