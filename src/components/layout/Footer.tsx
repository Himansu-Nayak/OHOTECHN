'use client';

import * as React from 'react';
import Link from 'next/link';
import { Phone, Mail, Building2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { softwareNav, techServicesNav, companyNav, legalNav } from '@/config/navigation';

export default function Footer() {
  return (
    <footer
      id="footer"
      aria-label="OHO TECH Ecosystem & Footer"
      className="w-full bg-[#0B0B0B] text-[#918A80] pt-16 sm:pt-20 pb-24 font-sans text-xs relative border-t border-[#292724]"
    >
      {/* ── CORPORATE ECOSYSTEM DIRECTORY ── */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          
          {/* Column 1: OHO TECH Brand, Legal Entity, Contact Info & Social Links */}
          <div className="lg:col-span-1 space-y-4">
            <div className="mb-2">
              <Link
                href="/"
                className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider hover:text-[#FF9B36] transition-colors inline-flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF9B36]" />
                <span>{siteConfig.name}</span>
              </Link>
            </div>
            <p className="text-xs text-[#918A80] leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>

            {/* Official Legal Entity & Contact Details */}
            <address className="not-italic p-3.5 rounded-xl bg-[#111111]/95 border border-[#33302C] space-y-2 text-[11px] leading-relaxed">
              <div className="font-mono font-bold text-[#F8F6F2] uppercase tracking-wide">
                {siteConfig.name}
              </div>
              <div className="flex items-start gap-2 text-[#C5BDB2] font-semibold">
                <Building2 className="w-3.5 h-3.5 text-[#FF9B36] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Operated by {siteConfig.legalName}</span>
              </div>
              <div className="flex items-center gap-2 text-[#C5BDB2]">
                <Phone className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" aria-hidden="true" />
                <span>
                  Phone:{' '}
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="text-[#F8F6F2] font-mono hover:text-[#FF9B36] transition-colors underline decoration-[#33302C] underline-offset-2"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-2 text-[#C5BDB2]">
                <Mail className="w-3.5 h-3.5 text-[#FF9B36] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-words">
                  Email:{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[#F8F6F2] font-mono hover:text-[#FF9B36] transition-colors underline decoration-[#33302C] underline-offset-2 whitespace-nowrap"
                  >
                    {siteConfig.contact.email}
                  </a>
                </span>
              </div>
            </address>

            {/* Social Media Links with Accessible Vector SVGs */}
            <div className="pt-2 flex items-center gap-3 text-[#918A80]">
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="OHO TECH on LinkedIn"
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#292724] hover:bg-[#FF9B36] hover:text-[#0B0B0B] hover:border-[#FF9B36] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              )}

              {siteConfig.social.twitter && (
                <a
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="OHO TECH on X (Twitter)"
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#292724] hover:bg-[#FF9B36] hover:text-[#0B0B0B] hover:border-[#FF9B36] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}

              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="OHO TECH on Instagram"
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#292724] hover:bg-[#FF9B36] hover:text-[#0B0B0B] hover:border-[#FF9B36] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2 stroke-round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              )}

              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="OHO TECH on Facebook"
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#292724] hover:bg-[#FF9B36] hover:text-[#0B0B0B] hover:border-[#FF9B36] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}

              {siteConfig.social.youtube && (
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="OHO TECH on YouTube"
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#292724] hover:bg-[#FF9B36] hover:text-[#0B0B0B] hover:border-[#FF9B36] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Software */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider mb-4">
              Software
            </h4>
            <ul className="space-y-2.5">
              {softwareNav.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F8F6F2] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products/trackora/enterprise-quote" className="text-[#FF9B36] hover:text-[#F3D0A1] font-semibold">
                  TRACKORA Enterprise Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Resources */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider mb-4">
              Services &amp; Resources
            </h4>
            <ul className="space-y-2.5">
              {techServicesNav.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F8F6F2] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/insights" className="hover:text-[#F8F6F2] transition-colors">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#F8F6F2] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-[#F8F6F2] transition-colors">
                  Support Desk
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F8F6F2] transition-colors">
                  Help &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F8F6F2] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Legal Policies */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider mb-4">
              Legal &amp; Policies
            </h4>
            <ul className="space-y-2.5">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F8F6F2] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#292724] flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#918A80] font-mono">
          <div className="text-center md:text-left">
            © {new Date().getFullYear()} {siteConfig.name} — Operated by {siteConfig.legalName}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-[#F8F6F2] transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-[#F8F6F2] transition-colors">Contact Us</Link>
            <Link href="/privacy-policy" className="hover:text-[#F8F6F2] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#F8F6F2] transition-colors">Terms &amp; Conditions</Link>
            <Link href="/refund-cancellation" className="hover:text-[#F8F6F2] transition-colors">Refund &amp; Cancellation</Link>
            <Link href="/cookie-policy" className="hover:text-[#F8F6F2] transition-colors">Cookies</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
