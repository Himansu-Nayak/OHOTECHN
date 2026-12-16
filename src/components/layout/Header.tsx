'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NextImage from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Code2,
  Sparkles,
  ShoppingBag,
  User,
  LogOut,
  Package,
  LayoutDashboard,
  Key,
  Download,
  Headphones,
  Repeat,
  CreditCard,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  softwareNav,
  solutionsNav,
  techServicesNav,
  growthServicesNav,
  companyNav,
} from '@/config/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { NotificationBell } from '../NotificationBell';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';

type MegaMenuKey = 'software' | 'services' | 'solutions' | 'company';

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  const [openDropdown, setOpenDropdown] = React.useState<MegaMenuKey | null>(null);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);
  const [mobileAccordion, setMobileAccordion] = React.useState<MegaMenuKey | null>('software');
  const [isScrolled, setIsScrolled] = React.useState(false);

  const headerRef = React.useRef<HTMLElement>(null);
  const userMenuRef = React.useRef<HTMLDivElement>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setUserMenuOpen(false);
        setIsMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const openMenu = (key: MegaMenuKey) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(key);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 140);
  };

  const toggleMenu = (key: MegaMenuKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const isActivePath = (prefix: string) =>
    prefix === '/' ? pathname === '/' : pathname?.startsWith(prefix);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:bg-[#111111] focus:text-[#F8F6F2] focus:rounded-full focus:border-2 focus:border-[#FF9B36] text-xs font-semibold"
      >
        Skip to Main Content
      </a>

      <header
        ref={headerRef}
        id="site-header"
        onMouseLeave={scheduleCloseMenu}
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-[#E5E0D8] shadow-[0_6px_24px_rgba(17,17,17,0.06)]'
            : 'bg-white border-[#ECE8E1]'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            prefetch={true}
            id="logo-link"
            onClick={() => setOpenDropdown(null)}
            className="flex items-center shrink-0 py-1"
            aria-label="OHO TECH Home"
          >
            <NextImage
              src="/OHO_TECH_LOGO.png"
              alt="OHO TECH Logo"
              width={220}
              height={68}
              priority
              quality={100}
              unoptimized
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Primary Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-[#4A4640]">
            <Link
              href="/"
              onClick={() => setOpenDropdown(null)}
              className={cn(
                'px-3 py-2 rounded-lg transition-colors',
                isActivePath('/') ? 'text-[#111111] font-semibold' : 'hover:text-[#111111] hover:bg-[#F5F2EC]'
              )}
            >
              Home
            </Link>

            {(
              [
                { key: 'software', label: 'Software', href: '/products' },
                { key: 'services', label: 'Services', href: '/services' },
                { key: 'solutions', label: 'Solutions', href: '/solutions' },
              ] as { key: MegaMenuKey; label: string; href: string }[]
            ).map((navItem) => {
              const isOpen = openDropdown === navItem.key;
              const active = isActivePath(navItem.href);
              return (
                <div
                  key={navItem.key}
                  onMouseEnter={() => openMenu(navItem.key)}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      if (e.detail === 0) {
                        toggleMenu(navItem.key);
                      } else {
                        openMenu(navItem.key);
                      }
                    }}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer',
                      isOpen || active
                        ? 'text-[#9A4D00] bg-[#FFF5E8] font-semibold'
                        : 'hover:text-[#111111] hover:bg-[#F5F2EC]'
                    )}
                  >
                    <span>{navItem.label}</span>
                    <ChevronDown
                      className={cn('w-3.5 h-3.5 transition-transform duration-150', isOpen && 'rotate-180')}
                    />
                  </button>
                </div>
              );
            })}

            <Link
              href="/insights"
              onClick={() => setOpenDropdown(null)}
              className={cn(
                'px-3 py-2 rounded-lg transition-colors',
                isActivePath('/insights')
                  ? 'text-[#9A4D00] bg-[#FFF5E8] font-semibold'
                  : 'hover:text-[#111111] hover:bg-[#F5F2EC]'
              )}
            >
              Insights
            </Link>

            <div
              onMouseEnter={() => openMenu('company')}
              className="relative"
            >
              <button
                type="button"
                onClick={(e) => {
                  if (e.detail === 0) {
                    toggleMenu('company');
                  } else {
                    openMenu('company');
                  }
                }}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'company'}
                className={cn(
                  'flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer',
                  openDropdown === 'company' || isActivePath('/about') || isActivePath('/contact')
                    ? 'text-[#9A4D00] bg-[#FFF5E8] font-semibold'
                    : 'hover:text-[#111111] hover:bg-[#F5F2EC]'
                )}
              >
                <span>Company</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-150',
                    openDropdown === 'company' && 'rotate-180'
                  )}
                />
              </button>
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/products"
              aria-label="Search software catalog"
              onClick={() => setOpenDropdown(null)}
              className="hidden sm:inline-flex p-2 rounded-full text-[#4A4640] hover:text-[#111111] hover:bg-[#F5F2EC] transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>

            <NotificationBell />

            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative p-2 rounded-full text-[#4A4640] hover:text-[#111111] hover:bg-[#F5F2EC] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#FF9B36] text-[#111111] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((p) => !p)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-[#D6D0C6] bg-[#F8F6F2] hover:border-[#FF9B36] text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FF9B36] text-[#111111] flex items-center justify-center text-[10px] font-bold uppercase">
                    {user.name ? user.name.charAt(0) : 'U'}
                  </span>
                  <span className="hidden md:inline max-w-[90px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#68635D]" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#E5E0D8] rounded-2xl shadow-xl p-2 z-50 text-xs">
                    <div className="px-3 py-2.5 border-b border-[#ECE8E1] mb-1 bg-[#F8F6F2] rounded-xl">
                      <div className="font-bold text-[#111111] truncate">{user.name}</div>
                      <div className="text-[11px] text-[#68635D] truncate">{user.email}</div>
                    </div>

                    {(user.role === 'ROLE_ADMIN' || user.role === 'ADMIN' || user.role === 'ROLE_MANAGER' || user.role === 'ROLE_EMPLOYEE' || user.role === 'ROLE_DEVELOPER' || user.role === 'DEVELOPER' || user.role === 'ROLE_SUPPORT' || user.role === 'SUPPORT') && (
                      <div className="py-1 border-b border-[#292724] mb-1 space-y-1">
                        {(user.role === 'ROLE_ADMIN' || user.role === 'ADMIN') && (
                          <Link href="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-[#FF9B36] hover:bg-[#181818]">
                            <Sparkles className="w-4 h-4" />
                            <span>Admin Console</span>
                          </Link>
                        )}
                        {(user.role === 'ROLE_ADMIN' || user.role === 'ADMIN' || user.role === 'ROLE_MANAGER') && (
                          <Link href="/admin/workforce" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-[#FF9B36] hover:bg-[#181818]">
                            <LayoutDashboard className="w-4 h-4" />
                            <span>Workforce Console</span>
                          </Link>
                        )}
                        {(user.role === 'ROLE_EMPLOYEE' || user.role === 'ROLE_MANAGER' || user.role === 'ROLE_ADMIN' || user.role === 'ADMIN') && (
                          <Link href="/employee" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-[#28B879] hover:bg-[#181818]">
                            <LayoutDashboard className="w-4 h-4" />
                            <span>Employee Workspace</span>
                          </Link>
                        )}
                        {(user.role === 'ROLE_DEVELOPER' || user.role === 'DEVELOPER') && (
                          <Link href="/developer" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-[#65A8E8] hover:bg-[#181818]">
                            <Code2 className="w-4 h-4" />
                            <span>Developer Studio</span>
                          </Link>
                        )}
                        {(user.role === 'ROLE_SUPPORT' || user.role === 'SUPPORT' || user.role === 'ROLE_ADMIN' || user.role === 'ADMIN') && (
                          <Link href="/support" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-[#28B879] hover:bg-[#181818]">
                            <Headphones className="w-4 h-4" />
                            <span>Support Desk</span>
                          </Link>
                        )}
                      </div>
                    )}

                    <div className="py-1 space-y-0.5" role="menu">
                      {(['ROLE_ADMIN', 'ADMIN', 'ROLE_MANAGER', 'MANAGER', 'ROLE_EMPLOYEE', 'EMPLOYEE'].includes(user.role)
                        ? [
                            { href: '/profile', label: 'Account Profile', icon: User },
                          ]
                        : [
                            { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                            { href: '/my-products', label: 'My Products', icon: Package },
                            { href: '/orders', label: 'Orders', icon: CreditCard },
                            { href: '/licenses', label: 'Licenses & Devices', icon: Key },
                            { href: '/downloads', label: 'Downloads', icon: Download },
                            { href: '/subscriptions', label: 'Subscriptions', icon: Repeat },
                            { href: '/support', label: 'Help & Support', icon: Headphones },
                            { href: '/profile', label: 'Account Profile', icon: User },
                          ]
                      ).map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-medium text-[#4A4640] hover:bg-[#F5F2EC] hover:text-[#111111]"
                          >
                            <Icon className="w-4 h-4 text-[#68635D]" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="pt-1 mt-1 border-t border-[#292724]">
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold text-[#EF5B5B] hover:bg-[#EF5B5B]/15 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex px-4 py-2 rounded-full border border-[#D6D0C6] hover:border-[#111111] hover:bg-[#F5F2EC] text-[#111111] text-xs font-semibold transition-colors"
              >
                Login
              </Link>
            )}

            <Link
              href="/get-quote"
              className="hidden sm:inline-flex px-4 py-2 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Get a Quote
            </Link>

            <button
              id="mobile-menu-button"
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 text-[#111111] hover:bg-[#F5F2EC] rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Open mobile navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Full-Width Desktop Mega-Menu Panel */}
        <AnimatePresence>
          {openDropdown && (
            <motion.div
              key={openDropdown}
              initial={prefersReduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => openMenu(openDropdown)}
              className="hidden lg:block border-t border-[#E5E0D8] bg-white shadow-[0_24px_60px_rgba(17,17,17,0.12)]"
            >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {openDropdown === 'software' && (
                <div className="grid grid-cols-12 gap-8 items-start">
                  <div className="col-span-8">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A4D00] font-semibold mb-4">
                      OHO TECH Software Portfolio
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {softwareNav.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="p-3 rounded-xl hover:bg-[#F8F6F2] transition-colors block group"
                        >
                          <div className="text-sm font-semibold text-[#111111] group-hover:text-[#9A4D00] transition-colors">
                            {item.name}
                          </div>
                          {item.description && (
                            <div className="text-xs text-[#68635D] mt-0.5 line-clamp-1">{item.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 rounded-2xl bg-[#F8F6F2] border border-[#E5E0D8] p-5 space-y-3">
                    <TrackoraLogo variant="compact" theme="light" size="sm" showOwnership />
                    <p className="text-xs text-[#4A4640] leading-relaxed">
                      Activity intelligence and managed-device governance for teams.
                    </p>
                    <div className="flex items-center gap-3 pt-1">
                      <Link
                        href="/products/trackora"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-semibold text-[#9A4D00] hover:text-[#111111] inline-flex items-center gap-1"
                      >
                        <span>Explore TRACKORA</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/products/trackora/enterprise-quote"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs text-[#68635D] hover:text-[#111111]"
                      >
                        1,000-User Quote
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {openDropdown === 'services' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-6 space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A4D00] font-semibold">
                      Software &amp; Systems Engineering
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {techServicesNav.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="p-2.5 rounded-xl hover:bg-[#F8F6F2] transition-colors block group"
                        >
                          <div className="text-xs font-semibold text-[#111111] group-hover:text-[#9A4D00]">{item.name}</div>
                          {item.description && (
                            <div className="text-[11px] text-[#68635D] line-clamp-1 mt-0.5">{item.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-6 space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#68635D] font-semibold">
                      Digital Growth &amp; Marketing
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {growthServicesNav.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="p-2.5 rounded-xl hover:bg-[#F8F6F2] transition-colors block group"
                        >
                          <div className="text-xs font-semibold text-[#111111] group-hover:text-[#9A4D00]">{item.name}</div>
                          {item.description && (
                            <div className="text-[11px] text-[#68635D] line-clamp-1 mt-0.5">{item.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {openDropdown === 'solutions' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#9A4D00] font-semibold">
                      Industry-Specific Software Solutions
                    </span>
                    <Link
                      href="/solutions"
                      onClick={() => setOpenDropdown(null)}
                      className="text-xs font-semibold text-[#9A4D00] hover:text-[#111111]"
                    >
                      View All Solutions →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {solutionsNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="p-3 rounded-xl hover:bg-[#F8F6F2] transition-colors block group"
                      >
                        <div className="text-xs font-semibold text-[#111111] group-hover:text-[#D97719]">{item.name}</div>
                        {item.description && (
                          <div className="text-[11px] text-[#68635D] line-clamp-1 mt-0.5">{item.description}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openDropdown === 'company' && (
                <div className="grid grid-cols-4 gap-3">
                  {companyNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="p-3 rounded-xl hover:bg-[#F8F6F2] transition-colors block group"
                    >
                      <div className="text-xs font-semibold text-[#111111] group-hover:text-[#D97719]">{item.name}</div>
                      {item.description && (
                        <div className="text-[11px] text-[#68635D] line-clamp-1 mt-0.5">{item.description}</div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer with Expandable Category Accordions */}
      <AnimatePresence>
        {isMobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-[#0B0B0B]/85 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              initial={prefersReduced ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-white border-l border-[#E5E0D8] p-5 flex flex-col justify-between overflow-y-auto z-10 text-[#111111]"
            >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#ECE8E1]">
                <NextImage
                  src="/OHO_TECH_LOGO.png"
                  alt="OHO TECH Logo"
                  width={180}
                  height={56}
                  quality={100}
                  unoptimized
                  className="h-9 w-auto object-contain"
                />
                <button
                  id="mobile-nav-close"
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 text-[#68635D] hover:text-[#111111] min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg"
                  aria-label="Close mobile navigation menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="py-4 space-y-2 text-sm">
                <Link
                  href="/"
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-2.5 px-2 font-semibold text-[#111111] hover:text-[#9A4D00]"
                >
                  Home
                </Link>

                {(
                  [
                    { key: 'software', label: 'Software', items: softwareNav },
                    { key: 'services', label: 'Services', items: [...techServicesNav, ...growthServicesNav] },
                    { key: 'solutions', label: 'Solutions', items: solutionsNav },
                    { key: 'company', label: 'Company', items: companyNav },
                  ] as { key: MegaMenuKey; label: string; items: typeof softwareNav }[]
                ).map((group) => {
                  const expanded = mobileAccordion === group.key;
                  return (
                    <div key={group.key} className="border-t border-[#ECE8E1] pt-2">
                      <button
                        type="button"
                        onClick={() => setMobileAccordion(expanded ? null : group.key)}
                        aria-expanded={expanded}
                        className="w-full flex items-center justify-between py-2.5 px-2 font-semibold text-[#111111] cursor-pointer"
                      >
                        <span>{group.label}</span>
                        <ChevronDown className={cn('w-4 h-4 text-[#68635D] transition-transform', expanded && 'rotate-180')} />
                      </button>
                      {expanded && (
                        <div className="pl-3 pb-2 space-y-1.5">
                          {group.items.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setIsMobileOpen(false)}
                              className="block py-1.5 text-xs text-[#4A4640] hover:text-[#9A4D00]"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="border-t border-[#ECE8E1] pt-2">
                  <Link
                    href="/insights"
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-2.5 px-2 font-semibold text-[#111111] hover:text-[#9A4D00]"
                  >
                    Insights
                  </Link>
                </div>

                {user && (
                  <div className="border-t border-[#ECE8E1] pt-3 space-y-2">
                    <div className="text-[11px] font-mono uppercase text-[#68635D] px-2">
                      Account ({user.name})
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-xs">
                      {[
                        { href: '/dashboard', label: 'Dashboard' },
                        { href: '/my-products', label: 'My Products' },
                        { href: '/orders', label: 'Orders' },
                        { href: '/support', label: 'Support' },
                      ].map((p) => (
                        <Link
                          key={p.href}
                          href={p.href}
                          onClick={() => setIsMobileOpen(false)}
                          className="p-2 rounded-lg bg-[#F8F6F2] border border-[#E5E0D8] text-[#4A4640] hover:text-[#9A4D00]"
                        >
                          {p.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </nav>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#ECE8E1]">
              <Link
                href="/get-quote"
                onClick={() => setIsMobileOpen(false)}
                className="block w-full py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold text-xs text-center"
              >
                Get a Quote
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setIsMobileOpen(false);
                  }}
                  className="block w-full py-3 rounded-full bg-[#EF5B5B]/10 border border-[#EF5B5B]/30 text-[#D93838] font-semibold text-xs text-center"
                >
                  Logout
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setIsMobileOpen(false)}
                    className="py-2.5 rounded-full border border-[#D6D0C6] bg-white text-[#111111] font-semibold text-xs text-center"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMobileOpen(false)}
                    className="py-2.5 rounded-full bg-[#F8F6F2] border border-[#D6D0C6] text-[#111111] font-semibold text-xs text-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
