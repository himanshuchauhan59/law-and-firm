import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function AboutPreviewSection({ onRequestConsultation }) {
  const highlights = [
    {
      title: "Dual Financial & Legal Acumen",
      description: "Eliminating the friction between financial controllership and legal counsel through synchronized partner oversight."
    },
    {
      title: "Strict Statutory Governance",
      description: "Zero tolerance for non-compliance with ICAI ethical standards, Companies Act, and Bar Council guidelines."
    },
    {
      title: "Pan-India Multi-Jurisdiction Execution",
      description: "Dedicated corporate presence in Mumbai, New Delhi, and Bengaluru with seamless digital delivery across all states."
    }
  ];

  return (
    <section className="relative w-full bg-[#FDFCF9]">
      {/* Edge-to-Edge 50/50 Full-Bleed Split with Spacious Narrative Pacing */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Full-Bleed Large Photograph (6 cols) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 relative min-h-[380px] lg:min-h-[640px] bg-[#0D1B1E] overflow-hidden order-2 lg:order-1"
        >
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80"
            alt="Corporate Advisory Board Consultation at Veritas Juris"
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E]/90 via-[#0D1B1E]/15 to-transparent pointer-events-none" />

          {/* Clean Borderless Editorial Caption Overlay (No Box Card) */}
          <div className="absolute bottom-8 left-6 right-6 lg:left-12 lg:right-12 text-white">
            <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-[#C9A84C] block">
              Ethical Practice
            </span>
            <p className="font-heading font-semibold text-sm sm:text-base text-white/95 mt-1">
              Adhering to ICAI & Bar Council Code of Ethics
            </p>
          </div>
        </motion.div>

        {/* Right Editorial Narrative Column (6 cols with generous vertical air) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-20 lg:py-28 flex flex-col justify-center space-y-7 order-1 lg:order-2"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-[#8C6B1F]" />
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#8C6B1F]">
                Firm Philosophy & Origin
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0D1B1E] tracking-[-0.03em] leading-[1.05]">
              YOUR PARTNER IN{' '}
              <span className="font-serif-accent italic font-normal text-[#8C6B1F]">
                PROFESSIONAL EXCELLENCE.
              </span>
            </h2>

            <p className="font-body text-sm sm:text-base text-[#0D1B1E]/80 leading-relaxed font-light max-w-xl">
              At <strong className="font-semibold text-[#0D1B1E]">{siteConfig.brand.name}</strong>, we have redefined how enterprises access top-tier advisory. Rather than operating in isolated silos, our Chartered Accountants, Tax Consultants, and Corporate Advocates collaborate as a unified multidisciplinary advisory board.
            </p>
          </div>

          {/* Open Typographic Index Rules (Zero Box Cards) */}
          <div className="divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
            {highlights.map((item, idx) => (
              <div key={idx} className="py-5 flex items-baseline gap-5">
                <span className="font-mono text-xs font-bold text-[#8C6B1F] flex-shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#0D1B1E]">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/65 leading-relaxed mt-1 font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D1B1E] hover:bg-[#1E3338] text-[#F5F2ED] font-heading font-bold text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 rounded-none"
            >
              <span>Read Full Firm Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A84C]" />
            </Link>
            <button
              onClick={onRequestConsultation}
              className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] underline underline-offset-4 decoration-[#DCD6CB] hover:decoration-[#8C6B1F] transition-colors duration-200 cursor-pointer"
            >
              <span>Request Case Discussion</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
