'use client';

import * as React from 'react';
import Link from 'next/link';
import { 
  Package, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Key, 
  Server, 
  Activity, 
  GraduationCap, 
  Store, 
  Building2, 
  ShoppingCart,
  Users,
  CheckCircle2, 
  ExternalLink,
  Play,
  Layers,
  Cpu,
  Lock
} from 'lucide-react';
import { TextReveal } from '@/components/ui/TextReveal';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { softwareDemos, SoftwareDemo } from '@/config/demos';
import { LiveDemoModal } from '@/components/products/LiveDemoModal';

const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'All 28 Systems', icon: Package, desc: 'Complete enterprise software portfolio' },
  { id: 'healthcare', name: 'Clinical & Hospital EMR', icon: Activity, desc: 'OPD / IPD / Lab / Pharmacy / Bed Management' },
  { id: 'education', name: 'University & Campus ERP', icon: GraduationCap, desc: 'Admissions / Fees / Exams / LMS Portal' },
  { id: 'retail', name: 'Retail & Multi-Store POS', icon: Store, desc: 'Barcode / Inventory / GST / Offline Billing' },
  { id: 'erp', name: 'Enterprise ERP & Operations', icon: Building2, desc: 'Double-Entry Ledger / Payroll / Supply Chain' },
  { id: 'ecommerce', name: 'Commerce & Marketplace', icon: ShoppingCart, desc: 'Storefront Engine / Catalog / Payments' },
];

const DEPLOYMENT_CYCLE = [
  { step: '01', title: 'DISCOVER', desc: `Browse ${softwareDemos.length}+ pre-engineered enterprise applications.` },
  { step: '02', title: 'EVALUATE', desc: 'Test interactive live demos with pre-configured role credentials.' },
  { step: '03', title: 'LICENSE', desc: 'Instant cryptographic license issuance with perpetual or SaaS models.' },
  { step: '04', title: 'DEPLOY', desc: 'Automated installation on private VPC, Kubernetes, or Bare-Metal.' },
];

export function ProductDiscoveryBanner() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [activeDemoModal, setActiveDemoModal] = React.useState<SoftwareDemo | null>(null);

  // Filter demos based on user category selection
  const filteredDemos = React.useMemo(() => {
    if (selectedCategory === 'all') {
      return softwareDemos.slice(0, 6); // First 6 flagship systems
    }
    const matched = softwareDemos.filter(d => d.category === selectedCategory);
    return matched.length > 0 ? matched.slice(0, 6) : softwareDemos.slice(0, 6);
  }, [selectedCategory]);

  return (
    <section 
      id="product-discovery" 
      aria-label="OHO TECH Turnkey Software Product Discovery"
      className="w-full bg-[#0a0a0d] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-white/5"
    >
      {/* Background Accent Mesh */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-[500px] h-[300px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-8 border-b border-white/10">
          <div>
            <ScrollReveal yOffset={15} duration={0.6}>
              <div className="flex items-center gap-2 text-sky-400 font-mono text-xs sm:text-sm font-black tracking-[0.15em] uppercase mb-3">
                <Package className="w-4 h-4" />
                <span>COMMERCIAL SOFTWARE CATALOG • {softwareDemos.length} READY SYSTEMS</span>
              </div>
            </ScrollReveal>

            <TextReveal as="h2" splitType="words" className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-[-0.04em] leading-[1.02] uppercase">
              Software, Ready to Deploy.
            </TextReveal>
          </div>
          
          <div className="max-w-md text-left md:text-right">
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed mb-4">
              Explore our catalog of {softwareDemos.length} pre-built enterprise platforms. Test live interactive demos, license directly through our store, and deploy within hours.
            </p>
            <div className="flex items-center gap-4 justify-start md:justify-end">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 hover:text-sky-300 font-bold uppercase tracking-wider group"
              >
                <span>Explore All {softwareDemos.length} Systems</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <span className="text-slate-600 font-mono text-xs">•</span>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-white font-bold uppercase tracking-wider"
              >
                <span>View Licensing</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  isActive 
                    ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-lg shadow-sky-400/20' 
                    : 'bg-[#121318] text-slate-300 border-white/10 hover:border-white/20'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-sky-400'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Flagship Turnkey Systems Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredDemos.map((demo) => (
            <div
              key={demo.id}
              className="p-6 sm:p-7 rounded-3xl bg-[#111216] border border-white/10 hover:border-sky-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-sky-500/10 relative overflow-hidden"
            >
              <div>
                {/* System Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                    SYSTEM #{String(demo.id).padStart(3, '0')}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[10px] font-bold text-emerald-400 uppercase">
                    Ready to Deploy
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white mb-2 group-hover:text-sky-300 transition-colors">
                  {demo.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed font-normal mb-5 line-clamp-2">
                  {demo.description}
                </p>

                {/* Feature Tags */}
                <div className="space-y-2 mb-6 pt-3 border-t border-white/5">
                  {demo.features.slice(0, 3).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDemoModal(demo)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-sky-500 hover:text-black border border-white/10 hover:border-sky-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm group/btn"
                >
                  <Play className="w-3.5 h-3.5 text-sky-400 group-hover/btn:text-black transition-colors" />
                  <span>Test Demo</span>
                </button>

                <Link
                  href={`/products/${demo.slug}`}
                  className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center"
                  aria-label={`View specs for ${demo.title}`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* 4-Step Turnkey Deployment Flow: Discover → Evaluate → License → Deploy */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-black/40 border border-white/10">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-6 text-center font-bold">
            THE OHO TECH SOFTWARE ACQUISITION CYCLE
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEPLOYMENT_CYCLE.map((cycle, idx) => (
              <div key={idx} className="relative">
                <div className="text-lg font-bold text-sky-400 font-mono mb-1.5 flex items-center gap-2">
                  <span>{cycle.step}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-white">{cycle.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {cycle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Value Proposition Callout Box */}
        <div className="bg-gradient-to-r from-[#0f1118] via-[#121524] to-[#0f1118] border border-sky-500/30 rounded-[32px] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" /> 100% Single-Tenant Isolation
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-sky-400 font-bold">
                <Key className="w-4 h-4" /> Cryptographic Node-Locking
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-purple-400 font-bold">
                <Server className="w-4 h-4" /> Free Cloud &amp; VPS Deployment
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Every software package includes perpetual or subscription licensing, automated PostgreSQL database schema migrations, and turnkey installation support.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-sky-500 hover:bg-sky-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>EXPLORE ALL SOFTWARE</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <span>VIEW LICENSING</span>
            </Link>
          </div>
        </div>

      </div>

      {/* Interactive Sandbox Demo Credentials Modal */}
      <LiveDemoModal
        demo={activeDemoModal}
        isOpen={activeDemoModal !== null}
        onClose={() => setActiveDemoModal(null)}
      />

    </section>
  );
}

export default ProductDiscoveryBanner;
