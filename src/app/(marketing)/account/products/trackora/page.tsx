import type { Metadata } from 'next';
import { TrackoraAuthenticatedHub } from '@/components/products/TrackoraAuthenticatedHub';

export const metadata: Metadata = {
  title: 'TRACKORA Account Portal | OHO TECH',
  description: 'Protected customer product information center for TRACKORA.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccountTrackoraPage() {
  return <TrackoraAuthenticatedHub />;
}
