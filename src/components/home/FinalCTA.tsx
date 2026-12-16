'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Mail, PhoneCall } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface FinalCTAProps {
  onOpenEstimate?: () => void;
}

export function FinalCTA({ onOpenEstimate }: FinalCTAProps) {
  return (
    <section
      id="cta"
      aria-label="Start a project or request an estimate"
      className="w-full bg-[#181818] text-[#F8F6F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#292724]"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-4 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36]">
            Get Started
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F8F6F2] leading-[1.08]">
            Ready to build or deploy your software platform?
          </h2>
          <p className="text-sm sm:text-base text-[#C5BDB2] leading-relaxed">
            Discuss your requirements directly with our engineering team, request a custom scope estimate, or explore our ready-to-deploy software catalog.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            id="cta-start-project"
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-sm transition-colors"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            id="cta-explore-software"
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-medium text-sm transition-colors"
          >
            <span>Explore software</span>
          </Link>

          {onOpenEstimate && (
            <button
              id="cta-calculate-estimate"
              type="button"
              onClick={onOpenEstimate}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#33302C] hover:border-[#918A80] text-[#C5BDB2] hover:text-[#F8F6F2] text-sm font-medium transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-[#FF9B36]" />
              <span>Scope estimator</span>
            </button>
          )}
        </div>

        <div className="pt-8 border-t border-[#292724] grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div className="flex items-center gap-3">
            <PhoneCall className="w-4 h-4 text-[#FF9B36] shrink-0" />
            <div>
              <div className="text-[#918A80]">Phone</div>
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="font-mono font-semibold text-[#F8F6F2] hover:text-[#FF9B36]">
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#FF9B36] shrink-0" />
            <div>
              <div className="text-[#918A80]">Email</div>
              <a href={`mailto:${siteConfig.contact.email}`} className="font-mono font-semibold text-[#F8F6F2] hover:text-[#FF9B36]">
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          <div>
            <div className="text-[#918A80]">Operating Hours</div>
            <div className="font-mono font-semibold text-[#F8F6F2]">{siteConfig.contact.hours}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
