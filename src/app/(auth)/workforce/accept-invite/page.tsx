'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { acceptWorkforceInviteApi } from '@/api/workforce';

function AcceptInviteContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialToken = searchParams.get('token') || '';

  const [token, setToken] = React.useState(initialToken);
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [activatedEmail, setActivatedEmail] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!token.trim()) {
      setError('Invitation token is required.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const profile = await acceptWorkforceInviteApi({
        token: token.trim(),
        password,
        phone: phone.trim() || undefined,
      });
      setActivatedEmail(profile.email);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to activate account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#111111] text-[#F8F6F2] flex items-center justify-center px-4 py-16">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1B1B1B] p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-xl bg-[#FF9B36]/15 border border-[#FF9B36]/40 flex items-center justify-center text-[#FF9B36]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#FF9B36] font-semibold">OHO TECH Workforce</p>
            <h1 className="text-xl font-bold text-white">Activate Employee Account</h1>
          </div>
        </div>

        {activatedEmail ? (
          <div className="space-y-5">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-emerald-300">Account Activated</p>
                <p className="text-sm text-[#C5BDB2] mt-1">
                  Your employee workspace for <span className="text-white font-medium">{activatedEmail}</span> is now active.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => router.push('/login?redirect=/employee')}
              className="w-full rounded-xl bg-[#FF9B36] hover:bg-[#f08b24] text-[#111111] font-semibold py-3 transition-colors"
            >
              Sign In to Employee Workspace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="invite-token" className="block text-xs font-semibold uppercase tracking-wider text-[#C5BDB2] mb-1.5">
                Invitation Token
              </label>
              <input
                id="invite-token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste invitation token"
                className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF9B36] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="invite-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#C5BDB2] mb-1.5">
                Phone Number (Optional)
              </label>
              <input
                id="invite-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF9B36] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="invite-password" className="block text-xs font-semibold uppercase tracking-wider text-[#C5BDB2] mb-1.5">
                Set Password (min 8 chars)
              </label>
              <input
                id="invite-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create strong password"
                className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF9B36] focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="invite-confirm" className="block text-xs font-semibold uppercase tracking-wider text-[#C5BDB2] mb-1.5">
                Confirm Password
              </label>
              <input
                id="invite-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF9B36] focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#FF9B36] hover:bg-[#f08b24] disabled:opacity-60 text-[#111111] font-semibold py-3 flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
              <span>{submitting ? 'Activating...' : 'Activate Workspace'}</span>
            </button>

            <p className="text-center text-xs text-[#C5BDB2] pt-2">
              Already activated?{' '}
              <Link href="/login?redirect=/employee" className="text-[#FF9B36] underline hover:text-[#f08b24]">
                Sign in here
              </Link>
            </p>
          </form>
        )}
      </section>
    </main>
  );
}

export default function AcceptWorkforceInvitePage() {
  return (
    <React.Suspense
      fallback={
        <main className="min-h-screen bg-[#111111] text-white flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-[#FF9B36]" />
        </main>
      }
    >
      <AcceptInviteContent />
    </React.Suspense>
  );
}
