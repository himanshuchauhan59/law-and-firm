import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';
import { articlesData } from '../../data/articlesData';

export default function InsightsPreviewSection() {
  const leadArticle = articlesData[0];
  const secondaryArticles = articlesData.slice(1, 3);

  return (
    <section className="relative w-full bg-[#FDFCF9] px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
      {/* Open Section Header */}
      <div className="w-full pb-12 lg:pb-14 mb-12 lg:mb-16 border-b border-[#DCD6CB] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[#8C6B1F]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.22em] text-[#8C6B1F]">
              KNOWLEDGE & THOUGHT LEADERSHIP
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0D1B1E] tracking-[-0.03em] leading-[1.05]">
            INSIGHTS &{' '}
            <span className="font-serif-accent italic font-normal text-[#8C6B1F]">
              RESOURCES.
            </span>
          </h2>
          <p className="font-body text-sm text-[#0D1B1E]/65 font-light max-w-2xl">
            Authoritative briefings, direct tax alerts, GST circular analyses, and corporate secretarial perspectives authored by our senior advisory partners.
          </p>
        </div>

        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors flex-shrink-0 group"
        >
          <span>Browse Full Knowledge Hub</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Unboxed Asymmetric Editorial Feature (Lead Cover Left + Stacked Hairline Briefings Right) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Lead Feature Briefing with Large Unboxed Photograph */}
        {leadArticle && (
          <article className="lg:col-span-6 group space-y-6">
            <Link to={`/insights/${leadArticle.slug}`} className="block overflow-hidden bg-[#0D1B1E] h-72 sm:h-88 lg:h-[390px]">
              <img
                src={leadArticle.featuredImage}
                alt={leadArticle.title}
                className="w-full h-full object-cover object-[50%_20%] group-hover:scale-[1.03] transition-transform duration-500"
              />
            </Link>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#0D1B1E]/60">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C6B1F]">
                  {leadArticle.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#8C6B1F]" />
                  {leadArticle.publishDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#8C6B1F]" />
                  {leadArticle.readTime}
                </span>
              </div>

              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#0D1B1E] tracking-tight leading-tight group-hover:text-[#8C6B1F] transition-colors">
                <Link to={`/insights/${leadArticle.slug}`}>{leadArticle.title}</Link>
              </h3>

              <p className="font-body text-sm text-[#0D1B1E]/70 leading-relaxed font-light">
                {leadArticle.excerpt}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs border-t border-[#DCD6CB]">
                <span className="text-[#0D1B1E]/55 pt-3">By {leadArticle.author}</span>
                <Link
                  to={`/insights/${leadArticle.slug}`}
                  className="pt-3 inline-flex items-center gap-1 font-heading font-bold text-[11px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors"
                >
                  <span>Read Briefing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Horizontal Editorial Briefings Stack (Zero Card Borders) */}
        <div className="lg:col-span-6 divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
          {secondaryArticles.map((article) => (
            <article
              key={article.id}
              className="group py-8 first:pt-0 sm:first:pt-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            >
              <Link
                to={`/insights/${article.slug}`}
                className="sm:col-span-5 h-48 sm:h-44 overflow-hidden bg-[#0D1B1E] block"
              >
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  className="w-full h-full object-cover object-[50%_20%] group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>

              <div className="sm:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#0D1B1E]/55">
                  <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#8C6B1F]">
                    {article.category}
                  </span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0D1B1E] tracking-tight leading-snug group-hover:text-[#8C6B1F] transition-colors">
                  <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                </h3>

                <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/65 line-clamp-2 leading-relaxed font-light">
                  {article.excerpt}
                </p>

                <div className="pt-1 flex items-center justify-between text-xs">
                  <span className="text-[#0D1B1E]/50">By {article.author}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 font-heading font-bold text-[10px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
