'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, Mail, Phone, ArrowRight, Headphones } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqCategory {
  id: string;
  label: string;
  description: string;
  items: FaqItem[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'software',
    label: 'Software Products',
    description: 'Ready-to-deploy business systems, live demos, and industry modules.',
    items: [
      {
        id: 'sw-1',
        question: 'What software products does OHO TECH offer?',
        answer:
          'OHO TECH develops and licenses business software across Education & Campus ERP, Healthcare & Hospital EMR, Enterprise ERP & HRMS, Retail POS & Billing, Logistics, Real Estate, and our flagship workplace activity intelligence platform, TRACKORA.',
      },
      {
        id: 'sw-2',
        question: 'Can we preview or test a product before purchasing a license?',
        answer:
          'Yes. Eligible products on the Software Catalog include an interactive Live Demo view, and you can also request a guided walkthrough through our Book Demo or Contact pages.',
      },
      {
        id: 'sw-3',
        question: 'Are OHO TECH software platforms customizable for our workflows?',
        answer:
          'Yes. Alongside standard product licenses, our engineering team provides custom software development, API integrations, and workflow tailoring to match your operational requirements.',
      },
    ],
  },
  {
    id: 'trackora',
    label: 'TRACKORA',
    description: 'Workplace activity intelligence, managed-device governance, and enterprise quotes.',
    items: [
      {
        id: 'tr-1',
        question: 'What is TRACKORA?',
        answer:
          'TRACKORA ("Track Smarter. Protect Better.") is an enterprise workplace activity intelligence and managed-device governance platform built by OHO TECH to give organizations transparent visibility into authorized work-device activity.',
      },
      {
        id: 'tr-2',
        question: 'How do organizations request a 1,000-user TRACKORA deployment?',
        answer:
          'You can submit your organization requirements directly on the TRACKORA Enterprise Quote page (/products/trackora/enterprise-quote), and our team will prepare a tailored commercial proposal.',
      },
      {
        id: 'tr-3',
        question: 'Where can authenticated customers view TRACKORA product documentation?',
        answer:
          'Signed-in customers can access detailed TRACKORA technical documentation and deployment resources at /products/trackora/details and /account/products/trackora.',
      },
    ],
  },
  {
    id: 'billing',
    label: 'Licensing & Payments',
    description: 'Commercial pricing, Cashfree checkout, invoices, and refund terms.',
    items: [
      {
        id: 'bl-1',
        question: 'Which payment gateway is used for online software purchases?',
        answer:
          'Online checkout on OHO TECH is processed through Cashfree Payment Gateway over encrypted HTTPS, with server-side order creation and payment status verification.',
      },
      {
        id: 'bl-2',
        question: 'Where can I view my purchased products, orders, and license keys?',
        answer:
          'After signing in, you can manage active licenses, download installers, and review order status from My Products (/my-products), Orders (/orders), and Licenses (/licenses).',
      },
      {
        id: 'bl-3',
        question: 'Where are OHO TECH refund, cancellation, and legal terms published?',
        answer:
          'All commercial and legal disclosures—including our Privacy Policy, Terms & Conditions, Refund & Cancellation Policy, Cookie Policy, and Disclaimer—are publicly accessible from the website footer.',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support & Contact',
    description: 'Technical assistance, project enquiries, and verified company contact details.',
    items: [
      {
        id: 'sp-1',
        question: 'How do existing customers raise a technical support ticket?',
        answer:
          'Signed-in customers can open and track support tickets directly in the Support Desk (/support) or reach our team via email and phone.',
      },
      {
        id: 'sp-2',
        question: 'How can prospective clients contact COGNISOFTO TECHNOLOGIES PRIVATE LIMITED?',
        answer: `You can reach ${siteConfig.legalName} by email at ${siteConfig.contact.email}, by phone at ${siteConfig.contact.phone}, or through the Contact Us (/contact) and Get a Quote (/get-quote) pages.`,
      },
    ],
  },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = React.useState<string>('ALL');
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({
    'sw-1': true,
    'tr-1': true,
  });

  const visibleCategories =
    activeCategory === 'ALL'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#F8F6F2] pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <header className="space-y-4 border-b border-[#292724] pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#292724] text-xs font-mono text-[#FF9B36] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Help &amp; Frequently Asked Questions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F8F6F2]">
            Answers about OHO TECH software, licensing &amp; support.
          </h1>
          <p className="text-sm sm:text-base text-[#C5BDB2] max-w-2xl leading-relaxed">
            Browse categorised guidance across our software portfolio, TRACKORA enterprise
            deployments, Cashfree checkout, and technical support operated by{' '}
            <span className="text-[#F8F6F2] font-medium">{siteConfig.legalName}</span>.
          </p>
        </header>

        {/* Category Filter Pills */}
        <nav aria-label="FAQ categories" className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            aria-pressed={activeCategory === 'ALL'}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
              activeCategory === 'ALL'
                ? 'bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] font-semibold'
                : 'bg-[#141414] text-[#C5BDB2] border-[#292724] hover:border-[#FF9B36]/50 hover:text-[#F8F6F2]'
            }`}
          >
            All Categories
          </button>
          {FAQ_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                activeCategory === category.id
                  ? 'bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] font-semibold'
                  : 'bg-[#141414] text-[#C5BDB2] border-[#292724] hover:border-[#FF9B36]/50 hover:text-[#F8F6F2]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </nav>

        {/* Categorised Accordions */}
        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <section
              key={category.id}
              aria-labelledby={`faq-cat-${category.id}`}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h2
                  id={`faq-cat-${category.id}`}
                  className="text-xl sm:text-2xl font-bold text-[#F8F6F2]"
                >
                  {category.label}
                </h2>
                <p className="text-xs sm:text-sm text-[#918A80]">{category.description}</p>
              </div>

              <div className="divide-y divide-[#292724] rounded-2xl border border-[#292724] bg-[#111111] overflow-hidden">
                {category.items.map((item) => {
                  const isOpen = Boolean(openItems[item.id]);
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-[#181818] transition-colors"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#F8F6F2]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#FF9B36] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`faq-panel-${item.id}`}
                          className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#C5BDB2] leading-relaxed"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Direct Support & Contact CTA */}
        <section className="rounded-3xl bg-[#141414] border border-[#292724] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF9B36] uppercase tracking-wider">
              <Headphones className="w-4 h-4" aria-hidden="true" />
              <span>Need Direct Assistance?</span>
            </div>
            <h2 className="text-xl font-bold text-[#F8F6F2]">
              Talk to the OHO TECH engineering &amp; support team.
            </h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C5BDB2] pt-1">
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="inline-flex items-center gap-1.5 hover:text-[#FF9B36] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF9B36]" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#FF9B36] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF9B36]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF9B36] text-[#0B0B0B] text-xs font-semibold hover:bg-[#F3D0A1] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1C1C] border border-[#33302C] text-[#F8F6F2] text-xs font-semibold hover:border-[#FF9B36] transition-colors"
            >
              <span>Support Desk</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
