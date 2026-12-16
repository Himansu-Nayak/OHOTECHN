import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, MapPin, Clock, Sparkles, Send } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Careers & Engineering Opportunities',
  description: 'Explore engineering opportunities at OHO TECH. Join our team to design and build enterprise software products, cloud systems, and scalable digital solutions.',
  path: '/careers',
  tags: ['Careers', 'Software Engineering Jobs', 'OHO TECH Careers', 'Developer Openings'],
});

export default function CareersPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Careers', url: '/careers' },
  ]);

  const openPositions: Array<{
    title: string;
    department: string;
    location: string;
    type: string;
    slug: string;
    desc: string;
  }> = [];

  return (
    <div className="bg-[#0B0B0B] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <main className="max-w-[1536px] w-full mx-auto" id="careers-main">
        
        {/* Page Header */}
        <section className="bg-[#181818] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl mb-10 text-center relative overflow-hidden" id="careers-hero">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              CAREERS AT OHO TECH
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-[1.08]">
              Build Enterprise Software With Us.
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
              Join OHO TECH to engineer high-impact software products, cloud systems, and growth engines for modern enterprises.
            </p>
          </div>
        </section>

        {/* Open Positions List */}
        <section className="bg-[#181818] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl mb-10" id="open-positions-section">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#33302C]">
            <div>
              <div className="inline-block text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">
                CURRENT OPPORTUNITIES
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Open Positions ({openPositions.length})
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Bhubaneswar, Odisha &amp; Remote Positions
            </p>
          </div>

          {openPositions.length === 0 ? (
            <div className="p-8 sm:p-12 bg-[#111111] border border-[#33302C] rounded-3xl text-center">
              <p className="text-base font-bold text-white mb-2">
                There are no open positions at this moment.
              </p>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed mb-6">
                We are always seeking talented full-stack software engineers, mobile developers, and digital marketing specialists. Submit your profile below for upcoming roles.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {openPositions.map((pos) => (
                <div key={pos.slug} className="p-6 bg-[#111111] border border-[#33302C] hover:border-emerald-500/40 rounded-3xl flex items-center justify-between transition-all">
                  <div>
                    <h3 className="text-lg font-bold text-white">{pos.title}</h3>
                    <p className="text-xs text-slate-400">{pos.department} â€¢ {pos.location}</p>
                  </div>
                  <Link href={`/careers/${pos.slug}`} className="px-5 py-2 rounded-full bg-emerald-500 text-[#08090b] text-xs font-bold hover:bg-emerald-400 transition-colors">
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          )}

        </section>

        {/* Profile Submission Banner */}
        <section className="bg-[#111111] text-white border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-16 text-center shadow-2xl relative overflow-hidden" id="careers-cta">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Want to join OHO TECH?</h2>
            <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl mx-auto">
              Send your resume and portfolio directly to our team at{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-bold hover:underline">
                {siteConfig.contact.email}
              </a>.
            </p>
            <Link
              href="/contact?subject=Career Application"
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2"
            >
              <span>Submit General Profile</span>
              <Send className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
