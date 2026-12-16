'use client';

import * as React from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { ArrowRight, Check, Copy, ExternalLink, Key, Search, ShieldCheck, Sparkles, MonitorPlay, ShoppingBag, Loader2, AlertCircle, ChevronLeft, ChevronRight, Eye, Zap, Scale } from 'lucide-react';
import { softwareDemos } from '@/config/demos';
import { cn } from '@/lib/utils';
import { getProductsApi, getCategoriesApi } from '@/api/products';
import { ProductDto } from '@/api/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { ProductQuickViewModal, isValidLiveDemoUrl } from '@/components/products/ProductQuickViewModal';
import { ProductComparisonDrawer } from '@/components/products/ProductComparisonDrawer';
import { DemoIcon } from '@/components/products/DemoIcon';
import { Product } from '@/config/industries';

interface CategoryFilterItem {
  id: number | 'all';
  label: string;
}

const DEFAULT_CATEGORIES: CategoryFilterItem[] = [
  { id: 'all', label: 'All Categories' },
  { id: 1, label: 'Education' },
  { id: 2, label: 'Healthcare' },
  { id: 3, label: 'ERP & HR' },
  { id: 4, label: 'Retail & POS' },
  { id: 5, label: 'E-Commerce' },
  { id: 6, label: 'Services & Booking' },
  { id: 7, label: 'Enterprise Software' },
];

export default function ProductsCatalogPage() {
  const { addToCart, loading: cartLoading } = useCart();
  const { showToast } = useToast();

  const [products, setProducts] = React.useState<ProductDto[]>(() => getFallbackProducts());
  const [categories, setCategories] = React.useState<CategoryFilterItem[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  
  // Pagination & Search
  const [page, setPage] = React.useState<number>(0);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [totalElements, setTotalElements] = React.useState<number>(() => getFallbackProducts().length);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = React.useState<string>('');
  const [selectedCategory, setSelectedCategory] = React.useState<number | 'all'>('all');
  
  // Quick View Modal state
  const [activeQuickViewProduct, setActiveQuickViewProduct] = React.useState<Product | null>(null);
  const [activeQuickViewCategory, setActiveQuickViewCategory] = React.useState<string>('software');

  // Side-by-Side Comparison Drawer state
  const [comparedProducts, setComparedProducts] = React.useState<ProductDto[]>([]);

  const handleToggleCompare = (productDto: ProductDto) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === productDto.id);
      if (exists) {
        showToast(`Removed ${productDto.name} from comparison`, 'info');
        return prev.filter((p) => p.id !== productDto.id);
      }
      if (prev.length >= 3) {
        showToast('You can compare a maximum of 3 software platforms simultaneously.', 'info');
        return prev;
      }
      showToast(`Added ${productDto.name} to comparison dock`, 'success');
      return [...prev, productDto];
    });
  };

  // Load dynamic categories from backend
  React.useEffect(() => {
    let isMounted = true;
    getCategoriesApi()
      .then((res) => {
        if (isMounted && res.success && res.data && res.data.length > 0) {
          const mapped: CategoryFilterItem[] = [
            { id: 'all', label: 'All Categories' },
            ...res.data.map((c: any) => ({ id: Number(c.id), label: String(c.name) })),
          ];
          setCategories(mapped);
        }
      })
      .catch((err) => {
        console.warn('Using default category taxonomy:', err?.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Debounce search input
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(0);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Reset page when category changes
  const handleCategorySelect = (catId: number | 'all') => {
    setSelectedCategory(catId);
    setPage(0);
  };

  // Fetch backend products
  const fetchProducts = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const catParam = selectedCategory !== 'all' ? selectedCategory : undefined;
      const timeoutPromise = new Promise<{ success: false }>((_, reject) =>
        setTimeout(() => reject(new Error('Network timeout')), 4000)
      );
      const res = (await Promise.race([
        getProductsApi(page, 9, debouncedSearch, catParam),
        timeoutPromise,
      ])) as any;
      if (res.success && res.data && res.data.content && res.data.content.length > 0) {
        setProducts(res.data.content);
        setTotalPages(res.data.totalPages || 0);
        setTotalElements(res.data.totalElements || 0);
      } else if (res.success && res.data && res.data.content && res.data.content.length === 0) {
        // Legitimate empty result from backend for this filter/search query
        setProducts([]);
        setTotalPages(0);
        setTotalElements(0);
      } else {
        // Fallback default products
        const fallback = filterFallbackProducts(selectedCategory, debouncedSearch);
        setProducts(fallback);
        setTotalPages(1);
        setTotalElements(fallback.length);
      }
    } catch (err: any) {
      console.warn('Backend products fetch failed, rendering turnkey fallback product catalog:', err?.message);
      const fallback = filterFallbackProducts(selectedCategory, debouncedSearch);
      setProducts(fallback);
      setTotalPages(1);
      setTotalElements(fallback.length);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, selectedCategory]);

  React.useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddToCart = async (productId: number) => {
    await addToCart(productId, 1);
  };

  const getProductImage = (product: ProductDto) => {
    if (product.imageUrl && product.imageUrl.startsWith('/') && !product.imageUrl.endsWith('LOGO.png')) {
      return product.imageUrl;
    }
    const name = product.name.toLowerCase();
    if (name.includes('school') || name.includes('college') || name.includes('university') || name.includes('lms') || name.includes('education')) {
      return '/ecosystem_education.png';
    }
    if (name.includes('hospital') || name.includes('clinic') || name.includes('health') || name.includes('pathology') || name.includes('ivf') || name.includes('pharmacy')) {
      return '/ecosystem_healthcare.png';
    }
    if (name.includes('pos') || name.includes('retail') || name.includes('grocery') || name.includes('jewellery') || name.includes('garments') || name.includes('billing')) {
      return '/images/3d-enterprise-node.jpg';
    }
    if (name.includes('growth') || name.includes('seo') || name.includes('marketing') || name.includes('ad')) {
      return '/images/3d-digital-growth.jpg';
    }
    return '/images/3d-software-dev.jpg';
  };

  const openQuickView = (productDto: ProductDto) => {
    const matchedDemo = softwareDemos.find((d) => d.title.toLowerCase().includes(productDto.name.toLowerCase()) || productDto.name.toLowerCase().includes(d.title.toLowerCase()));
    
    const rawDemoUrl = matchedDemo?.mainDemoUrl || matchedDemo?.frontendUrl || matchedDemo?.accounts?.[0]?.url;
    const validDemoUrl = isValidLiveDemoUrl(rawDemoUrl) ? rawDemoUrl : undefined;

    const prodObj: Product = {
      id: productDto.id,
      name: productDto.name,
      slug: matchedDemo?.slug || productDto.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      shortDescription: productDto.description || 'Enterprise-ready turnkey software module.',
      demoUrl: validDemoUrl,
      features: matchedDemo?.features || ['Admin & User Role Portals', 'Automated Database Workflows', 'RESTful API Integration', '24/7 SLA Support'],
      adminCredentials: {
        email: matchedDemo?.accounts?.[0]?.email || 'admin@demo.ohotechn.com',
        password: matchedDemo?.accounts?.[0]?.password || 'Admin@12345',
      },
    };

    setActiveQuickViewProduct(prodObj);
    setActiveQuickViewCategory(productDto.serviceType || productDto.categoryName || 'software');
  };

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#0B0B0B]">
      <main className="max-w-[1536px] w-full mx-auto" id="products-catalog-main">
        
        {/* Header Hero Section */}
        <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-5 sm:p-10 lg:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-center mb-10 relative overflow-hidden grid-pattern-dark" id="products-hero">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9B36]" />
              TURNKEY SOFTWARE PRODUCTS &amp; ENTERPRISE SOLUTIONS ⚡
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F8F6F2] mb-6 leading-[1.08]">
              Software Products &amp; Live Solution Catalog
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-[#C5BDB2] font-normal max-w-3xl mx-auto leading-relaxed">
              Explore turnkey cloud applications, ERP systems, and enterprise software solutions backed by live API integrations and custom deployment support.
            </p>
          </div>
        </section>

        {/* 3-Step Buyer Journey Banner */}
        <section className="bg-[#111111] text-[#F8F6F2] border border-[#33302C] rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 mb-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden grid-pattern-dark">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                HOW PURCHASING WORKS AT OHO TECH
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#F8F6F2] tracking-tight">
                Evaluate First. Pay Only When Fully Satisfied.
              </h3>
              <p className="text-xs text-[#C5BDB2] mt-2 leading-relaxed">
                We provide full admin test-drive access before any payment so you can verify every feature first.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono shrink-0 max-w-2xl">
              <div className="p-3.5 rounded-2xl bg-[#181818] border border-[#292724]">
                <span className="text-[#FF9B36] font-extrabold block mb-1">1. Test-Drive</span>
                <p className="text-[11px] text-[#C5BDB2]">Click "Quick View" to copy 1-click admin credentials and test live demo.</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181818] border border-[#292724]">
                <span className="text-[#FF9B36] font-extrabold block mb-1">2. Review</span>
                <p className="text-[11px] text-[#C5BDB2]">Explore admin panels &amp; workflows to confirm exact suitability.</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181818] border border-[#292724]">
                <span className="text-[#FF9B36] font-extrabold block mb-1">3. Purchase</span>
                <p className="text-[11px] text-[#C5BDB2]">Pay to receive full source code &amp; production deployment SLA.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] mb-10" id="products-filter-section">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-[#292724]">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-[#918A80] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by title or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#181818] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#918A80] focus:outline-none focus:border-[#FF9B36] focus:ring-1 focus:ring-[#FF9B36] transition-colors"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all border",
                    selectedCategory === cat.id
                      ? "bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] shadow-[0_0_15px_rgba(255,155,54,0.3)]"
                      : "bg-[#181818] text-[#C5BDB2] border-[#33302C] hover:border-[#FF9B36]/40 hover:text-[#F8F6F2]"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#918A80]">
            <span>
              {loading ? 'Loading catalog...' : `Displaying ${products.length} of ${totalElements} Cloud Products`}
            </span>
            <span className="flex items-center gap-1.5 text-[#28B879] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#28B879]" />
              Production SLA &amp; 1-Click Demo Ready
            </span>
          </div>

        </section>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-[#E9A23B]/10 border border-[#E9A23B]/30 text-[#F3D0A1] text-xs font-mono flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#E9A23B] shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={() => fetchProducts()}
              className="px-3 py-1 rounded-lg bg-[#E9A23B]/20 hover:bg-[#E9A23B]/30 text-[#F3D0A1] font-bold transition-colors cursor-pointer border border-[#E9A23B]/30"
            >
              Retry Sync
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="bg-[#111111] border border-[#33302C] rounded-[32px] p-7 animate-pulse space-y-4"
              >
                <div className="h-44 bg-[#181818] rounded-2xl w-full" />
                <div className="h-6 bg-[#181818] rounded-lg w-3/4" />
                <div className="h-4 bg-[#181818] rounded-lg w-full" />
                <div className="h-16 bg-[#181818] rounded-2xl border border-[#292724]" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          /* Empty Search / Filter State */
          <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-6 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-center" id="products-empty-section">
            <div className="w-16 h-16 rounded-3xl bg-[#181818] border border-[#33302C] flex items-center justify-center mx-auto mb-4 text-[#918A80]">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-[#F8F6F2] mb-2 tracking-tight">No Products Found</h3>
            <p className="text-xs sm:text-sm text-[#918A80] max-w-md mx-auto mb-6 leading-relaxed">
              We couldn't find any software solutions matching your current category filter or search query.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPage(0);
              }}
              className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-[0_0_20px_rgba(255,155,54,0.3)]"
            >
              Reset All Filters
            </button>
          </section>
        ) : (
          /* Products Grid */
          <section className="bg-[#111111] border border-[#33302C] rounded-[32px] sm:rounded-[44px] p-4 sm:p-8 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.85)]" id="products-grid-section">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => {
                const isQuoteBased =
                  product.slug === 'trackora' ||
                  product.licenseModel === 'ENTERPRISE_QUOTE' ||
                  Number(product.price) <= 0;
                const priceFormatted = isQuoteBased
                  ? 'Quote-Based'
                  : new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                }).format(product.price || 35000);

                const prodImg = getProductImage(product);

                return (
                  <div
                    key={product.id}
                    className="bg-[#181818] border border-[#33302C] hover:border-[#FF9B36]/50 rounded-[28px] sm:rounded-[32px] p-4 sm:p-6 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.9)] hover:-translate-y-1 relative overflow-hidden group"
                  >
                    <div>
                      {/* Product Header Image Visual Card */}
                      <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-5 bg-[#0B0B0B]">
                        <NextImage
                          src={prodImg}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/30 to-transparent pointer-events-none" />

                        {/* Top Badges Overlaid on Image */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                          <span className="text-[10px] font-mono font-extrabold px-3 py-1 rounded-full bg-[#0B0B0B]/85 text-[#FF9B36] border border-[#FF9B36]/40 backdrop-blur-md uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                            <DemoIcon slug={product.name} category={product.categoryName} size={11} className="text-[#FF9B36]" />
                            <span>{product.serviceType || product.categoryName || 'Software Module'}</span>
                          </span>
                          <span className="text-[10px] font-mono text-[#F8F6F2]/85 bg-[#0B0B0B]/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#33302C]">
                            #PROD-0{product.id}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-extrabold tracking-[-0.025em] text-[#F8F6F2] mb-2 leading-tight group-hover:text-[#FF9B36] transition-colors">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-[#918A80] leading-relaxed mb-5 line-clamp-3">
                        {product.description}
                      </p>

                      {/* Price & Stock Badge */}
                      <div className="mb-4 p-4 rounded-2xl bg-[#111111] border border-[#292724] flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-mono font-bold text-[#918A80] uppercase tracking-wider">
                            {isQuoteBased ? 'Commercial Model' : 'Starting Price'}
                          </div>
                          <div className="text-lg font-black tracking-[-0.03em] text-[#F8F6F2]">{priceFormatted}</div>
                        </div>

                        <div className="text-right">
                          <div className="text-[10px] font-mono font-bold text-[#918A80] uppercase tracking-wider">Licensing Status</div>
                          <div className="text-xs font-extrabold text-[#28B879] flex items-center gap-1 justify-end">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#28B879] animate-ping" />
                            {isQuoteBased ? '1,000-User Enterprise' : 'Instant License • Ready'}
                          </div>
                        </div>
                      </div>

                      {/* Compare Toggle Pill */}
                      <div className="mb-5 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleToggleCompare(product)}
                          className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border",
                            comparedProducts.some((p) => p.id === product.id)
                              ? "bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] font-extrabold"
                              : "bg-[#111111] hover:bg-[#242424] text-[#C5BDB2] border-[#33302C]"
                          )}
                        >
                          <Scale className="w-3 h-3" />
                          <span>{comparedProducts.some((p) => p.id === product.id) ? 'Comparing' : 'Compare Platform'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Card Action Buttons */}
                    <div className="relative z-10 pt-4 border-t border-[#292724] space-y-2">
                      {product.slug === 'trackora' ? (
                        <>
                          <Link
                            href="/products/trackora"
                            className="w-full py-3 px-4 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-extrabold text-xs uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(255,155,54,0.25)] flex items-center justify-center gap-1.5 hover:-translate-y-0.5"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Explore TRACKORA</span>
                          </Link>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <Link
                              href="/products/trackora/enterprise-quote"
                              className="py-2.5 px-3 rounded-full bg-[#242424] hover:bg-[#FF9B36] border border-[#33302C] hover:border-[#FF9B36] text-[#F8F6F2] hover:text-[#0B0B0B] font-mono font-bold text-[10px] uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1 shadow-2xs hover:-translate-y-0.5"
                            >
                              <span>1,000-User Quote</span>
                            </Link>
                            <Link
                              href="/products/trackora/details"
                              className="py-2.5 px-3 rounded-full bg-[#111111] hover:bg-[#242424] border border-[#33302C] text-[#C5BDB2] hover:text-[#F8F6F2] font-mono font-bold text-[10px] uppercase tracking-wider transition-all text-center truncate hover:-translate-y-0.5"
                            >
                              Full Specs (Sign In)
                            </Link>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openQuickView(product)}
                              className="flex-1 py-3 px-4 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-extrabold text-xs uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(255,155,54,0.25)] flex items-center justify-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Test-Drive Quick View</span>
                            </button>

                            <button
                              onClick={() => handleAddToCart(product.id)}
                              disabled={cartLoading}
                              className="py-3 px-3.5 rounded-full bg-[#242424] hover:bg-[#2D2D2D] text-[#F8F6F2] font-mono font-bold text-xs transition-all border border-[#33302C] shrink-0 cursor-pointer disabled:opacity-50 hover:-translate-y-0.5"
                              aria-label="Add to cart"
                            >
                              <ShoppingBag className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <Link
                              href={`/products/${product.id}#amount-payment-section`}
                              className="py-2.5 px-3 rounded-full bg-[#242424] hover:bg-[#FF9B36] border border-[#33302C] hover:border-[#FF9B36] text-[#F8F6F2] hover:text-[#0B0B0B] font-mono font-bold text-[10px] uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1 shadow-2xs hover:-translate-y-0.5"
                            >
                              <Zap className="w-3 h-3" />
                              <span>Buy Now (₹ INR)</span>
                            </Link>

                            <Link
                              href={`/get-quote?product=${encodeURIComponent(product.name)}`}
                              className="py-2.5 px-3 rounded-full bg-[#111111] hover:bg-[#242424] border border-[#33302C] text-[#C5BDB2] hover:text-[#F8F6F2] font-mono font-bold text-[10px] uppercase tracking-wider transition-all text-center truncate hover:-translate-y-0.5"
                            >
                              Request Quote
                            </Link>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-12 pt-8 border-t border-[#292724] flex items-center justify-between">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 rounded-full border border-[#33302C] bg-[#181818] text-xs font-bold text-[#C5BDB2] hover:bg-[#242424] hover:text-[#F8F6F2] disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <div className="text-xs font-mono font-bold text-[#918A80]">
                  Page {page + 1} of {totalPages}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  className="px-4 py-2 rounded-full border border-[#33302C] bg-[#181818] text-xs font-bold text-[#C5BDB2] hover:bg-[#242424] hover:text-[#F8F6F2] disabled:opacity-40 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </section>
        )}

      </main>

      {/* Side-by-Side Comparison Drawer */}
      <ProductComparisonDrawer
        selectedProducts={comparedProducts}
        onRemove={(id) => setComparedProducts((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setComparedProducts([])}
        onOpenLiveDemo={(prod) => openQuickView(prod)}
      />

      {/* Quick View Modal */}
      {activeQuickViewProduct && (
        <ProductQuickViewModal
          product={activeQuickViewProduct}
          industrySlug={activeQuickViewCategory}
          onClose={() => setActiveQuickViewProduct(null)}
        />
      )}
    </div>
  );
}

function filterFallbackProducts(category: number | 'all', search: string): ProductDto[] {
  let list = getFallbackProducts();
  if (category !== 'all') {
    const categoryMap: Record<number, string> = {
      1: 'Education',
      2: 'Healthcare',
      3: 'ERP & HR',
      4: 'Retail & POS',
      5: 'E-Commerce',
      6: 'Services & Booking',
      7: 'Enterprise Software',
    };
    const targetLabel = categoryMap[category]?.toLowerCase();
    list = list.filter((p) => p.serviceType?.toLowerCase() === targetLabel);
  }
  if (search && search.trim() !== '') {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }
  return list;
}

function getFallbackProducts(): ProductDto[] {
  return [
    {
      id: 29,
      name: 'TRACKORA',
      slug: 'trackora',
      description: 'Track Smarter. Protect Better. Enterprise workplace activity intelligence & management platform by OHO TECH (Quote-Based 1,000-User Package).',
      price: 0,
      serviceType: 'Enterprise Software',
      categoryId: 7,
      categoryName: 'Enterprise Software',
      licenseModel: 'ENTERPRISE_QUOTE',
      demoUrl: '/products/trackora',
      documentationUrl: '/products/trackora/details',
      imageUrl: '/trackora-icon.svg',
      featured: true,
      stock: 1000,
      active: true,
    },
    { id: 1, name: 'School Management Software', description: 'Complete school administration, attendance, fees, report cards, and parent portal.', price: 35000, serviceType: 'Education', categoryId: 1, categoryName: 'Education', stock: 50, active: true },
    { id: 2, name: 'University Management System', description: 'Multi-campus university operations, research, course catalog, and accreditation tracking.', price: 99000, serviceType: 'Education', categoryId: 1, categoryName: 'Education', stock: 50, active: true },
    { id: 3, name: 'Hospital Management Software (HMS)', description: 'OPD/IPD, EMR, Doctor schedules, Pharmacy, Diagnostic Lab, and Billing.', price: 75000, serviceType: 'Healthcare', categoryId: 2, categoryName: 'Healthcare', stock: 50, active: true },
    { id: 4, name: 'IVF & Fertility Clinic Software', description: 'IVF cycle tracking, embryology lab management, follicle monitoring, and fertility EMR.', price: 85000, serviceType: 'Healthcare', categoryId: 2, categoryName: 'Healthcare', stock: 50, active: true },
    { id: 5, name: 'Enterprise HRMS & Payroll', description: 'Attendance, biometric sync, leave workflows, salary slips, and tax compliance.', price: 55000, serviceType: 'ERP & HR', categoryId: 3, categoryName: 'ERP & HR', stock: 50, active: true },
    { id: 6, name: 'Retail POS & Billing Software', description: 'Fast barcode billing, inventory management, multi-store stock sync, and GST invoices.', price: 29000, serviceType: 'Retail & POS', categoryId: 4, categoryName: 'Retail & POS', stock: 50, active: true },
    { id: 7, name: 'Multi-Vendor E-Commerce Portal', description: 'Custom marketplace platform, vendor payout engine, product catalog, and payment gateway.', price: 75000, serviceType: 'E-Commerce', categoryId: 5, categoryName: 'E-Commerce', stock: 50, active: true },
    { id: 8, name: 'Real Estate CRM & Booking Engine', description: 'Property listing portal, lead allocation, site visit scheduling, and buyer agreements.', price: 59000, serviceType: 'Services & Booking', categoryId: 6, categoryName: 'Services & Booking', stock: 50, active: true },
    { id: 9, name: 'Gym & Fitness Club Software', description: 'Member attendance, biometric integration, subscription renewal alerts, and trainer schedule.', price: 22000, serviceType: 'Services & Booking', categoryId: 6, categoryName: 'Services & Booking', stock: 50, active: true },
  ];
}
