import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChooseUsSection() {
  const pillars = [
    {
      number: '01',
      title: "Integrated Professional Services",
      description: "Chartered Accountants, Advocates, and Tax Specialists operating as one cohesive brain, eliminating discrepancies between tax filings, financial reporting, and commercial contracts."
    },
    {
      number: '02',
      title: "Client-Focused Solutions",
      description: "Direct partner engagement on every assignment. We reject boilerplate templates in favor of tailored strategies aligned with your specific commercial risks and capital structures."
    },
    {
      number: '03',
      title: "Regulatory Awareness & Foresight",
      description: "Continuous monitoring of MCA circulars, CBDT notifications, GST Council decisions, and High Court/Supreme Court tax precedents to prevent retrospective surprises."
    },
    {
      number: '04',
      title: "Transparent Communication",
      description: "Clear fee structures, predictable timelines, and unambiguous legal opinions. We demystify complex tax statutes and legal jargon into actionable executive directives."
    },
    {
      number: '05',
      title: "Business-Oriented Approach",
      description: "We view compliance not as an obstacle, but as a commercial enabler that enhances enterprise valuation, investor confidence, and banking creditworthiness."
    },
    {
      number: '06',
      title: "Long-Term Professional Relationships",
      description: "Over 78% of our corporate clients have partnered with us for more than five years, trusting our firm through successive growth stages, audits, and statutory milestones."
    }
  ];

  return (
    <section className="relative w-full bg-[#0D1B1E] text-white px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
      {/* Open Architectural Header with Spacious Bottom Separation */}
      <div className="w-full pb-12 lg:pb-16 mb-12 lg:mb-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#C9A84C]">
              OUR CORE VALUES
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white tracking-[-0.03em] leading-[1.05]">
            PROFESSIONAL EXPERTISE.{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              PERSONALIZED APPROACH.
            </span>
          </h2>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <p className="font-body text-sm text-white/60 font-light leading-relaxed max-w-md lg:ml-auto">
            Why leading domestic enterprises, institutional funds, and family offices trust Veritas Juris as their primary financial and legal counsel.
          </p>
        </div>
      </div>

      {/* Open Two-Column Typographic Pillars Canvas — Zero Enclosed Cards or Icon Boxes */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-12 lg:gap-y-16">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
            className="pt-6 border-t border-white/15 space-y-3"
          >
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#C9A84C] block">
              {pillar.number}
            </span>

            <h3 className="font-heading font-bold text-lg sm:text-xl text-white tracking-tight">
              {pillar.title}
            </h3>

            <p className="font-body text-xs sm:text-sm text-white/60 leading-relaxed font-light">
              {pillar.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
