'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  href: string;
  technologies: string[];
  image: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'software',
    number: '01',
    category: 'Custom Software',
    title: 'Custom Software & Business Systems',
    description:
      'Bespoke operational platforms, administrative portals, role-based workflows, and backend APIs engineered around your organization’s processes.',
    href: '/services/custom-software-development',
    technologies: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'Docker'],
    image: '/hero_workspace_editorial.jpg',
  },
  {
    id: 'web',
    number: '02',
    category: 'Web Platforms',
    title: 'Enterprise Web Applications',
    description:
      'Fast, accessible web platforms, customer portals, and SaaS dashboards built with Next.js, React, and TypeScript.',
    href: '/services/web-development',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    image: '/hero_workspace_editorial.jpg',
  },
  {
    id: 'mobile',
    number: '03',
    category: 'Mobile Apps',
    title: 'Android & iOS App Development',
    description:
      'Native and cross-platform mobile applications with local offline data sync, secure authentication, and store publishing support.',
    href: '/services/mobile-app-development',
    technologies: ['Kotlin', 'Swift', 'SQLite Sync', 'REST APIs'],
    image: '/hero_ipad_mockup_ohotech.jpg',
  },
  {
    id: 'ai',
    number: '04',
    category: 'AI & Automation',
    title: 'Workflow Automation & Document Processing',
    description:
      'Practical automation pipelines, document OCR extraction, and structured internal assistants integrated directly with your existing databases.',
    href: '/services/ai-automation',
    technologies: ['Document OCR', 'Structured APIs', 'Workflow Triggers'],
    image: '/oho_tech_dev_team_background.png',
  },
  {
    id: 'growth',
    number: '05',
    category: 'Digital Growth',
    title: 'Technical SEO & Digital Growth',
    description:
      'Structured metadata, search engine visibility, and targeted acquisition campaigns built to bring qualified business enquiries.',
    href: '/services/seo',
    technologies: ['Technical SEO', 'Schema.org', 'Analytics', 'Search Ads'],
    image: '/hero_workspace_editorial.jpg',
  },
];

export function ServicesExperience() {
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);
  const activeService = SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0];

  return (
    <section
      id="services"
      aria-label="OHO TECH Engineering Services"
      className="w-full bg-[#181818] text-[#F8F6F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#292724]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#292724]">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF9B36]">
              Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F8F6F2]">
              Engineering &amp; delivery capabilities.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] transition-colors"
          >
            <span>Explore all services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Clean Horizontal Editorial Rows */}
          <div className="lg:col-span-7 divide-y divide-[#292724] border-t border-b border-[#292724]">
            {SERVICES_DATA.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`py-5 px-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#242424]/70' : 'hover:bg-[#242424]/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#FF9B36] font-semibold">
                          {service.number}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8F6F2]">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#C5BDB2] leading-relaxed max-w-xl">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-mono text-[#918A80]">
                        {service.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={service.href}
                      aria-label={`View ${service.title}`}
                      className="p-2 rounded-full border border-[#33302C] text-[#C5BDB2] hover:text-[#FF9B36] hover:border-[#FF9B36] transition-colors shrink-0 mt-1"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Selective Visual & Summary */}
          <div className="lg:col-span-5 rounded-2xl bg-[#111111] border border-[#292724] overflow-hidden">
            <div className="relative h-64 w-full bg-[#0B0B0B]">
              <Image
                src={activeService.image}
                alt={activeService.title}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center opacity-85"
              />
            </div>
            <div className="p-6 space-y-4">
              <div className="text-xs font-mono text-[#FF9B36] uppercase tracking-wider">
                {activeService.category}
              </div>
              <h4 className="font-display text-xl font-bold text-[#F8F6F2]">
                {activeService.title}
              </h4>
              <p className="text-xs text-[#C5BDB2] leading-relaxed">
                {activeService.description}
              </p>
              <Link
                href={activeService.href}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] pt-1"
              >
                <span>Read service specifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
