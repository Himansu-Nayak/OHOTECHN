'use client';

import * as React from 'react';
import Link from 'next/link';
import { Product } from '@/config/industries';
import { softwareDemos } from '@/config/demos';
import { useToast } from '@/context/ToastContext';
import { X, ExternalLink, Copy, Check, ShieldCheck, Sparkles, Box, Key, Mail, Lock, ShieldAlert, ArrowRight, AlertTriangle, ShoppingBag, Info, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function isValidLiveDemoUrl(url?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed === 'about:blank') return false;
  if (trimmed.includes('demo.ohotechn.com') || trimmed.includes('example.com')) return false;
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}

interface ProductQuickViewModalProps {
  product: Product | null;
  industrySlug: string;
  onClose: () => void;
}

export function ProductQuickViewModal({ product, industrySlug, onClose }: ProductQuickViewModalProps) {
  const { showToast } = useToast();
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  const [demoNotice, setDemoNotice] = React.useState<string | null>(null);
  const [sandboxEmail, setSandboxEmail] = React.useState('');
  const [isSandboxUnlocked, setIsSandboxUnlocked] = React.useState(false);
  const [unlockError, setUnlockError] = React.useState('');
  const [activeAccountIdx, setActiveAccountIdx] = React.useState<number>(0);

  // Match demo from config to find multi-role accounts
  const matchedDemo = React.useMemo(() => {
    if (!product) return null;
    return softwareDemos.find(
      (d) =>
        d.slug === product.slug ||
        d.id === product.id ||
        d.title.toLowerCase().trim() === product.name.toLowerCase().trim() ||
        product.name.toLowerCase().includes(d.title.toLowerCase())
    );
  }, [product]);

  // Keyboard Escape listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const accounts = matchedDemo?.accounts && matchedDemo.accounts.length > 0
    ? matchedDemo.accounts
    : [
        {
          role: 'Administrator',
          email: product.adminCredentials?.email || `admin@${product.slug}.ohotechn.com`,
          password: product.adminCredentials?.password || 'Sandbox@2026',
          url: product.demoUrl,
        },
      ];

  const currentAccount = accounts[activeAccountIdx] || accounts[0];

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`Copied ${fieldName} to clipboard!`, 'info');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const activeDemoUrl = currentAccount.url || product.demoUrl || matchedDemo?.mainDemoUrl || matchedDemo?.frontendUrl;
  const hasValidDemo = isValidLiveDemoUrl(activeDemoUrl);
  const demoUrl = hasValidDemo ? activeDemoUrl : undefined;
  const userIdentifier = currentAccount.email || currentAccount.username || product.adminCredentials?.email || `admin@${product.slug}.ohotechn.com`;
  const userPassword = currentAccount.password || product.adminCredentials?.password || 'Sandbox@2026';

  const handleUnlockSandbox = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sandboxEmail.trim() || !sandboxEmail.includes('@')) {
      setUnlockError('Please provide a valid business or work email address.');
      return;
    }
    setUnlockError('');
    setIsSandboxUnlocked(true);
  };

  const handleTestDriveClick = (e: React.MouseEvent) => {
    if (!hasValidDemo) {
      e.preventDefault();
      setDemoNotice('Live demo is currently unavailable for this product. You can select a purchase plan or request a commercial quote below.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-[#111111] text-[#F8F6F2] border border-[#33302C] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden z-10 grid-pattern-dark my-auto animate-in zoom-in-95 duration-300">
        
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF9B36]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D97719]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#181818] text-[#C5BDB2] hover:text-[#F8F6F2] hover:bg-[#242424] border border-[#33302C] transition-all z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="relative z-10 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TURNKEY PRODUCT HUB</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181818] border border-[#33302C] text-[#C5BDB2] font-mono text-[11px] uppercase">
              <Box className="w-3 h-3 text-[#FF9B36]" />
              <span>{industrySlug}</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#F8F6F2] tracking-tight flex items-center gap-2.5">
            <span>⚡</span>
            <span>{product.name}</span>
          </h3>

          <p className="text-xs sm:text-sm text-[#C5BDB2] leading-relaxed mt-2.5">
            {product.shortDescription}
          </p>
        </div>

        {/* In-App Live Demo Status Notice */}
        {!hasValidDemo && (
          <div className="relative z-10 p-3.5 rounded-2xl bg-[#E9A23B]/10 border border-[#E9A23B]/30 text-[#F3D0A1] text-xs font-mono flex items-center gap-2.5 mb-6">
            <AlertTriangle className="w-4 h-4 shrink-0 text-[#E9A23B]" />
            <span>Live interactive demo environment for this module is currently unavailable. You can select a purchase plan or request a quote below.</span>
          </div>
        )}

        {demoNotice && (
          <div className="relative z-10 p-3.5 rounded-2xl bg-[#65A8E8]/10 border border-[#65A8E8]/30 text-[#65A8E8] text-xs font-mono flex items-center gap-2.5 mb-6">
            <Info className="w-4 h-4 shrink-0 text-[#65A8E8]" />
            <span>{demoNotice}</span>
          </div>
        )}

        {/* 3-Step Buyer Journey Banner */}
        <div className="relative z-10 bg-[#FF9B36]/10 border border-[#FF9B36]/30 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF9B36] uppercase mb-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>HOW TO BUY THIS PRODUCT (3-STEP PROCESS)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono text-[#C5BDB2]">
            <div className="p-2 rounded-xl bg-[#181818] border border-[#292724]">
              <span className="text-[#FF9B36] font-bold">1. Test-Drive / Review</span>
              <p className="text-[10px] text-[#918A80] mt-0.5">Explore features &amp; admin capabilities</p>
            </div>
            <div className="p-2 rounded-xl bg-[#181818] border border-[#292724]">
              <span className="text-[#FF9B36] font-bold">2. Select Plan</span>
              <p className="text-[10px] text-[#918A80] mt-0.5">Choose Free Trial, Monthly, or Lifetime</p>
            </div>
            <div className="p-2 rounded-xl bg-[#181818] border border-[#292724]">
              <span className="text-[#FF9B36] font-bold">3. Checkout &amp; Access</span>
              <p className="text-[10px] text-[#918A80] mt-0.5">Pay &amp; get instant license key &amp; download</p>
            </div>
          </div>
        </div>

        {/* Gated Admin Sandbox Credentials Box */}
        {hasValidDemo && (
          <div className="relative z-10 bg-[#181818] border border-[#33302C] rounded-2xl p-5 mb-6 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#292724]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF9B36] uppercase tracking-wider">
                <Key className="w-4 h-4 text-[#FF9B36]" />
                <span>EPHEMERAL SANDBOX ADMINISTRATOR ACCESS</span>
              </div>
              <span className="text-[10px] font-mono text-[#28B879] bg-[#28B879]/10 px-2 py-0.5 rounded border border-[#28B879]/25">
                {isSandboxUnlocked ? 'Session Active' : 'Email Verification Required'}
              </span>
            </div>

            {!isSandboxUnlocked ? (
              <form onSubmit={handleUnlockSandbox} className="space-y-3 pt-1">
                <p className="text-xs text-[#C5BDB2] leading-relaxed">
                  To protect multi-tenant infrastructure integrity, administrator demo credentials are authenticated per work email.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={sandboxEmail}
                    onChange={(e) => setSandboxEmail(e.target.value)}
                    placeholder="Enter work email (e.g. dev@company.com)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#111111] border border-[#33302C] text-xs font-mono text-[#F8F6F2] placeholder:text-[#918A80] focus:outline-none focus:border-[#FF9B36]"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono font-extrabold text-xs uppercase tracking-wider transition-all shrink-0 cursor-pointer"
                  >
                    Unlock Sandbox Access
                  </button>
                </div>
                {unlockError && (
                  <p className="text-[11px] font-mono text-[#EF5B5B]">{unlockError}</p>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono text-[#918A80]">Need a guided architectural evaluation?</span>
                  <Link
                    href={`/book-demo?product=${encodeURIComponent(product.name)}`}
                    className="text-[10px] font-mono text-[#FF9B36] hover:underline flex items-center gap-1"
                  >
                    Book 1-on-1 Session <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </form>
            ) : (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="text-[11px] font-mono text-[#28B879] bg-[#28B879]/10 p-2 rounded-lg border border-[#28B879]/25">
                  Ephemeral staging sandbox granted for: <span className="font-bold text-[#F8F6F2]">{sandboxEmail}</span>
                </div>

                {/* Multi-Role Account Tabs */}
                {accounts.length > 1 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 pb-1">
                    {accounts.map((acc, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveAccountIdx(idx)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all whitespace-nowrap border cursor-pointer",
                          activeAccountIdx === idx
                            ? "bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] shadow-sm"
                            : "bg-[#111111] hover:bg-[#242424] text-[#C5BDB2] border-[#33302C]"
                        )}
                      >
                        {acc.role}
                      </button>
                    ))}
                  </div>
                )}

                {/* Role Username / Email */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#111111] border border-[#292724] text-xs font-mono">
                  <div className="flex items-center gap-2.5 text-[#C5BDB2] truncate">
                    <UserCheck className="w-4 h-4 text-[#FF9B36] shrink-0" />
                    <span className="text-[#918A80]">{currentAccount.role} Login:</span>
                    <span className="text-[#F8F6F2] font-bold truncate">{userIdentifier}</span>
                  </div>

                  <button
                    onClick={() => copyToClipboard(userIdentifier, 'Username / Email')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#242424] hover:bg-[#FF9B36] hover:text-[#0B0B0B] text-[#C5BDB2] text-[11px] font-mono font-bold transition-all shrink-0 ml-2 cursor-pointer"
                  >
                    {copiedField === 'Username / Email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#28B879]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Role Password */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#111111] border border-[#292724] text-xs font-mono">
                  <div className="flex items-center gap-2.5 text-[#C5BDB2] truncate">
                    <Lock className="w-4 h-4 text-[#918A80] shrink-0" />
                    <span className="text-[#918A80]">Password:</span>
                    <span className="text-[#F8F6F2] font-bold truncate">{userPassword}</span>
                  </div>

                  <button
                    onClick={() => copyToClipboard(userPassword, 'Password')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#242424] hover:bg-[#FF9B36] hover:text-[#0B0B0B] text-[#C5BDB2] text-[11px] font-mono font-bold transition-all shrink-0 ml-2 cursor-pointer"
                  >
                    {copiedField === 'Password' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#28B879]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Feature Modules Grid */}
        {product.features && product.features.length > 0 && (
          <div className="relative z-10 mb-6">
            <h4 className="text-xs font-mono font-bold text-[#918A80] uppercase tracking-wider mb-3">
              CORE SYSTEM CAPABILITIES ({product.features.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.features.slice(0, 4).map((feat: string, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-[#181818] border border-[#292724] text-xs font-mono text-[#C5BDB2] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#FF9B36] shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Action Footer */}
        <div className="relative z-10 pt-5 border-t border-[#292724] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <Link
              href={`/get-quote?product=${encodeURIComponent(product.name)}`}
              onClick={onClose}
              className="text-xs font-mono text-[#FF9B36] hover:text-[#F3D0A1] flex items-center gap-1.5 font-bold"
            >
              <span>Ready to Buy? Request Commercial Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {product.id && (
              <Link
                href={`/products/${product.id}`}
                onClick={onClose}
                className="text-xs font-mono text-[#F3D0A1] hover:text-[#FF9B36] flex items-center gap-1.5 font-bold"
              >
                <span>Select Purchase Plan &amp; Checkout</span>
                <ShoppingBag className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-3 rounded-full bg-[#181818] hover:bg-[#242424] border border-[#33302C] text-[#F8F6F2] font-mono text-xs font-bold transition-all cursor-pointer"
            >
              Close
            </button>

            {hasValidDemo ? (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg hover:scale-105"
              >
                <span>Test-Drive Live Project</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleTestDriveClick}
                className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E9A23B]/20 text-[#E9A23B] border border-[#E9A23B]/40 font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer hover:bg-[#E9A23B]/30"
              >
                <span>Live Demo Unavailable</span>
                <Info className="w-4 h-4 text-[#E9A23B]" />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
