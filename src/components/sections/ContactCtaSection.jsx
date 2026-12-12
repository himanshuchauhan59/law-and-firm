import React from 'react';
import { ArrowUpRight, Phone, MessageSquare, Mail, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function ContactCtaSection({ onRequestConsultation }) {
  return (
    <section className="relative w-full bg-[#0D1B1E] text-white px-6 sm:px-10 lg:px-16 py-24 lg:py-28 border-t border-white/10">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#C9A84C]">
              Strategic Advisory Retainer & Project Counsel
            </span>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-[1.05]">
            LET'S BUILD A STRONGER{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              FUTURE TOGETHER.
            </span>
          </h2>

          <p className="font-body text-sm sm:text-base text-white/65 max-w-2xl font-light leading-relaxed">
            Connect with our professional team to discuss your financial, legal, and business requirements in complete confidence.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-white/60">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
              {siteConfig.contact.phone}
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#C9A84C]" />
              {siteConfig.contact.email}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Offices in Mumbai, New Delhi & Bengaluru
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center gap-3.5">
          <button
            onClick={onRequestConsultation}
            className="w-full px-6 py-4 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] font-heading font-bold text-xs uppercase tracking-[0.1em] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer group rounded-none"
          >
            <span>SCHEDULE A CONSULTATION</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-6 py-4 bg-white/[0.04] hover:bg-white/[0.08] text-white font-heading font-semibold text-xs uppercase tracking-[0.1em] border border-white/15 hover:border-[#C9A84C]/50 transition-colors duration-200 flex items-center justify-center gap-2 rounded-none"
          >
            <MessageSquare className="w-4 h-4 text-[#C9A84C]" />
            <span>DIRECT WHATSAPP DESK</span>
          </a>
        </div>
      </div>
    </section>
  );
}
