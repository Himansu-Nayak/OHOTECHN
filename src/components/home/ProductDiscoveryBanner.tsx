'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { softwareDemos, SoftwareDemo } from '@/config/demos';
import { LiveDemoModal } from '@/components/products/LiveDemoModal';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';
import { HorizontalCarousel } from '@/components/ui/HorizontalCarousel';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'Featured Systems' },
  { id: 'healthcare', name: 'Healthcare' },
  { id: 'education', name: 'Education' },
  { id: 'retail', name: 'Retail & POS' },
  { id: 'erp', name: 'Enterprise ERP' },
  { id: 'ecommerce', name: 'Commerce' },
];

export function ProductDiscoveryBanner() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [activeDemoModal, setActiveDemoModal] = React.useState<SoftwareDemo | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredDemos = React.useMemo(() => {
    if (selectedCategory === 'all') {
      return softwareDemos.slice(0, 6);
    }
    const matched = softwareDemos.filter((d) => d.category === selectedCategory);
    return matched.length > 0 ? matched.slice(0, 6) : softwareDemos.slice(0, 6);
  }, [selectedCategory]);

  return (
    <section
      id="product-discovery"
      aria-label="OHO TECH Software Portfolio"
      className="w-full bg-[#F8F6F2] text-[#111111] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5DFD5]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5DFD5]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A4D00] font-semibold">
              Software Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111111]">
              Business software ready to deploy.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:text-[#9A4D00] transition-colors"
            >
              <span>Browse software catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-[#C5BDB2]">|</span>
            <Link
              href="/pricing"
              className="text-[#68635D] hover:text-[#111111] transition-colors"
            >
              Licensing &amp; pricing
            </Link>
          </div>
        </div>

        {/* Asymmetric Featured Product Spotlight: TRACKORA */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#111111] text-[#F8F6F2] p-6 sm:p-10 shadow-[0_20px_50px_rgba(17,17,17,0.14)]">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <TrackoraLogo variant="horizontal" theme="dark" size="sm" />
              <span className="text-xs font-mono text-[#C5BDB2]">
                A product by OHO TECH
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F6F2]">
              Track Smarter. Protect Better.
            </h3>
            <p className="text-sm text-[#C5BDB2] leading-relaxed max-w-xl">
              Workplace activity intelligence and device governance for enterprise teams.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              href="/products/trackora"
              className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-xs transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Explore TRACKORA</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/products/trackora/enterprise-quote"
              className="px-6 py-3 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-medium text-xs transition-colors text-center"
            >
              Request 1,000-user quote
            </Link>
          </div>
        </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'text-[#F8F6F2] border-[#111111]'
                    : 'bg-white text-[#68635D] border-[#E5DFD5] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="product-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Product Discovery Carousel */}
        <HorizontalCarousel
          ariaLabel="OHO TECH Business Software Catalog"
          darkControls={false}
          itemClassName="w-[86%] sm:w-[48%] lg:w-[32%]"
        >
          {filteredDemos.map((demo) => (
            <motion.div
              key={demo.id}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="group h-full p-6 rounded-2xl bg-white border border-[#E5DFD5] hover:border-[#111111] hover:shadow-[0_14px_34px_rgba(17,17,17,0.08)] transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#68635D]">
                  <span className="capitalize font-semibold text-[#9A4D00]">
                    {demo.category.replace('-', ' ')}
                  </span>
                  {demo.features && demo.features[0] && (
                    <span className="truncate max-w-[140px]">{demo.features[0]}</span>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111]">
                  {demo.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#2D2D2D] leading-relaxed line-clamp-3">
                  {demo.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 text-xs pt-3 border-t border-[#EFECE6]">
                <Link
                  href={`/products/${demo.id}`}
                  className="font-semibold text-[#111111] hover:text-[#9A4D00] transition-colors inline-flex items-center gap-1"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setActiveDemoModal(demo)}
                  className="inline-flex items-center gap-1.5 text-[#9A4D00] hover:text-[#111111] font-medium cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" />
                  <span>Live demo</span>
                </button>
              </div>
            </motion.div>
          ))}
        </HorizontalCarousel>
      </div>

      {activeDemoModal && (
        <LiveDemoModal
          isOpen={!!activeDemoModal}
          demo={activeDemoModal}
          onClose={() => setActiveDemoModal(null)}
        />
      )}
    </section>
  );
}
