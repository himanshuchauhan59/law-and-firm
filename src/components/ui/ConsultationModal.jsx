import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, CheckCircle2, Phone, Mail, Building, User,
  MessageSquare, Shield, ArrowRight, ExternalLink
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { servicesData } from '../../data/servicesData';

export default function ConsultationModal({ isOpen, onClose, preselectedService = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    companyName: '',
    serviceRequired: preselectedService || servicesData[0]?.title || '',
    preferredOffice: siteConfig.contact.offices[0]?.city || '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9+() -]{8,15}$/.test(formData.mobile.trim())) {
      newErrors.mobile = 'Please enter a valid phone number';
    }
    if (!formData.message.trim()) newErrors.message = 'Please describe your requirement';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitted(true); }, 600);
  };

  const handleReset = () => { setSubmitted(false); setErrors({}); onClose(); };

  const inputBase = "w-full px-3 py-2.5 text-sm bg-white border rounded-none focus:outline-none focus:ring-1 transition-colors";
  const inputNormal = `${inputBase} border-[#DCD6CB] focus:ring-[#8C6B1F] focus:border-[#8C6B1F]`;
  const inputError = `${inputBase} border-red-400 bg-red-50/40 focus:ring-red-400`;
  const labelClass = "block text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D1B1E]/70 mb-1.5";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#060E10]/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#FDFCF9] border border-[#D4CFC6] rounded-none shadow-2xl shadow-black/25 overflow-hidden z-10 my-8"
          >
            {/* Gold top rule */}
            <div className="h-0.5 bg-gradient-to-r from-[#C9A84C] via-[#C9A84C]/60 to-transparent" />

            {/* Header */}
            <div className="bg-[#0D1B1E] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <div className="w-6 h-6 bg-[#C9A84C] text-[#0D1B1E] rounded-none flex items-center justify-center font-black text-[9px] tracking-tight">
                    VJ
                  </div>
                  <span className="font-heading font-bold text-sm tracking-tight">
                    {siteConfig.brand.shortName}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.15em] bg-[#C9A84C]/15 text-[#C9A84C] px-2 py-0.5 rounded-none border border-[#C9A84C]/25 font-bold">
                    Advisory Desk
                  </span>
                </div>
                <p className="text-xs text-white/45 tracking-wide">
                  Confidential Consultation Request
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-white/40 hover:text-white p-1.5 rounded-none hover:bg-white/8 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Confidentiality note */}
                  <div className="flex items-start gap-3 p-3.5 bg-[#F5F2ED] border border-[#C9A84C]/20 rounded-none">
                    <Shield className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#0D1B1E]/60 leading-relaxed">
                      All communications are held in strict professional confidence.
                      A designated partner will respond within one business day.
                    </p>
                  </div>

                  {/* Name + Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-[#0D1B1E]/30 absolute left-3 top-3" />
                        <input
                          type="text" name="fullName" value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Adv. / CA / Mr. / Ms."
                          className={`${errors.fullName ? inputError : inputNormal} pl-9`}
                        />
                      </div>
                      {errors.fullName && <p className="text-[10px] text-red-500 mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Mobile *</label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-[#0D1B1E]/30 absolute left-3 top-3" />
                        <input
                          type="tel" name="mobile" value={formData.mobile}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className={`${errors.mobile ? inputError : inputNormal} pl-9`}
                        />
                      </div>
                      {errors.mobile && <p className="text-[10px] text-red-500 mt-1">{errors.mobile}</p>}
                    </div>
                  </div>

                  {/* Email + Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email *</label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-[#0D1B1E]/30 absolute left-3 top-3" />
                        <input
                          type="email" name="email" value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={`${errors.email ? inputError : inputNormal} pl-9`}
                        />
                      </div>
                      {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Company (Optional)</label>
                      <div className="relative">
                        <Building className="w-3.5 h-3.5 text-[#0D1B1E]/30 absolute left-3 top-3" />
                        <input
                          type="text" name="companyName" value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Entity / Enterprise"
                          className={`${inputNormal} pl-9`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Practice Area + Office */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Practice Area *</label>
                      <select
                        name="serviceRequired" value={formData.serviceRequired}
                        onChange={handleChange}
                        className={inputNormal}
                      >
                        {servicesData.map((svc) => (
                          <option key={svc.id} value={svc.title}>{svc.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Preferred Office</label>
                      <select
                        name="preferredOffice" value={formData.preferredOffice}
                        onChange={handleChange}
                        className={inputNormal}
                      >
                        {siteConfig.contact.offices.map((office) => (
                          <option key={office.city} value={office.city}>{office.city}</option>
                        ))}
                        <option value="Virtual / Video Consultation">Virtual (Pan-India)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className={labelClass}>Brief Requirement *</label>
                    <div className="relative">
                      <MessageSquare className="w-3.5 h-3.5 text-[#0D1B1E]/30 absolute left-3 top-3" />
                      <textarea
                        name="message" rows={3}
                        value={formData.message} onChange={handleChange}
                        placeholder="Summarize your advisory, audit, litigation, or compliance requirement..."
                        className={`${errors.message ? inputError : inputNormal} pl-9 resize-none`}
                      />
                    </div>
                    {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="submit" disabled={isSubmitting}
                      className="w-full py-3 bg-[#0D1B1E] hover:bg-[#2C3E42] text-[#F5F2ED] font-bold text-xs uppercase tracking-[0.1em] rounded-none transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <span>Submit Consultation Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-between pt-1 border-t border-[#D4CFC6] text-[11px]">
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank" rel="noopener noreferrer"
                        className="text-[#8C6B1F] hover:text-[#0D1B1E] inline-flex items-center gap-1 font-semibold transition-colors"
                      >
                        <span>Immediate? WhatsApp us</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="text-[#0D1B1E]/50 hover:text-[#0D1B1E] inline-flex items-center gap-1 font-medium transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Call Desk</span>
                      </a>
                    </div>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C9A84C]/15 border-2 border-[#C9A84C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#C9A84C]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-2xl text-[#0D1B1E] tracking-tight">
                      Request Received
                    </h3>
                    <p className="text-sm text-[#0D1B1E]/60 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-[#0D1B1E]">{formData.fullName}</span>.
                      Your inquiry regarding{' '}
                      <span className="font-semibold text-[#0D1B1E]">{formData.serviceRequired}</span>{' '}
                      has been logged under reference #{Math.floor(100000 + Math.random() * 900000)}.
                    </p>
                    <p className="text-xs text-[#0D1B1E]/40">
                      A senior partner from {formData.preferredOffice} will contact you at {formData.email}.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 bg-[#0D1B1E] text-white text-sm font-semibold rounded-none hover:bg-[#2C3E42] transition-colors cursor-pointer"
                    >
                      Return to Website
                    </button>
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="px-5 py-2.5 border border-[#C9A84C]/40 text-[#0D1B1E] text-sm font-semibold rounded-none hover:bg-[#C9A84C]/10 transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Connect on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C9A84C]" />
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
