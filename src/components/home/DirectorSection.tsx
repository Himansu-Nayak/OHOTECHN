'use client';

import * as React from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function DirectorSection() {
  return (
    <section
      id="director"
      aria-label="Founder and Executive Leadership"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] text-[#111111] border-b border-[#E5DFD5]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Portrait */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-4">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-[#E5DFD5] bg-white">
            <NextImage
              src="/japabandhu_kampa.jpeg"
              alt="Japabandhu Kampa - Founder and Managing Director of OHO TECH"
              fill
              sizes="210px"
              className="object-cover object-top"
              priority
            />
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[#111111]">
              Japabandhu Kampa
            </h3>
            <p className="text-xs font-mono text-[#9A4D00] font-semibold mt-0.5">
              Founder &amp; Managing Director
            </p>
            <p className="text-xs text-[#68635D] mt-1">
              {siteConfig.legalName}
            </p>
          </div>
        </div>

        {/* Statement */}
        <div className="lg:col-span-8 space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A4D00] font-semibold">
            Leadership
          </p>

          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111] tracking-[-0.02em] leading-snug">
            &ldquo;We build software to remove operational friction, give organizations full control of their code and data, and support their systems for the long term.&rdquo;
          </blockquote>

          <p className="text-sm sm:text-base text-[#2D2D2D] leading-relaxed max-w-2xl">
            Every engagement at OHO TECH is backed by direct engineering leadership, transparent documentation, and clear licensing terms—whether you are deploying a turnkey system or commissioning bespoke software.
          </p>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:text-[#9A4D00] transition-colors"
            >
              <span>About OHO TECH &amp; leadership</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
