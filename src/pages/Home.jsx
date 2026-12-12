import React from 'react';
import { useOutletContext } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import TrustMetricsSection from '../components/sections/TrustMetricsSection';
import AboutPreviewSection from '../components/sections/AboutPreviewSection';
import ServicesOverviewSection from '../components/sections/ServicesOverviewSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import TeamPreviewSection from '../components/sections/TeamPreviewSection';
import ProcessTimelineSection from '../components/sections/ProcessTimelineSection';
import InsightsPreviewSection from '../components/sections/InsightsPreviewSection';
import ContactCtaSection from '../components/sections/ContactCtaSection';

export default function Home() {
  const { onRequestConsultation } = useOutletContext();

  return (
    <div className="relative bg-[#F5F2ED]">
      {/* Section 01: Editorial Hero */}
      <HeroSection onRequestConsultation={onRequestConsultation} />

      {/* Section 02: Trust Metrics */}
      <TrustMetricsSection />

      {/* Section 03: Firm Philosophy & About Preview */}
      <AboutPreviewSection onRequestConsultation={onRequestConsultation} />

      {/* Section 04: Practice Areas Overview */}
      <ServicesOverviewSection onRequestConsultation={onRequestConsultation} />

      {/* Section 05: Core Values / Why Choose Us */}
      <WhyChooseUsSection />

      {/* Section 06: Leadership & Professionals */}
      <TeamPreviewSection onRequestConsultation={onRequestConsultation} />

      {/* Section 07: Engagement Methodology */}
      <ProcessTimelineSection onRequestConsultation={onRequestConsultation} />

      {/* Section 08: Insights & Resources */}
      <InsightsPreviewSection />

      {/* Section 09: Contact CTA */}
      <ContactCtaSection onRequestConsultation={onRequestConsultation} />
    </div>
  );
}
