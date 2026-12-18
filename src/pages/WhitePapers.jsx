import React, { useState } from 'react';
import { FileText, Clock, Download, BookOpen, X, CheckCircle2 } from 'lucide-react';

const CATEGORIES = ['All', 'Payment Orchestration', 'Payouts', 'Fintech Insights'];

const WHITE_PAPERS = [
  {
    id: 'pf-wp-01',
    code: 'PF-WP-2026-01',
    category: 'Payment Orchestration',
    readTime: '8 min read',
    published: 'Oct 2026',
    pages: '18 pages • PDF',
    image: '/images/orchestration-flow.jpg',
    title: 'Recovering 340 bps in Auth Success Rates via Multi-Acquirer Cascading',
    summary:
      'Empirical benchmarks across 42M Indian card and UPI transactions showing how dynamic failover eliminates bank-switch brownouts and issuer-specific timeouts.',
    takeaways: [
      'Why single-gateway merchants lose 2.8%–4.5% GMV during peak sale events.',
      'Designing deterministic BIN-level routing rules without inflating blended TDR.',
      'Sub-second circuit-breaker thresholds for HDFC, ICICI, and Axis acquiring switches.',
    ],
  },
  {
    id: 'pf-wp-02',
    code: 'PF-WP-2026-02',
    category: 'Payouts',
    readTime: '6 min read',
    published: 'Sep 2026',
    pages: '14 pages • PDF',
    image: '/images/payouts-automation.jpg',
    title: 'Engineering 24x7 Automated Vendor Disbursements Across IMPS, NEFT & UPI',
    summary:
      'Architectural blueprint for penny-drop verification, idempotent batch ledgers, and automated UTR reconciliation for high-frequency finance operations.',
    takeaways: [
      'Eliminating beneficiary mismatch failures using pre-flight penny-drop scoring.',
      'Structuring maker-checker approval matrices for ₹10Cr+ daily vendor runs.',
      'Handling pending bank statuses with automated rail fallback and clean reversals.',
    ],
  },
  {
    id: 'pf-wp-03',
    code: 'PF-WP-2026-03',
    category: 'Fintech Insights',
    readTime: '10 min read',
    published: 'Aug 2026',
    pages: '22 pages • PDF',
    image: '/images/whitepaper-fintech.jpg',
    title: '3-Way Settlement Reconciliation: Eliminating T+1 Ledger Drift Across Gateways',
    summary:
      'How enterprise finance teams unify multi-gateway settlement reports, MDR/GST deductions, and chargeback adjustments into a single ERP-ready ledger.',
    takeaways: [
      'Mapping Order ID, Gateway Ref, and Bank UTR across heterogeneous aggregators.',
      'Automated variance detection for unbilled MDR surcharges and delayed settlements.',
      'Direct webhook-to-SAP/NetSuite reconciliation pipelines.',
    ],
  },
  {
    id: 'pf-wp-04',
    code: 'PF-WP-2026-04',
    category: 'Payment Orchestration',
    readTime: '7 min read',
    published: 'Jul 2026',
    pages: '16 pages • PDF',
    image: '/images/hero-fintech.jpg',
    title: 'Card Tokenization & Network Tokens in Multi-Gateway Architectures',
    summary:
      'A practical guide for CTOs on maintaining RBI-compliant card-on-file tokens independently of any single payment aggregator.',
    takeaways: [
      'Decoupling network token vaults from downstream gateway lock-in.',
      'Zero-friction token migration when adding a secondary acquiring bank.',
      'PCI-DSS Level 1 scope reduction patterns for enterprise checkout teams.',
    ],
  },
  {
    id: 'pf-wp-05',
    code: 'PF-WP-2026-05',
    category: 'Payouts',
    readTime: '9 min read',
    published: 'Jun 2026',
    pages: '20 pages • PDF',
    image: '/images/payouts-automation.jpg',
    title: 'High-Throughput Marketplace Payouts: Designing for 1,000+ TPS Settlement Windows',
    summary:
      'Lessons from scaling instant seller disbursements and driver payouts during festival surges while maintaining strict ledger consistency.',
    takeaways: [
      'Double-entry ledger isolation and idempotency keys under concurrent load.',
      'Dynamic liquidity pooling across multiple sponsor bank nodal/escrow accounts.',
      'Real-time anomaly detection to prevent duplicate or fraudulent payout batches.',
    ],
  },
  {
    id: 'pf-wp-06',
    code: 'PF-WP-2026-06',
    category: 'Fintech Insights',
    readTime: '11 min read',
    published: 'May 2026',
    pages: '24 pages • PDF',
    image: '/images/whitepaper-fintech.jpg',
    title: 'The CFO Guide to Payment Cost Optimization: Interchange, MDR & Rail Selection',
    summary:
      'Quantifying the financial impact of routing UPI Intent, RuPay Debit, and Corporate Credit Cards across optimal acquiring contracts.',
    takeaways: [
      'Auditing hidden aggregator markups across card networks and EMI plans.',
      'Modeling cost-vs-conversion tradeoffs in automated traffic splitting.',
      'Quarterly benchmark ratios for B2B SaaS, D2C, and NBFC enterprises.',
    ],
  },
];

export default function WhitePapers() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePaper, setActivePaper] = useState(null);
  const [downloadConfirm, setDownloadConfirm] = useState(false);

  const filtered =
    selectedCategory === 'All'
      ? WHITE_PAPERS
      : WHITE_PAPERS.filter((wp) => wp.category === selectedCategory);

  const openModal = (paper) => {
    setActivePaper(paper);
    setDownloadConfirm(false);
  };

  const handleSimulatedDownload = () => {
    setDownloadConfirm(true);
    setTimeout(() => setDownloadConfirm(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Header */}
      <section className="pb-6 border-b border-[#DCE7F5] space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
          <FileText className="w-3.5 h-3.5" />
          <span>payfocus RESEARCH LIBRARY</span>
        </div>
        <h1 className="text-[32px] sm:text-[36px] font-bold text-[#0F172A] leading-tight">
          Enterprise Fintech White Papers &amp; Architecture Guides
        </h1>
        <p className="max-w-2xl text-[15px] text-[#475569] leading-relaxed">
          In-depth technical briefs authored by payfocus payment engineers and treasury architects
          covering smart routing, 3-way reconciliation, and 24x7 payout infrastructure.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="White paper categories"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-[13px] font-medium border transition-colors duration-150 ${
                  active
                    ? 'bg-[#022873] text-white border-[#022873] font-semibold'
                    : 'bg-white text-[#475569] border-[#DCE7F5] hover:text-[#022873] hover:border-[#93B4E8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="text-[12px] font-mono text-[#64748B]">
          Showing {filtered.length} of {WHITE_PAPERS.length} publications
        </div>
      </section>

      {/* Research Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((paper) => (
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

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#EBF4FF] text-[#022873] border border-[#C2D2F2] font-semibold">
                    {paper.category}
                  </span>
                  <span className="text-[#64748B] inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {paper.readTime}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[10.5px] font-mono text-[#94A3B8]">
                  <span>{paper.code}</span>
                  <span>{paper.published}</span>
                </div>

                <h2 className="mt-2 text-[16.5px] font-bold text-[#0F172A] leading-snug">
                  {paper.title}
                </h2>

                <p className="mt-2.5 text-[13.5px] text-[#475569] leading-relaxed">
                  {paper.summary}
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#F5FAFF] border-t border-[#DCE7F5] flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-[#64748B]">{paper.pages}</span>
              <button
                type="button"
                onClick={() => openModal(paper)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#022873] hover:text-[#001F3F] transition-colors duration-150"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Guide / PDF</span>
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Modal / Detail View */}
      {activePaper && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wp-modal-title"
        >
          <div className="bg-white border border-[#DCE7F5] rounded-xl max-w-xl w-full overflow-hidden shadow-xl">
            <div className="px-6 py-4 bg-[#F5FAFF] border-b border-[#DCE7F5] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-[#EBF4FF] text-[#022873] border border-[#C2D2F2] font-semibold">
                  {activePaper.category}
                </span>
                <span className="text-[#64748B]">{activePaper.code}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePaper(null)}
                className="p-1 rounded text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60"
                aria-label="Close white paper preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3 id="wp-modal-title" className="text-[20px] font-bold text-[#0F172A] leading-snug">
                  {activePaper.title}
                </h3>
                <div className="mt-2 flex items-center gap-3 text-[12px] font-mono text-[#64748B]">
                  <span>{activePaper.published}</span>
                  <span>•</span>
                  <span>{activePaper.readTime}</span>
                  <span>•</span>
                  <span>{activePaper.pages}</span>
                </div>
              </div>

              <p className="text-[13.5px] text-[#334155] leading-relaxed">
                {activePaper.summary}
              </p>

              <div className="p-4 rounded-lg bg-[#F5FAFF] border border-[#DCE7F5] space-y-2.5">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                  Key Technical Takeaways
                </div>
                <ul className="space-y-2 text-[13px] text-[#475569]">
                  {activePaper.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {downloadConfirm && (
                <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[12.5px] text-[#065F46] font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                  <span>
                    PDF brief ({activePaper.code}.pdf) queued for download in this prototype.
                  </span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#DCE7F5]">
                <button
                  type="button"
                  onClick={() => setActivePaper(null)}
                  className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#475569] bg-white border border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSimulatedDownload}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold text-white bg-[#022873] hover:bg-[#001F3F] transition-colors duration-150"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
