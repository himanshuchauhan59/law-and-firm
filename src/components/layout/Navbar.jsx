import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Building2,
  Scale,
  Calculator,
  ShieldCheck,
  ReceiptIndianRupee,
  TrendingUp
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { servicesData } from '../../data/servicesData';

export default function Navbar({ onRequestConsultation }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceIconMap = {
    Calculator,
    ReceiptIndianRupee,
    ShieldCheck,
    Scale,
    Building2,
    TrendingUp
  };

  const navLinks = [
    { label: 'The Firm', href: '/about' },
    { label: 'Practice Areas', href: '/services', hasDropdown: true },
    { label: 'Industries', href: '/industries' },
    { label: 'Professionals', href: '/team' },
    { label: 'Resources', href: '/insights' }
  ];

  // Transparent over home dark hero at scroll=0; sticky opaque ivory bar on subpages or after scroll
  const isTransparent = isHomePage && !scrolled;

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-16 flex items-center transition-[background-color,border-color,box-shadow] duration-300 ${
          isTransparent
            ? 'bg-[#0D1B1E] border-b border-white/10'
            : 'bg-[#FDFCF9]/98 backdrop-blur-md shadow-[0_1px_0_#DCD6CB] border-b border-[#DCD6CB]'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-10 flex items-center justify-between">
          {/* Brand Monogram & Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none flex-shrink-0"
            aria-label={`${siteConfig.brand.name} Home`}
          >
            <div
              className={`w-8 h-8 rounded-none flex items-center justify-center transition-colors duration-300 ${
                isTransparent
                  ? 'bg-[#C9A84C] text-[#0D1B1E]'
                  : 'bg-[#0D1B1E] text-[#C9A84C]'
              }`}
            >
              <span className="font-heading font-black text-xs tracking-tighter leading-none">
                VJ
              </span>
            </div>

            <div className="flex flex-col leading-none">
              <span
                className={`font-heading font-bold text-sm tracking-[0.08em] uppercase transition-colors ${
                  isTransparent ? 'text-white' : 'text-[#0D1B1E]'
                }`}
              >
                VERITAS JURIS
              </span>
              <span
                className={`text-[9px] font-semibold tracking-[0.16em] uppercase transition-colors mt-0.5 ${
                  isTransparent ? 'text-[#C9A84C]' : 'text-[#8C6B1F]'
                }`}
              >
                & Associates
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <NavLink
                      to={link.href}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors py-1.5 ${
                          isTransparent
                            ? isActive
                              ? 'text-[#C9A84C]'
                              : 'text-white/85 hover:text-white'
                            : isActive
                            ? 'text-[#8C6B1F]'
                            : 'text-[#0D1B1E]/75 hover:text-[#0D1B1E]'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </NavLink>

                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-[#FDFCF9] border border-[#DCD6CB] rounded-none shadow-2xl shadow-black/15 p-2.5 z-50 mt-2"
                        >
                          <div className="h-0.5 bg-gradient-to-r from-[#C9A84C] to-transparent mx-2 mb-2 rounded-none" />
                          <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#8C6B1F] px-3 py-1.5 mb-1">
                            Practice Verticals
                          </div>
                          <div className="space-y-0.5">
                            {servicesData.map((service) => {
                              const IconComponent = serviceIconMap[service.iconName] || Scale;
                              return (
                                <Link
                                  key={service.id}
                                  to={`/services/${service.slug}`}
                                  className="flex items-center gap-3 px-3 py-2.5 rounded-none hover:bg-[#F5F2ED] group/item transition-colors"
                                >
                                  <div className="w-7 h-7 rounded-none bg-[#0D1B1E] text-[#C9A84C] group-hover/item:bg-[#C9A84C] group-hover/item:text-[#0D1B1E] flex items-center justify-center transition-colors flex-shrink-0">
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div>
                                    <div className="text-xs font-semibold text-[#0D1B1E]">
                                      {service.shortTitle}
                                    </div>
                                    <div className="text-[10px] text-[#0D1B1E]/55">
                                      {service.category}
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 pt-2 border-t border-[#DCD6CB] px-3 py-1">
                            <Link
                              to="/services"
                              className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8C6B1F] hover:text-[#0D1B1E] flex items-center justify-between transition-colors"
                            >
                              <span>View All Practices</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors py-1.5 ${
                      isTransparent
                        ? isActive
                          ? 'text-[#C9A84C]'
                          : 'text-white/85 hover:text-white'
                        : isActive
                        ? 'text-[#8C6B1F]'
                        : 'text-[#0D1B1E]/75 hover:text-[#0D1B1E]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onRequestConsultation}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-none text-[11px] font-bold tracking-[0.08em] uppercase transition-colors duration-200 group cursor-pointer ${
                isTransparent
                  ? 'bg-[#C9A84C] text-[#0D1B1E] hover:bg-[#E2C572]'
                  : 'bg-[#0D1B1E] text-[#F5F2ED] hover:bg-[#1E3338]'
              }`}
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onRequestConsultation}
              className={`text-[10px] font-bold tracking-[0.08em] uppercase px-3.5 py-2 rounded-none ${
                isTransparent
                  ? 'bg-[#C9A84C] text-[#0D1B1E]'
                  : 'bg-[#0D1B1E] text-[#F5F2ED]'
              }`}
            >
              Let's Talk
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-none transition-colors ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0D1B1E] hover:bg-[#F5F2ED]'
              }`}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full inset-x-0 bg-[#FDFCF9] border-t border-b border-[#DCD6CB] shadow-xl overflow-hidden z-50"
            >
              <div className="p-6 flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-none text-sm font-semibold tracking-wide transition-colors ${
                        isActive
                          ? 'bg-[#0D1B1E] text-[#C9A84C]'
                          : 'text-[#0D1B1E] hover:bg-[#F5F2ED]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-none text-sm font-semibold tracking-wide text-[#0D1B1E] hover:bg-[#F5F2ED]"
                >
                  Contact
                </Link>
                <div className="pt-3 border-t border-[#DCD6CB]">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onRequestConsultation();
                    }}
                    className="w-full py-3 rounded-none bg-[#0D1B1E] text-[#C9A84C] text-center font-bold text-xs tracking-[0.1em] uppercase flex items-center justify-center gap-2"
                  >
                    <span>Let's Talk</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
