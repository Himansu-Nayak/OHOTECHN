import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

interface CareerDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    { slug: 'senior-full-stack-engineer' },
    { slug: 'lead-system-architect' },
    { slug: 'frontend-engineer' },
    { slug: 'devops-cloud-engineer' },
  ];
}

export async function generateMetadata({ params }: CareerDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return buildMetadata({
    title: `${formattedTitle} — Engineering Role`,
    description: `Explore the ${formattedTitle} opening at OHO TECH. Join our team to engineer robust enterprise platforms and digital products.`,
    path: `/careers/${slug}`,
    tags: [formattedTitle, 'OHO TECH Jobs', 'Software Careers', 'Engineering'],
  });
}

export default async function CareerDetailPage({ params }: CareerDetailProps) {
  const { slug } = await params;
  const formattedTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Careers', url: '/careers' },
    { name: formattedTitle, url: `/careers/${slug}` },
  ]);

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Back Button */}
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-400 hover:text-emerald-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Positions
        </Link>

        {/* Header */}
        <div className="bg-[#111216] border border-white/10 rounded-3xl p-8 sm:p-12 mb-8 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Engineering Position
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Bhubaneswar, Odisha, India / Remote
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-400" /> Full-time
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
            {formattedTitle}
          </h1>

          <p className="text-base text-slate-300 leading-relaxed mb-8">
            Join the engineering team at OHO TECH to architect dependable, high-performance software applications, web platforms, and business systems.
          </p>

          <a
            href={`mailto:${siteConfig.contact.email}?subject=Application%20for%20Position`}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-colors shadow-md"
          >
            Apply for this Role →
          </a>
        </div>

        {/* Role Responsibilities */}
        <div className="bg-[#111216] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl">
          <div>
            <h2 className="text-xl font-bold text-white mb-4">What You Will Do</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Collaborate directly with product architects to design scalable software architecture.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Engineer clean, maintainable, and well-documented codebases for client applications.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Perform thorough quality assurance and code reviews to ensure system reliability.</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10">
            <h2 className="text-xl font-bold text-white mb-4">How to Apply</h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Send an email to{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-bold font-mono hover:underline">
                {siteConfig.contact.email}
              </a>{' '}
              with your resume, GitHub profile or portfolio link, and a brief description of key technical projects you have built.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
