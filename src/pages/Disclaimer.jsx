import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="bg-[#F5F2ED] w-full">
      {/* Full-Width Header */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Statutory Compliance & Ethics
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-tight">
            REGULATORY DISCLAIMER &{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              ETHICAL DECLARATION.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Mandatory regulatory notifications in adherence to the rules of the Bar Council of India and the Code of Ethics of the Institute of Chartered Accountants of India (ICAI).
          </p>
        </div>
      </section>

      {/* Edge-to-Edge 4 / 8 Architectural Grid */}
      <section className="w-full border-b border-[#DCD6CB]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCD6CB]">
          <aside className="lg:col-span-4 bg-[#F5F2ED] px-6 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-4">
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-[#8C6B1F] block">
              Statutory Bodies
            </span>
            <h2 className="font-heading font-bold text-xl text-[#0D1B1E]">
              Bar Council & ICAI Oversight
            </h2>
            <p className="text-xs sm:text-sm text-[#0D1B1E]/65 leading-relaxed font-light">
              Informational declarations pursuant to Advocate rules against solicitation and Chartered Accountants Act, 1949 ethical standards.
            </p>
          </aside>

          <div className="lg:col-span-8 bg-[#FDFCF9] px-6 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-8 text-xs sm:text-sm text-[#0D1B1E]/80 leading-relaxed font-light">
            <div className="border-l-4 border-[#0D1B1E] pl-5 py-4 bg-[#F5F2ED] rounded-none space-y-2">
              <h2 className="font-heading font-bold text-base text-[#0D1B1E]">
                1. Compliance with Bar Council of India Rules
              </h2>
              <p>
                As per the rules of the Bar Council of India, advocates and law firms in India are prohibited from soliciting work or advertising their professional services through public media, internet advertisements, or promotional materials.
              </p>
              <p>By accessing this website, the user acknowledges and confirms that:</p>
              <ul className="list-disc pl-5 space-y-1.5 pt-1 text-[#0D1B1E]/75">
                <li>
                  The user seeks information relating to Veritas Juris & Associates voluntarily for their own information and knowledge;
                </li>
                <li>
                  There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from Veritas Juris & Associates or any of its partners/members to solicit any work through this website;
                </li>
                <li>
                  The information provided under this website is solely available at the user’s request for informational purposes only and should not be interpreted as soliciting or advertisement;
                </li>
                <li>
                  The transmission, receipt, or use of this website does not create any lawyer-client or advocate-client relationship between Veritas Juris & Associates and the user.
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-[#8C6B1F] pl-5 py-4 bg-[#F5F2ED] rounded-none space-y-2">
              <h2 className="font-heading font-bold text-base text-[#0D1B1E]">
                2. Institute of Chartered Accountants of India (ICAI) Ethical Standards
              </h2>
              <p>
                The Chartered Accountancy practice areas referenced on this website strictly adhere to the Chartered Accountants Act, 1949 and the Code of Ethics prescribed by the Council of the ICAI.
              </p>
              <p>
                Any reference to accounting, statutory audit, taxation, or financial reporting is purely descriptive of the firm's scope of professional practice. The firm makes no guarantees of tax savings, financial performance, or outcomes of statutory scrutiny proceedings.
              </p>
            </div>

            <div className="space-y-3 pb-6 border-b border-[#DCD6CB]">
              <h2 className="font-heading font-bold text-base text-[#0D1B1E]">
                3. Nature of Online Information — Not Formal Advice
              </h2>
              <p>
                The content, articles, analyses, statutory summaries, and guidelines published on this website are provided for general educational and informational orientation only. Laws, tax circulars, and judicial precedents are subject to frequent legislative amendments and judicial reinterpretation.
              </p>
              <p>
                Users must not act upon any information contained on this website without seeking competent, independent professional counsel specific to the facts of their individual case. Veritas Juris & Associates disclaims all liability for any actions taken or not taken based on the contents of this website.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-base text-[#0D1B1E]">
                4. Client Acceptance & Conflict Verification
              </h2>
              <p>
                Submitting an inquiry through our consultation forms, email, or telephone does not establish an attorney-client or CA-client relationship. A formal professional relationship commences only after formal conflict-check clearance, execution of an Engagement Letter, and compliance with Know-Your-Customer (KYC) requirements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
