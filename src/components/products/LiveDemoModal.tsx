'use client';

import * as React from 'react';
import { 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  ShieldCheck, 
  Key, 
  UserCheck, 
  Server, 
  Sparkles,
  Lock,
  ArrowRight
} from 'lucide-react';
import { SoftwareDemo, DemoAccount } from '@/config/demos';

interface LiveDemoModalProps {
  demo: SoftwareDemo | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LiveDemoModal({ demo, isOpen, onClose }: LiveDemoModalProps) {
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  const [activeAccountIndex, setActiveAccountIndex] = React.useState<number>(0);

  // Reset active tab whenever demo changes
  React.useEffect(() => {
    setActiveAccountIndex(0);
    setCopiedField(null);
  }, [demo]);

  // Handle ESC key to dismiss
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !demo) return null;

  const accounts = demo.accounts && demo.accounts.length > 0 ? demo.accounts : [];
  const currentAccount: DemoAccount | undefined = accounts[activeAccountIndex] || accounts[0];

  const handleCopy = (text: string, fieldName: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const targetDemoUrl = currentAccount?.url || demo.frontendUrl || demo.mainDemoUrl || '#';

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
    >
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl rounded-3xl bg-[#111111] border border-[#33302C] p-6 sm:p-8 shadow-2xl z-10 text-[#F8F6F2] overflow-hidden">
        
        {/* Top ambient highlight */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF9B36]/55 to-transparent" />
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#FF9B36]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#292724]">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#FF9B36] font-bold uppercase tracking-wider mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#28B879] animate-pulse" />
              <span>INTERACTIVE SANDBOX ENVIRONMENT</span>
            </div>
            <h3 id="demo-modal-title" className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#F8F6F2]">
              {demo.title}
            </h3>
            <p className="text-xs text-[#918A80] mt-1">
              Role-based evaluation credentials • Isolated sandbox instance
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full bg-[#181818] hover:bg-[#242424] border border-[#33302C] flex items-center justify-center text-[#918A80] hover:text-[#F8F6F2] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Role Selector Tabs (if multiple accounts exist) */}
        {accounts.length > 1 && (
          <div className="pt-5">
            <div className="text-[10px] font-mono text-[#918A80] uppercase tracking-wider mb-2 font-bold">
              SELECT DEMO ROLE:
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {accounts.map((acc, idx) => {
                const isActive = activeAccountIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveAccountIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap border ${
                      isActive 
                        ? 'bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] shadow-md shadow-[#FF9B36]/20' 
                        : 'bg-[#181818] text-[#C5BDB2] border-[#33302C] hover:border-[#FF9B36]/40'
                    }`}
                  >
                    {acc.role}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Credentials Vault Box */}
        <div className="mt-5 p-5 rounded-2xl bg-[#181818] border border-[#33302C] space-y-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#918A80] border-b border-[#292724] pb-2">
            <span className="font-bold uppercase tracking-wider">ACTIVE ROLE: {currentAccount?.role || 'Admin'}</span>
            <span className="text-[#28B879] flex items-center gap-1">
              <Lock className="w-3 h-3" /> PRE-AUTHENTICATED
            </span>
          </div>

          {/* Email / Username Field */}
          <div>
            <div className="text-[10px] font-mono text-[#918A80] uppercase tracking-wider mb-1">
              LOGIN IDENTIFIER / USERNAME:
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B0B0B]/70 border border-[#292724] font-mono text-xs">
              <span className="text-[#F8F6F2] select-all font-bold">
                {currentAccount?.email || currentAccount?.username || 'admin@demo.ohotechn.com'}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(currentAccount?.email || currentAccount?.username || '', 'username')}
                className="px-2.5 py-1 rounded-lg bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#C5BDB2] hover:text-[#F8F6F2] transition-all flex items-center gap-1.5 cursor-pointer text-[10px]"
              >
                {copiedField === 'username' ? (
                  <>
                    <Check className="w-3 h-3 text-[#28B879]" />
                    <span className="text-[#28B879] font-bold">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="text-[10px] font-mono text-[#918A80] uppercase tracking-wider mb-1">
              SANDBOX ACCESS KEY / PASSWORD:
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B0B0B]/70 border border-[#292724] font-mono text-xs">
              <span className="text-[#F8F6F2] select-all font-bold">
                {currentAccount?.password || '123456'}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(currentAccount?.password || '', 'password')}
                className="px-2.5 py-1 rounded-lg bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#C5BDB2] hover:text-[#F8F6F2] transition-all flex items-center gap-1.5 cursor-pointer text-[10px]"
              >
                {copiedField === 'password' ? (
                  <>
                    <Check className="w-3 h-3 text-[#28B879]" />
                    <span className="text-[#28B879] font-bold">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Security & Isolation Callout */}
        <div className="mt-4 p-3 rounded-xl bg-[#28B879]/10 border border-[#28B879]/25 flex items-center gap-2.5 text-xs text-[#C5BDB2]">
          <ShieldCheck className="w-4 h-4 text-[#28B879] shrink-0" />
          <span>Demo sessions reset automatically every 6 hours with fresh sample schemas.</span>
        </div>

        {/* Modal Action Footer */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-[#292724]">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#181818] hover:bg-[#242424] border border-[#33302C] text-[#C5BDB2] hover:text-[#F8F6F2] font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            Close
          </button>

          <a
            href={targetDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF9B36]/20 group"
          >
            <span>Launch Live Sandbox</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </div>
  );
}
