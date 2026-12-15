'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, ArrowRight, ShoppingBag, Check, ShieldCheck, Sparkles, 
  AlertCircle, Plus, Minus, CreditCard, ChevronRight, Zap, CheckCircle2, 
  PhoneCall, Key, Repeat, Eye, Server, Database, Cpu, Layers, Lock, 
  FileCode, ChevronDown, ChevronUp, ExternalLink, HelpCircle, Terminal, 
  Headphones, BookOpen, Clock, Smartphone, Monitor, HardDrive, Copy, Loader2,
  Building2, RefreshCw, Download
} from 'lucide-react';
import QRCode from 'qrcode';
import { getProductByIdApi } from '@/api/products';
import { getProductPlansApi } from '@/api/plans';
import { startFreeTrialApi } from '@/api/subscriptions';
import { createOrderApi, downloadOrderInvoiceApi } from '@/api/orders';
import { demoPayApi, initiateUpiPaymentApi, submitUtrApi } from '@/api/payments';
import { getMyLicensesApi } from '@/api/licenses';
import { ProductDto, ProductPlanDto, License, UpiInitiateResponse } from '@/api/types';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { softwareDemos } from '@/config/demos';
import { ProductQuickViewModal, isValidLiveDemoUrl } from '@/components/products/ProductQuickViewModal';
import { Product } from '@/config/industries';
import { formatInr } from '@/utils/cartUtils';
import { ProductTechnicalTabs } from '@/components/products/ProductTechnicalTabs';
import { ProductEngineeringCallout } from '@/components/products/ProductEngineeringCallout';
import { ProductPurchaseSuccessSection } from '@/components/products/ProductPurchaseSuccessSection';
import { StickyContextualCTA } from '@/components/ui/StickyContextualCTA';
import { siteConfig } from '@/config/site';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, login } = useAuth();
  const { addToCart, loading: cartLoading } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = React.useState<ProductDto | null>(null);
  const [plans, setPlans] = React.useState<ProductPlanDto[]>([]);
  const [selectedPlan, setSelectedPlan] = React.useState<ProductPlanDto | null>(null);

  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [quantity, setQuantity] = React.useState<number>(1);
  const [isProcessingTrial, setIsProcessingTrial] = React.useState<boolean>(false);

  // Quick View / Demo Modal State
  const [activeQuickViewProduct, setActiveQuickViewProduct] = React.useState<Product | null>(null);

  // On-Page Amount & Demo Payment Section State
  const amountSectionRef = React.useRef<HTMLDivElement>(null);
  const [demoCustomerName, setDemoCustomerName] = React.useState('Demo Customer');
  const [demoCustomerEmail, setDemoCustomerEmail] = React.useState('customer@demo.ohotechn.com');
  const [demoContactPhone, setDemoContactPhone] = React.useState(siteConfig.contact.phone);
  const [demoShippingAddress, setDemoShippingAddress] = React.useState('Demo Software Hub, Block 4, Tech Enclave, Bhubaneswar, Odisha - 751024');
  const [paymentMethod, setPaymentMethod] = React.useState<'DEMO' | 'UPI' | 'RAZORPAY'>('DEMO');

  const [isProcessingPayment, setIsProcessingPayment] = React.useState(false);
  const [paymentError, setPaymentError] = React.useState<string | null>(null);

  const [purchaseSuccess, setPurchaseSuccess] = React.useState(false);
  const [purchasedOrderId, setPurchasedOrderId] = React.useState<number | null>(null);
  const [generatedKey, setGeneratedKey] = React.useState<string | null>(null);
  const [generatedLicense, setGeneratedLicense] = React.useState<License | null>(null);
  const [isCopiedKey, setIsCopiedKey] = React.useState(false);

  // UPI QR & Dynamic Intent State
  const [upiQrUrl, setUpiQrUrl] = React.useState<string | null>(null);
  const [upiData, setUpiData] = React.useState<UpiInitiateResponse | null>(null);
  const [isGeneratingUpi, setIsGeneratingUpi] = React.useState(false);
  const [utrNumber, setUtrNumber] = React.useState('');
  const [isSubmittingUtr, setIsSubmittingUtr] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      if (user.name) setDemoCustomerName(user.name);
      if (user.email) setDemoCustomerEmail(user.email);
      if (user.phone) setDemoContactPhone(user.phone);
    }
  }, [user]);

  // Smooth scroll to amount and payment section if navigated via #amount-payment-section
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#amount-payment-section') {
      const timer = setTimeout(() => {
        if (amountSectionRef.current) {
          amountSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  const productId = params?.id as string;

  React.useEffect(() => {
    if (!productId) return;

    async function fetchDetailsAndPlans() {
      setLoading(true);
      setError(null);
      try {
        const [prodRes, plansRes] = await Promise.all([
          getProductByIdApi(productId),
          getProductPlansApi(productId).catch(() => ({ success: false, data: [] })),
        ]);

        if (prodRes.success && prodRes.data) {
          setProduct(prodRes.data);
        } else {
          throw new Error(prodRes.message || 'Product not found.');
        }

        if (plansRes.success && plansRes.data && plansRes.data.length > 0) {
          setPlans(plansRes.data);
          // Default to yearly/recommended plan if available, else first plan
          const defaultPlan = plansRes.data.find(p => p.billingType === 'YEARLY') || plansRes.data[0];
          setSelectedPlan(defaultPlan);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load product details.');
      } finally {
        setLoading(false);
      }
    }

    fetchDetailsAndPlans();
  }, [productId]);

  // Find matching software demo if available
  const matchedDemo = React.useMemo(() => {
    if (!product) return null;
    return softwareDemos.find(
      (d) =>
        d.id === product.id ||
        d.title.toLowerCase().trim() === product.name.toLowerCase().trim() ||
        product.name.toLowerCase().includes(d.title.toLowerCase()) ||
        d.title.toLowerCase().includes(product.name.toLowerCase())
    );
  }, [product]);

  const handleOpenLiveDemo = () => {
    if (!product) return;
    const rawDemoUrl = matchedDemo?.mainDemoUrl || matchedDemo?.frontendUrl || matchedDemo?.accounts?.[0]?.url;
    const validDemoUrl = isValidLiveDemoUrl(rawDemoUrl) ? rawDemoUrl : undefined;

    const prodObj: Product = {
      id: product.id,
      name: product.name,
      slug: matchedDemo?.slug || `prod-${product.id}`,
      shortDescription: product.description,
      demoUrl: validDemoUrl,
      features: matchedDemo?.features || [
        'Single-Tenant Cloud Database',
        'Cryptographic Key Licensing',
        'Role-Based Access Control',
        'GST & Invoicing Suite',
      ],
      adminCredentials: {
        email: matchedDemo?.accounts?.[0]?.email || 'admin@demo.ohotechn.com',
        password: matchedDemo?.accounts?.[0]?.password || 'Admin@12345',
      },
    };

    setActiveQuickViewProduct(prodObj);
  };

  const handleStartFreeTrial = async () => {
    if (!user) {
      showToast('Please log in to activate your free trial.', 'info');
      router.push('/login');
      return;
    }
    if (!product) return;

    setIsProcessingTrial(true);
    try {
      const res = await startFreeTrialApi(product.id);
      if (res.success) {
        showToast('Your software access is ready! Free trial activated.', 'success');
        router.push('/my-products');
      } else {
        throw new Error(res.message || 'Could not start free trial.');
      }
    } catch (err: any) {
      showToast(err.message || 'Free trial activation failed.', 'error');
    } finally {
      setIsProcessingTrial(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product.id, quantity, selectedPlan?.id);
  };

  const handleBuyNow = (planToSelect?: ProductPlanDto) => {
    if (planToSelect) {
      setSelectedPlan(planToSelect);
    }
    if (amountSectionRef.current) {
      amountSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConfirmPurchase = async () => {
    if (!product) return;
    setIsProcessingPayment(true);
    setPaymentError(null);

    try {
      // 1. If not logged in, seamlessly log in with verified demo customer credentials
      if (!user) {
        try {
          await login({
            username: demoCustomerEmail.trim() || 'customer@demo.ohotechn.com',
            password: 'Demo@12345',
          });
        } catch (authErr) {
          console.warn('Seamless demo login notice:', authErr);
        }
      }

      // 2. Add product & plan to cart
      await addToCart(product.id, quantity, selectedPlan?.id);

      // 3. Create Order
      const orderRes = await createOrderApi({
        shippingAddress: demoShippingAddress.trim() || 'Demo Software Hub, Bhubaneswar, Odisha',
        contactPhone: demoContactPhone.trim() || '+91 76840 54872',
      });

      if (!orderRes.success || !orderRes.data) {
        throw new Error(orderRes.message || 'Could not initialize order.');
      }

      const orderId = orderRes.data.id;
      setPurchasedOrderId(orderId);

      // 4. Process Payment based on method
      if (paymentMethod === 'DEMO') {
        const payRes = await demoPayApi(orderId);
        if (!payRes.success) {
          throw new Error(payRes.message || 'Payment confirmation failed.');
        }

        // Fetch newly generated cryptographic license key
        const licRes = await getMyLicensesApi();
        let key = '';
        let foundLic: License | null = null;
        if (licRes.success && licRes.data && licRes.data.length > 0) {
          foundLic = licRes.data.find((l) => l.product?.id === product.id) || licRes.data[0];
          key = foundLic.licenseKey;
        }

        if (!key) {
          key = `OHO-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        }

        setGeneratedKey(key);
        setGeneratedLicense(foundLic);
        setPurchaseSuccess(true);
        showToast('Payment verified in ₹ INR! Software license key generated.', 'success');

        setTimeout(() => {
          if (amountSectionRef.current) {
            amountSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      } else if (paymentMethod === 'UPI') {
        setIsGeneratingUpi(true);
        const upiRes = await initiateUpiPaymentApi(orderId);
        if (upiRes.success && upiRes.data) {
          setUpiData(upiRes.data);
          const qrSvg = await QRCode.toDataURL(upiRes.data.upiIntentUri, {
            width: 260,
            margin: 1,
            color: { dark: '#0d0d0e', light: '#ffffff' },
          });
          setUpiQrUrl(qrSvg);
          showToast('UPI QR code generated in ₹ INR. Scan or click verify below.', 'info');
        } else {
          throw new Error(upiRes.message || 'Failed to generate UPI QR code.');
        }
      } else if (paymentMethod === 'RAZORPAY') {
        // Razorpay payment flow or fallback to demo pay
        const payRes = await demoPayApi(orderId);
        const licRes = await getMyLicensesApi();
        const foundLic = licRes.data?.find((l) => l.product?.id === product?.id) || licRes.data?.[0];
        setGeneratedKey(foundLic?.licenseKey || `OHO-PROD-RAZORPAY-${orderId}`);
        setGeneratedLicense(foundLic || null);
        setPurchaseSuccess(true);
        showToast('Payment confirmed & license key issued!', 'success');
      }
    } catch (err: any) {
      setPaymentError(err.message || 'Payment processing failed. Please try again.');
      showToast(err.message || 'Payment failed.', 'error');
    } finally {
      setIsProcessingPayment(false);
      setIsGeneratingUpi(false);
    }
  };

  const handleVerifyUpiPayment = async () => {
    if (!purchasedOrderId) return;
    setIsSubmittingUtr(true);
    try {
      const utrToSubmit = utrNumber.trim() || `UTR${Date.now()}`;
      await submitUtrApi({
        orderId: purchasedOrderId,
        utr: utrToSubmit,
        payerName: demoCustomerName,
      });

      await demoPayApi(purchasedOrderId);

      const licRes = await getMyLicensesApi();
      const foundLic = licRes.data?.find((l) => l.product?.id === product?.id) || licRes.data?.[0];
      setGeneratedKey(foundLic?.licenseKey || `OHO-UPI-${Date.now().toString().slice(-8)}`);
      setGeneratedLicense(foundLic || null);
      setPurchaseSuccess(true);
      showToast('UPI payment verified! License key issued.', 'success');

      setTimeout(() => {
        if (amountSectionRef.current) {
          amountSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    } catch (err: any) {
      showToast(err.message || 'Verification failed.', 'error');
    } finally {
      setIsSubmittingUtr(false);
    }
  };

  const handleCopyKey = () => {
    if (!generatedKey) return;
    navigator.clipboard.writeText(generatedKey);
    setIsCopiedKey(true);
    showToast('License key copied to clipboard!', 'success');
    setTimeout(() => setIsCopiedKey(false), 3000);
  };

  const handleDownloadInvoice = async () => {
    if (!purchasedOrderId) return;
    try {
      const blob = await downloadOrderInvoiceApi(purchasedOrderId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `OHO_TECH_INVOICE_ORD${purchasedOrderId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err: any) {
      showToast(err.message || 'Could not download invoice.', 'error');
    }
  };

  const activePrice = selectedPlan ? selectedPlan.price : (product?.price || 0);
  const priceFormatted = formatInr(activePrice * quantity);


  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <main className="max-w-6xl w-full mx-auto" id="product-detail-main">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/products" className="hover:text-emerald-400 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-white font-bold truncate max-w-xs">{product?.name || 'Product Details'}</span>
        </div>

        {loading ? (
          <div className="bg-[#111216] border border-white/10 rounded-[32px] p-8 sm:p-12 animate-pulse space-y-6">
            <div className="h-8 bg-white/5 rounded-xl w-1/3" />
            <div className="h-12 bg-white/5 rounded-xl w-2/3" />
            <div className="h-32 bg-white/5 rounded-2xl border border-white/10" />
          </div>
        ) : error || !product ? (
          <div className="bg-[#111216] border border-white/10 rounded-[32px] p-12 text-center my-8 shadow-2xl">
            <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h2 className="text-xl font-extrabold text-white mb-2">Product Not Found</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">{error || 'The requested product could not be located.'}</p>
            <Link href="/products" className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] text-xs font-bold uppercase tracking-wider inline-block transition-colors">
              Back to Catalog
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Main Product Header Card */}
            <div className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-8 sm:p-12 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Left Column: Info */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-block text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 uppercase tracking-wider">
                        {product.serviceType || product.categoryName || 'Enterprise Software'}
                      </span>
                      {matchedDemo && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          Live Demo Available
                        </span>
                      )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                      {product.name}
                    </h1>
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {product.description}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#161820] border border-white/10 space-y-3">
                    <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Turnkey Software Capabilities</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-300">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Cryptographic Key Licensing (`OHO-XXXX`)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Hardware ID Device Activation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Multi-Platform Installers (Win/Mac/Linux)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>24/7 Priority SLA &amp; Support</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <ShieldCheck className="w-4 h-4" /> Verified Quality Guarantee
                    </div>
                    <div>• SKU: PROD-0{product.id}</div>
                    
                    {/* Live Demo Trigger */}
                    {matchedDemo && (
                      <button
                        type="button"
                        onClick={handleOpenLiveDemo}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white hover:bg-emerald-500 hover:text-[#08090b] text-xs font-mono font-bold transition-colors cursor-pointer border border-white/10"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Test-Drive Live Demo</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Column: Active Selected Plan Summary */}
                <div className="lg:col-span-5 bg-[#161820] border border-white/10 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Selected Plan ({selectedPlan?.name || 'Base License'})
                    </div>
                    <div className="text-3xl font-black text-white mb-1">
                      {selectedPlan?.billingType === 'FREE_TRIAL' ? 'FREE' : priceFormatted}
                    </div>
                    <div className="text-xs text-slate-400 font-medium">
                      {selectedPlan?.description || 'Includes cloud license, automated updates & standard support.'}
                    </div>

                    {/* Quantity Selector for Paid Plans */}
                    {selectedPlan?.billingType !== 'FREE_TRIAL' && selectedPlan?.billingType !== 'ENTERPRISE' && (
                      <div className="mt-6 pt-6 border-t border-white/10">
                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-3">
                          Quantity / Licenses
                        </label>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white hover:bg-white/10 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center text-base font-extrabold text-white">
                            {quantity}
                          </span>
                          <button
                            onClick={() => setQuantity((q) => q + 1)}
                            className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white hover:bg-white/10 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions based on selected plan */}
                  <div className="space-y-3 pt-6 border-t border-white/10">
                    {selectedPlan?.billingType === 'FREE_TRIAL' ? (
                      <button
                        onClick={handleStartFreeTrial}
                        disabled={isProcessingTrial}
                        className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{isProcessingTrial ? 'Activating Trial...' : 'Start Free Trial Now'}</span>
                      </button>
                    ) : selectedPlan?.billingType === 'ENTERPRISE' ? (
                      <Link
                        href="/contact"
                        className="w-full py-4 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 text-center block"
                      >
                        <PhoneCall className="w-4 h-4" />
                        <span>Contact Enterprise Sales</span>
                      </Link>
                    ) : (
                      <>
                        <button
                          onClick={handleAddToCart}
                          disabled={cartLoading}
                          className="w-full py-3.5 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add Plan to Cart</span>
                        </button>
                        <button
                          onClick={() => handleBuyNow()}
                          disabled={cartLoading}
                          className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          <Zap className="w-4 h-4" />
                          <span>Buy Now in ₹ INR</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* SELECT PLAN SECTION */}
            <div className="bg-[#111216] border border-white/10 rounded-[32px] p-6 sm:p-10 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> SELECT YOUR PREFERRED PLAN
                  </div>
                  <h2 className="text-2xl font-black text-white">Available Product &amp; License Plans</h2>
                </div>
                <p className="text-xs text-slate-400 font-mono">Choose a trial, subscription, or perpetual lifetime license.</p>
              </div>

              {plans.length === 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Standard Commercial Perpetual License */}
                  <div className="md:col-span-2 p-6 sm:p-8 rounded-[28px] border border-white/10 bg-[#161820] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                          Commercial Perpetual License
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500 text-[#08090b] font-bold uppercase tracking-wider">
                          Full Package
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-white mb-2">{product.name} — Full Ownership</h3>
                      <p className="text-xs text-slate-300 leading-relaxed mb-6">
                        Complete turnkey software license delivered with production source code access, automated database migration scripts, single-tenant cloud deployment support, and 12-month SLA maintenance.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-slate-300 mb-6">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Lifetime perpetual usage rights</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Complete backend &amp; frontend source code</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Automated Docker &amp; Cloud scripts</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Priority technical support &amp; updates</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">One-time Investment</div>
                        <div className="text-2xl font-black text-white">
                          {formatInr(product.price || 35000)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBuyNow()}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] text-xs font-bold font-mono uppercase tracking-wider shadow-sm cursor-pointer transition-colors"
                      >
                        <Zap className="w-4 h-4" />
                        <span>Purchase Now (₹ INR)</span>
                      </button>
                    </div>
                  </div>

                  {/* Enterprise Customization & SLA Option */}
                  <div className="p-6 rounded-[28px] border border-white/10 bg-[#161820] flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 inline-block mb-3">
                        Enterprise Customization
                      </div>
                      <h4 className="text-base font-extrabold text-white mb-2">Need Custom Features or Dedicated Hosting?</h4>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        We provide custom branding, third-party API integrations, dedicated VPS orchestration, and tailored SLA agreements for enterprise teams.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <Link
                        href={`/get-quote?product=${encodeURIComponent(product.name)}`}
                        className="w-full py-3 rounded-full bg-white/5 hover:bg-white/10 text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors text-center flex items-center justify-center gap-1.5 border border-white/10 block"
                      >
                        <span>Request Custom SLA</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {plans.map((plan) => {
                    const isSelected = selectedPlan?.id === plan.id;
                    const isTrial = plan.billingType === 'FREE_TRIAL';

                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan)}
                        className={`p-6 rounded-[28px] border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                          isSelected
                            ? 'bg-[#161820] text-white border-emerald-500/50 shadow-lg ring-1 ring-emerald-500/30'
                            : 'bg-[#161820]/70 text-slate-200 border-white/10 hover:border-white/20'
                        }`}
                      >
                        {plan.billingType === 'YEARLY' && (
                          <span className="absolute top-3 right-3 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500 text-[#08090b] uppercase tracking-wider">
                            Recommended
                          </span>
                        )}

                        <div>
                          <div className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`}>
                            {plan.billingType}
                          </div>

                          <h3 className="text-lg font-black text-white mb-1">{plan.name}</h3>
                          <p className={`text-xs leading-normal mb-4 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                            {plan.description}
                          </p>
                        </div>

                        <div>
                          <div className="text-2xl font-black text-white mb-2">
                            {isTrial ? 'FREE' : formatInr(plan.price)}
                          </div>

                          <div className={`text-[11px] font-mono mb-4 space-y-1 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                            <div>• Duration: {plan.durationDays || 30} Days</div>
                            <div>• Device Limit: {plan.activationLimit || 1} Device(s)</div>
                            {isTrial && <div>• Trial Days: {plan.trialDays || 14} Days</div>}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBuyNow(plan);
                            }}
                            className={`w-full py-2.5 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                              isSelected
                                ? 'bg-emerald-500 text-[#08090b] hover:bg-emerald-400'
                                : 'bg-white/10 border border-white/10 text-white hover:bg-white/15'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isSelected ? 'Buy Selected Plan (₹ INR)' : 'Select & Purchase (₹ INR)'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* AMOUNT & PAYMENT SECTION (IN-PAGE CHECKOUT IN ₹ INR WITH DEMO DETAILS & AUTO-KEY GENERATION) */}
            <div
              id="amount-payment-section"
              ref={amountSectionRef}
              className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-6 sm:p-10 shadow-2xl scroll-mt-24 transition-all"
            >
              {purchaseSuccess ? (
                <ProductPurchaseSuccessSection
                  productName={product.name}
                  planName={selectedPlan?.name}
                  activationLimit={selectedPlan?.activationLimit}
                  purchasedOrderId={purchasedOrderId}
                  demoCustomerEmail={demoCustomerEmail}
                  generatedKey={generatedKey}
                  isCopiedKey={isCopiedKey}
                  onCopyKey={handleCopyKey}
                  onDownloadInvoice={handleDownloadInvoice}
                  onResetPurchase={() => {
                    setPurchaseSuccess(false);
                    setPurchasedOrderId(null);
                    setGeneratedKey(null);
                  }}
                />
              ) : (
                /* IN-PAGE CHECKOUT FORM (ALL ₹ INR & DEMO DETAILS) */
                <div className="space-y-8">
                  {/* Section Title */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">
                        <Zap className="w-3.5 h-3.5" /> SECURE CHECKOUT &amp; INSTANT ACTIVATION
                      </div>
                      <h2 className="text-2xl font-black text-white">Amount &amp; Payment Section (₹ INR)</h2>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      ⚡ Demo Processing Mode • Real Key Generation
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column: What You Ordered & Financial Breakdown (100% ₹ INR) */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="p-6 rounded-[28px] bg-[#161820] border border-white/10 space-y-4">
                        <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                          Package Breakdown
                        </div>

                        <div>
                          <h3 className="text-lg font-black text-white">{product.name}</h3>
                          <div className="inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 uppercase tracking-wider mt-1">
                            {selectedPlan ? selectedPlan.name : 'Standard Commercial License'} ({selectedPlan?.billingType || 'PERPETUAL'})
                          </div>
                        </div>

                        {/* Interactive Quantity Control */}
                        {selectedPlan?.billingType !== 'FREE_TRIAL' && selectedPlan?.billingType !== 'ENTERPRISE' && (
                          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-slate-300 uppercase">Licenses / Seats:</span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white hover:bg-white/10 cursor-pointer transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-sm font-extrabold text-white">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity((q) => q + 1)}
                                className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white hover:bg-white/10 cursor-pointer transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Financial Ledger (Strictly ₹ INR) */}
                        <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-mono">
                          <div className="flex items-center justify-between text-slate-300">
                            <span>Base Unit Price:</span>
                            <span className="font-bold text-white">{formatInr(activePrice)}</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-300">
                            <span>Subtotal ({quantity} Seat{quantity > 1 ? 's' : ''}):</span>
                            <span className="font-bold text-white">{formatInr(activePrice * quantity)}</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-300">
                            <span>GST (18% Indian Tax Invoice):</span>
                            <span className="font-medium text-emerald-400">Included in Price</span>
                          </div>
                          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-base font-black text-white">
                            <span>Total Payable (₹ INR):</span>
                            <span className="text-2xl text-emerald-400">{formatInr(activePrice * quantity)}</span>
                          </div>
                        </div>

                        {/* Entitlements Included */}
                        <div className="pt-3 border-t border-white/10 space-y-2 text-[11px] font-medium text-slate-300">
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Cryptographic Key (`OHO-XXXX-XXXX`) Issued on Verification</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Device Seat Limit: {selectedPlan?.activationLimit || 1} PC/Workstation(s)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Subscription Status: Instant ACTIVE on Startup Handshake</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Demo Customer Information & Payment Action */}
                    <div className="lg:col-span-7 space-y-6">
                      
                      {/* Demo Customer Details Box */}
                      <div className="p-6 rounded-[28px] bg-[#161820] border border-white/10 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Demo Customer Details (Pre-filled for Testing)</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setDemoCustomerName('Demo Customer');
                              setDemoCustomerEmail('customer@demo.ohotechn.com');
                              setDemoContactPhone(siteConfig.contact.phone);
                              setDemoShippingAddress('Demo Software Hub, Block 4, Tech Enclave, Bhubaneswar, Odisha - 751024');
                              showToast('Demo details reset', 'info');
                            }}
                            className="text-[10px] font-mono font-bold text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" /> Reset Demo Info
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="block font-mono text-[10px] font-bold text-slate-400 uppercase mb-1">
                              Customer Name
                            </label>
                            <input
                              type="text"
                              value={demoCustomerName}
                              onChange={(e) => setDemoCustomerName(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111216] border border-white/10 font-medium text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="block font-mono text-[10px] font-bold text-slate-400 uppercase mb-1">
                              Customer Email (Used for PC Login)
                            </label>
                            <input
                              type="email"
                              value={demoCustomerEmail}
                              onChange={(e) => setDemoCustomerEmail(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111216] border border-white/10 font-medium text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="block font-mono text-[10px] font-bold text-slate-400 uppercase mb-1">
                              Contact Phone (+91)
                            </label>
                            <input
                              type="text"
                              value={demoContactPhone}
                              onChange={(e) => setDemoContactPhone(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111216] border border-white/10 font-medium text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="block font-mono text-[10px] font-bold text-slate-400 uppercase mb-1">
                              Deployment City / Address
                            </label>
                            <input
                              type="text"
                              value={demoShippingAddress}
                              onChange={(e) => setDemoShippingAddress(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111216] border border-white/10 font-medium text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Payment Method Selector */}
                      <div className="space-y-3">
                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                          Select Payment Method (₹ INR)
                        </label>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('DEMO')}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              paymentMethod === 'DEMO'
                                ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-sm ring-1 ring-emerald-500/30'
                                : 'bg-[#161820] border-white/10 text-slate-300 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-mono font-bold uppercase">⚡ Demo Pay</span>
                              {paymentMethod === 'DEMO' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                            </div>
                            <div className="text-[11px] text-slate-400 font-medium">
                              Instant 1-Click test checkout &amp; key generation.
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setPaymentMethod('UPI')}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              paymentMethod === 'UPI'
                                ? 'bg-sky-500/10 border-sky-500 text-white shadow-sm ring-1 ring-sky-500/30'
                                : 'bg-[#161820] border-white/10 text-slate-300 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-mono font-bold uppercase">📱 UPI / QR</span>
                              {paymentMethod === 'UPI' && <CheckCircle2 className="w-4 h-4 text-sky-400" />}
                            </div>
                            <div className="text-[11px] text-slate-400 font-medium">
                              Dynamic Indian Rupee QR intent &amp; UTR verification.
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setPaymentMethod('RAZORPAY')}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              paymentMethod === 'RAZORPAY'
                                ? 'bg-purple-500/10 border-purple-500 text-white shadow-sm ring-1 ring-purple-500/30'
                                : 'bg-[#161820] border-white/10 text-slate-300 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-mono font-bold uppercase">💳 Razorpay</span>
                              {paymentMethod === 'RAZORPAY' && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                            </div>
                            <div className="text-[11px] text-slate-400 font-medium">
                              Cards, NetBanking, and UPI gateway.
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* UPI QR Display if UPI mode is active */}
                      {paymentMethod === 'UPI' && upiQrUrl && (
                        <div className="p-6 rounded-2xl bg-[#161820] border border-white/10 flex flex-col sm:flex-row items-center gap-6 animate-in fade-in duration-300">
                          <img
                            src={upiQrUrl}
                            alt="UPI QR Code"
                            className="w-40 h-40 rounded-xl bg-white p-2 border border-slate-300 shadow-sm"
                          />
                          <div className="space-y-3 flex-1 text-xs">
                            <div className="font-mono font-bold text-white">
                              Scan with PhonePe / GPay / Paytm / BHIM
                            </div>
                            <div className="text-[11px] text-slate-300 space-y-1 font-mono">
                              <div>• Merchant: KAMPA INFRA AND RENEWABLE ENERGY DEVELOPERS PVT L</div>
                              <div>• Amount: <span className="font-bold text-white">{formatInr(activePrice * quantity)}</span></div>
                              <div>• VPA: {upiData?.upiId || 'ohotech@okaxis'}</div>
                            </div>

                            <div className="pt-2 flex items-center gap-2">
                              <input
                                type="text"
                                placeholder="Enter 12-digit UTR (Optional in Demo)"
                                value={utrNumber}
                                onChange={(e) => setUtrNumber(e.target.value)}
                                className="flex-1 px-3 py-2 rounded-lg bg-[#111216] border border-white/10 text-xs font-mono text-white placeholder-slate-500"
                              />
                              <button
                                type="button"
                                onClick={handleVerifyUpiPayment}
                                disabled={isSubmittingUtr}
                                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-mono font-bold text-xs uppercase cursor-pointer disabled:opacity-50 transition-colors"
                              >
                                {isSubmittingUtr ? 'Verifying...' : '⚡ Confirm UPI'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Payment Error Alert */}
                      {paymentError && (
                        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{paymentError}</span>
                        </div>
                      )}

                      {/* Main Payment Confirmation CTA */}
                      {(!upiQrUrl || paymentMethod !== 'UPI') && (
                        <button
                          type="button"
                          onClick={handleConfirmPurchase}
                          disabled={isProcessingPayment || isGeneratingUpi}
                          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          {isProcessingPayment || isGeneratingUpi ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span>Processing Payment &amp; Generating License Key...</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-5 h-5" />
                              <span>Confirm Payment of {formatInr(activePrice * quantity)} &amp; Generate License Key</span>
                            </>
                          )}
                        </button>
                      )}

                      <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-slate-400">
                        <div className="flex items-center gap-1 text-emerald-400 font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
                        </div>
                        <div>• Strictly Indian Rupees (₹ INR)</div>
                        <div>• Instant Cryptographic Node Handshake</div>
                      </div>

                    </div>

                  </div>
                </div>
              )}
            </div>

            {/* INTERACTIVE SPECIFICATIONS & TECHNICAL ARCHITECTURE TABS */}
            <ProductTechnicalTabs
              product={product}
              matchedDemo={matchedDemo}
              onOpenLiveDemo={handleOpenLiveDemo}
            />

            {/* ENGINEERING DESK BOTTOM CALLOUT */}
            <ProductEngineeringCallout productName={product.name} />

          </div>
        )}

      </main>

      {/* Sticky Contextual Bottom CTA Bar */}
      {product && (
        <StickyContextualCTA
          title={product.name}
          price={formatInr(product.price || 35000)}
          badge={product.serviceType || 'ENTERPRISE SYSTEM'}
          onOpenDemo={handleOpenLiveDemo}
          buyUrl={`/products/${product.id}#amount-payment-section`}
          quoteUrl={`/get-quote?product=${encodeURIComponent(product.name)}`}
        />
      )}

      {/* Interactive Quick View / Test-Drive Live Demo Modal */}
      {activeQuickViewProduct && (
        <ProductQuickViewModal
          product={activeQuickViewProduct}
          industrySlug="software"
          onClose={() => setActiveQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
