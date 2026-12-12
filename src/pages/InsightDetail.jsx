import React from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight, User, ShieldAlert } from 'lucide-react';
import { articlesData } from '../data/articlesData';

// Render inline **bold** markdown fragments cleanly without leaving literal asterisks
function renderFormattedLine(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#0D1B1E]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function InsightDetail() {
  const { slug } = useParams();
  const { onRequestConsultation } = useOutletContext();

  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="py-24 text-center px-6 w-full space-y-4">
        <h2 className="font-heading font-bold text-2xl text-[#0D1B1E]">Article Not Found</h2>
        <p className="text-sm text-[#0D1B1E]/65">The requested legal or tax briefing could not be found.</p>
        <Link to="/insights" className="inline-flex items-center gap-2 text-xs font-bold text-[#8C6B1F] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Insights</span>
        </Link>
      </div>
    );
  }

  const relatedArticles = articlesData.filter((a) => a.slug !== slug).slice(0, 2);
  const contentBlocks = article.content
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F5F2ED] w-full">
      {/* Edge-to-Edge 50/50 Editorial Split Hero with Large Full-Bleed Imagery */}
      <section className="relative w-full bg-[#0D1B1E] text-white border-b border-white/10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12">
          {/* Left Narrative Panel (6 cols) */}
          <div className="lg:col-span-6 relative px-6 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />

            <div className="relative z-10 space-y-5">
              <Link
                to="/insights"
                className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-[#C9A84C] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Insights Hub</span>
              </Link>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1 rounded-none border border-[#C9A84C]/30 inline-block">
                  {article.category}
                </span>
              </div>

              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white tracking-[-0.03em] leading-[1.08]">
                {article.title}
              </h1>

              <blockquote className="border-l-2 border-[#C9A84C] pl-4 text-sm sm:text-base text-white/75 italic font-light leading-relaxed">
                {article.excerpt}
              </blockquote>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-4 text-xs text-white/70 pt-4 border-t border-white/10">
              <span className="flex items-center gap-1.5 font-medium text-white">
                <User className="w-3.5 h-3.5 text-[#C9A84C]" />
                {article.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                {article.publishDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C9A84C]" />
                {article.readTime}
              </span>
            </div>
          </div>

          {/* Right Full-Bleed Large Feature Visual (6 cols, spans full right half) */}
          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] bg-[#060E10] overflow-hidden">
            <img
              src={article.featuredImage}
              alt={article.title}
              className="w-full h-full object-cover object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Full-Width 8 / 4 Edge-to-Edge Split Layout (Zero Left/Right Void) */}
      <section className="w-full border-b border-[#DCD6CB]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCD6CB]">
          {/* Left Main Briefing Article (8 cols) */}
          <div className="lg:col-span-8 bg-[#FDFCF9] px-6 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-6">
            <div className="text-sm sm:text-base text-[#0D1B1E]/80 leading-relaxed font-light space-y-5">
              {contentBlocks.map((paragraph, idx) => {
                if (paragraph.startsWith('#### ') || paragraph.startsWith('### ')) {
                  return (
                    <h2
                      key={idx}
                      className="font-heading font-bold text-xl sm:text-2xl text-[#0D1B1E] pt-3 tracking-tight"
                    >
                      {paragraph.replace(/^#{3,4}\s+/, '')}
                    </h2>
                  );
                }

                const lines = paragraph.split('\n').map((l) => l.trim()).filter(Boolean);
                const isBulletOrNumberedList = lines.some(
                  (l) => /^-\s+/.test(l) || /^\d+\.\s+/.test(l)
                );

                if (isBulletOrNumberedList) {
                  return (
                    <ul
                      key={idx}
                      className="bg-[#F5F2ED] border border-[#DCD6CB] divide-y divide-[#DCD6CB]"
                    >
                      {lines.map((line, i) => {
                        const cleanLine = line.replace(/^-\s+/, '');
                        return (
                          <li
                            key={i}
                            className="p-4 text-xs sm:text-sm text-[#0D1B1E]/85 leading-relaxed"
                          >
                            {renderFormattedLine(cleanLine)}
                          </li>
                        );
                      })}
                    </ul>
                  );
                }

                return (
                  <p key={idx} className="leading-relaxed">
                    {renderFormattedLine(paragraph)}
                  </p>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCD6CB] flex items-start gap-3 bg-[#F5F2ED] p-5 border border-[#DCD6CB] text-xs text-[#0D1B1E]/70">
              <ShieldAlert className="w-5 h-5 text-[#8C6B1F] flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-[#0D1B1E]">Legal Notice:</strong> The insights published here are intended solely for academic awareness and general orientation. They do not constitute formal legal counsel or statutory tax opinion. Consult our partners for case-specific evaluation.
              </p>
            </div>
          </div>

          {/* Right Sticky Consultation & Related Sidebar (4 cols, flush right edge) */}
          <aside className="lg:col-span-4 bg-[#F5F2ED] px-6 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-8">
            <div className="bg-[#0D1B1E] text-white p-7 border border-white/10 space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C9A84C] bg-[#C9A84C]/10 px-2.5 py-1 border border-[#C9A84C]/25 inline-block">
                Partner Consultation
              </span>
              <h3 className="font-heading font-bold text-xl text-white leading-snug">
                Require strategic counsel on this topic?
              </h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Schedule a confidential working session with the authors and practice specialists.
              </p>
              <button
                onClick={() => onRequestConsultation(`Consultation regarding: ${article.title}`)}
                className="w-full py-3.5 px-5 bg-[#C9A84C] hover:bg-[#E2C572] text-[#0D1B1E] font-heading font-bold text-xs uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
              >
                Schedule Partner Discussion
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading font-bold text-sm uppercase tracking-[0.14em] text-[#8C6B1F] pb-2 border-b border-[#DCD6CB]">
                Related Advisory Briefings
              </h3>
              <div className="divide-y divide-[#DCD6CB] border border-[#DCD6CB] bg-[#FDFCF9]">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/insights/${rel.slug}`}
                    className="group block hover:bg-white transition-colors"
                  >
                    <div className="h-36 overflow-hidden bg-[#0D1B1E]">
                      <img
                        src={rel.featuredImage}
                        alt={rel.title}
                        className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-[#8C6B1F] block">
                        {rel.category}
                      </span>
                      <h4 className="font-heading font-bold text-sm sm:text-base text-[#0D1B1E] group-hover:text-[#8C6B1F] line-clamp-2 transition-colors">
                        {rel.title}
                      </h4>
                      <div className="pt-2 flex items-center justify-between text-xs text-[#0D1B1E]/55">
                        <span>{rel.readTime}</span>
                        <ArrowRight className="w-4 h-4 text-[#8C6B1F] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
