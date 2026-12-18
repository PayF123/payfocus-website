import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Monitor,
  FileSpreadsheet,
  Terminal,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
  Webhook,
  Landmark,
} from 'lucide-react';

const SIMULATED_BATCH = [
  {
    id: 'pout_99281a',
    beneficiary: 'Apex Logistics Pvt Ltd',
    rail: 'IMPS',
    amount: '₹1,45,000.00',
    utr: '432819048271',
    status: 'Settled',
  },
  {
    id: 'pout_99282b',
    beneficiary: 'Vanguard Cloud Infra',
    rail: 'RTGS',
    amount: '₹4,80,000.00',
    utr: 'HDFCR52026112388',
    status: 'Settled',
  },
  {
    id: 'pout_99283c',
    beneficiary: 'Kiran Enterprises',
    rail: 'UPI',
    amount: '₹32,450.00',
    utr: '432819112093',
    status: 'Settled',
  },
  {
    id: 'pout_99284d',
    beneficiary: 'Meridian Packaging LLP',
    rail: 'IMPS',
    amount: '₹88,200.00',
    utr: '432819145520',
    status: 'Settled',
  },
];

const DISBURSEMENT_MODES = [
  {
    num: '01',
    icon: Monitor,
    title: 'Single Dashboard Transfer',
    subtitle: 'Instant ad-hoc vendor or refund payouts',
    description:
      'Initiate single bank or UPI transfers with built-in maker-checker approval workflows, GST invoice tagging, and instant UTR receipts.',
    spec: 'Approval SLA: Role-Based RBAC',
  },
  {
    num: '02',
    icon: FileSpreadsheet,
    title: 'Bulk CSV / Excel Upload',
    subtitle: 'Disburse up to 50,000 rows in one batch',
    description:
      'Upload payroll, marketplace settlements, or vendor batches via CSV/XLSX. Automatic schema validation and duplicate detection run pre-execution.',
    spec: 'Throughput: 1,200 TPS Batch Engine',
  },
  {
    num: '03',
    icon: Terminal,
    title: 'Automated Payout APIs',
    subtitle: 'Programmatic 24x7 money movement',
    description:
      'Trigger idempotent disbursements directly from your ERP, HRMS, or order management system with signed real-time webhooks on settlement.',
    spec: 'Endpoint: POST /v1/payouts',
  },
];

const PAYOUT_CAPABILITIES = [
  {
    icon: Landmark,
    title: 'All Payment Rails (IMPS, NEFT, RTGS, UPI)',
    description:
      'Smart rail selection automatically picks the fastest and most cost-effective clearing network based on ticket size and bank uptime.',
  },
  {
    icon: ShieldCheck,
    title: 'Instant Beneficiary Verification (Penny Drop)',
    description:
      'Verify beneficiary account numbers, IFSC codes, and fuzzy-match account holder names in under 2 seconds before releasing funds.',
  },
  {
    icon: RefreshCw,
    title: 'Smart Retries & Auto-Reversals',
    description:
      'When a beneficiary bank node is temporarily unreachable, payfocus retries intelligently across alternate sponsor rails or reverses cleanly.',
  },
  {
    icon: Webhook,
    title: 'Real-Time Webhooks & UTR Sync',
    description:
      'Receive HMAC-SHA256 signed webhook events (`payout.processed`, `payout.reversed`) containing official bank UTRs for automated ledger closure.',
  },
];

const RAILS_MATRIX = [
  {
    rail: 'IMPS',
    limit: 'Up to ₹5,00,000 / txn',
    settlement: 'Instant (< 5 sec)',
    availability: '24x7x365 (Incl. Holidays)',
    bestFor: 'Vendor settlements & instant refunds',
  },
  {
    rail: 'UPI',
    limit: 'Up to ₹1,00,000 / txn',
    settlement: 'Instant (< 3 sec)',
    availability: '24x7x365',
    bestFor: 'Gig-worker payouts & consumer cashbacks',
  },
  {
    rail: 'NEFT',
    limit: 'No upper cap',
    settlement: '30-min RBI batches',
    availability: '24x7x365',
    bestFor: 'Scheduled vendor & salary batches',
  },
  {
    rail: 'RTGS',
    limit: '₹2,00,000 and above',
    settlement: 'Real-time gross',
    availability: '24x7x365',
    bestFor: 'High-value B2B treasury transfers',
  },
];

export default function Payouts() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Section 1: Hero & Live Batch Card Mockup */}
      <section id="batch-overview" className="scroll-mt-28 space-y-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          <div className="xl:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
              PAYOUTS PLATFORM
            </div>

            <h1 className="text-[32px] sm:text-[40px] font-bold text-[#0F172A] leading-[1.12]">
              Instant 24x7 Payouts via{' '}
              <span className="text-[#022873]">API, Dashboard, or Bulk Upload</span>
            </h1>

            <p className="text-[15px] text-[#475569] leading-relaxed">
              Automate vendor invoices, marketplace seller settlements, and customer refunds round
              the clock across IMPS, NEFT, RTGS, and UPI—backed by multi-bank liquidity rails and
              automated UTR reconciliation.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[13.5px] font-semibold transition-colors duration-150"
              >
                <span>Enable Payouts Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/developers#payouts"
                className="px-5 py-2.5 rounded-lg bg-white border border-[#93B4E8] hover:border-[#022873] text-[#022873] text-[13.5px] font-semibold transition-colors duration-150"
              >
                Payout API Reference
              </Link>
            </div>
          </div>

          {/* Right Visual: Abstract Payouts Automation Banner + Batch Ledger */}
          <div className="xl:col-span-7 space-y-4">
            <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
              <img
                src="/images/payouts-automation.jpg"
                alt="payfocus automated multi-rail payout pipeline"
                className="w-full aspect-[16/7] object-cover"
              />
            </div>

            <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-[#F5FAFF] border-b border-[#DCE7F5] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    BATCH_ID: PF-BATCH-2026-1123
                  </div>
                  <div className="text-[13.5px] font-bold text-[#0F172A]">
                    Vendor Settlement Run — Q4 Logistics
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[11px] font-mono font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  250 Transfers • IMPS/UPI • Settled
                </span>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#DCE7F5] border-b border-[#DCE7F5] bg-white">
                <div className="p-3.5">
                  <div className="text-[10.5px] font-mono uppercase text-[#64748B]">Total Volume</div>
                  <div className="mt-0.5 text-[15px] font-mono font-bold text-[#0F172A] tabular-nums">
                    ₹1,42,85,400
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10.5px] font-mono uppercase text-[#64748B]">Success Rate</div>
                  <div className="mt-0.5 text-[15px] font-mono font-bold text-[#059669] tabular-nums">
                    100.0% (250/250)
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10.5px] font-mono uppercase text-[#64748B]">Avg Clearing</div>
                  <div className="mt-0.5 text-[15px] font-mono font-bold text-[#022873] tabular-nums">
                    2.4 sec
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F5FAFF] border-b border-[#DCE7F5] text-[10.5px] font-mono uppercase tracking-wider text-[#64748B]">
                      <th className="py-2.5 px-4 font-semibold">Beneficiary</th>
                      <th className="py-2.5 px-3 font-semibold">Rail</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Amount</th>
                      <th className="py-2.5 px-3 font-semibold">Bank UTR</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9] text-[12px]">
                    {SIMULATED_BATCH.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F5FAFF]/80">
                        <td className="py-2.5 px-4">
                          <div className="font-medium text-[#0F172A]">{row.beneficiary}</div>
                          <div className="text-[10.5px] font-mono text-[#64748B]">{row.id}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-1.5 py-0.5 rounded bg-[#EBF4FF] border border-[#C2D2F2] text-[10.5px] font-mono font-semibold text-[#022873]">
                            {row.rail}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#0F172A] tabular-nums">
                          {row.amount}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[11px] text-[#475569]">
                          {row.utr}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#059669]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3 Ways to Disburse */}
      <section id="disbursement-modes" className="scroll-mt-28 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Flexible Execution
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            3 Ways to Disburse Funds
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DISBURSEMENT_MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <div key={mode.num} className="fintech-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                      MODE {mode.num}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-bold text-[#0F172A]">{mode.title}</h3>
                  <div className="mt-0.5 text-[12.5px] font-medium text-[#022873]">
                    {mode.subtitle}
                  </div>
                  <p className="mt-2.5 text-[13.5px] text-[#475569] leading-relaxed">
                    {mode.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#DCE7F5] text-[11px] font-mono text-[#334155]">
                  {mode.spec}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Key Payout Capabilities */}
      <section id="payout-capabilities" className="scroll-mt-28 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Treasury &amp; Operations
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            Key Payout Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PAYOUT_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="fintech-card p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873] shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#0F172A]">{cap.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-[#475569] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Payment Rails & SLA Matrix */}
      <section id="rails-matrix" className="scroll-mt-28 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Clearing Infrastructure
          </span>
          <h2 className="mt-1 text-[24px] font-bold text-[#0F172A]">
            Supported Payment Rails &amp; Settlement SLAs
          </h2>
        </div>

        <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5FAFF] border-b border-[#DCE7F5] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                  <th className="py-3 px-5 font-semibold">Rail</th>
                  <th className="py-3 px-4 font-semibold">Transaction Limit</th>
                  <th className="py-3 px-4 font-semibold">Settlement Speed</th>
                  <th className="py-3 px-4 font-semibold">Operating Window</th>
                  <th className="py-3 px-5 font-semibold">Recommended Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE7F5] text-[13px]">
                {RAILS_MATRIX.map((item) => (
                  <tr key={item.rail} className="hover:bg-[#F5FAFF]">
                    <td className="py-3.5 px-5 font-mono font-bold text-[#022873]">
                      {item.rail}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[12.5px] text-[#0F172A]">
                      {item.limit}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[12.5px] text-[#059669] font-medium">
                      {item.settlement}
                    </td>
                    <td className="py-3.5 px-4 text-[#334155]">{item.availability}</td>
                    <td className="py-3.5 px-5 text-[#475569]">{item.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
