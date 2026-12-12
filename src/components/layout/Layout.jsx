import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from '../common/AnnouncementBar';
import ScrollToTop from '../common/ScrollToTop';
import Navbar from './Navbar';
import Footer from './Footer';
import ConsultationModal from '../ui/ConsultationModal';

export default function Layout() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleOpenConsultation = (serviceName = '') => {
    setPreselectedService(serviceName);
    setIsConsultationModalOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationModalOpen(false);
    setPreselectedService('');
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#0D1B1E] flex flex-col font-sans selection:bg-[#0D1B1E] selection:text-[#F5F2ED]">
      <ScrollToTop />
      {!isHomePage && <AnnouncementBar />}
      <Navbar onRequestConsultation={() => handleOpenConsultation()} />

      <main className="flex-grow relative z-10">
        <Outlet context={{ onRequestConsultation: handleOpenConsultation }} />
      </main>

      <Footer onRequestConsultation={() => handleOpenConsultation()} />

      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={handleCloseConsultation}
        preselectedService={preselectedService}
      />
    </div>
  );
}
