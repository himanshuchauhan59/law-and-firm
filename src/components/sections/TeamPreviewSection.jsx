import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { teamData } from '../../data/teamData';

export default function TeamPreviewSection({ onRequestConsultation }) {
  const previewTeam = teamData.slice(0, 4);

  return (
    <section className="relative w-full bg-[#FDFCF9] px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
      {/* Spacious Section Header */}
      <div className="w-full pb-12 lg:pb-14 mb-12 lg:mb-16 border-b border-[#DCD6CB] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[#8C6B1F]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#8C6B1F]">
              OUR LEADERSHIP
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0D1B1E] tracking-[-0.03em] leading-[1.05]">
            MEET OUR{' '}
            <span className="font-serif-accent italic font-normal text-[#8C6B1F]">
              PROFESSIONALS.
            </span>
          </h2>
          <p className="font-body text-sm text-[#0D1B1E]/65 font-light max-w-2xl">
            Distinguished Chartered Accountants, Advocates, and Corporate Financial Strategists dedicated to your regulatory certainty and commercial success.
          </p>
        </div>

        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors flex-shrink-0 group"
        >
          <span>View All Advisory Partners</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Unboxed Editorial Portraits — Large Photography with Clean Typography Underneath (Zero Card Chrome/Boxes) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-10 gap-y-12">
        {previewTeam.map((member, idx) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="group flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="relative h-80 sm:h-96 lg:h-[400px] overflow-hidden bg-[#0D1B1E]">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.designation}`}
                  className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ${
                    member.id === 'priya-nambiar' ? 'object-[85%_15%]' : 'object-top'
                  }`}
                />
              </div>

              <div className="pt-5 space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-[0.16em] text-[#8C6B1F] block">
                  {member.category}
                </span>
                <h3 className="font-heading font-bold text-xl text-[#0D1B1E] tracking-tight">
                  {member.name}
                </h3>
                <p className="text-xs text-[#0D1B1E]/70 font-medium line-clamp-1">
                  {member.designation}
                </p>
                <p className="text-[11px] font-mono text-[#0D1B1E]/50 pt-0.5">
                  {member.experienceYears} · {member.qualifications}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCD6CB]">
              <button
                onClick={() => onRequestConsultation(`Consultation with ${member.name}`)}
                className="font-heading font-bold text-[10px] uppercase tracking-[0.1em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Consult Partner</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
