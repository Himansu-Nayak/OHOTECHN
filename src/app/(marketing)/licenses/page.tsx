'use client';

import * as React from 'react';
import Link from 'next/link';
import { Key, Laptop, Plus, X, Trash2, ShieldCheck, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { getMyLicensesApi, activateDeviceApi, deactivateDeviceApi, getLicenseDevicesApi } from '@/api/licenses';
import { License, DeviceActivation } from '@/api/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';

export default function LicensesPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [licenses, setLicenses] = React.useState<License[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  // Device modal state
  const [selectedLicense, setSelectedLicense] = React.useState<License | null>(null);
  const [devices, setDevices] = React.useState<DeviceActivation[]>([]);
  const [loadingDevices, setLoadingDevices] = React.useState<boolean>(false);

  // Activate device form state
  const [showActivateForm, setShowActivateForm] = React.useState<boolean>(false);
  const [deviceIdentifier, setDeviceIdentifier] = React.useState<string>('');
  const [deviceName, setDeviceName] = React.useState<string>('');
  const [operatingSystem, setOperatingSystem] = React.useState<string>('Windows 11');

  const fetchLicenses = React.useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await getMyLicensesApi();
      if (res.success && res.data) {
        setLicenses(res.data);
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to load licenses', 'error');
    } finally {
      setLoading(false);
    }
  }, [user, showToast]);

  React.useEffect(() => {
    fetchLicenses();
  }, [fetchLicenses]);

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    showToast('License key copied to clipboard', 'info');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenDevices = async (license: License) => {
    setSelectedLicense(license);
    setLoadingDevices(true);
    try {
      const res = await getLicenseDevicesApi(license.licenseKey);
      if (res.success && res.data) {
        setDevices(res.data);
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to load registered devices', 'error');
    } finally {
      setLoadingDevices(false);
    }
  };

  const handleActivateDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLicense || !deviceIdentifier) return;
    try {
      const res = await activateDeviceApi(selectedLicense.licenseKey, {
        deviceIdentifier,
        deviceName: deviceName || 'Personal PC',
        operatingSystem,
      });
      if (res.success) {
        showToast('Device activated successfully', 'success');
        setDeviceIdentifier('');
        setDeviceName('');
        setShowActivateForm(false);
        handleOpenDevices(selectedLicense);
        fetchLicenses();
      }
    } catch (err: any) {
      showToast(err.message || 'Device activation failed', 'error');
    }
  };

  const handleDeactivateDevice = async (deviceIdent: string) => {
    if (!selectedLicense) return;
    try {
      const res = await deactivateDeviceApi(selectedLicense.licenseKey, deviceIdent);
      if (res.success) {
        showToast('Device deactivated successfully', 'success');
        handleOpenDevices(selectedLicense);
        fetchLicenses();
      }
    } catch (err: any) {
      showToast(err.message || 'Device deactivation failed', 'error');
    }
  };

  if (!user) {
    return (
      <div className="bg-[#0B0B0B] min-h-screen pb-16 pt-28 sm:pt-36 px-4">
        <div className="max-w-md mx-auto bg-[#181818] border border-[#33302C] rounded-[28px] sm:rounded-[32px] p-5 sm:p-8 text-center shadow-2xl">
          <Key className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-white mb-2">Sign In Required</h1>
          <p className="text-xs text-slate-400 mb-6">Please sign in to view your software licenses.</p>
          <Link href="/login" className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider inline-block transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8">
      <main className="max-w-5xl w-full mx-auto" id="licenses-main">
        
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            CRYPTOGRAPHIC LICENSE KEYS
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Software Licenses &amp; Device Activations
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Manage your unique software keys (`OHO-XXXX-XXXX-XXXX-XXXX`) and device activation limits.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((idx) => (
              <div key={idx} className="bg-[#181818] border border-[#33302C] rounded-[32px] p-6 animate-pulse space-y-3">
                <div className="h-6 bg-white/5 rounded-lg w-1/3" />
                <div className="h-4 bg-white/5 rounded-lg w-1/2" />
              </div>
            ))}
          </div>
        ) : licenses.length === 0 ? (
          <div className="bg-[#181818] border border-[#33302C] rounded-[32px] p-12 text-center my-6 shadow-2xl">
            <Key className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h2 className="text-xl font-extrabold text-white mb-2">No Active Licenses Found</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
              You do not have any active software license keys. Purchase a product or start a free trial.
            </p>
            <Link href="/products" className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors inline-block">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {licenses.map((license) => {
              const seatPercent = Math.min(100, Math.round(((license.activationCount || 0) / (license.activationLimit || 1)) * 100));
              const isSeatsFull = (license.activationCount || 0) >= (license.activationLimit || 1);

              return (
                <div
                  key={license.id}
                  className="bg-[#181818] border border-[#33302C] rounded-[24px] sm:rounded-[32px] p-5 sm:p-7 shadow-2xl space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#33302C] gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                        {license.product?.name || 'Enterprise Software Platform'}
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 mt-1.5 flex-wrap sm:flex-nowrap">
                        <span className="text-sm sm:text-base md:text-lg font-black font-mono text-white tracking-wider break-all bg-[#0B0B0B] px-3 py-1 rounded-xl border border-[#33302C]">
                          {license.licenseKey}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyKey(license.licenseKey)}
                          className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-[#33302C]"
                          title="Copy Key"
                          aria-label="Copy license key"
                        >
                          {copiedKey === license.licenseKey ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-0 border-[#33302C]">
                      <StatusBadge status={license.status} showDot size="sm" />

                      <button
                        type="button"
                        onClick={() => handleOpenDevices(license)}
                        className="min-h-[44px] py-2.5 px-4 rounded-full bg-white/10 hover:bg-white/15 text-white border border-[#33302C] font-mono font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs hover:-translate-y-0.5"
                      >
                        <Laptop className="w-3.5 h-3.5" />
                        <span>Registered Devices ({license.activationCount}/{license.activationLimit})</span>
                      </button>
                    </div>
                  </div>

                  {/* Seat-Usage Progress Bar */}
                  <div className="p-3.5 rounded-2xl bg-[#111111] border border-[#33302C] space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between items-center text-[11px] text-slate-400">
                      <span className="font-bold flex items-center gap-1.5 text-slate-300">
                        <Laptop className="w-3.5 h-3.5 text-slate-400" />
                        Device Seat Allocation
                      </span>
                      <span className={cn("font-bold", isSeatsFull ? "text-rose-400" : "text-emerald-400")}>
                        {license.activationCount} of {license.activationLimit} Seats Used ({seatPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full transition-all duration-500 rounded-full",
                          isSeatsFull
                            ? "bg-rose-500"
                            : seatPercent >= 80
                            ? "bg-amber-400"
                            : "bg-emerald-500"
                        )}
                        style={{ width: `${Math.max(6, seatPercent)}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-slate-400">
                    <div>
                      <span className="font-bold text-slate-400 uppercase block text-[10px]">Issued Date</span>
                      {license.issuedAt ? new Date(license.issuedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                    </div>
                    <div>
                      <span className="font-bold text-slate-400 uppercase block text-[10px]">Expiration</span>
                      {license.expiresAt ? new Date(license.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Lifetime Perpetual'}
                    </div>
                    <div>
                      <span className="font-bold text-slate-400 uppercase block text-[10px]">Licensing Tier</span>
                      {license.productPlan?.name || 'Perpetual Commercial'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* Devices Modal */}
      {selectedLicense && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-[#33302C] rounded-[32px] p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#33302C]">
              <div>
                <h3 className="text-lg font-black text-white">Registered Devices</h3>
                <p className="text-xs text-slate-400 font-mono">{selectedLicense.licenseKey}</p>
              </div>
              <button onClick={() => setSelectedLicense(null)} className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 max-h-60 overflow-y-auto">
              {loadingDevices ? (
                <div className="text-center py-4 text-xs font-mono text-slate-400">Loading devices...</div>
              ) : devices.length === 0 ? (
                <div className="text-center py-4 text-xs text-slate-400 font-medium">No devices registered for this license key yet.</div>
              ) : (
                devices.map((dev) => (
                  <div key={dev.id} className="p-3.5 rounded-2xl bg-[#111111] border border-[#33302C] flex items-center justify-between text-xs font-mono">
                    <div>
                      <div className="font-bold text-white">{dev.deviceName || 'PC Device'} ({dev.operatingSystem})</div>
                      <div className="text-[10px] text-slate-400">ID: {dev.deviceIdentifier}</div>
                    </div>
                    {dev.active ? (
                      <button
                        onClick={() => handleDeactivateDevice(dev.deviceIdentifier)}
                        className="py-1 px-3 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-[10px] border border-rose-500/20 transition-colors"
                      >
                        Deactivate
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-bold">Inactive</span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Activate New Device Form */}
            {showActivateForm ? (
              <form onSubmit={handleActivateDevice} className="pt-4 border-t border-[#33302C] space-y-3">
                <div className="text-xs font-bold text-white">Register New Device</div>
                <input
                  type="text"
                  placeholder="Device Hardware Identifier (UUID/MAC)"
                  value={deviceIdentifier}
                  onChange={(e) => setDeviceIdentifier(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#33302C] text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Device Name (e.g. Workstation PC)"
                  value={deviceName}
                  onChange={(e) => setDeviceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#33302C] text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setShowActivateForm(false)} className="px-4 py-2 rounded-full border border-[#33302C] hover:bg-white/5 text-slate-300 text-xs font-bold">Cancel</button>
                  <button type="submit" className="px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold">Confirm Activation</button>
                </div>
              </form>
            ) : (
              <div className="pt-4 border-t border-[#33302C] text-right">
                <button
                  onClick={() => setShowActivateForm(true)}
                  disabled={selectedLicense.activationCount >= selectedLicense.activationLimit}
                  className="py-2.5 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs transition-colors flex items-center gap-1.5 ml-auto cursor-pointer disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Activate New Device
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
