import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight, Handshake, ShieldCheck, Users } from 'lucide-react';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Partner Ecosystem & Collaboration',
  description: 'Join the OHO TECH enterprise partner ecosystem. Reseller programs, agency collaboration, and technical developer integration partnerships.',
  path: '/partner',
  tags: ['Partner Ecosystem', 'Reseller Program', 'Agency Collaboration', 'Developer API'],
});

const partnerTypes = [
  {
    name: 'Reseller & System Integrator',
    description: 'Provide OHO TECH turnkey software platforms (Hospital EMR, Campus ERP, Retail POS) directly to your clients with dedicated implementation support.',
    tag: 'SYSTEM INTEGRATORS',
    benefits: [
      'Competitive revenue share & margins',
      'White-label & co-branded options',
      'Dedicated partner success manager',
      'Sales collateral & technical demos',
    ],
  },
  {
    name: 'Agency & Studio Partner',
    description: 'Leverage our full-stack engineering team to build custom web applications, mobile platforms, and growth campaigns for your agency clients.',
    tag: 'AGENCIES & CONSULTANTS',
    benefits: [
      'Wholesale agency pricing tiers',
      'Centralized client pod management',
      'Priority lead architect support',
      'Co-development & outsourcing',
    ],
  },
  {
    name: 'Developer & API Integration Partner',
    description: 'Build custom integrations, third-party extensions, and plugin tools connected to OHO TECH enterprise software modules.',
    tag: 'DEVELOPERS & DEVOPS',
    benefits: [
      'Early access to REST & GraphQL APIs',
      'Live developer APIs & production environments',
      'Technical enablement sessions',
      'Marketplace revenue share',
    ],
  },
];

export default async function PartnerPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Partners', url: '/partner' },
  ]);

  return (
    <div className="bg-[#0B0B0B] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <main className="max-w-[1536px] w-full mx-auto" id="partner-main">
        
        {/* Hero Section */}
        <section className="bg-[#181818] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl text-center mb-10 relative overflow-hidden" id="partner-hero">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Handshake className="w-3.5 h-3.5 text-emerald-400" />
              OHO TECH PARTNER ECOSYSTEM
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-[1.08]">
              Partner With OHO TECH. Grow Together.
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
              Join our ecosystem of software resellers, digital agencies, and technology developers. Deliver high-impact software solutions to your clients.
            </p>
            
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link
                href="/contact?subject=Partner Application"
                id="partner-hero-cta"
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2"
              >
                <span>Apply to Become a Partner</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Partner Paths */}
        <section className="bg-[#181818] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl mb-10" id="partner-paths-section">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#33302C]">
            <div>
              <div className="inline-block text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">
                COLLABORATION MODELS
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Choose Your Partnership Path
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Structured Support â€¢ Transparent Terms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnerTypes.map((type, index) => (
              <div
                key={index}
                className="p-8 bg-[#111111] border border-[#33302C] hover:border-emerald-500/40 rounded-3xl transition-all duration-300 flex flex-col justify-between hover:shadow-xl group"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 inline-block mb-4">
                    {type.tag}
                  </span>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                    {type.name}
                  </h3>
                  
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {type.description}
                  </p>

                  <div className="pt-4 border-t border-[#33302C] space-y-2 mb-6">
                    <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                      PARTNER ADVANTAGES
                    </div>
                    {type.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact?subject=Partner Application"
                  className="w-full py-3.5 rounded-full bg-white/10 hover:bg-emerald-500 hover:text-[#08090b] text-white font-extrabold text-xs uppercase tracking-wider transition-all text-center border border-[#33302C]"
                >
                  Apply for {type.name.split(' ')[0]}
                </Link>
              </div>
            ))}
          </div>

        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-gradient-to-b from-[#161820] to-[#111216] text-white border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-16 text-center shadow-2xl relative overflow-hidden" id="partner-bottom-cta">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Ready to accelerate client growth?</h2>
            <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl mx-auto">
              Fill out our partner inquiry form and our partnership lead will contact you within 24 hours.
            </p>
            <Link
              href="/contact?subject=Partner Application"
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2"
            >
              <span>Submit Partner Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
