import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GitBranch,
  ShieldCheck,
  FileSpreadsheet,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import RoutingDiagram from '../components/widgets/RoutingDiagram';
import TrafficSplitter from '../components/widgets/TrafficSplitter';

const SETUP_STEPS = [
  {
    step: '01',
    title: 'Single API Integration',
    code: 'POST /v1/payments/orders',
    description:
      'Integrate payfocus once using our normalized REST APIs or Web/Mobile SDKs. Never write custom processor glue code again.',
  },
  {
    step: '02',
    title: 'Plug Existing Gateways',
    code: '25+ Pre-Built Connectors',
    description:
      'Connect your existing merchant credentials for HDFC, ICICI, Razorpay, Cashfree, PayU, and direct UPI switches in under 10 minutes.',
  },
  {
    step: '03',
    title: 'Set No-Code Rules',
    code: 'Live Weight & BIN Policies',
    description:
      'Configure traffic splits, cost-based TDR routing, and automatic failover thresholds directly from the console without deploying code.',
  },
];

const CAPABILITIES = [
  {
    icon: GitBranch,
    tag: 'RULE ENGINE',
    title: 'Dynamic Smart Routing',
    description:
      'Route transactions deterministically by card network (Visa, Mastercard, RuPay), issuing bank BIN, ticket size, or negotiated TDR rate.',
    metrics: [
      { label: 'Rule Latency', value: '< 12ms' },
      { label: 'Rule Dimensions', value: '18+ Attributes' },
    ],
  },
  {
    icon: ShieldCheck,
    tag: 'RESILIENCE',
    title: 'Auto-Fallback & Zero Downtime',
    description:
      'Continuous health probes monitor authorization rates and gateway HTTP latency. When a primary acquirer degrades, traffic cascades automatically.',
    metrics: [
      { label: 'Circuit Breaker', value: 'Sub-second' },
      { label: 'SR Recovery', value: '+280 to 410 bps' },
    ],
  },
  {
    icon: FileSpreadsheet,
    tag: 'RECONCILIATION',
    title: 'Unified Collection & Reconciliation',
    description:
      'Eliminate fragmented gateway portals. payfocus normalizes collections, settlements, MDR deductions, and refunds into a single 3-way ledger.',
    metrics: [
      { label: 'Ledger Format', value: 'Single ERP Feed' },
      { label: 'Discrepancy Alert', value: 'Automated T+0' },
    ],
  },
  {
    icon: BarChart3,
    tag: 'OBSERVABILITY',
    title: 'Real-Time Success Rate Analytics',
    description:
      'Inspect live issuer-level decline codes, processor conversion telemetry, and gateway latency percentiles from one institutional dashboard.',
    metrics: [
      { label: 'Telemetry Window', value: 'Real-Time 10s' },
      { label: 'Error Taxonomy', value: 'Normalized Codes' },
    ],
  },
];

export default function Orchestration() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Section 1: Hero & Interactive Architecture Diagram */}
      <section id="architecture-flow" className="scroll-mt-28 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
              PAYMENT ORCHESTRATION
            </div>
            <h1 className="text-[32px] sm:text-[40px] font-bold text-[#0F172A] leading-[1.12]">
              Intelligent Multi-Gateway Routing &amp;{' '}
              <span className="text-[#022873]">Unified Reconciliation</span>
            </h1>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              Maximize payment authorization rates and eliminate single-aggregator downtime. One
              normalized integration connects your checkout to every major Indian acquirer, gateway,
              and direct UPI switch.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[13.5px] font-semibold transition-colors duration-150"
              >
                <span>Schedule Architecture Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/developers#collections"
                className="px-5 py-2.5 rounded-lg bg-white border border-[#93B4E8] hover:border-[#022873] text-[#022873] text-[13.5px] font-semibold transition-colors duration-150"
              >
                Configuration API
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
              <img
                src="/images/orchestration-flow.jpg"
                alt="payfocus payment orchestration architecture visualization"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>

        <RoutingDiagram variant="orchestration" />
      </section>

      {/* Section 2: How It Works (3-Step Horizontal Stepper) */}
      <section id="setup-steps" className="scroll-mt-28 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Implementation Flow
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            Go Live in Three Structured Steps
          </h2>
        </div>

        <div className="bg-white border border-[#DCE7F5] rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCE7F5]">
          {SETUP_STEPS.map((item) => (
            <div key={item.step} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-mono font-bold text-[#022873] px-2.5 py-0.5 rounded bg-[#EBF4FF] border border-[#C2D2F2]">
                    STEP {item.step}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">{item.code}</span>
                </div>
                <h3 className="mt-4 text-[17px] font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center gap-1.5 text-[11.5px] font-mono text-[#059669]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero checkout downtime migration</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Core Capabilities (2x2 Structured Grid) */}
      <section id="core-capabilities" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
              Platform Capabilities
            </span>
            <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
              Engineered for Conversion Uplift &amp; Financial Control
            </h2>
          </div>
          <span className="text-[12px] font-mono text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-1 rounded-md">
            Collections + 3-Way Recon Unified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="fintech-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17.5px] font-bold text-[#0F172A]">{cap.title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE7F5] grid grid-cols-2 gap-3">
                  {cap.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[10.5px] font-mono uppercase text-[#64748B]">
                        {m.label}
                      </div>
                      <div className="mt-0.5 text-[13.5px] font-mono font-semibold text-[#0F172A]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Interactive Traffic Split Preview Widget */}
      <section id="live-router-preview" className="scroll-mt-28 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Interactive Simulator
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            Test Dynamic Gateway Traffic Splitting
          </h2>
          <p className="mt-1 text-[14px] text-[#475569]">
            Adjust processor weights below to see how payfocus balances traffic, computes blended
            TDR, and compiles your live routing policy JSON.
          </p>
        </div>

        <TrafficSplitter />
      </section>
    </div>
  );
}
