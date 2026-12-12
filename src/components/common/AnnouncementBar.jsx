import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ArrowRight, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  React.useEffect(() => {
    if (siteConfig.announcements.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % siteConfig.announcements.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-[#0D1B1E] text-white/80 text-xs py-2 px-5 sm:px-8 lg:px-10 relative z-50 w-full">
      {/* Gold top micro-rule */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent pointer-events-none" />
      <div className="w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          {/* Dot indicator */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C9A84C]">
              Advisory Alert
            </span>
          </div>
          <div className="w-px h-3 bg-white/15 flex-shrink-0" />
          <div className="relative h-5 overflow-hidden flex-1 flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="truncate font-medium text-white/75 tracking-wide"
              >
                {siteConfig.announcements[currentIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-5 flex-shrink-0">
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-[#C9A84C] hover:text-white flex items-center gap-1 transition-colors font-semibold tracking-[0.08em] uppercase"
          >
            WhatsApp Desk
            <ArrowRight className="w-3 h-3" />
          </a>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white/30 hover:text-white p-0.5 transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
