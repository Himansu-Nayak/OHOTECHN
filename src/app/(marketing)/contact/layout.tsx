import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us — OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED)',
  description: 'Contact OHO TECH, operated by COGNISOFTO TECHNOLOGIES PRIVATE LIMITED, for custom software engineering, product licensing, billing support, and enterprise enquiries.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Contact & Discovery', url: '/contact' },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      {children}
    </>
  );
}
