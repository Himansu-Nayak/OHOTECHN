// src/app/(marketing)/pricing/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck, Code2, Layers, TrendingUp } from 'lucide-react';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing & Enterprise Engagement Models',
  description: 'Transparent enterprise software engagement models, project-based engineering, dedicated developer pods, and managed digital growth retainers.',
  path: '/pricing',
  tags: ['Pricing', 'Engagement Models', 'Software Engineering Rates', 'Dedicated Pods'],
});

const engagementModels = [
  {
    id: 'custom-project',
    name: 'Custom Project Engineering',
    tag: 'FIXED SCOPE & MILESTONES',
    startingPrice: '₹45,000',
    billingCycle: 'Starting milestone',
    description: 'Ideal for building bespoke software applications, web portals, mobile apps, or enterprise ERP systems with clear specifications.',
    badge: 'Popular for Software',
    icon: Code2,
    features: [
      'Tailored System Architecture & DB Schema',
      'End-to-End Frontend & Backend Development',
      'Quality Assurance & Security Audit',
      'Deployment & Server Setup',
      'Post-Launch Warranty & Documentation',
    ],
    cta: 'Request Project Quote',
    href: '/get-quote',
    highlighted: false,
  },
  {
    id: 'dedicated-pod',
    name: 'Dedicated Developer Pod',
    tag: 'LONG-TERM PLATFORM TEAM',
    startingPrice: '₹65,000',
    billingCycle: 'per month / developer',
    description: 'Full-time dedicated software developers, mobile engineers, and lead architects acting as an extension of your team.',
    badge: 'Best for Scaling Apps',
    icon: Layers,
    features: [
      'Dedicated Senior Engineers & Tech Lead',
      'Agile Sprint Planning & Weekly Demos',
      'Direct Communication via Slack/Teams',
      'Continuous Integration & Code Reviews',
      'Flexible Scaling (Add/Remove Engineers)',
    ],
    cta: 'Book Technical Consultation',
    href: '/book-demo',
    highlighted: true,
  },
  {
    id: 'growth-retainer',
    name: 'Managed Digital Growth',
    tag: 'MONTHLY PERFORMANCE RETAINER',
    startingPrice: '₹25,000',
    billingCycle: 'per month',
    description: 'Strategic search engine optimization, Google & Meta advertising campaign management, and conversion rate optimization.',
    badge: 'Best for Customer Reach',
    icon: TrendingUp,
    features: [
      'Data-Driven Technical & Content SEO',
      'Google Ads & Meta Ads Campaign Setup',
      'Landing Page Conversion Optimization',
      'Monthly Analytics & Performance Reports',
      'Dedicated Marketing Strategist',
    ],
    cta: 'Explore Growth Plans',
    href: '/contact',
    highlighted: false,
  },
];

const faqs = [
  {
    question: 'How are custom software development projects priced?',
    answer: 'Custom projects are estimated based on technical requirements, feature scope, third-party integrations, and timeline. We provide a comprehensive milestone-based proposal after an initial discovery phase.',
  },
  {
    question: 'What is included in a Dedicated Developer Pod?',
    answer: 'A dedicated pod gives you full-time access to experienced software developers, UI designers, and a lead architect managed under OHO TECH engineering standards.',
  },
  {
    question: 'Do you provide post-launch maintenance and support?',
    answer: 'Yes, all custom engineering projects include post-launch support. We also offer dedicated SLA maintenance retainers for continuous updates and server monitoring.',
  },
  {
    question: 'Can we combine custom software development with digital growth services?',
    answer: 'Absolutely. Many client partners build custom web or mobile platforms with our engineering team and concurrently run managed SEO and advertising campaigns to acquire customers.',
  },
];

export default async function PricingPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Pricing & Engagement', url: '/pricing' },
  ]);

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <JsonLd data={breadcrumbs} />
      <main className="max-w-[1536px] w-full mx-auto" id="pricing-main">
        
        {/* Header Hero Section */}
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-5 sm:p-10 lg:p-16 shadow-2xl text-center mb-10 relative overflow-hidden" id="pricing-hero">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              TRANSPARENT ENGAGEMENT MODELS
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-[1.08]">
              Transparent Software &amp; Growth Models.
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
              We offer structured project-based quotes, dedicated engineering teams, and performance marketing retainers tailored to your business stage.
            </p>
          </div>
        </section>

        {/* Engagement Models Grid */}
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-5 sm:p-10 lg:p-16 shadow-2xl mb-10" id="engagement-models-section">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-block text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">
                ENGAGEMENT OPTIONS
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                How We Partner With You
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400">
              No Hidden Fees • Milestone Based Delivery
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {engagementModels.map((model) => {
              const Icon = model.icon;

              return (
                <div
                  key={model.id}
                  className={`p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                    model.highlighted
                      ? 'bg-[#1a1c26] text-white border-emerald-500/50 shadow-2xl ring-1 ring-emerald-500/30'
                      : 'bg-[#161820] text-white border-white/10 hover:border-emerald-500/40 hover:shadow-xl'
                  }`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border uppercase tracking-wider ${
                        model.highlighted ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20' : 'text-sky-400 bg-sky-500/10 border-sky-500/20'
                      }`}>
                        {model.tag}
                      </span>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        model.highlighted ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-white/5 text-slate-300 border border-white/10'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-black text-white mb-2">{model.name}</h3>

                    {/* Transparent Starting Price */}
                    <div className="mb-4 pb-3 border-b border-white/10">
                      <div className="flex items-baseline gap-1.5">
                        <span className={`text-3xl font-black ${model.highlighted ? 'text-emerald-400' : 'text-white'}`}>
                          {model.startingPrice}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {model.billingCycle}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        Transparent milestone scope • No hidden fees
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed mb-6 text-slate-300">
                      {model.description}
                    </p>

                    {/* Features list */}
                    <div className="pt-4 border-t border-white/10 space-y-3 mb-8">
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider mb-2 text-slate-400">
                        KEY DELIVERABLES &amp; INCLUSIONS
                      </div>
                      {model.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs font-medium">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${model.highlighted ? 'text-emerald-400' : 'text-emerald-400'}`} />
                          <span className="text-slate-200">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Link */}
                  <Link
                    href={model.href}
                    className={`w-full py-4 rounded-full text-center font-extrabold text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center justify-center gap-2 ${
                      model.highlighted
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-[#08090b]'
                        : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                    }`}
                  >
                    <span>{model.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>

        </section>

        {/* FAQs Section */}
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-5 sm:p-10 lg:p-16 shadow-2xl" id="faqs-section">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Clear Answers to Common Questions
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="p-7 bg-[#161820] border border-white/10 rounded-3xl">
                  <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
