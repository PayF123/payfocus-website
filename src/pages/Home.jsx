import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitBranch, Send, CheckCircle2, Clock } from 'lucide-react';
import RoutingDiagram from '../components/widgets/RoutingDiagram';

const FEATURED_PAPERS = [
  {
    id: 'wp-01',
    category: 'Payment Orchestration',
    readTime: '8 min read',
    title: 'Recovering 340 bps in Auth Success Rates via Multi-Acquirer Cascading',
    summary:
      'Empirical benchmarks across 42M Indian card and UPI transactions showing how dynamic failover eliminates bank-switch brownouts.',
    image: '/images/orchestration-flow.jpg',
  },
  {
    id: 'wp-02',
    category: 'Payouts',
    readTime: '6 min read',
    title: 'Engineering 24x7 Automated Vendor Disbursements Across IMPS, NEFT & UPI',
    summary:
      'Architectural blueprint for penny-drop verification, idempotent batch ledgers, and automated UTR reconciliation at scale.',
    image: '/images/payouts-automation.jpg',
  },
  {
    id: 'wp-03',
    category: 'Fintech Insights',
    readTime: '10 min read',
    title: '3-Way Settlement Reconciliation: Eliminating T+1 Ledger Drift Across Gateways',
    summary:
      'How enterprise finance teams unify multi-gateway settlement files, TDR audits, and refund adjustments into a single ERP feed.',
    image: '/images/whitepaper-fintech.jpg',
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* 1. Hero Section (Crisp Light-Blue & White Asymmetric Split) */}
      <section className="bg-theme-canvas border-b border-theme-hairline transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="xl:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold tracking-wider uppercase text-[#B45309]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                ENTERPRISE PAYMENT INFRASTRUCTURE
              </div>

              <h1 className="text-[36px] sm:text-[46px] font-bold text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
                Unified Payment Orchestration &amp;{' '}
                <span className="text-[#022873]">24x7 Automated Payouts</span>
              </h1>

              <p className="text-[16px] text-[#475569] leading-relaxed">
                Route collections dynamically across multiple payment gateways with zero-downtime
                failover, and automate instant payouts over IMPS, NEFT, RTGS, and UPI through one
                unified <span className="font-semibold text-[#0F172A]">payfocus</span> API.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[14px] font-semibold transition-colors duration-150"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/developers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#93B4E8] hover:border-[#022873] text-[#022873] text-[14px] font-semibold transition-colors duration-150"
                >
                  <span>Explore API Docs</span>
                </Link>
              </div>
            </div>

            <div className="xl:col-span-7 space-y-4">
              {/* Copyright-Free Abstract Fintech Hero Illustration */}
              <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
                <div className="relative aspect-[16/8.2] overflow-hidden bg-[#F5FAFF]">
                  <img
                    src="/images/hero-fintech.jpg"
                    alt="payfocus abstract payment routing network architecture"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-[#DCE7F5] text-[11px] font-mono font-semibold text-[#022873]">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    payfocus Multi-Rail Architecture
                  </div>
                </div>
              </div>

              {/* Interactive Smart Payment Routing Flow */}
              <RoutingDiagram variant="home" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Products Split (2-Column Architectural Cards with Abstract AI Visuals) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="max-w-2xl">
          <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#022873] font-semibold">
            Core Products
          </span>
          <h2 className="mt-2 text-[28px] sm:text-[32px] font-bold text-[#0F172A] leading-tight">
            One Platform for Incoming Collections &amp; Outgoing Payouts
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Card 1: Payment Orchestration */}
          <div className="fintech-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/7.5] bg-[#F5FAFF] border-b border-[#DCE7F5] overflow-hidden">
                <img
                  src="/images/orchestration-flow.jpg"
                  alt="Payment Orchestration isometric gateway routing visual"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873]">
                    <GitBranch className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold text-[#B45309]">
                    SMART ROUTING
                  </span>
                </div>

                <h3 className="mt-4 text-[22px] font-bold text-[#0F172A]">
                  Payment Orchestration
                </h3>

                <p className="mt-2.5 text-[14.5px] text-[#475569] leading-relaxed">
                  Eliminate single-gateway dependency. Route every transaction dynamically by card
                  network, issuing bank, or TDR cost while unifying settlements and 3-way
                  reconciliation in one place.
                </p>

                <ul className="mt-5 space-y-2.5 text-[14px] text-[#334155]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>Multi-gateway smart routing &amp; traffic splitting</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>Auto-fallback cascading with zero checkout downtime</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>Unified collection &amp; 3-way settlement reconciliation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 py-4 bg-[#F5FAFF] border-t border-[#DCE7F5]">
              <Link
                to="/products/orchestration"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#022873] hover:text-[#001F3F] transition-colors duration-150"
              >
                <span>Explore Orchestration</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Payouts Platform */}
          <div className="fintech-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/7.5] bg-[#F5FAFF] border-b border-[#DCE7F5] overflow-hidden">
                <img
                  src="/images/payouts-automation.jpg"
                  alt="Automated 24x7 financial disbursement pipeline"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center text-[#B45309]">
                    <Send className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EBF4FF] border border-[#C2D2F2] text-[11px] font-mono font-semibold text-[#022873]">
                    24x7 INSTANT RAILS
                  </span>
                </div>

                <h3 className="mt-4 text-[22px] font-bold text-[#0F172A]">
                  Payouts Platform
                </h3>

                <p className="mt-2.5 text-[14.5px] text-[#475569] leading-relaxed">
                  Disburse vendor invoices, marketplace settlements, and customer refunds 24x7—even
                  on bank holidays—with built-in beneficiary verification and automated UTR tracking.
                </p>

                <ul className="mt-5 space-y-2.5 text-[14px] text-[#334155]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>24x7 IMPS, NEFT, RTGS &amp; UPI instant transfers</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>Bulk CSV / Excel disbursements with approval workflows</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0" />
                    <span>Automated payout APIs with real-time webhooks</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 py-4 bg-[#F5FAFF] border-t border-[#DCE7F5]">
              <Link
                to="/products/payouts"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#022873] hover:text-[#001F3F] transition-colors duration-150"
              >
                <span>Explore Payouts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured White Papers Preview */}
      <section className="bg-white border-y border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#B45309] font-semibold">
                Research &amp; Insights
              </span>
              <h2 className="mt-2 text-[28px] font-bold text-[#0F172A]">
                Featured White Papers
              </h2>
            </div>
            <Link
              to="/white-papers"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#022873] hover:text-[#001F3F]"
            >
              <span>View all white papers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_PAPERS.map((paper) => (
              <article
                key={paper.id}
                className="fintech-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/8.5] bg-[#F5FAFF] border-b border-[#DCE7F5] overflow-hidden">
                    <img
                      src={paper.image}
                      alt={paper.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-[#EBF4FF] text-[#022873] border border-[#C2D2F2] font-semibold">
                        {paper.category}
                      </span>
                      <span className="text-[#64748B] inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {paper.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[16.5px] font-bold text-[#0F172A] leading-snug">
                      {paper.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] text-[#475569] leading-relaxed">
                      {paper.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F5FAFF] border-t border-[#DCE7F5]">
                  <Link
                    to="/white-papers"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#022873] hover:text-[#001F3F]"
                  >
                    <span>Read White Paper</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Corporate CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="p-8 lg:p-10 rounded-xl bg-[#001F3F] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#021F59]">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#FCD34D]">
              <span>ENTERPRISE READY</span>
            </div>
            <h2 className="text-[24px] sm:text-[26px] font-bold tracking-tight">
              Ready to modernize your payment infrastructure?
            </h2>
            <p className="text-[14.5px] text-[#C2D2F2] leading-relaxed">
              Talk to our solutions team for a custom architecture walkthrough of payfocus Payment
              Orchestration and 24x7 Payouts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-[14px] font-semibold transition-colors duration-150"
            >
              Book a Demo
            </Link>
            <Link
              to="/developers"
              className="px-5 py-2.5 rounded-lg bg-[#021F59] hover:bg-[#001F3F] text-white border border-[#022873] text-[14px] font-medium transition-colors duration-150"
            >
              Explore API Docs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
