import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowUpRight, Search, BookOpen } from 'lucide-react';
import { articlesData } from '../data/articlesData';

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'GST & Compliance',
    'Corporate Law',
    'Business Advisory',
    'Taxation Updates',
    'Legal Awareness',
    'Financial Planning'
  ];

  const filteredArticles = articlesData.filter((article) => {
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FDFCF9] w-full">
      {/* Full-Width Hero */}
      <section className="relative w-full bg-[#0D1B1E] text-white py-16 lg:py-20 px-6 sm:px-10 lg:px-16 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-advisory-grid-dark pointer-events-none opacity-60" />
        <div className="relative z-10 w-full space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-[#C9A84C]">
              Research & Knowledge Center
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.02]">
            REGULATORY & TAX{' '}
            <span className="font-serif-accent italic font-normal text-[#C9A84C]">
              PERSPECTIVES.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed font-light">
            Stay ahead of regulatory shifts with practical legal analyses, direct tax circulars, and GST compliance guidance authored by practicing specialists.
          </p>
        </div>
      </section>

      {/* Edge-to-Edge Search & Filter Bar */}
      <section className="w-full bg-[#F5F2ED] border-b border-[#DCD6CB] py-3.5 px-6 sm:px-10 lg:px-16 sticky top-16 z-30">
        <div className="w-full flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-none text-[11px] font-heading font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0D1B1E] text-[#C9A84C]'
                    : 'bg-[#FDFCF9] text-[#0D1B1E]/70 hover:bg-[#EAE4D9] hover:text-[#0D1B1E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#0D1B1E]/40 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search briefings & statutes..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FDFCF9] border border-[#DCD6CB] rounded-none focus:outline-none focus:ring-1 focus:ring-[#8C6B1F] focus:border-[#8C6B1F]"
            />
          </div>
        </div>
      </section>

      {/* Unboxed Magazine Columns with Generous Section Air */}
      <section className="w-full px-6 sm:px-10 lg:px-16 py-16 lg:py-24 bg-[#FDFCF9]">
        {filteredArticles.length > 0 ? (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-12 gap-y-16">
            {filteredArticles.map((article) => (
              <article key={article.id} className="group flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="block relative h-64 sm:h-72 overflow-hidden bg-[#0D1B1E]"
                  >
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="w-full h-full object-cover object-[50%_20%] group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#0D1B1E]/55">
                    <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-[#8C6B1F]">
                      {article.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#8C6B1F]" />
                      {article.publishDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#8C6B1F]" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-xl text-[#0D1B1E] group-hover:text-[#8C6B1F] transition-colors line-clamp-2">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h2>

                  <p className="font-body text-xs sm:text-sm text-[#0D1B1E]/65 line-clamp-2 leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCD6CB] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-[#0D1B1E]/55 truncate max-w-[190px]">
                    By {article.author}
                  </span>

                  <Link
                    to={`/insights/${article.slug}`}
                    className="font-heading font-bold text-[11px] uppercase tracking-[0.08em] text-[#0D1B1E] hover:text-[#8C6B1F] transition-colors flex items-center gap-1"
                  >
                    <span>Read Briefing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 w-full space-y-3">
            <h3 className="font-heading font-bold text-lg text-[#0D1B1E]">
              No Briefings Match Your Search
            </h3>
            <p className="text-xs text-[#0D1B1E]/60">
              Try adjusting your keyword filter or browse all categories.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-[#8C6B1F] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
