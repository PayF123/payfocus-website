import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Server, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

const RELIABILITY_STATS = [
  { value: '99.99%', label: 'Core Routing Uptime', note: 'Active-active multi-region IN' },
  { value: '₹18,000 Cr+', label: 'Annualized TPV Capacity', note: 'Collections + 24x7 payouts' },
  { value: '< 120ms', label: 'P95 Decision Latency', note: 'Deterministic rule engine' },
  { value: '25+', label: 'Gateway & Bank Rails', note: 'Pre-certified connectors' },
];

const COMPLIANCE_PILLARS = [
  {
    code: 'PCI-DSS v4.0',
    title: 'PCI-DSS Level 1 Certified',
    description:
      'Annual QSA-audited infrastructure with isolated cardholder data environments, HSM key management, and network tokenization.',
  },
  {
    code: 'ISO/IEC 27001',
    title: 'Information Security Governance',
    description:
      'Strict RBAC, zero-trust internal service mesh, immutable audit trails, and continuous vulnerability management.',
  },
  {
    code: 'RBI DATA LOCALIZATION',
    title: '100% India Data Residency',
    description:
      'All payment instruments, transaction ledgers, and customer PII reside exclusively within Indian sovereign cloud zones (Mumbai & Hyderabad).',
  },
  {
    code: 'SOC 2 TYPE II',
    title: 'Operational Availability Controls',
    description:
      'Independently verified controls covering security, processing integrity, and 24x7 incident response SLAs.',
  },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Mission Hero */}
      <section className="pb-8 border-b border-[#DCE7F5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
            ABOUT payfocus
          </div>
          <h1 className="text-[32px] sm:text-[38px] font-bold text-[#0F172A] leading-[1.14]">
            Building Institutional Payment Infrastructure for High-Scale Indian Enterprises
          </h1>
          <p className="text-[15px] text-[#475569] leading-relaxed">
            payfocus was founded to solve a recurring bottleneck faced by CFOs and payment
            engineering teams: fragmented payment aggregators, opaque settlement reconciliations,
            and brittle payout scripts. We consolidate incoming orchestration and outgoing 24x7
            disbursements into one neutral, resilient control plane.
          </p>
        </div>

        <div className="lg:col-span-5 fintech-card p-6 space-y-3.5 bg-white">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#022873]">
            Architectural Principles
          </div>
          <ul className="space-y-3 text-[13.5px] text-[#334155]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0F172A]">Processor Neutrality:</strong> Route to any bank
                or aggregator based on objective success rates and cost.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0F172A]">Audit-Grade Ledgers:</strong> Every collection,
                refund, and payout is tracked with immutable double-entry state.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0F172A]">Zero-Downtime Operations:</strong> Automated
                failover protects revenue during issuer or switch brownouts.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Infrastructure Reliability Stats */}
      <section className="space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Infrastructure Posture
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            Engineered for Mission-Critical Financial Workloads
          </h2>
        </div>

        <div className="bg-white border border-[#DCE7F5] rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE7F5]">
          {RELIABILITY_STATS.map((stat) => (
            <div key={stat.label} className="p-6">
              <div className="text-[24px] font-mono font-bold text-[#022873] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#0F172A]">{stat.label}</div>
              <div className="mt-0.5 text-[12.5px] text-[#64748B]">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Compliance Framework */}
      <section id="compliance" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
              Security &amp; Governance
            </span>
            <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
              Enterprise Compliance Framework
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Continuously Audited</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPLIANCE_PILLARS.map((item) => (
            <div key={item.code} className="fintech-card p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold text-[#B45309]">
                  {item.code}
                </span>
                <Lock className="w-4 h-4 text-[#022873]" />
              </div>
              <h3 className="mt-3.5 text-[17px] font-bold text-[#0F172A]">{item.title}</h3>
              <p className="mt-1.5 text-[13.5px] text-[#475569] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="fintech-card p-6 bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873] shrink-0">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[16.5px] font-bold text-[#0F172A]">
              Want to review our SOC 2 / PCI-DSS Attestation of Compliance?
            </h3>
            <p className="text-[13.5px] text-[#475569]">
              Our security desk shares full compliance packets under NDA with enterprise prospects.
            </p>
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[13.5px] font-semibold shrink-0 transition-colors duration-150"
        >
          <span>Contact Security Desk</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
