'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, KeyRound, Mail, AlertCircle, CheckCircle2, ShieldCheck, ArrowLeft, RefreshCw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { sendOtpApi, verifyEmailOtpApi } from '@/api/auth';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const queryEmail = searchParams?.get('email') || '';
  const [email, setEmail] = useState(queryEmail || user?.email || '');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(!!queryEmail || !!user?.email);

  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(60);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState(
    queryEmail ? `A 6-digit verification code has been sent to ${queryEmail}.` : ''
  );

  // 60-second Countdown Timer for Resend OTP
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldownSeconds > 0) {
      timer = setInterval(() => {
        setCooldownSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [cooldownSeconds]);

  const handleSendOtp = async () => {
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsResending(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await sendOtpApi(email, 'EMAIL', 'EMAIL_VERIFICATION');
      setOtpSent(true);
      setCooldownSeconds(60);
      setSuccessMsg(res.data || `A new verification code has been sent to ${email}.`);
      showToast('Verification OTP sent to your email!', 'info');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send verification code.');
      showToast(err.message || 'Failed to send OTP', 'error');
    } finally {
      setIsResending(false);
    }
  };

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 6) {
      setErrorMsg('Please enter the full 6-digit OTP code.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await verifyEmailOtpApi(email, otpCode);
      if (res.success) {
        setSuccessMsg('Your email address has been verified successfully! Redirecting to login...');
        showToast('Email verified successfully! You can now log in.', 'success');
        if (refreshUser) {
          await refreshUser();
        }
        setTimeout(() => {
          router.push('/login?verified=true');
        }, 1500);
      } else {
        throw new Error(res.message || 'Verification failed.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Verification failed. Please check the code and try again.');
      showToast(err.message || 'Verification failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = 'w-full px-4 py-3.5 rounded-2xl bg-[#161820] border border-white/10 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all';
  const labelClass = 'block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2';

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <main className="max-w-md w-full mx-auto" id="verify-email-main">
        
        <div className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[40px] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              EMAIL VERIFICATION PORTAL
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
              Verify Email Address
            </h1>
            
            <p className="text-xs text-slate-400 font-mono">
              Enter the 6-digit OTP code sent to your registered email address.
            </p>
          </div>

          {/* Feedback Banners */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleVerifyEmail} className="space-y-5">
            <div>
              <label className={labelClass}>Registered Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  disabled={otpSent}
                  required
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {!otpSent ? (
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={isResending}
                className="w-full py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {isResending ? 'Sending OTP...' : 'Send Verification OTP'}
              </button>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelClass}>6-Digit OTP Code</label>
                    <span className="text-[11px] font-mono text-slate-400">10 Min Expiry</span>
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      onPaste={(e) => {
                        e.preventDefault();
                        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                        if (pasted) setOtpCode(pasted);
                      }}
                      placeholder="123456"
                      maxLength={6}
                      required
                      className={`${inputClass} pl-11 tracking-widest font-mono text-center text-sm font-bold`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <span>{isLoading ? 'Verifying OTP...' : 'Verify Email Address'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={cooldownSeconds > 0 || isResending}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 disabled:text-slate-500 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                    <span>
                      {cooldownSeconds > 0
                        ? `Resend OTP in ${cooldownSeconds}s`
                        : isResending
                        ? 'Resending...'
                        : 'Resend Verification OTP'}
                    </span>
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center font-mono text-xs text-slate-400 flex items-center justify-center gap-2">
            <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/login" className="font-bold text-emerald-400 hover:text-emerald-300 underline">
              Return to Sign In
            </Link>
          </div>

        </div>

      </main>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#08090b]" />}>
      <VerifyEmailContent />
    </Suspense>
  );
}
