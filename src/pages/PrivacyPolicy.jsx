import React from 'react';
import { Lock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#F5F2ED] w-full">
      {/* Full-Width Header */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Data Protection & Confidentiality
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-tight">
            CLIENT CONFIDENTIALITY &{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              PRIVACY POLICY.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Our framework for protecting confidential financial accounts, commercial documents, and personal identifiable information under the Digital Personal Data Protection (DPDP) Act, 2023.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge 4 / 8 Architectural Policy Grid */}
      <section className="w-full border-b border-[#DCD6CB]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCD6CB]">
          <aside className="lg:col-span-4 bg-[#F5F2ED] px-6 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-4">
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-[#8C6B1F] block">
              Statutory Governance
            </span>
            <h2 className="font-heading font-bold text-xl text-[#0D1B1E]">
              Fiduciary Privacy Standards
            </h2>
            <p className="text-xs sm:text-sm text-[#0D1B1E]/65 leading-relaxed font-light">
              Compliance summary governing inquiry data, conflict verification protocols, encrypted cloud vaults, and DPDP Act compliance inquiries.
            </p>
            <div className="p-4 bg-[#0D1B1E] text-white text-xs space-y-1">
              <span className="text-[10px] uppercase tracking-[0.15em] text-[#C9A84C] font-bold block">
                Data Protection Officer
              </span>
              <span className="font-mono text-white/80 block">{siteConfig.contact.supportEmail}</span>
            </div>
          </aside>

          <div className="lg:col-span-8 bg-[#FDFCF9] px-6 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-8 text-xs sm:text-sm text-[#0D1B1E]/80 leading-relaxed font-light">
            <div className="space-y-2 pb-6 border-b border-[#DCD6CB]">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#0D1B1E]">
                1. Professional Commitment to Client Privilege
              </h2>
              <p>
                {siteConfig.brand.name} operates under the highest standards of professional privilege, confidentiality, and fiduciary responsibility. We recognize that financial statements, tax records, corporate governance files, and legal documents entrusted to us are among the most sensitive assets of an enterprise.
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#DCD6CB]">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#0D1B1E]">
                2. Information Collected
              </h2>
              <p>When you submit a consultation request through this website, we collect:</p>
              <ul className="list-disc pl-5 space-y-1 pt-1 text-[#0D1B1E]/75">
                <li>Full Name and contact details (email address, mobile phone number);</li>
                <li>Enterprise / Company affiliation (if supplied);</li>
                <li>Practice area requested and contextual notes provided in the inquiry message.</li>
              </ul>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#DCD6CB]">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#0D1B1E]">
                3. Purpose of Processing
              </h2>
              <p>Information collected through this website is utilized exclusively to:</p>
              <ul className="list-disc pl-5 space-y-1 pt-1 text-[#0D1B1E]/75">
                <li>Conduct preliminary conflict-of-interest checks before assigning matters;</li>
                <li>Schedule consultation calls and coordinate advisory deliverables;</li>
                <li>Deliver requested regulatory circulars and firm publications.</li>
              </ul>
              <p className="pt-1">
                We never sell, rent, monetize, or disclose your contact details to third-party marketing brokers or commercial entities.
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#DCD6CB]">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#0D1B1E]">
                4. Security Measures & Encryption
              </h2>
              <p>
                All online communications, form transmissions, and inquiries are transmitted over TLS/SSL encryption. Within our firm, client workpapers and documents are hosted in encrypted cloud vaults with role-based access restrictions restricted solely to assigned engagement teams.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#0D1B1E]">
                5. Data Protection Officer Contact
              </h2>
              <p>
                For any queries concerning data retention, correction, or deletion under the DPDP Act, contact our compliance desk at <strong className="text-[#0D1B1E]">{siteConfig.contact.supportEmail}</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
