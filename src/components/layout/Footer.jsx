import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { PayFocusLogo } from './TopNavbar';

const FOOTER_COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'Payment Orchestration', to: '/products/orchestration' },
      { label: 'Payouts Platform', to: '/products/payouts' },
      { label: 'Smart Routing Engine', to: '/products/orchestration#live-router-preview' },
      { label: 'Unified Reconciliation', to: '/products/orchestration#core-capabilities' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Collections (Pay-in APIs)', to: '/developers#collections' },
      { label: 'Payouts (Payout APIs)', to: '/developers#payouts' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'White Papers', to: '/white-papers' },
      { label: 'Orchestration Playbook', to: '/white-papers' },
      { label: 'Payout Rails Guide', to: '/products/payouts#rails-matrix' },
      { label: 'Login', to: '/login' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About payfocus', to: '/about' },
      { label: 'Enterprise Sales', to: '/contact' },
      { label: 'Security & Compliance', to: '/about#compliance' },
      { label: 'Contact Support', to: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-white border-t border-[#DCE7F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-10 border-b border-[#DCE7F5]">
          {/* Brand Summary */}
          <div className="lg:col-span-2 pr-4">
            <PayFocusLogo />
            <p className="mt-3.5 text-[13.5px] text-[#475569] leading-relaxed">
              Enterprise payment orchestration and 24x7 automated payout infrastructure engineered
              for high-volume Indian businesses.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono text-[#92400E] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
              <span>PCI-DSS Level 1 • ISO 27001</span>
            </div>
          </div>

          {/* Directory Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13.5px] text-[#475569] hover:text-[#022873] transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Compliance & Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#64748B]">
          <p>© 2024 – Agilepulse Technology Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <span>CIN: U72900KA2021PTC148920</span>
            <span className="text-[#CBD5E1]">|</span>
            <span>Data Residency: Mumbai (ap-south-1)</span>
            <span className="text-[#CBD5E1]">|</span>
            <span className="text-[#059669] font-medium">API Status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
