'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MessageSquare,
  X,
  Send,
  HelpCircle,
  FileQuestion,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { createCustomerTicketApi, createPublicTicketApi } from '@/api/support';

export function SupportChatWidget() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'quick' | 'ticket'>('quick');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [department, setDepartment] = useState<'TECHNICAL' | 'BILLING' | 'SALES' | 'LICENSING'>('TECHNICAL');
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'>('MEDIUM');
  const [submitting, setSubmitting] = useState(false);
  const [successCode, setSuccessCode] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // If user is already on the dedicated support desk page, omit floating launcher to avoid covering tickets
  if (pathname === '/support' || pathname?.startsWith('/support/')) {
    return null;
  }

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !subject.trim()) return;
    if (!user && !clientEmail.trim()) {
      setErrorMessage('Please provide an email so our team can follow up.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      if (user) {
        const res = await createCustomerTicketApi({
          subject: subject.trim(),
          description: description.trim(),
          department,
          priority,
        });
        if (res.success && res.data) {
          setSuccessCode(res.data.ticketCode);
        } else {
          setErrorMessage(res.message || 'Failed to submit ticket');
        }
      } else {
        const res = await createPublicTicketApi({
          subject: subject.trim(),
          description: description.trim(),
          clientEmail: clientEmail.trim(),
          clientName: 'Website Visitor',
          department,
          priority,
        });
        if (res.success && res.data) {
          setSuccessCode(res.data.ticketCode);
        } else {
          setErrorMessage(res.message || 'Failed to submit ticket');
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error submitting inquiry.';
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessCode(null);
    setSubject('');
    setDescription('');
    setErrorMessage(null);
    setMode('quick');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-45 font-sans pointer-events-auto">
      {!isOpen && (
          <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#111111] text-[#F8F6F2] border border-[#33302C] shadow-2xl hover:border-[#FF9B36]/60 hover:bg-[#181818] transition-all duration-300 group cursor-pointer"
          aria-label="Support Desk — Open OHO TECH Support Assistance"
          aria-expanded={false}
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#D97719] to-[#FF9B36] flex items-center justify-center text-[#0B0B0B] shadow-inner shrink-0">
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <span className="text-xs sm:text-sm font-semibold pr-1 text-[#C5BDB2] group-hover:text-[#F8F6F2] transition-colors whitespace-nowrap">
            Support Desk
          </span>
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#28B879] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28B879]"></span>
          </span>
        </button>
      )}

      {isOpen && (
        <div 
          role="dialog"
          aria-label="OHO TECH Support Desk"
          aria-modal="true"
          className="w-[calc(100vw-32px)] sm:w-[400px] max-w-[400px] h-[520px] max-h-[85vh] bg-[#111111]/95 backdrop-blur-xl border border-[#33302C] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          <div className="p-4 bg-gradient-to-r from-[#181818] to-[#111111] border-b border-[#292724] flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#D97719] to-[#FF9B36] flex items-center justify-center text-[#0B0B0B] shadow-lg shadow-[#FF9B36]/20 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#F8F6F2] flex items-center gap-2 truncate">
                  OHO TECH Support
                </h3>
                <p className="text-[11px] text-[#918A80] flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28B879] shrink-0"></span>
                  SLA Support &amp; AI Advisory
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl hover:bg-[#242424] text-[#918A80] hover:text-[#F8F6F2] transition-colors shrink-0 cursor-pointer"
              aria-label="Close support desk widget"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {successCode ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#28B879]/15 border border-[#28B879]/35 text-[#28B879] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#F8F6F2]">Ticket Logged</h4>
                  <p className="text-xs text-[#918A80] mt-1">
                    Your reference tracking code is:
                  </p>
                  <div className="mt-2 py-1.5 px-3 bg-[#181818] border border-[#33302C] rounded-xl font-mono text-sm font-bold text-[#FF9B36]">
                    {successCode}
                  </div>
                </div>
                <p className="text-[11px] text-[#918A80]">
                  Our engineering team will review your query within guaranteed SLA response windows.
                </p>
                <div className="flex gap-2 w-full pt-2">
                  <Link
                    href={"/support?code=" + encodeURIComponent(successCode)}
                    onClick={() => setIsOpen(false)}
                    className="flex-1 py-2 px-3 bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-semibold rounded-xl text-center transition-colors"
                  >
                    View in Portal
                  </Link>
                  <button
                    onClick={handleReset}
                    className="py-2 px-3 bg-[#181818] hover:bg-[#242424] text-[#C5BDB2] font-semibold rounded-xl border border-[#33302C] transition-colors cursor-pointer"
                  >
                    New Query
                  </button>
                </div>
              </div>
            ) : mode === 'quick' ? (
              <div className="space-y-4">
                <div className="p-3.5 bg-[#181818] border border-[#292724] rounded-2xl space-y-2">
                  <span className="text-[10px] font-bold text-[#FF9B36] uppercase tracking-wider">
                    Instant Enterprise Help
                  </span>
                  <p className="text-[#C5BDB2] leading-relaxed">
                    Have questions about our turnkey ERP/EMR platforms, API license activations, or dedicated engineering retainers?
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => setMode('ticket')}
                    className="w-full p-3 rounded-2xl bg-gradient-to-r from-[#FF9B36]/10 to-[#D97719]/10 border border-[#FF9B36]/25 hover:border-[#FF9B36]/50 text-left flex items-center justify-between group transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileQuestion className="w-4 h-4 text-[#FF9B36] shrink-0" />
                      <div>
                        <div className="font-semibold text-[#F8F6F2] group-hover:text-[#FF9B36] transition-colors">
                          Log a Technical Ticket
                        </div>
                        <div className="text-[11px] text-[#918A80]">
                          Guaranteed SLA response from lead architect
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#918A80] group-hover:text-[#FF9B36] group-hover:translate-x-1 transition-all shrink-0" />
                  </button>

                  <Link
                    href="/support"
                    onClick={() => setIsOpen(false)}
                    className="w-full p-3 rounded-2xl bg-[#181818] border border-[#33302C] hover:border-[#FF9B36]/40 text-left flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-[#65A8E8] shrink-0" />
                      <div>
                        <div className="font-semibold text-[#F8F6F2] group-hover:text-[#65A8E8] transition-colors">
                          Support Operations Portal
                        </div>
                        <div className="text-[11px] text-[#918A80]">
                          Track existing tickets, SLAs &amp; replies
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#918A80] group-hover:text-[#65A8E8] group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>

                  <Link
                    href="/ai"
                    onClick={() => setIsOpen(false)}
                    className="w-full p-3 rounded-2xl bg-[#181818] border border-[#33302C] hover:border-[#FF9B36]/40 text-left flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#FF9B36] shrink-0" />
                      <div>
                        <div className="font-semibold text-[#F8F6F2] group-hover:text-[#FF9B36] transition-colors">
                          AI Intelligence Hub
                        </div>
                        <div className="text-[11px] text-[#918A80]">
                          Interactive architecture copilot &amp; document OCR
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#918A80] group-hover:text-[#FF9B36] group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                </div>

                <div className="p-3 bg-[#181818] border border-[#292724] rounded-2xl flex items-center gap-2.5 text-[#C5BDB2] text-[11px]">
                  <Clock className="w-4 h-4 text-[#FF9B36] shrink-0" />
                  <span>
                    Average SLA First Response: <strong>&lt; 2.4 Hours</strong> (Technical Ops Desk)
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#F8F6F2] text-xs">Submit Direct Inquiry</span>
                  <button
                    type="button"
                    onClick={() => setMode('quick')}
                    className="text-[11px] text-[#FF9B36] hover:underline cursor-pointer"
                  >
                    Back
                  </button>
                </div>

                {errorMessage && (
                  <div className="p-2.5 bg-[#EF5B5B]/10 border border-[#EF5B5B]/30 rounded-xl text-[#EF5B5B] text-[11px] flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {!user && (
                  <div>
                    <label className="block text-[11px] text-[#918A80] mb-1">Your Email</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="client@organization.com"
                      required
                      className="w-full px-3 py-2 bg-[#0B0B0B] border border-[#33302C] rounded-xl text-[#F8F6F2] placeholder-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors text-xs"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[11px] text-[#918A80] mb-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. ERP database migration query"
                    required
                    className="w-full px-3 py-2 bg-[#0B0B0B] border border-[#33302C] rounded-xl text-[#F8F6F2] placeholder-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#918A80] mb-1">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#0B0B0B] border border-[#33302C] rounded-xl text-[#F8F6F2] focus:outline-none focus:border-[#FF9B36] text-xs"
                    >
                      <option value="TECHNICAL">Technical Ops</option>
                      <option value="LICENSING">Licensing &amp; IP</option>
                      <option value="BILLING">Billing &amp; Tax</option>
                      <option value="SALES">Enterprise Sales</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#918A80] mb-1">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#0B0B0B] border border-[#33302C] rounded-xl text-[#F8F6F2] focus:outline-none focus:border-[#FF9B36] text-xs"
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High (Urgent)</option>
                      <option value="URGENT">Critical Outage</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-[#918A80] mb-1">Message Description</label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your requirement, issue or platform questions..."
                    required
                    className="w-full px-3 py-2 bg-[#0B0B0B] border border-[#33302C] rounded-xl text-[#F8F6F2] placeholder-[#68635D] focus:outline-none focus:border-[#FF9B36] transition-colors resize-none text-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#FF9B36]/20 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Dispatch Support Ticket'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
