'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Layers, Cpu } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useMotion } from '@/components/experience/MotionContext';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';

const SHOWCASE_TABS = [
  {
    id: 'trackora',
    label: 'TRACKORA',
    badge: 'Flagship Platform',
    title: 'Workplace Activity Intelligence',
    summary: 'Disclosed endpoint visibility, application insights, and 1,000-user governance.',
    href: '/products/trackora',
    cta: 'Explore TRACKORA',
    highlights: ['Authorized work-device telemetry', 'Role-based admin controls', 'DPDP-aligned retention'],
  },
  {
    id: 'erp',
    label: 'ERP & EMR',
    badge: 'Turnkey Systems',
    title: 'Industry-Ready Business Suites',
    summary: 'Ready-to-deploy platforms for Healthcare, Education, Retail POS, and Enterprise ERP.',
    href: '/products',
    cta: 'Browse Catalog',
    highlights: ['Hospital OPD/IPD & Billing', 'Campus & University ERP', 'GST Retail & Inventory'],
  },
  {
    id: 'custom',
    label: 'Engineering',
    badge: 'Custom Build',
    title: 'Bespoke Digital Platforms',
    summary: 'Full-stack web, mobile, cloud, and AI automation engineered around your workflows.',
    href: '/services',
    cta: 'View Services',
    highlights: ['Next.js & Spring Boot', 'iOS & Android Apps', 'Cloud & CI/CD Architecture'],
  },
] as const;

export function HeroExperience() {
  const { setActiveScene } = useMotion();
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = React.useState<(typeof SHOWCASE_TABS)[number]['id']>('trackora');
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  React.useEffect(() => {
    setActiveScene('hero');
  }, [setActiveScene]);

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab) || SHOWCASE_TABS[0];

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="OHO TECH Overview"
      className="relative w-full min-h-[86vh] sm:min-h-[90vh] flex items-center bg-[#0B0B0B] text-[#F8F6F2] overflow-hidden border-b border-[#292724]"
    >
      {/* Parallax Background Asset */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/oho_tech_hero_bg.webp"
          alt="OHO TECH software engineering workspace"
          fill
          priority
          unoptimized
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/88 to-[#0B0B0B]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
      </motion.div>

      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#FF9B36]/10 blur-[140px]"
      />

      {/* Asymmetric Editorial Composition */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Staggered Editorial Storytelling */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              {...fadeUp(0.04)}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#FF9B36]"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF9B36]" />
              <span>OHO TECH · Software &amp; Platforms</span>
            </motion.p>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#F8F6F2]"
            >
              Technology that works{' '}
              <span className="text-[#FF9B36]">around your business.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-base sm:text-lg text-[#C5BDB2] leading-relaxed max-w-xl"
            >
              Business software, custom systems, and digital platforms built to help teams work smarter.
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={prefersReduced ? undefined : { scale: 0.98 }}>
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-sm transition-colors shadow-[0_8px_24px_rgba(255,155,54,0.22)]"
                >
                  <span>Explore Software</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={prefersReduced ? undefined : { scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#181818]/90 hover:bg-[#242424] border border-[#33302C] text-[#F8F6F2] font-medium text-sm transition-colors"
                >
                  <span>Discuss a Project</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Layered Product & Capability Showcase */}
          <motion.div
            {...fadeUp(0.24)}
            style={prefersReduced ? undefined : { y: cardY }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#141414]/90 backdrop-blur-xl border border-[#33302C] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] space-y-5">
              {/* Interactive Tab Switcher with layoutId pill */}
              <div
                role="tablist"
                aria-label="OHO TECH Core Capabilities"
                className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#0B0B0B] border border-[#292724]"
              >
                {SHOWCASE_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative py-2 px-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        isActive ? 'text-[#111111]' : 'text-[#C5BDB2] hover:text-[#F8F6F2]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-showcase-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[#FF9B36]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Panel Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    {currentTab.id === 'trackora' ? (
                      <TrackoraLogo variant="compact" theme="dark" size="sm" />
                    ) : (
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF9B36] uppercase tracking-wider">
                        {currentTab.id === 'erp' ? (
                          <Layers className="w-4 h-4" />
                        ) : (
                          <Cpu className="w-4 h-4" />
                        )}
                        <span>{currentTab.badge}</span>
                      </div>
                    )}
                    <span className="px-2.5 py-1 rounded-full bg-[#1C1C1C] border border-[#33302C] text-[10px] font-mono text-[#C5BDB2]">
                      {currentTab.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-bold text-[#F8F6F2]">
                      {currentTab.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#C5BDB2] leading-relaxed">
                      {currentTab.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {currentTab.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs text-[#F8F6F2] bg-[#1A1A1A] border border-[#292724] rounded-xl px-3.5 py-2.5"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1 flex items-center justify-between border-t border-[#292724]">
                    <Link
                      href={currentTab.href}
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9B36] hover:text-[#F3D0A1] pt-3 transition-colors"
                    >
                      <span>{currentTab.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <span className="text-[10px] font-mono text-[#918A80] pt-3">
                      OHO TECH Platform
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
