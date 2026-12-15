'use client';

import * as React from 'react';
import {
  School,
  GraduationCap,
  Activity,
  Building2,
  Bed,
  UtensilsCrossed,
  ShoppingBag,
  Layers,
  Dumbbell,
  FlaskConical,
  Users,
  Pill,
  ShoppingCart,
  Shirt,
  Car,
  Sparkles,
  Truck,
  Target,
  Newspaper,
  Stethoscope,
  Calculator,
  Landmark,
  Glasses,
  BookOpen,
  Heart,
  Scissors,
  Hotel,
  Box,
  LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, LucideIcon> = {
  school: School,
  'school-management-software': School,
  university: GraduationCap,
  'university-management-software': GraduationCap,
  hospital: Activity,
  'hospital-management-software': Activity,
  'real-estate': Building2,
  'real-estate-crm-booking-engine': Building2,
  hotel: Hotel,
  'hotel-resort-management': Hotel,
  restaurant: UtensilsCrossed,
  'restaurant-pos-billing-software': UtensilsCrossed,
  'multi-vendor': ShoppingBag,
  'multi-vendor-e-commerce-portal': ShoppingBag,
  erp: Layers,
  'enterprise-erp-suite': Layers,
  gym: Dumbbell,
  'gym-fitness-management-software': Dumbbell,
  pathology: FlaskConical,
  'diagnostic-pathology-lab-software': FlaskConical,
  hrms: Users,
  'enterprise-hrms-payroll': Users,
  pharmacy: Pill,
  'pharmacy-management-software': Pill,
  supermarket: ShoppingCart,
  'supermarket-grocery-pos': ShoppingCart,
  apparel: Shirt,
  'boutique-apparel-pos': Shirt,
  parking: Car,
  'smart-parking-management-software': Car,
  jewellery: Sparkles,
  'jewellery-store-pos': Sparkles,
  logistics: Truck,
  'fleet-logistics-management': Truck,
  agency: Target,
  'digital-agency-crm-management': Target,
  news: Newspaper,
  'digital-news-media-portal': Newspaper,
  dental: Stethoscope,
  'dental-clinic-management-software': Stethoscope,
  accounting: Calculator,
  'financial-accounting-billing-software': Calculator,
  cooperative: Landmark,
  'cooperative-society-microfinance': Landmark,
  optical: Glasses,
  'optical-eyewear-store-pos': Glasses,
  library: BookOpen,
  'digital-library-management-system': BookOpen,
  ngo: Heart,
  'ngo-trust-donation-management': Heart,
  transport: Truck,
  'courier-cargo-dispatch-software': Truck,
  salon: Scissors,
  'salon-spa-wellness-management': Scissors,
  hostel: Bed,
  'hostel-pg-management-software': Bed,
};

interface DemoIconProps {
  slug?: string;
  category?: string;
  emoji?: string;
  className?: string;
  size?: number;
}

export function DemoIcon({ slug, category, emoji, className, size = 18 }: DemoIconProps) {
  const normalizedSlug = (slug || '').toLowerCase();
  const normalizedCategory = (category || '').toLowerCase();

  let IconComponent: LucideIcon | null = null;

  if (normalizedSlug && ICON_MAP[normalizedSlug]) {
    IconComponent = ICON_MAP[normalizedSlug];
  } else if (normalizedCategory && ICON_MAP[normalizedCategory]) {
    IconComponent = ICON_MAP[normalizedCategory];
  } else {
    // Check partial slug matches
    for (const key of Object.keys(ICON_MAP)) {
      if (normalizedSlug.includes(key) || normalizedCategory.includes(key)) {
        IconComponent = ICON_MAP[key];
        break;
      }
    }
  }

  if (IconComponent) {
    return <IconComponent size={size} className={cn('shrink-0', className)} />;
  }

  // Fallback to emoji if no icon mapped
  if (emoji) {
    return <span className={cn('text-sm inline-block leading-none', className)}>{emoji}</span>;
  }

  return <Box size={size} className={cn('shrink-0', className)} />;
}
