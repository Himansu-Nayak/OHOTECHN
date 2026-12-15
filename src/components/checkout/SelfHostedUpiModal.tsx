'use client';

import * as React from 'react';
import QRCode from 'qrcode';
import { 
  QrCode, Smartphone, CheckCircle2, AlertCircle, Copy, 
  Check, ExternalLink, RefreshCw, Clock, ShieldCheck, 
  MessageSquare, Loader2, ArrowRight, X, Send, Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatInr } from '@/utils/cartUtils';
import { useToast } from '@/context/ToastContext';
import { 
  requestPhoneOtpApi, 
  verifyPhoneOtpApi, 
  initiateSelfHostedUpiCheckoutApi, 
  getSelfHostedUpiStatusApi, 
  submitSelfHostedUtrApi,
  cancelSelfHostedUpiApi
} from '@/api/payments';
import { UpiCheckoutResponseDto, UpiCheckoutStatusDto } from '@/api/types';
import { siteConfig } from '@/config/site';

interface SelfHostedUpiModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
  amount: number;
  initialPhone?: string;
  onPaymentSuccess: (orderId: number) => void;
}

export function SelfHostedUpiModal({
  isOpen,
  onClose,
  orderId,
  amount,
  initialPhone = siteConfig.contact.phone,
  onPaymentSuccess,
}: SelfHostedUpiModalProps) {
  const { showToast } = useToast();

  // Phase: 'PHONE_OTP' | 'QR_PAYMENT' | 'SETTLED'
  const [phase, setPhase] = React.useState<'PHONE_OTP' | 'QR_PAYMENT' | 'SETTLED'>('QR_PAYMENT');
  const [isLoadingSession, setIsLoadingSession] = React.useState(false);
  const [isCancelling, setIsCancelling] = React.useState(false);

  // Phone OTP State
  const [phoneNumber, setPhoneNumber] = React.useState(initialPhone);
  const [otpCode, setOtpCode] = React.useState('');
  const [isOtpSent, setIsOtpSent] = React.useState(false);
  const [otpCooldown, setOtpCooldown] = React.useState(0);
  const [isSendingOtp, setIsSendingOtp] = React.useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = React.useState(false);
  const [phoneProofToken, setPhoneProofToken] = React.useState<string | null>(null);

  // UPI Session State
  const [upiData, setUpiData] = React.useState<UpiCheckoutResponseDto | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = React.useState<string>('');
  const [remainingSeconds, setRemainingSeconds] = React.useState<number>(900);
  const [isExpired, setIsExpired] = React.useState(false);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  // UTR Fallback State
  const [showUtrInput, setShowUtrInput] = React.useState(false);
  const [manualUtr, setManualUtr] = React.useState('');
  const [isSubmittingUtr, setIsSubmittingUtr] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');

  // Start Self-Hosted UPI Session
  const startUpiSession = React.useCallback(async (proofToken?: string) => {
    setIsLoadingSession(true);
    setErrorMessage('');
    try {
      const res = await initiateSelfHostedUpiCheckoutApi(orderId, proofToken || undefined);
      if (!res.success || !res.data) {
        throw new Error(res.message || 'Failed to initialize UPI session.');
      }

      setUpiData(res.data);
      setRemainingSeconds(res.data.expiresInSeconds || 900);
      setIsExpired(false);
      setPhase('QR_PAYMENT');
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not start UPI checkout session.');
      showToast(err.message || 'UPI session initiation failed', 'error');
    } finally {
      setIsLoadingSession(false);
    }
  }, [orderId]);

  // Auto-initiate UPI session on modal open if not already initiated
  React.useEffect(() => {
    if (isOpen && orderId && !upiData && !isLoadingSession) {
      startUpiSession();
    }
  }, [isOpen, orderId, upiData, isLoadingSession, startUpiSession]);

  // 1. Cooldown Timer Countdown
  React.useEffect(() => {
    if (otpCooldown <= 0) return;
    const interval = setInterval(() => {
      setOtpCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [otpCooldown]);

  // 2. Lease Expiration Countdown
  React.useEffect(() => {
    if (phase !== 'QR_PAYMENT' || isExpired) return;
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, isExpired]);

  // 3. Generate QR Code image when UPI URI arrives
  React.useEffect(() => {
    if (!upiData?.upiUri) return;
    QRCode.toDataURL(upiData.upiUri, {
      width: 280,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => setQrCodeUrl(url))
      .catch((err) => console.error('Failed to generate UPI QR:', err));
  }, [upiData]);

  // 4. Live Settlement Polling (Every 3 seconds)
  React.useEffect(() => {
    if (phase !== 'QR_PAYMENT' || !upiData?.paymentId || isExpired) return;

    let isSubscribed = true;
    const pollInterval = setInterval(async () => {
      try {
        const res = await getSelfHostedUpiStatusApi(upiData.paymentId);
        if (!isSubscribed) return;

        if (res.success && res.data) {
          if (res.data.isPaid) {
            setPhase('SETTLED');
            showToast('Bank payment confirmed! Entitlements provisioned.', 'success');
            setTimeout(() => {
              onPaymentSuccess(orderId);
            }, 1500);
          } else if (res.data.isExpired) {
            setIsExpired(true);
          }
        }
      } catch (err: any) {
        console.warn('UPI status poll note:', err.message);
      }
    }, 3000);

    return () => {
      isSubscribed = false;
      clearInterval(pollInterval);
    };
  }, [phase, upiData, isExpired, orderId, onPaymentSuccess, showToast]);

  // Handle Request Phone OTP
  const handleRequestOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phoneNumber || phoneNumber.trim().length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile phone number.');
      return;
    }

    setIsSendingOtp(true);
    setErrorMessage('');
    try {
      const res = await requestPhoneOtpApi(phoneNumber.trim());
      if (!res.success) {
        throw new Error(res.message || 'Failed to dispatch phone verification OTP.');
      }
      setIsOtpSent(true);
      setOtpCooldown(60);
      showToast('Verification code dispatched to your phone.', 'success');
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not send verification code.');
      showToast(err.message || 'OTP request failed', 'error');
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Handle Verify Phone OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.trim().length !== 6) {
      setErrorMessage('Please enter the 6-digit code received on your phone.');
      return;
    }

    setIsVerifyingOtp(true);
    setErrorMessage('');
    try {
      const res = await verifyPhoneOtpApi(phoneNumber.trim(), otpCode.trim());
      if (!res.success || !res.data?.proofToken) {
        throw new Error(res.message || 'Verification failed. Please check your code.');
      }

      setPhoneProofToken(res.data.proofToken);
      showToast('Phone verified successfully! Initializing settlement session...', 'success');

      // Now initiate self-hosted UPI session with proof token
      await startUpiSession(res.data.proofToken);
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid verification code.');
      showToast(err.message || 'Verification failed', 'error');
    } finally {
      setIsVerifyingOtp(false);
    }
  };



  // Gracefully cancel active payment session on close and release slot lease
  const handleClose = async () => {
    if (upiData?.paymentId && phase === 'QR_PAYMENT' && !isExpired) {
      setIsCancelling(true);
      try {
        await cancelSelfHostedUpiApi(upiData.paymentId);
      } catch (err: any) {
        console.warn('Session cancel notice:', err?.message || err);
      } finally {
        setIsCancelling(false);
      }
    }
    onClose();
  };

  // Handle Manual UTR Submission
  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiData?.paymentId) return;

    const trimmed = manualUtr.trim();
    if (!trimmed || trimmed.length < 6) {
      setErrorMessage('Please enter a valid 12-digit UTR / banking reference.');
      return;
    }

    setIsSubmittingUtr(true);
    setErrorMessage('');
    try {
      const res = await submitSelfHostedUtrApi({
        paymentId: upiData.paymentId,
        utr: trimmed,
      });

      if (!res.success || !res.data) {
        throw new Error(res.message || 'Failed to submit UTR reference.');
      }

      if (res.data.isPaid) {
        setPhase('SETTLED');
        showToast('Payment verified instantly! Entitlements provisioned.', 'success');
        setTimeout(() => {
          onPaymentSuccess(orderId);
        }, 1200);
      } else {
        showToast('Reference submitted! Awaiting bank ledger match...', 'info');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'UTR submission failed.');
      showToast(err.message || 'Submission failed', 'error');
    } finally {
      setIsSubmittingUtr(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text);
      setCopiedField(label);
      showToast(`Copied ${label} to clipboard`, 'info');
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  if (!isOpen) return null;

  // Format MM:SS
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const timeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#111216] rounded-[28px] shadow-2xl border border-white/10 overflow-hidden text-white">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#161820]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-[#08090b] flex items-center justify-center font-black shadow-xs">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white tracking-tight">UPIHost — Self-Hosted UPI</h3>
              <p className="text-[11px] text-slate-400 font-medium">Secure UPI payment with dynamic QR and real-time payment verification.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isCancelling}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition disabled:opacity-50 cursor-pointer"
            title="Cancel & Close"
          >
            {isCancelling ? <Loader2 className="w-4 h-4 animate-spin text-slate-400" /> : <X className="w-4 h-4" />}
          </button>
        </div>

        {errorMessage && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2.5 text-xs text-rose-300 font-semibold">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="p-6">
          {/* ========================================================= */}
          {/* PHASE 1: PHONE OTP VERIFICATION                           */}
          {/* ========================================================= */}
          {phase === 'PHONE_OTP' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-relaxed">
                  <p className="font-bold text-white">Two-Factor Mobile Protection</p>
                  <p className="text-slate-300 mt-0.5">
                    We deliver a secure 6-digit verification code to your WhatsApp / Mobile number before reserving your dedicated bank settlement slot.
                  </p>
                </div>
              </div>

              {!isOtpSent ? (
                <form onSubmit={handleRequestOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
                      Customer Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#161820] text-sm font-semibold text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    />
                    <p className="text-[11px] text-slate-400 mt-1">Accepts 10-digit Indian numbers or international with country code.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSendingOtp}
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSendingOtp ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#08090b]" />
                        <span>Dispatching Code...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send 6-Digit Verification Code</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                        Enter 6-Digit Code
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsOtpSent(false)}
                        className="text-[11px] text-emerald-400 hover:underline font-semibold"
                      >
                        Change Phone
                      </button>
                    </div>

                    <input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="e.g. 123456"
                      className="w-full px-4 py-3 text-center tracking-[8px] font-mono font-black text-xl rounded-xl border border-white/10 bg-[#161820] text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                      autoFocus
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Didn&apos;t receive code?</span>
                    {otpCooldown > 0 ? (
                      <span className="font-semibold text-slate-500">Resend in {otpCooldown}s</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRequestOtp()}
                        className="font-bold text-emerald-400 hover:underline"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifyingOtp}
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-emerald-500/20 cursor-pointer"
                  >
                    {isVerifyingOtp ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Verify &amp; Open UPI QR</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* PHASE 2: DYNAMIC UPI QR & INTENT TRIGGER                  */}
          {/* ========================================================= */}
          {phase === 'QR_PAYMENT' && (
            <>
              {isLoadingSession && !upiData && (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Initiating UPIHost Session...</h4>
                    <p className="text-xs text-slate-400 mt-1">Reserving dedicated NPCI dynamic settlement slot</p>
                  </div>
                </div>
              )}

              {!isLoadingSession && !upiData && (
                <div className="py-10 text-center space-y-4">
                  <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Unable to Initialize UPI Session</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {errorMessage || 'A temporary connection issue occurred while acquiring a UPI slot.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startUpiSession()}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-bold text-xs cursor-pointer"
                  >
                    Retry Session Acquisition
                  </button>
                </div>
              )}

              {upiData && (
            <div className="space-y-5">
              {/* Slot & Timer Ribbon */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#161820] border border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-bold text-white">
                    Slot #{upiData.slotNumber || 1} Reserved
                  </span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span className={cn(remainingSeconds < 60 && "text-rose-400 font-black")}>
                    {timeFormatted}
                  </span>
                </div>
              </div>

              {isExpired ? (
                <div className="p-6 text-center bg-rose-500/10 border border-rose-500/20 rounded-2xl space-y-3">
                  <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
                  <h4 className="text-sm font-bold text-rose-300">Settlement Slot Expired</h4>
                  <p className="text-xs text-slate-300">
                    Your 15-minute reserved VPA slot has timed out. Please refresh to acquire an active slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => startUpiSession(phoneProofToken || undefined)}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
                  >
                    Acquire New Slot
                  </button>
                </div>
              ) : (
                <>
                  {/* Dynamic QR & Payable details */}
                  <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-[#161820] border border-white/10">
                    <div className="w-44 h-44 bg-white p-2 rounded-2xl border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                      {qrCodeUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={qrCodeUrl} alt="UPI QR Code" className="w-full h-full object-contain" />
                      ) : (
                        <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
                      )}
                    </div>

                    <div className="space-y-2.5 flex-1 w-full text-xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Exact Amount</span>
                        <span className="text-2xl font-black text-emerald-400 font-mono">
                          {formatInr(upiData.amount)}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Verified Merchant VPA</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <code className="bg-[#111216] px-2 py-0.5 rounded border border-white/10 font-mono text-[11px] font-bold text-white select-all truncate max-w-[170px]">
                            {upiData.merchantVpa}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopy(upiData.merchantVpa, 'VPA')}
                            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                          >
                            {copiedField === 'VPA' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Transaction Ref</span>
                        <span className="font-mono text-[11px] text-slate-300 font-semibold">{upiData.transactionRef}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Quick Pay Intent Links */}
                  {upiData.intentLinks && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 font-mono">
                        Mobile 1-Tap Quick Pay:
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {upiData.intentLinks.gpay && (
                          <a
                            href={upiData.intentLinks.gpay}
                            className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-2xs"
                          >
                            <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                            GPay
                          </a>
                        )}
                        {upiData.intentLinks.phonepe && (
                          <a
                            href={upiData.intentLinks.phonepe}
                            className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-2xs"
                          >
                            <Smartphone className="w-3.5 h-3.5 text-purple-400" />
                            PhonePe
                          </a>
                        )}
                        {upiData.intentLinks.paytm && (
                          <a
                            href={upiData.intentLinks.paytm}
                            className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-2xs"
                          >
                            <Smartphone className="w-3.5 h-3.5 text-sky-400" />
                            Paytm
                          </a>
                        )}
                        {upiData.intentLinks.bhim && (
                          <a
                            href={upiData.intentLinks.bhim}
                            className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition shadow-2xs"
                          >
                            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                            BHIM
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Manual UTR Toggle & Input */}
                  <div className="pt-2 border-t border-white/10">
                    {!showUtrInput ? (
                      <button
                        type="button"
                        onClick={() => setShowUtrInput(true)}
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Paid from desktop or other app? Submit UTR directly</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <form onSubmit={handleSubmitUtr} className="space-y-2 pt-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                          12-Digit Banking Reference / UTR
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. 429381920192"
                            value={manualUtr}
                            onChange={(e) => setManualUtr(e.target.value)}
                            className="flex-1 px-3 py-2 rounded-xl border border-white/10 bg-[#161820] text-xs font-mono font-bold text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                            required
                          />
                          <button
                            type="submit"
                            disabled={isSubmittingUtr}
                            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-bold text-xs cursor-pointer"
                          >
                            {isSubmittingUtr ? 'Matching...' : 'Match UTR'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </>
              )}
            </div>
            )}
            </>
          )}

          {/* ========================================================= */}
          {/* PHASE 3: SETTLED CONFIRMATION                             */}
          {/* ========================================================= */}
          {phase === 'SETTLED' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Payment Settled Successfully!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Bank transaction verified &amp; matched. Your software license and download access have been activated.
              </p>
            </div>
          )}
        </div>

        {/* Footer actions for cancellation */}
        {phase === 'QR_PAYMENT' && (
          <div className="p-4 bg-[#161820] border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-slate-400 text-[11px]">Need to change payment option?</span>
            <button
              type="button"
              onClick={handleClose}
              disabled={isCancelling}
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition disabled:opacity-50 cursor-pointer"
            >
              {isCancelling ? 'Cancelling slot...' : 'Cancel & Choose Another Method'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
