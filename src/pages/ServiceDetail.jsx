import React from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import {
  Calculator,
  ReceiptIndianRupee,
  ShieldCheck,
  Scale,
  Building2,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  FileText,
  Shield,
  Phone
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { siteConfig } from '../data/siteConfig';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { onRequestConsultation } = useOutletContext();

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="py-24 text-center px-6 w-full space-y-4">
        <h2 className="font-heading font-bold text-2xl text-[#0D1B1E]">Practice Area Not Found</h2>
        <p className="text-sm text-[#0D1B1E]/65">The requested practice area could not be located in our directory.</p>
        <Link to="/services" className="inline-flex items-center gap-2 text-xs font-bold text-[#8C6B1F] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Services</span>
        </Link>
      </div>
    );
  }

  const iconMap = {
    Calculator,
    ReceiptIndianRupee,
    ShieldCheck,
    Scale,
    Building2,
    TrendingUp
  };

  const Icon = iconMap[service.iconName] || Scale;

  return (
    <div className="bg-[#F5F2ED] w-full">
      {/* Full-Width Service Hero Header */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-[#C9A84C] transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-none bg-[#C9A84C]/15 text-[#C9A84C] flex items-center justify-center border border-[#C9A84C]/30 flex-shrink-0">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A84C] block">
                {service.category}
              </span>
              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="font-body text-sm sm:text-base text-white/75 max-w-4xl leading-relaxed font-light pt-1">
            {service.headline}
          </p>
        </div>
      </section>

      {/* Edge-to-Edge 8 / 4 Split Grid */}
      <section className="w-full border-b border-[#DCD6CB]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCD6CB]">
          {/* Main Scope and Deliverables (8 Cols) */}
          <div className="lg:col-span-8 bg-[#FDFCF9] px-6 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-10">
            <div className="border-b border-[#DCD6CB] pb-8 space-y-3">
              <h2 className="font-heading font-bold text-xl text-[#0D1B1E]">
                Practice Overview
              </h2>
              <p className="font-body text-sm sm:text-base text-[#0D1B1E]/75 leading-relaxed font-light">
                {service.summary}
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-[#8C6B1F]">
                  Excellence Framework
                </span>
                <h3 className="font-heading font-bold text-xl text-[#0D1B1E]">
                  Detailed Scope of Advisory & Execution
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCD6CB] border border-[#DCD6CB]">
                {service.scope.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#F5F2ED] p-4 rounded-none">
                    <CheckCircle2 className="w-4 h-4 text-[#8C6B1F] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#0D1B1E]/85 leading-relaxed font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading font-bold text-xl text-[#0D1B1E]">
                Institutional Deliverables
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#DCD6CB] border border-[#DCD6CB]">
                {service.deliverables.map((del, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-none space-y-2">
                    <FileText className="w-5 h-5 text-[#8C6B1F]" />
                    <h4 className="font-heading font-bold text-sm text-[#0D1B1E] pt-0.5">
                      {del.title}
                    </h4>
                    <p className="font-body text-xs text-[#0D1B1E]/65 leading-relaxed">
                      {del.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#8C6B1F]" />
                <h3 className="font-heading font-bold text-xl text-[#0D1B1E]">
                  Frequently Addressed Queries
                </h3>
              </div>

              <div className="divide-y divide-[#DCD6CB] border border-[#DCD6CB] bg-[#F5F2ED]">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 rounded-none space-y-1.5">
                    <h4 className="font-heading font-semibold text-sm text-[#0D1B1E]">
                      {faq.question}
                    </h4>
                    <p className="font-body text-xs text-[#0D1B1E]/70 leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar (4 Cols) */}
          <div className="lg:col-span-4 bg-[#F5F2ED] px-6 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-6">
            <div className="bg-[#0D1B1E] text-white p-7 rounded-none border border-white/10 space-y-4 sticky top-20">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A84C] bg-[#C9A84C]/10 px-2.5 py-1 rounded-none border border-[#C9A84C]/25 inline-block">
                Dedicated Partner Retainer
              </span>

              <h3 className="font-heading font-bold text-xl text-white leading-snug">
                Initiate Consultation on {service.shortTitle}
              </h3>

              <p className="text-xs text-white/70 leading-relaxed font-light">
                Consult with our practice head to evaluate compliance parameters, schedule an audit, or draft necessary legal instruments.
              </p>

              <button
                onClick={() => onRequestConsultation(service.title)}
                className="w-full py-3.5 px-4 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] font-heading font-bold text-xs uppercase tracking-[0.1em] rounded-none transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Case Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Strict Professional Privilege</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Direct Hotline: {siteConfig.contact.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FDFCF9] p-6 rounded-none border border-[#DCD6CB] space-y-3">
              <h4 className="font-heading font-bold text-[10px] uppercase tracking-[0.2em] text-[#8C6B1F]">
                Other Practice Verticals
              </h4>
              <ul className="space-y-2.5 text-xs">
                {servicesData
                  .filter((s) => s.slug !== slug)
                  .map((other) => (
                    <li key={other.id}>
                      <Link
                        to={`/services/${other.slug}`}
                        className="text-[#0D1B1E] hover:text-[#8C6B1F] flex items-center justify-between py-1 border-b border-[#DCD6CB]/50 last:border-0 transition-colors"
                      >
                        <span className="font-medium">{other.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8C6B1F]" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
