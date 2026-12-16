'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WORK_PROJECTS } from '@/config/work';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';

export function ProofWall() {
  const featuredStudies = WORK_PROJECTS.slice(0, 6);

  return (
    <section
      id="proof"
      aria-label="Verified Engineering Case Studies"
      className="w-full bg-[#0B0B0B] text-[#F8F6F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#292724]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#292724]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36] font-semibold">
              Selected Architecture &amp; Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F8F6F2]">
              Systems we have designed and documented.
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] transition-colors shrink-0"
          >
            <span>View all case studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <HorizontalCarousel
          ariaLabel="Documented Engineering Case Studies"
          darkControls={true}
          itemClassName="w-[88%] sm:w-[48%] lg:w-[48%]"
        >
          {featuredStudies.map((project) => (
            <article
              key={project.slug}
              className="h-full p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#292724] hover:border-[#33302C] transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#918A80]">
                  <span className="font-mono font-semibold text-[#FF9B36]">
                    {project.industry}
                  </span>
                  <span className="font-mono truncate max-w-[200px]">{project.quickSpecs.securityStandard}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8F6F2]">
                  {project.title}
                </h3>

                <p className="text-sm text-[#C5BDB2] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>

                <div className="pt-2 text-xs text-[#918A80]">
                  Architecture: <span className="text-[#F8F6F2] font-medium">{project.quickSpecs.deploymentTopology}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#292724] flex items-center justify-between gap-3">
                <span className="text-xs text-[#918A80] truncate">{project.clientArchetype}</span>
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8F6F2] hover:text-[#FF9B36] transition-colors shrink-0"
                >
                  <span>Read case study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
