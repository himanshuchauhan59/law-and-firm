import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ShieldCheck, Filter, ArrowUpRight } from 'lucide-react';
import { teamData } from '../data/teamData';

export default function Team() {
  const { onRequestConsultation } = useOutletContext();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = [
    'All',
    'Chartered Accountant',
    'Advocate & Legal Counsel',
    'Financial Advisor',
    'Corporate Consultant'
  ];

  const filteredTeam =
    activeFilter === 'All'
      ? teamData
      : teamData.filter(
          (member) =>
            member.category.includes(activeFilter) || activeFilter.includes(member.category)
        );

  return (
    <div className="bg-[#FDFCF9] w-full">
      {/* Full-Width Team Hero */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-16 lg:py-20 px-6 sm:px-10 lg:px-16 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Senior Leadership & Advisory Board
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            MEET OUR{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              PROFESSIONALS.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Distinguished Fellows of the Institute of Chartered Accountants of India, Bar Council Advocates, and Corporate Financial Consultants providing hands-on partner leadership.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge Filter Tabs */}
      <section className="w-full bg-[#F5F2ED] border-b border-[#DCD6CB] py-3.5 px-6 sm:px-10 lg:px-16 sticky top-16 z-30">
        <div className="w-full flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-[#8C6B1F] flex-shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-1.5 rounded-none text-[11px] font-heading font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[#0D1B1E] text-[#C9A84C]'
                  : 'bg-[#FDFCF9] text-[#0D1B1E]/70 hover:bg-[#EAE4D9] hover:text-[#0D1B1E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Unboxed Editorial Portraits with Spacious Rhythmic Gaps */}
      <section className="w-full px-6 sm:px-10 lg:px-16 py-16 lg:py-24 bg-[#FDFCF9]">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-12 gap-y-16">
          {filteredTeam.map((member) => (
            <article key={member.id} className="group flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div className="relative h-80 sm:h-96 overflow-hidden bg-[#0D1B1E]">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.designation}`}
                    className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ${
                      member.id === 'priya-nambiar' ? 'object-[85%_15%]' : 'object-top'
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-[0.16em] text-[#8C6B1F]">
                      {member.category}
                    </span>
                    <span className="text-[11px] font-mono text-[#0D1B1E]/55">
                      {member.experienceYears}
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-2xl text-[#0D1B1E] tracking-tight">
                    {member.name}
                  </h2>

                  <p className="text-xs font-semibold text-[#0D1B1E]/75">
                    {member.designation}
                  </p>

                  <p className="text-[11px] font-mono text-[#0D1B1E]/55">
                    {member.qualifications}
                  </p>

                  <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/70 leading-relaxed font-light pt-1 line-clamp-3">
                    {member.bio}
                  </p>

                  <p className="text-[11px] text-[#0D1B1E]/60 pt-1">
                    {member.specialties.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCD6CB] flex items-center justify-between">
                <span className="text-[11px] text-[#0D1B1E]/55 truncate max-w-[210px]">
                  {member.email}
                </span>

                <button
                  onClick={() => onRequestConsultation(`Consultation with ${member.name}`)}
                  className="font-heading font-bold text-[11px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Request Briefing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="w-full bg-[#0D1B1E] text-white px-6 sm:px-10 lg:px-16 py-10 border-t border-white/10 text-xs text-white/70 space-y-1.5">
        <h4 className="font-heading font-bold text-sm text-[#C9A84C]">
          Professional Qualifications & Regulatory Conduct
        </h4>
        <p className="leading-relaxed max-w-5xl">
          All credentials, degrees, and professional associations referenced above correspond to verified records under ICAI and Bar Council of India guidelines. Information is provided strictly for identification and client reference purposes.
        </p>
      </div>
    </div>
  );
}
