'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { INSIGHT_ARTICLES } from '@/config/insights';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';

export function InsightsAndPartnershipSection() {
  const featuredInsights = INSIGHT_ARTICLES.slice(0, 6);

  return (
    <section
      id="insights-partners"
      aria-label="Engineering Insights and Partnerships"
      className="w-full bg-[#181818] text-[#F8F6F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#292724]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Published Insights Carousel */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#292724]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36] font-semibold">
                Engineering Insights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F8F6F2]">
                Architecture notes and technical publications.
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] transition-colors shrink-0"
            >
              <span>Explore all articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <HorizontalCarousel
            ariaLabel="Engineering Insights and Articles"
            darkControls={true}
            itemClassName="w-[86%] sm:w-[48%] lg:w-[32%]"
          >
            {featuredInsights.map((article) => (
              <article
                key={article.slug}
                className="h-full p-6 rounded-2xl bg-[#111111] border border-[#292724] hover:border-[#33302C] transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#918A80]">
                    <span className="text-[#FF9B36] font-semibold">{article.categoryDisplay}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#F8F6F2] leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#C5BDB2] leading-relaxed line-clamp-3">
                    {article.abstract}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#292724] flex items-center justify-between text-xs">
                  <span className="text-[#918A80]">{article.publishedAt}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="font-semibold text-[#F8F6F2] hover:text-[#FF9B36] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </HorizontalCarousel>
        </div>

        {/* Partnership & Enterprise Engagement Strip */}
        <div className="rounded-2xl bg-[#111111] border border-[#33302C] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36]">
              Partnerships &amp; Enterprise
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F6F2]">
              Partner with OHO TECH for custom deployments or reseller programs.
            </h3>
            <p className="text-sm text-[#C5BDB2] leading-relaxed">
              Collaborate with our engineering team on channel partnerships, multi-site software deployments, or live product demonstrations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/partner"
              className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-xs transition-colors inline-flex items-center gap-2"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/book-demo"
              className="px-6 py-3 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-medium text-xs transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
