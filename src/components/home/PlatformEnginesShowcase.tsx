'use client';

import * as React from 'react';
import Link from 'next/link';
import { 
  Package, 
  Cpu, 
  Smartphone, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Activity,
  Server,
  Database,
  ShieldCheck,
  Zap,
  Terminal,
  Workflow,
  Radio,
  Lock,
  GitBranch
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { softwareDemos } from '@/config/demos';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface EngineSpec {
  id: string;
  number: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  ctaText: string;
  ctaHref: string;
  accentColor: string;
  telemetry: {
    label: string;
    value: string;
    sub: string;
  }[];
  architectureNodes: {
    layer: string;
    tech: string;
    role: string;
  }[];
  specSnippet: {
    fileName: string;
    code: string;
  };
}

const ENGINES_SPEC: EngineSpec[] = [
  {
    id: 'engine-1',
    number: '01',
    badge: 'TURNKEY COMMERCIAL SYSTEMS',
    title: 'COMMERCIAL SOFTWARE PRODUCTS',
    tagline: `${softwareDemos.length}+ pre-architected enterprise platforms ready for instant deployment.`,
    description: 'Battle-tested, enterprise-grade software platforms across Healthcare EMR, Campus ERP, Retail POS, and Digital Commerce. Single-tenant isolated schemas with zero build latency.',
    highlights: [
      'Instant private VPC or On-Premise bare-metal installation',
      'Perpetual license or subscription with full sovereign data control',
      'Cryptographically bound licensing keys preventing unauthorized execution',
      'Full source-code escrow and customization access available'
    ],
    ctaText: 'EXPLORE PRODUCT CATALOG',
    ctaHref: '/products',
    accentColor: '#10b981', // Emerald
    telemetry: [
      { label: 'CATALOG DEPTH', value: `${softwareDemos.length} Systems`, sub: '100% Turnkey Ready' },
      { label: 'DEPLOYMENT TIME', value: '< 2 Hours', sub: 'Automated Helm / Docker' },
      { label: 'TENANCY ISOLATION', value: 'Single-Tenant', sub: 'Zero Cross-Data Leakage' },
      { label: 'LICENSE ENGINE', value: 'Hardware Bound', sub: 'RSA-4096 Signatures' }
    ],
    architectureNodes: [
      { layer: 'PRESENTATION TIER', tech: 'Next.js 16 • React 19 • Tailwind CSS v4', role: 'Server Components with zero layout shift' },
      { layer: 'CORE GATEWAY', tech: 'Java 21 • Spring Boot 4 • Virtual Threads', role: 'High-throughput non-blocking reactive API' },
      { layer: 'PERSISTENCE', tech: 'PostgreSQL 17 ACID • Sharded Schemas', role: 'Multi-datacenter replication & automated backup' }
    ],
    specSnippet: {
      fileName: 'SystemDeploymentConfig.yaml',
      code: `apiVersion: oho.tech/v1alpha1
kind: EnterpriseDeployment
metadata:
  name: enterprise-workforce-pos
spec:
  tenancy: DedicatedSingleTenant
  runtime: Java21VirtualThreads
  isolation: SchemaPartitioned
  sla:
    uptimeGuarantee: 99.99%
    failoverSeconds: 12`
    }
  },
  {
    id: 'engine-2',
    number: '02',
    badge: 'MISSION-CRITICAL ARCHITECTURE',
    title: 'BESPOKE ENTERPRISE SYSTEMS',
    tagline: 'Custom high-throughput microservices engineered for high-concurrency operations.',
    description: 'When off-the-shelf software fails your company workflows, our senior architects design and engineer bespoke enterprise systems with 100% intellectual property sovereignty.',
    highlights: [
      '100% intellectual property & code ownership transfer',
      'High-concurrency Java 21 / Spring Boot 4 reactive pipelines',
      'Sub-10ms p99 latency SLAs under high transaction loads',
      'Direct founder oversight and principal architect delivery'
    ],
    ctaText: 'COMMISSION ARCHITECTURE',
    ctaHref: '/services/custom-software-development',
    accentColor: '#38bdf8', // Sky
    telemetry: [
      { label: 'VIRTUAL THREADS', value: '50,000+ Req/s', sub: 'Project Loom Non-Blocking' },
      { label: 'p99 LATENCY', value: '8.4 ms', sub: 'Internal Microservice Bus' },
      { label: 'CODE SOVEREIGNTY', value: '100% IP Transfer', sub: 'Zero Vendor Lock-in' },
      { label: 'SECURITY COMPLIANCE', value: 'SOC 2 & ISO 27001', sub: 'Hardened Vault Enclaves' }
    ],
    architectureNodes: [
      { layer: 'API GATEWAY', tech: 'Spring Cloud Gateway • Envoy Proxy', role: 'mTLS Zero-Trust mesh routing' },
      { layer: 'EVENT FABRIC', tech: 'Apache Kafka • Redis Streams', role: 'Sub-millisecond pub/sub distributed broker' },
      { layer: 'DATA CLUSTER', tech: 'PostgreSQL 17 • Citus Distributed Tables', role: 'Real-time analytical and transactional OLTP' }
    ],
    specSnippet: {
      fileName: 'MicroserviceOrchestrator.java',
      code: `@Service
public class TransactionPipelineService {
    @Transactional(isolation = Isolation.SERIALIZABLE)
    public ExecutionResult dispatch(OrderCommand cmd) {
        // High-throughput virtual thread dispatch
        return virtualThreadExecutor.submit(() -> 
            ledgerEngine.commitSovereignTransaction(cmd)
        ).join();
    }
}`
    }
  },
  {
    id: 'engine-3',
    number: '03',
    badge: 'NATIVE PLATFORM ENGINEERING',
    title: 'CLOUD & MOBILE ECOSYSTEMS',
    tagline: 'High-performance cross-platform iOS, Android, and Kubernetes infrastructure.',
    description: 'Engineered for seamless user interactions and global distribution. From fluid 120fps native mobile applications to automated zero-downtime Kubernetes deployments.',
    highlights: [
      'Native iOS & Android mobile application architectures',
      'Sub-100ms UI interaction responsiveness and offline caching',
      'Automated App Store & Google Play continuous delivery pipelines',
      'Kubernetes multi-region failover with 99.999% SLA monitoring'
    ],
    ctaText: 'VIEW MOBILE ENGINEERING',
    ctaHref: '/services/mobile-app-development',
    accentColor: '#a855f7', // Purple/Violet
    telemetry: [
      { label: 'FRAME TIMING', value: '120 FPS Native', sub: 'Zero Frame Drops' },
      { label: 'OFFLINE CACHING', value: 'SQLite / Realm', sub: 'Local-First Resilient Sync' },
      { label: 'DEPLOY PIPELINE', value: 'GitOps Blue/Green', sub: 'Zero-Downtime Releases' },
      { label: 'UPTIME SLA', value: '99.999%', sub: 'Real-Time Health Probes' }
    ],
    architectureNodes: [
      { layer: 'MOBILE RUNTIME', tech: 'Native Swift • Kotlin • Flutter Core', role: 'Biometric WebAuthn & hardware encryption' },
      { layer: 'EDGE TERMINATION', tech: 'Cloudflare Workers • Fastly VCL', role: 'Sub-20ms edge request termination' },
      { layer: 'CONTAINER FABRIC', tech: 'Kubernetes (K8s) • ArgoCD GitOps', role: 'Automated horizontal pod auto-scaling' }
    ],
    specSnippet: {
      fileName: 'k8s-rollout-strategy.yaml',
      code: `apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: oho-edge-mobile-gateway
spec:
  strategy:
    blueGreen:
      activeService: gateway-active
      previewService: gateway-preview
      autoPromotionEnabled: true
      scaleDownDelaySeconds: 30`
    }
  }
];

export function PlatformEnginesShowcase() {
  const containerRef = React.useRef<HTMLElement>(null);
  const pinTargetRef = React.useRef<HTMLDivElement>(null);
  const [activeEngineIndex, setActiveEngineIndex] = React.useState<number>(0);
  const [scrollProgress, setScrollProgress] = React.useState<number>(0);

  // Advanced Pinned ScrollTrigger Choreography
  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    // Only apply desktop pin & scrub on viewports >= 1024px to prevent mobile scroll trapping
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop || prefersReduced || !containerRef.current || !pinTargetRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        pin: pinTargetRef.current,
        start: 'top top',
        end: '+=180%',
        scrub: 0.8,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);

          // Deterministically map continuous scroll progress into the 3 engine stages
          if (p < 0.33) {
            setActiveEngineIndex(0);
          } else if (p < 0.67) {
            setActiveEngineIndex(1);
          } else {
            setActiveEngineIndex(2);
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activeSpec = ENGINES_SPEC[activeEngineIndex];

  return (
    <section 
      ref={containerRef}
      id="platform-engines"
      aria-label="ONE PLATFORM // THREE ENGINES Enterprise Architecture"
      className="relative w-full bg-[#08090b] text-white border-t border-white/10 lg:min-h-[280vh]"
    >
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[180px] pointer-events-none opacity-15 transition-colors duration-700"
        style={{ backgroundColor: activeSpec.accentColor }}
      />

      {/* Pinned Stage Container */}
      <div 
        ref={pinTargetRef}
        className="relative w-full lg:h-screen lg:flex lg:flex-col lg:justify-between px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-10 max-w-[1536px] mx-auto overflow-hidden"
      >
        
        {/* ── TOP HUD CONTROL BAR ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                SYSTEM ARCHITECTURE // ONE PLATFORM • THREE ENGINES
              </div>
              <div className="text-xs font-mono text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold">ACTIVE SUBSYSTEM:</span>
                <span className="text-emerald-400 font-bold uppercase">{activeSpec.title}</span>
              </div>
            </div>
          </div>

          {/* Desktop Telemetry Indicators */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400">STATUS:</span>
              <span className="text-emerald-400 font-bold">OPTIMAL</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Radio className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-slate-400">STAGE:</span>
              <span className="text-white font-bold">{activeEngineIndex + 1} OF 3</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400">ENCRYPTION:</span>
              <span className="text-white font-bold">AES-256-GCM</span>
            </div>
          </div>

        </div>

        {/* ── MAIN ARCHITECTURAL STAGE (SPLIT VIEW) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-8">
          
          {/* LEFT COLUMN: Engine Selector & Strategic Overview */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Engine Progress Nav Rail (Clickable for direct access on all viewports) */}
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {ENGINES_SPEC.map((eng, idx) => {
                const isActive = activeEngineIndex === idx;
                return (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => setActiveEngineIndex(idx)}
                    className={`relative p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 shrink-0 lg:w-full ${
                      isActive 
                        ? 'bg-[#111216] border-white/20 shadow-xl' 
                        : 'bg-white/5 border-white/5 hover:border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: isActive ? `${eng.accentColor}25` : 'rgba(255,255,255,0.05)',
                          color: isActive ? eng.accentColor : '#94a3b8'
                        }}
                      >
                        {eng.number}
                      </div>
                      <div>
                        <div className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                          {eng.badge}
                        </div>
                        <div className={`text-sm font-bold uppercase transition-colors ${isActive ? 'text-white' : 'text-slate-300'}`}>
                          {eng.title}
                        </div>
                      </div>
                    </div>

                    {isActive && (
                      <div 
                        className="w-2 h-2 rounded-full hidden sm:block animate-pulse"
                        style={{ backgroundColor: eng.accentColor }}
                      />
                    )}

                    {/* Active Hairline Indicator */}
                    {isActive && (
                      <div 
                        className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                        style={{ backgroundColor: eng.accentColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Engine Executive Value Proposition */}
            <div className="p-6 rounded-2xl bg-[#111216]/90 border border-white/10 space-y-4">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                {activeSpec.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {activeSpec.description}
              </p>

              {/* Highlights Checkmarks */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                {activeSpec.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              {/* Primary Action Button */}
              <div className="pt-3">
                <Link
                  href={activeSpec.ctaHref}
                  className="w-full py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group shadow-lg shadow-emerald-500/10"
                >
                  <span>{activeSpec.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Architectural Topology & Live Telemetry Stage */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Telemetry Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activeSpec.telemetry.map((tel, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#111216] border border-white/10 font-mono text-center space-y-1"
                >
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">{tel.label}</div>
                  <div className="text-sm sm:text-base font-black text-white">{tel.value}</div>
                  <div className="text-[9px] text-emerald-400 font-medium">{tel.sub}</div>
                </div>
              ))}
            </div>

            {/* Architecture Node Diagram */}
            <div className="rounded-2xl bg-[#111216] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-white font-bold uppercase">
                  <Workflow className="w-4 h-4 text-emerald-400" />
                  <span>ENTERPRISE RUNTIME TOPOLOGY</span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase">MNC MULTI-TIER MESH</span>
              </div>

              {/* Staged Nodes */}
              <div className="space-y-3">
                {activeSpec.architectureNodes.map((node, nIdx) => (
                  <div 
                    key={nIdx}
                    className="p-3.5 rounded-xl bg-[#161820] border border-white/5 hover:border-white/15 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center font-mono text-[10px] text-emerald-400 font-bold shrink-0">
                        {nIdx + 1}
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{node.layer}</div>
                        <div className="text-xs font-bold text-white font-mono">{node.tech}</div>
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-300 sm:text-right font-sans">
                      {node.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spec / Code Dossier Window */}
            <div className="rounded-2xl bg-[#0b0c10] border border-white/10 overflow-hidden font-mono text-xs">
              <div className="px-4 py-2.5 bg-black/60 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-300 text-[11px] font-bold">{activeSpec.specSnippet.fileName}</span>
                </div>
                <span className="text-[10px] text-emerald-400 uppercase tracking-widest">VERIFIED SPECIFICATION</span>
              </div>
              <pre className="p-4 overflow-x-auto text-slate-300 text-[11px] leading-relaxed scrollbar-none">
                <code>{activeSpec.specSnippet.code}</code>
              </pre>
            </div>

          </div>

        </div>

        {/* ── BOTTOM CONTINUOUS SCROLL SCRUB PROGRESS BAR (DESKTOP) ── */}
        <div className="hidden lg:flex items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">SCROLL CHOREOGRAPHY</span>
            <span>•</span>
            <span>SCRUB THROUGH 3 ENGINE TIERS</span>
          </div>

          {/* Precision Timeline Bar */}
          <div className="w-64 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 transition-all duration-150"
              style={{ width: `${Math.max(10, Math.min(100, scrollProgress * 100))}%` }}
            />
          </div>

          <div className="text-right text-emerald-400 font-bold">
            STAGE {activeEngineIndex + 1} / 3
          </div>
        </div>

      </div>
    </section>
  );
}
