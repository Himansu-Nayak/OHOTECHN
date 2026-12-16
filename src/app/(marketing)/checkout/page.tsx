'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import QRCode from 'qrcode';
import { 
  ArrowLeft, ShieldCheck, CreditCard, Lock, CheckCircle2, 
  AlertCircle, Loader2, QrCode, Copy, Check, ExternalLink, 
  Smartphone, Building2, Info, Sparkles, Zap
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { createOrderApi } from '@/api/orders';
import { 
  getPaymentConfigApi,
  submitUtrApi,
  createCashfreeOrderApi,
  verifyCashfreePaymentApi
} from '@/api/payments';
import { getCashfreeInstance, loadCashfreeScript } from '@/utils/cashfree';
import { PaymentConfigDto, UpiInitiateResponse } from '@/api/types';
import { getSafeCartItemUnitPrice, formatInr } from '@/utils/cartUtils';
import { PaymentStatusFeedback } from '@/components/ui/PaymentStatusFeedback';
import { CheckoutAmountBreakdown } from '@/components/checkout/CheckoutAmountBreakdown';
import { SelfHostedUpiModal } from '@/components/checkout/SelfHostedUpiModal';
import { siteConfig } from '@/config/site';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cart, totalAmount, clearCart } = useCart();
  const { showToast } = useToast();

  const [shippingAddress, setShippingAddress] = React.useState('Demo Tech Park, Block B-402, Outer Ring Road, Bengaluru, Karnataka - 560103');
  const [customerName, setCustomerName] = React.useState(user?.name || 'Demo Customer');
  const [customerEmail, setCustomerEmail] = React.useState(user?.email || 'demo.customer@ohotechn.com');
  const [contactPhone, setContactPhone] = React.useState(user?.phone || siteConfig.contact.phone);
  const [paymentMethod, setPaymentMethod] = React.useState<'CASHFREE'>('CASHFREE');

  const [isLoading, setIsLoading] = React.useState(false);
  const isSubmittingRef = React.useRef(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  // Dynamic Payment Configuration from Backend
  const [paymentConfig, setPaymentConfig] = React.useState<PaymentConfigDto | null>(null);

  // UPI Stage state
  const [upiOrderData, setUpiOrderData] = React.useState<UpiInitiateResponse | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = React.useState<string>('');
  const [utrNumber, setUtrNumber] = React.useState('');
  const [payerUpiId, setPayerUpiId] = React.useState('');
  const [payerName, setPayerName] = React.useState('');
  const [isSubmittingUtr, setIsSubmittingUtr] = React.useState(false);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  const [isSuccessSubmitted, setIsSuccessSubmitted] = React.useState(false);
  const [isSelfHostedModalOpen, setIsSelfHostedModalOpen] = React.useState(false);
  const [selfHostedOrder, setSelfHostedOrder] = React.useState<{ id: number; amount: number } | null>(null);
  const [successOrderId, setSuccessOrderId] = React.useState<number | null>(null);

  // Fetch payment configuration from backend
  React.useEffect(() => {
    let isMounted = true;
    getPaymentConfigApi()
      .then((res) => {
        if (isMounted && res.success && res.data) {
          setPaymentConfig(res.data);
          setPaymentMethod('CASHFREE');
        }
      })
      .catch((err) => {
        console.warn('Could not fetch payment config:', err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Preload Cashfree Checkout SDK v3
  React.useEffect(() => {
    void loadCashfreeScript();
  }, []);

  // Auto-scroll to the amount breakdown / payment section on mount
  React.useEffect(() => {
    const el = document.getElementById('amount-breakdown-section');
    if (el) {
      const timer = setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const fillDemoDetails = () => {
    setCustomerName(user?.name || 'Demo Customer');
    setCustomerEmail(user?.email || 'demo.customer@ohotechn.com');
    setContactPhone(user?.phone || siteConfig.contact.phone);
    setShippingAddress('Demo Tech Park, Block B-402, Outer Ring Road, Bengaluru, Karnataka - 560103');
    showToast('Demo contact and deployment details populated', 'info');
  };

  React.useEffect(() => {
    if (user) {
      if (user.name && customerName === 'Demo Customer') setCustomerName(user.name);
      if (user.email && customerEmail === 'demo.customer@ohotechn.com') setCustomerEmail(user.email);
      if (user.phone && (contactPhone === '+91 98765 43210' || contactPhone === siteConfig.contact.phone)) setContactPhone(user.phone);
    }
  }, [user]);

  // Generate QR Code data URL when UPI response is received
  React.useEffect(() => {
    if (!upiOrderData?.upiIntentUri) return;
    QRCode.toDataURL(upiOrderData.upiIntentUri, {
      width: 280,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => setQrCodeUrl(url))
      .catch((err) => console.error('Failed to render QR Code:', err));
  }, [upiOrderData]);

  const formattedTotal = formatInr(totalAmount);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`Copied ${fieldName} to clipboard`, 'info');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const processCashfreeCheckout = async (createdOrderId: number) => {
    try {
      setIsLoading(true);
      const sessionRes = await createCashfreeOrderApi(createdOrderId);
      if (!sessionRes.success || !sessionRes.data?.paymentSessionId) {
        throw new Error(sessionRes.message || 'Could not create Cashfree payment session.');
      }

      const { paymentSessionId, cashfreeOrderId, environment } = sessionRes.data;
      const cashfree = await getCashfreeInstance(environment);

      if (!cashfree) {
        throw new Error('Cashfree Checkout SDK could not be loaded. Please check your network or choose another payment method.');
      }

      setIsLoading(false);
      showToast('Opening Cashfree Secure Checkout...', 'info');

      const result = await cashfree.checkout({
        paymentSessionId,
        redirectTarget: '_modal',
      });

      if (result.error) {
        console.warn('Cashfree modal closed / error:', result.error);
        showToast(result.error.message || 'Payment window closed. You can retry when ready.', 'warning');
        return;
      }

      if (result.redirect) {
        showToast('Redirecting to payment authentication...', 'info');
        return;
      }

      // Payment completed in modal -> verify server-side!
      setIsLoading(true);
      showToast('Verifying payment with Cashfree...', 'info');

      const verifyRes = await verifyCashfreePaymentApi({
        orderId: createdOrderId,
        cashfreeOrderId,
      });

      if (verifyRes.success) {
        await clearCart();
        showToast('Cashfree payment verified! Your software order is active.', 'success');
        setSuccessOrderId(createdOrderId);
        setIsSuccessSubmitted(true);
        router.push(`/my-products?orderId=${createdOrderId}&newPurchase=true`);
      } else {
        throw new Error(verifyRes.message || 'Server-side payment verification failed.');
      }
    } catch (err: any) {
      console.error('Cashfree checkout error:', err);
      setErrorMsg(err.message || 'Payment processing failed.');
      showToast(err.message || 'Cashfree payment failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    if (!shippingAddress.trim()) {
      setErrorMsg('Deployment / Shipping address is required');
      isSubmittingRef.current = false;
      return;
    }
    if (!contactPhone.trim()) {
      setErrorMsg('Contact phone number is required');
      isSubmittingRef.current = false;
      return;
    }
    if (!cart?.items?.length) {
      setErrorMsg('Your cart is empty. Add products before checking out.');
      isSubmittingRef.current = false;
      return;
    }
    if (!totalAmount || totalAmount <= 0) {
      setErrorMsg('Invalid order total amount. Please review your cart.');
      isSubmittingRef.current = false;
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      // 1. Create order in Spring Boot backend (Server calculates accurate total from DB)
      const res = await createOrderApi({
        shippingAddress: shippingAddress.trim(),
        contactPhone: contactPhone.trim(),
      });

      if (!res.success || !res.data) {
        throw new Error(res.message || 'Failed to place order.');
      }

      const createdOrder = res.data;

      // 2. Route to Cashfree Payment Gateway
      await processCashfreeCheckout(createdOrder.id);
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred while creating your order.');
      showToast(err.message || 'Failed to place order', 'error');
      setIsLoading(false);
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleAutoVerifyDemoUtr = async () => {
    if (!upiOrderData) return;
    setIsSubmittingUtr(true);
    try {
      const randomUtr = 'UTR' + Math.floor(100000000000 + Math.random() * 900000000000);
      setUtrNumber(randomUtr);
      await submitUtrApi({
        orderId: upiOrderData.orderId,
        utr: randomUtr,
        payerUpiId: payerUpiId || 'demo@okhdfcbank',
        payerName: payerName || customerName || 'Demo Customer',
      });
      await clearCart();
      showToast('Payment reference submitted! Order is awaiting admin verification.', 'success');
      setSuccessOrderId(upiOrderData.orderId);
      setIsSuccessSubmitted(true);
    } catch (err: any) {
      showToast(err.message || 'Verification failed', 'error');
    } finally {
      setIsSubmittingUtr(false);
    }
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiOrderData) return;

    const trimmedUtr = utrNumber.trim();
    if (!trimmedUtr || trimmedUtr.length < 6) {
      showToast('Please enter a valid 12-digit UTR or Transaction Reference number.', 'error');
      return;
    }

    setIsSubmittingUtr(true);
    setErrorMsg('');

    try {
      const res = await submitUtrApi({
        orderId: upiOrderData.orderId,
        utr: trimmedUtr,
        payerUpiId: payerUpiId.trim() || undefined,
        payerName: payerName.trim() || customerName || undefined,
      });

      if (!res.success) {
        throw new Error(res.message || 'Failed to submit UTR reference.');
      }

      await clearCart();
      showToast('Payment submitted! Awaiting admin approval.', 'success');
      setSuccessOrderId(upiOrderData.orderId);
      setIsSuccessSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit UTR. Please try again.');
      showToast(err.message || 'UTR submission failed.', 'error');
    } finally {
      setIsSubmittingUtr(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 sm:pt-36 px-4 selection:bg-[#FF9B36] selection:text-[#111111]">
        <div className="max-w-md mx-auto bg-[#181818] border border-[#33302C] rounded-[32px] p-8 text-center shadow-2xl">
          <Lock className="w-12 h-12 text-[#FF9B36] mx-auto mb-4" />
          <h1 className="text-2xl font-black text-[#F8F6F2] mb-2">Login Required</h1>
          <p className="text-xs text-[#918A80] mb-6">Please log in to complete your checkout process.</p>
          <Link href="/login" className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] text-xs font-bold uppercase tracking-wider inline-block transition-colors">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // Success Confirmation Screen
  if (isSuccessSubmitted) {
    return (
      <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 sm:pt-36 px-4 selection:bg-[#FF9B36] selection:text-[#111111]">
        <PaymentStatusFeedback
          status="SUCCESS"
          orderId={successOrderId}
          paymentMethod={paymentMethod}
          utrNumber={utrNumber}
          contactPhone={contactPhone}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <main className="max-w-5xl w-full mx-auto" id="checkout-main">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#F8F6F2]">
              Checkout &amp; Payment
            </h1>
            <p className="text-xs font-medium text-[#918A80] mt-1">
              Direct UPI QR / Bank Transfer, UPIHost, or Online Payment Gateway (Cashfree).
            </p>
          </div>

          <Link href="/cart" className="flex items-center gap-1.5 text-xs font-bold text-[#FF9B36] hover:text-[#F3D0A1] font-mono transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Cart
          </Link>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-[#EF5B5B]/10 border border-[#EF5B5B]/25 text-[#EF5B5B] text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#EF5B5B]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Checkout Area */}
          <div className="lg:col-span-7 space-y-6">

            {/* If UPI Payment is initiated and waiting for UTR */}
            {upiOrderData ? (
              <div className="bg-[#111216] border border-white/10 rounded-[28px] sm:rounded-[32px] p-4 sm:p-8 shadow-2xl space-y-6 text-white">
                <div className="border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-black text-white flex items-center gap-2">
                      <QrCode className="w-5 h-5 text-emerald-400" />
                      Scan Dynamic UPI QR Code
                    </h2>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      Order #ORD-{upiOrderData.orderId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Scan with any UPI app (Google Pay, PhonePe, Paytm, BHIM, Cred) to transfer exact amount.
                  </p>
                </div>

                {/* QR Code and Bank Details Box */}
                <div className="flex flex-col sm:flex-row items-center gap-6 p-5 bg-[#161820] rounded-2xl border border-white/10">
                  <div className="w-48 h-48 sm:w-52 sm:h-52 max-w-full bg-white p-2.5 rounded-2xl border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                    {qrCodeUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={qrCodeUrl} alt="UPI QR Code" className="w-full h-full object-contain" />
                    ) : (
                      <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
                    )}
                  </div>

                  <div className="space-y-3 flex-1 w-full text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Payable Amount</span>
                      <span className="text-2xl font-black text-emerald-400 font-mono">
                        {formatInr(upiOrderData.amount)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Verified Merchant / Payee</span>
                      <span className="font-bold text-white block truncate" title={upiOrderData.merchantName}>
                        {upiOrderData.merchantName}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Bank &amp; Account</span>
                      <span className="font-semibold text-slate-300 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {upiOrderData.bankName}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">UPI ID</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <code className="bg-[#111216] px-2 py-1 rounded border border-white/10 font-mono text-[11px] font-bold text-emerald-400 select-all">
                          {upiOrderData.upiId}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(upiOrderData.upiId, 'UPI ID')}
                          className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                          title="Copy UPI ID"
                        >
                          {copiedField === 'UPI ID' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Mobile UPI Deep Link */}
                    {upiOrderData.upiIntentUri && (
                      <div className="pt-2">
                        <a
                          href={upiOrderData.upiIntentUri}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-bold text-xs transition-colors shadow-xs"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Open in UPI App</span>
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Step 2: UTR Reference Submission Form */}
                <form onSubmit={handleSubmitUtr} className="space-y-4 pt-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-white">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-[#08090b] text-[11px] flex items-center justify-center font-mono">2</span>
                    <span>Submit Payment UTR / Transaction Reference</span>
                  </div>

                  <div className="p-3 bg-[#161820] rounded-xl border border-white/10 text-slate-300 text-[11px] flex items-start gap-2">
                    <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      After making the payment via your UPI app, enter the <strong>12-digit UPI Ref / UTR number</strong> shown in your bank/app receipt. Your order remains pending until verified by admin.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                      12-Digit UTR / Transaction Reference <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value.trim())}
                      placeholder="e.g. 423589123456"
                      className="w-full px-4 py-3 rounded-2xl bg-[#161820] border border-white/10 text-xs font-mono font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors uppercase tracking-wider"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Your UPI ID / Phone (Optional)
                      </label>
                      <input
                        type="text"
                        value={payerUpiId}
                        onChange={(e) => setPayerUpiId(e.target.value)}
                        placeholder="e.g. user@okhdfcbank"
                        className="w-full px-4 py-3 rounded-2xl bg-[#161820] border border-white/10 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Payer / Bank Account Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={payerName}
                        onChange={(e) => setPayerName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-3 rounded-2xl bg-[#161820] border border-white/10 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingUtr || !utrNumber.trim()}
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 mt-4 cursor-pointer"
                  >
                    {isSubmittingUtr ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting UTR Reference...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm Payment &amp; Submit UTR</span>
                      </>
                    )}
                  </button>

                  {paymentConfig?.demoEnabled && (
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={handleAutoVerifyDemoUtr}
                        disabled={isSubmittingUtr}
                        className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 px-3.5 py-2 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Zap className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Demo Mode: 1-Click Auto-Fill UTR (Sandbox Only)</span>
                      </button>
                    </div>
                  )}
                </form>
              </div>
            ) : (
              /* Step 1: Customer Contact + Payment Method Selection Form */
              <div className="bg-[#181818] border border-[#33302C] rounded-[28px] sm:rounded-[32px] p-4 sm:p-8 shadow-2xl text-[#F8F6F2]">
                
                {/* Demo Basis Pre-fill Notice Banner */}
                <div className="mb-6 p-4 bg-[#111111] border border-[#33302C] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#C5BDB2] font-medium">
                    <Sparkles className="w-4 h-4 text-[#FF9B36] shrink-0" />
                    <span>Demo Basis: Test contact and shipping details are pre-loaded for instant testing.</span>
                  </div>
                  <button
                    type="button"
                    onClick={fillDemoDetails}
                    className="px-3.5 py-1.5 rounded-xl bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-bold text-[11px] uppercase tracking-wider transition-colors shrink-0 shadow-2xs cursor-pointer"
                  >
                    Reset Demo Details
                  </button>
                </div>

                <h2 className="text-lg font-black text-[#F8F6F2] mb-6 pb-4 border-b border-[#33302C] flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#FF9B36]" />
                  Shipping &amp; Customer Contact
                </h2>

                <form onSubmit={handleCreateOrder} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-2">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter customer name"
                      className="w-full px-4 py-3 rounded-2xl bg-[#0B0B0B] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#0B0B0B] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-2">
                      Contact Phone Number <span className="text-[#EF5B5B]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-2xl bg-[#0B0B0B] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-2">
                      Shipping / Deployment Address <span className="text-[#EF5B5B]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Enter full office/delivery address with Pincode..."
                      className="w-full px-4 py-3 rounded-2xl bg-[#0B0B0B] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors resize-none"
                      required
                    />
                  </div>

                  {/* Payment Method Selector */}
                  <div className="pt-4 border-t border-[#33302C]">
                    <label className="block text-xs font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-3">
                      Select Payment Method (INR ₹) <span className="text-[#EF5B5B]">*</span>
                    </label>

                    <div className="grid grid-cols-1 gap-3">
                      {/* Cashfree Online Gateway */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('CASHFREE')}
                        className="p-4 rounded-2xl border text-left transition-all cursor-pointer border-[#FF9B36] bg-[#FF9B36]/10 shadow-sm ring-1 ring-[#FF9B36]/30 text-[#F8F6F2]"
                      >
                        <ShieldCheck className="w-5 h-5 mb-2 text-[#FF9B36]" />
                        <div className="text-xs font-bold text-[#F8F6F2]">Cashfree PG (₹ INR)</div>
                        <div className="text-[10px] text-[#C5BDB2] mt-0.5 leading-snug">
                          UPI, Cards, NetBanking, Wallets
                        </div>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !cart?.items?.length || totalAmount <= 0}
                    className="w-full py-4 px-6 rounded-2xl bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 mt-6 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Initializing Payment...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {`Pay with Cashfree (${formattedTotal})`}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

          </div>

          {/* Cart & Summary Sidebar (Amount Breakdown Section) */}
          <CheckoutAmountBreakdown cart={cart} formattedTotal={formattedTotal} />
        </div>
      </main>

      {selfHostedOrder && (
        <SelfHostedUpiModal
          isOpen={isSelfHostedModalOpen}
          onClose={() => setIsSelfHostedModalOpen(false)}
          orderId={selfHostedOrder.id}
          amount={selfHostedOrder.amount}
          initialPhone={contactPhone}
          onPaymentSuccess={async (confirmedOrderId) => {
            setIsSelfHostedModalOpen(false);
            await clearCart();
            showToast('Self-Hosted UPI payment verified! Software licenses provisioned.', 'success');
            router.push(`/my-products?orderId=${confirmedOrderId}&newPurchase=true`);
          }}
        />
      )}
    </div>
  );
}
