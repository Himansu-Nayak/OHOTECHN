'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { softwareDemos } from '@/config/demos';

const PILLARS = [
  {
    number: '01',
    title: 'Turnkey Commercial Software',
    description:
      'Ready-to-deploy business systems across Healthcare EMR, School & University ERP, Retail POS, and Enterprise Workplace Intelligence (TRACKORA).',
    points: [
      'Private cloud or on-premise deployment options',
      'Direct license management and activation keys',
      'Structured onboarding and technical documentation',
    ],
    ctaLabel: 'Browse software catalog',
    ctaHref: '/products',
  },
  {
    number: '02',
    title: 'Custom Software & App Engineering',
    description:
      'Bespoke web applications, backend APIs, and native iOS and Android software engineered around your operational workflows with full client code ownership.',
    points: [
      'Next.js & React frontend architecture',
      'Spring Boot & PostgreSQL transactional backends',
      'Complete Git repository & documentation handover',
    ],
    ctaLabel: 'Explore engineering services',
    ctaHref: '/services',
  },
  {
    number: '03',
    title: 'Digital Growth & Search Visibility',
    description:
      'Technical SEO, structured web performance, and measurable acquisition campaigns designed to bring qualified customers to your software and business platforms.',
    points: [
      'Technical SEO & structured metadata optimization',
      'Conversion-focused landing architecture',
      'Search, social, and email campaign execution',
    ],
    ctaLabel: 'View growth services',
    ctaHref: '/services/seo',
  },
];

export function PlatformEnginesShowcase() {
  return (
    <section
      id="engines"
      aria-label="OHO TECH Business Pillars"
      className="w-full bg-[#181818] text-[#F8F6F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#292724]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36]">
            How We Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F8F6F2]">
            Three connected capabilities under one roof.
          </h2>
          <p className="text-sm sm:text-base text-[#C5BDB2] leading-relaxed">
            Whether you need an existing business platform deployed quickly or a custom system built from scratch, our team handles architecture, delivery, and growth together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#292724] border-t border-b border-[#292724]">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="py-8 lg:py-10 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="font-mono text-xs text-[#FF9B36] font-semibold">
                  {pillar.number}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8F6F2]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#C5BDB2] leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="space-y-2 pt-2 text-xs text-[#918A80]">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#FF9B36] mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href={pillar.ctaHref}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] transition-colors"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
