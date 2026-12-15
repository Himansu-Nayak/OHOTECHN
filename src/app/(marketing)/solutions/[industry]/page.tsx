import { notFound } from 'next/navigation';
import Link from 'next/link';
import { industries } from '@/config/industries';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd, getSoftwareApplicationJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export async function generateStaticParams() {
  return industries.map((i) => ({
    industry: i.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry: industrySlug } = await props.params;
  const industry = industries.find((i) => i.slug === industrySlug);
  
  if (!industry) {
    return buildMetadata({
      title: 'Industry Solution Not Found',
      description: 'The requested industry engineering solution could not be found.',
      path: `/solutions/${industrySlug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${industry.name} Software & Enterprise Solutions`,
    description: industry.description,
    path: `/solutions/${industry.slug}`,
    tags: [industry.name, 'Enterprise Software', 'Industry ERP', 'System Architecture'],
  });
}

export default async function IndustryDetailPage(props: { params: Promise<{ industry: string }> }) {
  const { industry: industrySlug } = await props.params;
  const industry = industries.find((i) => i.slug === industrySlug);

  if (!industry) {
    notFound();
  }

  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Solutions', url: '/solutions' },
    { name: industry.name, url: `/solutions/${industry.slug}` },
  ]);

  const appSchema = getSoftwareApplicationJsonLd({
    name: `${industry.name} Enterprise Platform`,
    description: industry.description,
    applicationCategory: 'BusinessApplication',
    url: `/solutions/${industry.slug}`,
  });

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]" id={`industry-detail-${industry.slug}`}>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={appSchema} />
      <main className="max-w-[1536px] w-full mx-auto">
        
        {/* Industry Hero Section */}
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl text-center mb-10 relative overflow-hidden" id="industry-hero">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              OHO TECH INDUSTRY SOLUTIONS
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-[1.08]" id="industry-hero-heading">
              {industry.name} Software Ecosystem
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal max-w-3xl mx-auto leading-relaxed" id="industry-hero-desc">
              {industry.description}
            </p>
          </div>
        </section>

        {/* Products Grid Section */}
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl mb-10" id="industry-products">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-block text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">
                SYSTEM MODULES
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {industry.name} Applications &amp; ERP Modules ({industry.products.length})
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Customizable &amp; Deployment Ready
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="industry-products-grid">
            {industry.products.map((product) => (
              <div
                key={product.slug}
                className="p-8 bg-[#161820] border border-white/10 hover:border-emerald-500/40 rounded-3xl transition-all duration-300 flex flex-col justify-between hover:shadow-xl relative group"
                id={`product-card-${product.slug}`}
              >
                <div>
                  <div className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2">
                    OHO SOLUTION MODULE
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">{product.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{product.shortDescription}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/get-quote"
                    id={`get-quote-${product.slug}`}
                    className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    Get Quote
                  </Link>

                  <Link
                    href="/book-demo"
                    id={`book-demo-${product.slug}`}
                    className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider transition-all"
                  >
                    Book Demo
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-b from-[#161820] to-[#111216] text-white border border-white/10 rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-16 text-center shadow-2xl relative overflow-hidden" id="industry-cta">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Need a custom {industry.name} solution?</h2>
            <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
              Our engineering team can build software tailored precisely to your operational requirements and existing database integrations.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/get-quote"
                id="get-quote-cta"
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2"
              >
                <span>Get a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
