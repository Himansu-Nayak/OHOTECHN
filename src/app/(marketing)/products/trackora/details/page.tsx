import type { Metadata } from 'next';
import { TrackoraAuthenticatedHub } from '@/components/products/TrackoraAuthenticatedHub';

export const metadata: Metadata = {
  title: 'TRACKORA — Authenticated Technical & Commercial Details | OHO TECH',
  description: 'Authenticated product specifications, verified capability matrix, and governance documentation for TRACKORA.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function TrackoraDetailsPage() {
  return <TrackoraAuthenticatedHub />;
}
