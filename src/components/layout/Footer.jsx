import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldAlert, Clock } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { servicesData } from '../../data/servicesData';

export default function Footer() {
  const caServices = servicesData.filter(
    (s) => s.category.includes('Financial') || s.category.includes('Tax') || s.category.includes('Risk')
  );
  const legalServices = servicesData.filter(
    (s) => s.category.includes('Legal') || s.category.includes('Secretarial') || s.category.includes('Growth')
  );

  return (
    <footer className="relative z-20 w-full bg-[#060E10] text-white overflow-hidden">
      <div className="relative w-full px-6 sm:px-10 lg:px-16 py-16 lg:py-20 z-10">
        {/* Primary Columns (Full Viewport Width) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Firm Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 bg-[#C9A84C] text-[#0D1B1E] flex items-center justify-center font-heading font-black text-xs tracking-tight rounded-none">
                VJ
              </div>
              <div>
                <span className="font-heading font-bold text-base tracking-tight text-white block">
                  {siteConfig.brand.name}
                </span>
                <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-[#C9A84C] block">
                  {siteConfig.brand.descriptor}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light max-w-md">
              Established in {siteConfig.brand.establishedYear}. Providing integrated Chartered Accountancy, taxation, corporate legal advisory, and strategic business consulting to leading enterprises and high-growth ventures across India.
            </p>

            <div className="space-y-1.5 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C9A84C] flex-shrink-0" />
                <span>{siteConfig.contact.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C9A84C] flex-shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#C9A84C] transition-colors">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C9A84C] flex-shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-[#C9A84C] transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: CA & Tax */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] pb-2 border-b border-white/10">
              CA & Tax Advisory
            </h4>
            <ul className="space-y-2 text-xs text-white/65">
              {caServices.map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-[#C9A84C] transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services/chartered-accountancy-services" className="text-[#C9A84C]/90 hover:text-white transition-colors">
                  Accounting & Cloud Bookkeeping
                </Link>
              </li>
              <li>
                <Link to="/services/taxation-and-gst-services" className="text-[#C9A84C]/90 hover:text-white transition-colors">
                  GSTR-9 & 9C Annual Certification
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Corporate */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] pb-2 border-b border-white/10">
              Legal & Corporate
            </h4>
            <ul className="space-y-2 text-xs text-white/65">
              {legalServices.map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-[#C9A84C] transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services/corporate-and-business-compliance" className="text-[#C9A84C]/90 hover:text-white transition-colors">
                  Company Incorporation (SPICe+)
                </Link>
              </li>
              <li>
                <Link to="/services/legal-consultancy" className="text-[#C9A84C]/90 hover:text-white transition-colors">
                  Commercial Contract Structuring
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Directory */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] pb-2 border-b border-white/10">
              Firm Directory
            </h4>
            <ul className="space-y-2 text-xs text-white/65">
              <li><Link to="/about" className="hover:text-[#C9A84C] transition-colors">About Veritas Juris</Link></li>
              <li><Link to="/team" className="hover:text-[#C9A84C] transition-colors">Our Partners & Consultants</Link></li>
              <li><Link to="/industries" className="hover:text-[#C9A84C] transition-colors">Industries We Counsel</Link></li>
              <li><Link to="/insights" className="hover:text-[#C9A84C] transition-colors">Legal & Tax Insights Hub</Link></li>
              <li><Link to="/contact" className="hover:text-[#C9A84C] transition-colors">Office Locations & Directions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#C9A84C] transition-colors">ICAI & Bar Council Compliance</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#C9A84C] transition-colors">Client Confidentiality & Privacy</Link></li>
            </ul>
          </div>
        </div>

        {/* Unboxed Office Presence Row (Clean Horizontal Dividers, Zero Cards) */}
        <div className="py-10 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-xs">
          {siteConfig.contact.offices.map((office) => (
            <div key={office.city} className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-heading font-bold text-xs mb-0.5">
                  {office.city}
                </strong>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  {office.address}, {office.location}
                </p>
                <span className="text-[10px] text-[#C9A84C] block mt-1 font-mono">
                  Tel: {office.phone}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Statutory Regulatory Disclaimers */}
        <div className="py-8 text-[11px] text-white/55 border-b border-white/10 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <p>
              <strong className="text-white/85">ICAI Professional Conduct Notice:</strong> {siteConfig.brand.icaiNotice}
            </p>
            <p>
              <strong className="text-white/85">Bar Council of India Rule Notice:</strong> {siteConfig.brand.barCouncilNotice}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>{siteConfig.brand.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/disclaimer" className="hover:text-[#C9A84C] transition-colors">
              Regulatory Disclaimer
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#C9A84C] transition-colors">
              Privacy & Data Protection
            </Link>
            <Link to="/contact" className="hover:text-[#C9A84C] transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
