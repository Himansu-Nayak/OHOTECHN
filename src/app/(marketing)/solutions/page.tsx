// src/app/(marketing)/solutions/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { industries } from '@/config/industries';
import * as Icons from 'lucide-react';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { EnterpriseTrustStrip } from '@/components/home/EnterpriseTrustStrip';

export const metadata: Metadata = buildMetadata({
  title: 'Industry Software Solutions & ERP Systems | OHO TECH',
  description: 'Explore tailored enterprise software, clinic EMRs, university ERPs, retail POS engines, and hospitality management systems across 13 industries.',
  path: '/solutions',
});

function DynamicIcon({ name, ...props }: { name: string } & Icons.LucideProps) {
  const Icon = Icons[name as keyof typeof Icons] as Icons.LucideIcon;
  if (!Icon) return <Layers {...props} />;
  return <Icon {...props} />;
}

const industryEmojis: Record<string, string> = {
  healthcare: '🏥',
  education: '🎓',
  'hotel-hospitality': '🏨',
  'retail-ecommerce': '🛒',
  manufacturing: '🏭',
  'business-enterprise': '🏢',
  finance: '🏦',
  logistics: '🚛',
  fitness: '🏋️',
  'real-estate': '🏢',
  food: '🍔',
  automotive: '🚗',
};

export default function SolutionsHubPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Industry Solutions', url: '/solutions' },
  ];

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#0B0B0B]">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <main className="max-w-[1536px] w-full mx-auto" id="solutions-hub-main">
        
        {/* Top Header Hero Container */}
        <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-center mb-10 relative overflow-hidden grid-pattern-dark" id="solutions-hero">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9B36]" />
              SOLUTIONS BY INDUSTRY ⚡
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F8F6F2] mb-6 leading-[1.08]" id="solutions-hero-heading">
              Tailored Enterprise Software for Every Sector.
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-[#C5BDB2] font-normal max-w-2xl mx-auto leading-relaxed" id="solutions-hero-desc">
              Discover comprehensive, scalable software solutions designed specifically to streamline operations, automate workflows, and drive digital growth across 13 industry verticals.
            </p>
          </div>
        </section>

        {/* Enterprise Architecture & Security Trust Strip */}
        <EnterpriseTrustStrip theme="dark" className="mb-10 px-0" />

        {/* Industry Solutions Showcase Grid */}
        <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.85)]" id="solutions-grid-section">
          
          {/* Flagship Feature Highlights (Marg ERP & Vocational Skill Continuum Inspired) */}
          <div className="mb-16 p-8 sm:p-10 rounded-3xl bg-[#0B0B0B] text-[#F8F6F2] border border-[#33302C] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF9B36]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-block text-xs font-mono font-bold text-[#FF9B36] uppercase tracking-widest mb-3">
                ⚡ FLAGSHIP ENTERPRISE MODULES
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight mb-4">
                Advanced GST Billing, Mobile Ecosystem &amp; Vocational Skill e-Governance
              </h2>
              <p className="text-sm sm:text-base text-[#C5BDB2] max-w-3xl leading-relaxed mb-8">
                Empowering businesses and educational institutions across the region with transformational digital solutions—from WhatsApp e-Invoicing and connected banking to the entire Vocational Education &amp; Skill Development continuum.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#181818] border border-[#292724]">
                  <div className="text-2xl mb-2">💬</div>
                  <h4 className="text-base font-bold text-[#F8F6F2] mb-1">WhatsApp Billing &amp; GST</h4>
                  <p className="text-xs text-[#918A80] leading-relaxed">
                    Automated e-Invoicing, e-Way bills, and instant WhatsApp PDF receipts with payment links.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#181818] border border-[#292724]">
                  <div className="text-2xl mb-2">📱</div>
                  <h4 className="text-base font-bold text-[#F8F6F2] mb-1">Mobile Apps Ecosystem</h4>
                  <p className="text-xs text-[#918A80] leading-relaxed">
                    Dedicated mobile apps: Owner Analytics App, Salesperson Order App, and Delivery Tracking.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#181818] border border-[#292724]">
                  <div className="text-2xl mb-2">🏦</div>
                  <h4 className="text-base font-bold text-[#F8F6F2] mb-1">Connected Banking API</h4>
                  <p className="text-xs text-[#918A80] leading-relaxed">
                    Direct API bank sync (ICICI, HDFC, SBI) for instant automated bank reconciliation and payouts.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#181818] border border-[#292724]">
                  <div className="text-2xl mb-2">🎓</div>
                  <h4 className="text-base font-bold text-[#F8F6F2] mb-1">Vocational Skill &amp; e-Governance ERP</h4>
                  <p className="text-xs text-[#918A80] leading-relaxed">
                    Transformational digital solutions for the entire continuum of Vocational Education &amp; Skill Development—e-Learning, Digital Assessment, and e-Governance platforms enhancing employability, accessibility &amp; inclusion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#292724]">
            <div>
              <div className="inline-block text-xs font-mono font-bold text-[#FF9B36] uppercase tracking-widest mb-2">
                {industries.length} INDUSTRY VERTICALS
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight">
                Enterprise Solution Modules
              </h2>
            </div>
            <p className="text-xs font-mono text-[#918A80]">
              {industries.reduce((acc, ind) => acc + ind.products.length, 0)}+ Domain Modules Across {industries.length} Verticals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="solutions-grid">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/solutions/${industry.slug}`}
                id={`solution-card-${industry.slug}`}
                className="group p-8 bg-[#181818] border border-[#33302C] hover:border-[#FF9B36]/50 rounded-3xl transition-all duration-300 flex flex-col justify-between hover:shadow-[0_16px_40px_rgba(0,0,0,0.8)] relative overflow-hidden"
              >
                <div>
                  {/* Card Header & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FF9B36]/15 text-[#FF9B36] border border-[#FF9B36]/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-all duration-300">
                      {industryEmojis[industry.slug] || '⚡'}
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#FF9B36] bg-[#FF9B36]/15 border border-[#FF9B36]/30 px-3 py-1 rounded-full">
                      {industry.products.length} {industry.products.length === 1 ? 'Solution' : 'Solutions'}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-extrabold text-[#F8F6F2] mb-3 group-hover:text-[#FF9B36] transition-colors flex items-center gap-2">
                    <span>{industryEmojis[industry.slug] || '⚡'}</span>
                    <span>{industry.name}</span>
                  </h3>
                  <p className="text-xs text-[#918A80] leading-relaxed mb-6">
                    {industry.description}
                  </p>
                </div>

                {/* Card Action Link Footer */}
                <div className="pt-4 border-t border-[#292724] flex items-center justify-between text-xs font-bold text-[#C5BDB2] group-hover:text-[#FF9B36]">
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

        </section>

      </main>
    </div>
  );
}
