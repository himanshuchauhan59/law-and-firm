import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ProcessTimelineSection({ onRequestConsultation }) {
  const steps = [
    {
      number: "01",
      title: "Understand Your Requirements",
      subtitle: "Confidential Intake & Scoping",
      description: "We initiate an in-depth dialogue with key executive stakeholders to thoroughly assess financial, tax, or legal objectives, current operational records, and timeline sensitivities."
    },
    {
      number: "02",
      title: "Evaluate & Strategize",
      subtitle: "Multi-Disciplinary Assessment",
      description: "Our Chartered Accountants and Advocates cross-examine the matter through statutory lenses, identifying risk vectors, tax saving avenues, and defensible compliance architectures."
    },
    {
      number: "03",
      title: "Deliver Professional Solutions",
      subtitle: "Precision Execution & Filing",
      description: "Drafting ironclad commercial contracts, filing statutory returns, compiling audit papers, or delivering defensible valuation and advisory opinions with full documentation."
    },
    {
      number: "04",
      title: "Ongoing Support & Guidance",
      subtitle: "Continuous Compliance Monitoring",
      description: "Maintaining recurring compliance calendars, proactive alerts on upcoming statutory deadlines, and standing partner availability for urgent corporate counsel."
    }
  ];

  return (
    <section className="relative w-full bg-[#0D1B1E] text-white px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
      {/* Spacious Section Header */}
      <div className="w-full pb-12 lg:pb-16 mb-14 lg:mb-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#C9A84C]">
              ENGAGEMENT METHODOLOGY
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white tracking-[-0.03em] leading-[1.05]">
            A CLEARER PATH TO{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              PROFESSIONAL SOLUTIONS.
            </span>
          </h2>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <p className="font-body text-sm text-white/60 font-light max-w-md lg:ml-auto leading-relaxed">
            Our structured 4-step framework guarantees complete transparency, rigorous diligence, and measurable peace of mind.
          </p>
        </div>
      </div>

      {/* Open Horizontal 4-Step Editorial Rail (Zero Box Cards) */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 lg:gap-x-12 gap-y-12">
        {steps.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="pt-6 border-t border-white/20 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-[#C9A84C]">
                {step.number}
              </span>
              <span className="w-2 h-2 bg-[#C9A84C]/80" />
            </div>

            <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-white/50 block">
              {step.subtitle}
            </span>

            <h3 className="font-heading font-bold text-lg sm:text-xl text-white tracking-tight">
              {step.title}
            </h3>

            <p className="font-body text-xs sm:text-sm text-white/60 leading-relaxed font-light">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Spacious Bottom Invitation Line */}
      <div className="w-full mt-14 lg:mt-16 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <span className="text-xs sm:text-sm text-white/60 font-light">
          Direct partner onboarding across all statutory and corporate engagements.
        </span>
        <button
          onClick={onRequestConsultation}
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] font-heading font-bold text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer rounded-none flex-shrink-0"
        >
          <span>Initiate Phase 01: Scoping Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
