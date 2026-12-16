'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Users,
  AlertCircle,
} from 'lucide-react';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';
import { submitContactApi } from '@/api/contact';
import { useToast } from '@/context/ToastContext';
import { siteConfig } from '@/config/site';

const FEATURE_MODULES = [
  'Activity Intelligence (Work-Session Timelines)',
  'Application & Website Category Insights',
  'Managed-Device Inventory & File Event Metadata',
  'Structured Operational Exports (CSV / JSON / PDF)',
  'Email & In-App Policy Alerts',
  'Policy-Scoped Authorized Snapshots (Disclosed)',
];

const DEPLOYMENT_OPTIONS = [
  'Dedicated Private Cloud (VPC)',
  'On-Premise Enterprise Server (Docker / Kubernetes)',
  'Managed OHO Cloud Tenant',
];

const SUPPORT_TIERS = [
  'Standard Business SLA (Mon–Sat IST)',
  'Priority Enterprise SLA + Onboarding Architect',
  'Custom MSA / Dedicated Support Desk',
];

export default function TrackoraEnterpriseQuotePage() {
  const { showToast } = useToast();

  const [companyName, setCompanyName] = React.useState('');
  const [contactPerson, setContactPerson] = React.useState('');
  const [businessEmail, setBusinessEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [userCount, setUserCount] = React.useState('1000');
  const [deviceCount, setDeviceCount] = React.useState('1000');
  const [selectedModules, setSelectedModules] = React.useState<string[]>([
    FEATURE_MODULES[0],
    FEATURE_MODULES[1],
    FEATURE_MODULES[2],
    FEATURE_MODULES[3],
  ]);
  const [deploymentPreference, setDeploymentPreference] = React.useState(DEPLOYMENT_OPTIONS[0]);
  const [locationsCount, setLocationsCount] = React.useState('1');
  const [supportTier, setSupportTier] = React.useState(SUPPORT_TIERS[1]);
  const [onboardingDate, setOnboardingDate] = React.useState('');
  const [additionalNotes, setAdditionalNotes] = React.useState('');

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    if (!companyName.trim() || !contactPerson.trim() || !businessEmail.trim() || !phone.trim()) {
      const msg = 'Please complete Company Name, Contact Person, Official Business Email, and Phone Number.';
      setErrorMsg(msg);
      showToast(msg, 'error');
      return;
    }

    if (selectedModules.length === 0) {
      const msg = 'Please select at least one TRACKORA feature module.';
      setErrorMsg(msg);
      showToast(msg, 'error');
      return;
    }

    const enquiryRef = `TRK-Q-${Date.now().toString(36).toUpperCase()}`;
    const compiledMessage = [
      `Enquiry Reference: ${enquiryRef}`,
      `Package: TRACKORA — 1,000-User Enterprise Package (Owner Commercial Review Required)`,
      `Company: ${companyName.trim()}`,
      `User Capacity: ${userCount} users`,
      `Managed Devices: ${deviceCount} devices`,
      `Locations: ${locationsCount}`,
      `Deployment Preference: ${deploymentPreference}`,
      `Support SLA: ${supportTier}`,
      `Expected Onboarding Date: ${onboardingDate || 'To be confirmed'}`,
      `Requested Modules:\n- ${selectedModules.join('\n- ')}`,
      additionalNotes.trim() ? `Additional Requirements:\n${additionalNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    setIsSubmitting(true);
    try {
      const res = await submitContactApi({
        name: contactPerson.trim(),
        email: businessEmail.trim(),
        phone: phone.trim(),
        company: companyName.trim(),
        subject: `[${enquiryRef}] TRACKORA Enterprise Quote (${userCount} Users) — ${companyName.trim()}`,
        message: compiledMessage,
        serviceType: 'TRACKORA — 1,000-User Enterprise Package',
        interestedProduct: 'TRACKORA',
        formType: 'TRACKORA Enterprise Quotation Request',
        source: 'QUOTE_REQUEST',
      });

      if (!res.success) {
        throw new Error(res.message || 'Unable to submit quotation request.');
      }

      setSubmittedRef(enquiryRef);
      showToast(`Quotation request ${enquiryRef} submitted for owner commercial review.`, 'success');
    } catch (err: any) {
      const msg = err?.message || 'Submission failed. Please verify connection and try again.';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-2xl bg-[#0B0B0B] border border-[#33302C] text-xs font-medium text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors';
  const labelClass = 'block text-[11px] font-mono font-bold text-[#C5BDB2] uppercase tracking-wider mb-1.5';

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-24 pt-28 sm:pt-36 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <main className="max-w-5xl mx-auto space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/products/trackora"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FF9B36] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to TRACKORA Overview</span>
          </Link>
          <TrackoraLogo variant="compact" theme="dark" size="sm" showOwnership />
        </div>

        <section className="rounded-[32px] bg-[#181818] border border-[#33302C] p-6 sm:p-10 lg:p-12 shadow-2xl space-y-8">
          <div className="border-b border-[#33302C] pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-[11px] font-bold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" />
              <span>TRACKORA — 1,000-USER ENTERPRISE PACKAGE</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight">
              Request Enterprise Quotation
            </h1>
            <p className="text-xs sm:text-sm text-[#C5BDB2] max-w-3xl leading-relaxed">
              Submit your organization capacity, deployment preference, and module scope. Commercial pricing, 18% GST terms, license duration, and SLA terms are formally prepared and approved by {siteConfig.legalName}.
            </p>
          </div>

          {submittedRef ? (
            <div className="rounded-3xl bg-[#111111] border border-[#28B879]/40 p-8 space-y-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#28B879] shrink-0" />
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-[#28B879]">
                    Quotation Request Recorded
                  </div>
                  <h2 className="text-2xl font-black text-[#F8F6F2]">
                    Reference: {submittedRef}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-[#181818] p-5 rounded-2xl border border-[#292724]">
                <div><span className="text-[#918A80]">Organization:</span> <strong className="text-[#F8F6F2]">{companyName}</strong></div>
                <div><span className="text-[#918A80]">User Capacity:</span> <strong className="text-[#F8F6F2]">{userCount} Users / {deviceCount} Devices</strong></div>
                <div><span className="text-[#918A80]">Deployment:</span> <strong className="text-[#F8F6F2]">{deploymentPreference}</strong></div>
                <div><span className="text-[#918A80]">Commercial Review:</span> <strong className="text-[#FF9B36]">Pending Owner Approval</strong></div>
                <div><span className="text-[#918A80]">Follow-Up Status:</span> <strong className="text-[#65A8E8]">Queued in Admin CRM</strong></div>
                <div><span className="text-[#918A80]">Requested Modules:</span> <strong className="text-[#F8F6F2]">{selectedModules.length} Selected</strong></div>
              </div>

              <p className="text-xs text-[#C5BDB2] leading-relaxed">
                This request does not activate billing or auto-approve a subscription. Our leadership team will prepare your official commercial quotation and contact <strong className="text-[#F8F6F2]">{businessEmail}</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/products/trackora"
                  className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider"
                >
                  Return to TRACKORA
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-6 py-3 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="p-4 rounded-2xl bg-[#EF5B5B]/10 border border-[#EF5B5B]/30 text-[#EF5B5B] text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="quote-company" className={labelClass}>Company Name *</label>
                  <input id="quote-company" type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Organization Pvt. Ltd." className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-person" className={labelClass}>Contact Person *</label>
                  <input id="quote-person" type="text" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="Full Name" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="quote-email" className={labelClass}>Official Business Email *</label>
                  <input id="quote-email" type="email" required value={businessEmail} onChange={(e) => setBusinessEmail(e.target.value)} placeholder="it-ops@company.com" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-phone" className={labelClass}>Phone Number *</label>
                  <input id="quote-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="quote-users" className={labelClass}>Number of Users *</label>
                  <input id="quote-users" type="number" min={1} required value={userCount} onChange={(e) => setUserCount(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-devices" className={labelClass}>Managed Devices *</label>
                  <input id="quote-devices" type="number" min={1} required value={deviceCount} onChange={(e) => setDeviceCount(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-locations" className={labelClass}>Number of Locations</label>
                  <input id="quote-locations" type="number" min={1} value={locationsCount} onChange={(e) => setLocationsCount(e.target.value)} className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="quote-deploy" className={labelClass}>Deployment Preference</label>
                  <select id="quote-deploy" value={deploymentPreference} onChange={(e) => setDeploymentPreference(e.target.value)} className={inputClass}>
                    {DEPLOYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#181818] text-[#F8F6F2]">{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-support" className={labelClass}>Support Requirements</label>
                  <select id="quote-support" value={supportTier} onChange={(e) => setSupportTier(e.target.value)} className={inputClass}>
                    {SUPPORT_TIERS.map((tier) => (
                      <option key={tier} value={tier} className="bg-[#181818] text-[#F8F6F2]">{tier}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-date" className={labelClass}>Expected Onboarding Date</label>
                  <input id="quote-date" type="date" value={onboardingDate} onChange={(e) => setOnboardingDate(e.target.value)} className={inputClass} />
                </div>
              </div>

              <div>
                <div className={labelClass}>Required Feature Modules</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {FEATURE_MODULES.map((mod) => {
                    const checked = selectedModules.includes(mod);
                    return (
                      <label
                        key={mod}
                        className={`p-3 rounded-2xl border text-xs flex items-center gap-3 cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#FF9B36]/10 border-[#FF9B36]/50 text-[#F8F6F2]'
                            : 'bg-[#0B0B0B] border-[#33302C] text-[#918A80]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleModule(mod)}
                          className="accent-[#FF9B36]"
                        />
                        <span>{mod}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="quote-notes" className={labelClass}>Additional Requirements</label>
                <textarea
                  id="quote-notes"
                  rows={4}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Specify SSO/SAML, retention rules, compliance standards, or custom integration needs..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724] flex items-start gap-3 text-xs text-[#C5BDB2]">
                <ShieldCheck className="w-4 h-4 text-[#28B879] shrink-0 mt-0.5" />
                <span>
                  Commercial quotations are prepared individually by <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong>. Submitting this form creates an official enquiry record for admin review and never initiates automatic billing.
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <span>{isSubmitting ? 'Submitting Enterprise Quotation Request...' : 'Submit 1,000-User Quotation Request'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
