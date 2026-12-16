'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useMotion } from '@/components/experience/MotionContext';

export function HeroExperience() {
  const { setActiveScene } = useMotion();

  React.useEffect(() => {
    setActiveScene('hero');
  }, [setActiveScene]);

  return (
    <section
      id="hero"
      aria-label="OHO TECH Overview"
      className="relative w-full min-h-[82vh] sm:min-h-[88vh] flex items-center bg-[#0B0B0B] text-[#F8F6F2] overflow-hidden border-b border-[#292724]"
    >
      {/* Verified OHO TECH Studio Background (Single Calm Composition) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/oho_tech_dev_team_background.png"
          alt="OHO TECH software engineering workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/55" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF9B36]">
            OHO TECH · Software Engineering &amp; Digital Platforms
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-[#F8F6F2]">
            Technology that works around your business.
          </h1>

          <p className="text-base sm:text-lg text-[#C5BDB2] leading-relaxed max-w-2xl">
            OHO TECH builds software products, custom business systems, and digital platforms that help organizations work smarter.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-sm transition-colors"
            >
              <span>Explore Software</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#181818] hover:bg-[#242424] border border-[#33302C] text-[#F8F6F2] font-medium text-sm transition-colors"
            >
              <span>Discuss a Project</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
