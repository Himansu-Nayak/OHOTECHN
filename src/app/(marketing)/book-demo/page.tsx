'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { submitContactApi } from '@/api/contact';
import { useToast } from '@/context/ToastContext';

const industriesList = [
  'Healthcare & EMR', 'Education & Campus', 'Retail & POS', 'Financial & NBFC',
  'Logistics & Supply Chain', 'Fitness & Gym', 'Real Estate', 'Manufacturing',
  'Hotel & Hospitality', 'Enterprise Software', 'Other'
];

export default function BookDemoPage() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    productInterest: '',
    preferredDate: '',
    preferredTime: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim() || !formData.email.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const res = await submitContactApi({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: `Demo Request: ${formData.productInterest || formData.industry || 'Live Environment'}`,
        message: `Company: ${formData.company || 'N/A'}\nIndustry: ${formData.industry || 'N/A'}\nPreferred Date: ${formData.preferredDate || 'Flexible'}\nPreferred Time: ${formData.preferredTime || 'Flexible'}`,
        interestedProduct: formData.productInterest || formData.industry || 'Live Product Demo',
        source: 'DEMO_REQUEST',
      });

      if (!res.success) {
        throw new Error(res.message || 'Failed to book demo.');
      }

      setSubmitStatus('success');
      showToast('Live Demo requested successfully!', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        industry: '',
        productInterest: '',
        preferredDate: '',
        preferredTime: '',
      });
    } catch (error: any) {
      console.error(error);
      setSubmitStatus('error');
      showToast(error.message || 'Failed to book demo', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = 'w-full px-4 py-3 rounded-2xl bg-[#161820] border border-white/10 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors';
  const labelClass = 'block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2';

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <main className="max-w-[1536px] w-full mx-auto" id="book-demo-main">
        
        <section className="bg-[#111216] border border-white/10 rounded-[32px] sm:rounded-[44px] p-8 sm:p-14 lg:p-20 shadow-2xl" id="demo-section">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                INTERACTIVE DEMO SESSION
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4 leading-[1.08]">
                Book a Live Product Demo.
              </h1>
              
              <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed">
                Schedule a live walkthrough of our software platforms with a technical specialist, or test drive our 28 live product environments right away.
              </p>

              {/* 28 Live Demos Fast Banner */}
              <div className="mb-8 p-6 rounded-3xl bg-[#161820] text-white border border-white/10 shadow-lg relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                    INSTANT ACCESS (NO WAITING)
                  </span>
                  <h4 className="text-base font-extrabold text-white tracking-tight">
                    Want to test our 28 Live Software Products now?
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Verified staging environments and interactive sandbox modules.
                  </p>
                </div>
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 text-center inline-flex items-center justify-center gap-2"
                >
                  <span>Explore 28 Live Demos</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono font-bold">
                  Demo request received! Our technical team will confirm your meeting schedule shortly.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-8 p-4 rounded-2xl bg-rose-500/10 text-rose-300 border border-rose-500/20 text-xs font-mono font-bold">
                  Something went wrong. Please try again or contact us directly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-name" className={labelClass}>Full Name</label>
                    <input type="text" name="name" id="demo-name" value={formData.name} onChange={handleChange} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="demo-email" className={labelClass}>Work Email</label>
                    <input type="email" name="email" id="demo-email" value={formData.email} onChange={handleChange} className={inputClass} required />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-phone" className={labelClass}>Phone Number</label>
                    <input type="tel" name="phone" id="demo-phone" value={formData.phone} onChange={handleChange} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="demo-company" className={labelClass}>Company Name</label>
                    <input type="text" name="company" id="demo-company" value={formData.company} onChange={handleChange} className={inputClass} required />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-industry" className={labelClass}>Industry Sector</label>
                    <select name="industry" id="demo-industry" value={formData.industry} onChange={handleChange} className={inputClass} required>
                      <option value="" disabled>Select sector</option>
                      {industriesList.map(ind => (
                        <option key={ind} value={ind} className="bg-[#161820] text-white">{ind}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="demo-product" className={labelClass}>Product Interest</label>
                    <input type="text" name="productInterest" id="demo-product" value={formData.productInterest} onChange={handleChange} className={inputClass} placeholder="e.g. Hospital EMR, POS, ERP" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-date" className={labelClass}>Preferred Date</label>
                    <input type="date" name="preferredDate" id="demo-date" value={formData.preferredDate} onChange={handleChange} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="demo-time" className={labelClass}>Preferred Time Slot</label>
                    <input type="time" name="preferredTime" id="demo-time" value={formData.preferredTime} onChange={handleChange} className={inputClass} required />
                  </div>
                </div>

                <button
                  type="submit"
                  id="demo-submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#08090b] font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? 'Booking Demo...' : 'Confirm Demo Session →'}
                </button>
              </form>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 bg-[#161820] border border-white/10 rounded-3xl p-8 sm:p-10 space-y-8">
              <div>
                <h3 className="text-xl font-extrabold text-white mb-2">What to Expect</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our live demo sessions are 1-on-1 technical walkthroughs customized to your sector.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Interactive walkthrough of core system workflows and modules</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Q&amp;A on database migration, API integration, and security compliance</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Demonstration of live admin controls and multi-branch dashboards</span>
                </div>
              </div>
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}
