import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Clock,
  Building,
  User,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/servicesData';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    companyName: '',
    serviceRequired: servicesData[0]?.title || '',
    preferredOffice: siteConfig.contact.offices[0]?.city || '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email';
    }
    if (!formData.mobile.trim()) {
      errs.mobile = 'Mobile number is required';
    } else if (!/^[0-9+() -]{8,15}$/.test(formData.mobile.trim())) {
      errs.mobile = 'Please enter a valid phone number';
    }
    if (!formData.message.trim()) errs.message = 'Please describe your requirement briefly';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const inputBase = "w-full px-3 py-2.5 text-sm bg-white border rounded-none focus:outline-none focus:ring-1 transition-colors";
  const inputNormal = `${inputBase} border-[#DCD6CB] focus:ring-[#8C6B1F] focus:border-[#8C6B1F]`;
  const inputError = `${inputBase} border-red-400 bg-red-50/40 focus:ring-red-400`;
  const labelClass = "block text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D1B1E]/70 mb-1.5";

  return (
    <div className="bg-[#F5F2ED] w-full">
      {/* Full-Width Hero */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-14 sm:py-16 px-6 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Connect With Practice Partners
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            CONTACT OUR{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              ADVISORY DESK.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Schedule a confidential consultation with our Chartered Accountants and Advocates across Mumbai, New Delhi, Bengaluru, or virtually.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge 7 / 5 Architectural Split Grid */}
      <section className="w-full border-b border-[#DCD6CB]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCD6CB]">
          {/* Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#FDFCF9] px-6 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-6">
            <div className="space-y-1 border-b border-[#DCD6CB] pb-4">
              <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-[#8C6B1F]">
                Confidential Inquiry
              </span>
              <h2 className="font-heading font-bold text-2xl text-[#0D1B1E]">
                Schedule a Consultation
              </h2>
              <p className="text-xs text-[#0D1B1E]/60 leading-relaxed">
                Submit your query to be assigned to the relevant practice partner.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#0D1B1E]/35 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Mr. / Ms. Full Name"
                        className={`${errors.fullName ? inputError : inputNormal} pl-9`}
                      />
                    </div>
                    {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>Mobile Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#0D1B1E]/35 absolute left-3 top-3" />
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className={`${errors.mobile ? inputError : inputNormal} pl-9`}
                      />
                    </div>
                    {errors.mobile && <p className="text-[11px] text-red-600 mt-1">{errors.mobile}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Corporate / Personal Email *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#0D1B1E]/35 absolute left-3 top-3" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={`${errors.email ? inputError : inputNormal} pl-9`}
                      />
                    </div>
                    {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>Company / Organization (Optional)</label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-[#0D1B1E]/35 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Company or Entity Name"
                        className={`${inputNormal} pl-9`}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Practice Area *</label>
                    <select
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={handleChange}
                      className={inputNormal}
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Preferred Office Location</label>
                    <select
                      name="preferredOffice"
                      value={formData.preferredOffice}
                      onChange={handleChange}
                      className={inputNormal}
                    >
                      {siteConfig.contact.offices.map((o) => (
                        <option key={o.city} value={o.city}>{o.city}</option>
                      ))}
                      <option value="Virtual / Pan-India">Virtual / Video Call</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Matter Background / Requirements *</label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-[#0D1B1E]/35 absolute left-3 top-3" />
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share sufficient context regarding the assignment, regulatory notice, audit, or commercial transaction..."
                      className={`${errors.message ? inputError : inputNormal} pl-9 resize-none`}
                    />
                  </div>
                  {errors.message && <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#0D1B1E] hover:bg-[#1E3338] text-[#F5F2ED] font-heading font-bold text-xs uppercase tracking-[0.1em] rounded-none transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Consultation Request...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Request</span>
                        <ArrowRight className="w-4 h-4 text-[#C9A84C]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#C9A84C]/15 text-[#8C6B1F] flex items-center justify-center mx-auto border-2 border-[#C9A84C]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#0D1B1E]">
                  Inquiry Successfully Registered
                </h3>
                <p className="text-sm text-[#0D1B1E]/65 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#0D1B1E]">{formData.fullName}</strong>. A practice coordinator from our {formData.preferredOffice} office will review your scope and establish contact within 24 hours.
                </p>
                <div className="pt-4 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-[#0D1B1E] hover:underline cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#0D1B1E] text-[#C9A84C] text-xs font-bold rounded-none"
                  >
                    Instant WhatsApp Follow-Up
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Contact Information & Practice Offices (5 Cols) */}
          <div className="lg:col-span-5 bg-[#F5F2ED] flex flex-col divide-y divide-[#DCD6CB]">
            <div className="bg-[#0D1B1E] text-white px-6 sm:px-8 lg:px-10 py-10 space-y-5">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A84C] bg-[#C9A84C]/10 px-2.5 py-1 rounded-none border border-[#C9A84C]/25 inline-block">
                Direct Channels
              </span>

              <h3 className="font-heading font-bold text-2xl text-white">
                Immediate Partner Access
              </h3>

              <div className="space-y-4 text-xs text-white/75">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">Main Advisory Board:</span>
                    <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-[#C9A84C]">
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">Advisory Correspondence:</span>
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#C9A84C]">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white">Business Hours:</span>
                    <span>{siteConfig.contact.hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] text-xs font-heading font-bold uppercase tracking-[0.1em] rounded-none flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#DCD6CB]">
              <div className="px-6 sm:px-8 lg:px-10 py-4 bg-[#FDFCF9]">
                <h3 className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-[#8C6B1F]">
                  Our Practice Offices
                </h3>
              </div>

              {siteConfig.contact.offices.map((office) => (
                <div key={office.city} className="bg-[#FDFCF9] px-6 sm:px-8 lg:px-10 py-5 rounded-none space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading font-bold text-sm text-[#0D1B1E]">{office.city}</span>
                    <span className="text-[10px] text-[#8C6B1F] font-bold uppercase tracking-wider">{office.type}</span>
                  </div>
                  <p className="text-xs text-[#0D1B1E]/65 leading-relaxed">
                    {office.address}, {office.location}
                  </p>
                  <p className="text-[11px] text-[#0D1B1E]/55 font-mono pt-1">
                    Direct: {office.phone} • {office.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
