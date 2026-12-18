import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Terminal, ArrowDownLeft, ArrowUpRight, Clock } from 'lucide-react';

const API_CATEGORIES = [
  {
    id: 'collections',
    title: 'Collections',
    subtitle: 'Pay-in APIs',
    badge: 'PAY-IN APIS',
    icon: ArrowDownLeft,
    description:
      'Upcoming API documentation for multi-gateway payment collection, smart routing, status checks, and reconciliation.',
    placeholders: [
      {
        name: 'Authentication & API Keys',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming API authentication and request signing specification.',
      },
      {
        name: 'Create Payment Order',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming pay-in order creation and checkout session API.',
      },
      {
        name: 'Transaction Status & Reconciliation',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming payment verification and settlement status APIs.',
      },
      {
        name: 'Collection Webhooks',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming real-time pay-in event notifications.',
      },
    ],
  },
  {
    id: 'payouts',
    title: 'Payouts',
    subtitle: 'Payout APIs',
    badge: 'PAYOUT APIS',
    icon: ArrowUpRight,
    description:
      'Upcoming API documentation for 24x7 automated disbursements across IMPS, NEFT, RTGS, and UPI.',
    placeholders: [
      {
        name: 'Beneficiary Verification',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming bank account and VPA verification API.',
      },
      {
        name: 'Initiate Single Payout',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming instant disbursement API across supported rails.',
      },
      {
        name: 'Bulk Payout Batches',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming batch transfer initiation and tracking APIs.',
      },
      {
        name: 'Payout Webhooks',
        status: 'Coming Soon',
        description: 'Placeholder for upcoming UTR confirmation and reversal event notifications.',
      },
    ],
  },
];

export default function Developers() {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState({
    collections: true,
    payouts: true,
  });

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId === 'collections' || hashId === 'payouts') {
      setOpenDropdowns((prev) => ({ ...prev, [hashId]: true }));
    }
  }, [location.hash]);

  const toggleCategory = (id) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <section className="pb-6 border-b border-[#DCE7F5] space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
          <Terminal className="w-3.5 h-3.5" />
          <span>DEVELOPER HUB</span>
        </div>
        <h1 className="text-[32px] sm:text-[36px] font-bold text-[#0F172A] leading-tight">
          payfocus Developer Documentation
        </h1>
        <p className="max-w-2xl text-[14.5px] text-[#475569] leading-relaxed">
          Explore our upcoming API documentation organized into two core categories: Collections
          (Pay-in APIs) and Payouts (Payout APIs).
        </p>
      </section>

      {/* Two Clear Dropdowns: Collections & Payouts */}
      <div className="space-y-6">
        {API_CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isOpen = Boolean(openDropdowns[category.id]);

          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-32 bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm"
            >
              {/* Dropdown Trigger Header */}
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 bg-[#F5FAFF] hover:bg-[#EBF4FF]/70 border-b border-[#DCE7F5] flex items-center justify-between gap-4 text-left transition-colors duration-150"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] flex items-center justify-center text-[#022873] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-[19px] font-bold text-[#0F172A]">
                        {category.title}
                      </h2>
                      <span className="text-[12.5px] font-medium text-[#475569]">
                        ({category.subtitle})
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#FFFBEB] border border-[#FDE68A] text-[10.5px] font-mono font-semibold text-[#B45309]">
                        {category.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#475569]">{category.description}</p>
                  </div>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-[#022873] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Body: Structured Placeholder Entries */}
              {isOpen && (
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
                  {category.placeholders.map((entry) => (
                    <div
                      key={entry.name}
                      className="p-4 rounded-lg border border-[#DCE7F5] bg-[#F5FAFF]/50 flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-semibold text-[#0F172A]">
                          {entry.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#DCE7F5] text-[10.5px] font-mono text-[#64748B] shrink-0">
                          <Clock className="w-3 h-3 text-[#D97706]" />
                          {entry.status}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#475569] leading-relaxed">
                        {entry.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
