import React, { useState } from 'react';
import { ArrowRight, RefreshCw, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';

export default function RoutingDiagram({ variant = 'home' }) {
  const [simulateFailover, setSimulateFailover] = useState(false);

  const isOrchestration = variant === 'orchestration';
  const sourceLabel = isOrchestration ? 'Your Checkout' : 'Customer Checkout';
  const sourceSub = isOrchestration ? 'Web & Mobile App' : 'Cards, UPI & NetBanking';
  const routerLabel = isOrchestration ? 'payfocus Smart Router' : 'payfocus Router';

  const gateways = isOrchestration
    ? [
        {
          id: 'acq-a',
          name: 'Acquirer A (HDFC)',
          share: simulateFailover ? '0%' : '65%',
          latency: simulateFailover ? 'Outage' : '94ms',
          sr: simulateFailover ? 'Offline' : '98.7% Success',
          status: simulateFailover ? 'degraded' : 'active',
        },
        {
          id: 'acq-b',
          name: 'Acquirer B (ICICI)',
          share: simulateFailover ? '80%' : '35%',
          latency: '112ms',
          sr: '98.4% Success',
          status: 'active',
          failoverTarget: simulateFailover,
        },
        {
          id: 'upi',
          name: 'UPI Direct',
          share: simulateFailover ? '20%' : 'UPI',
          latency: '78ms',
          sr: '99.2% Success',
          status: 'active',
        },
      ]
    : [
        {
          id: 'gw-a',
          name: 'Gateway A',
          share: simulateFailover ? '0%' : '65%',
          latency: simulateFailover ? 'Outage' : '92ms',
          sr: simulateFailover ? 'Offline' : '98.6% Success',
          status: simulateFailover ? 'degraded' : 'active',
        },
        {
          id: 'gw-b',
          name: 'Gateway B',
          share: simulateFailover ? '75%' : '25%',
          latency: '108ms',
          sr: '98.3% Success',
          status: 'active',
          failoverTarget: simulateFailover,
        },
        {
          id: 'upi',
          name: 'UPI Direct',
          share: simulateFailover ? '25%' : '10%',
          latency: '74ms',
          sr: '99.1% Success',
          status: 'active',
        },
      ];

  return (
    <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div className="px-4 py-3 bg-[#F5FAFF] border-b border-[#DCE7F5] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#022873]" />
          <span className="text-[12.5px] font-semibold text-[#0F172A]">
            Smart Payment Routing Flow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSimulateFailover((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium border transition-colors duration-150 ${
              simulateFailover
                ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#022873] hover:text-[#022873]'
            }`}
          >
            <RefreshCw className="w-3 h-3" />
            <span>{simulateFailover ? 'Restore Primary Gateway' : 'Test Gateway Outage'}</span>
          </button>
        </div>
      </div>

      {/* Schematic Diagram Body */}
      <div className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Column 1: Source Node */}
          <div className="md:col-span-3">
            <div className="p-3.5 rounded-lg border border-[#DCE7F5] bg-[#F5FAFF]">
              <div className="text-[10.5px] font-medium uppercase tracking-wider text-[#64748B]">
                Step 1
              </div>
              <div className="mt-1 text-[13.5px] font-semibold text-[#0F172A]">
                {sourceLabel}
              </div>
              <div className="mt-1 text-[11.5px] text-[#475569]">{sourceSub}</div>
              <div className="mt-2.5 pt-2 border-t border-[#DCE7F5] flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                <span>Amount</span>
                <span className="text-[#0F172A] font-semibold">₹48,500</span>
              </div>
            </div>
          </div>

          {/* Connector 1 */}
          <div className="hidden md:flex md:col-span-1 justify-center">
            <div className="flex items-center w-full">
              <div className="h-[1.5px] flex-1 bg-[#CBD5E1]" />
              <ArrowRight className="w-3.5 h-3.5 text-[#022873] -ml-1 shrink-0" />
            </div>
          </div>

          {/* Column 2: payfocus Smart Router */}
          <div className="md:col-span-3">
            <div className="p-3.5 rounded-lg border-2 border-[#022873] bg-[#EBF4FF]/70">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#022873]">
                  Step 2
                </span>
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              </div>
              <div className="mt-1 text-[13.5px] font-bold text-[#0F172A]">
                {routerLabel}
              </div>
              <div className="mt-2 space-y-1 text-[11px] text-[#334155]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Speed</span>
                  <span className="font-mono tabular-nums font-medium">11ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Mode</span>
                  <span className="text-[#022873] font-semibold">
                    {simulateFailover ? 'Auto-Backup' : 'Smart Split'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="hidden md:flex md:col-span-1 justify-center">
            <div className="flex items-center w-full">
              <div className="h-[1.5px] flex-1 bg-[#022873]" />
              <ArrowRight className="w-3.5 h-3.5 text-[#022873] -ml-1 shrink-0" />
            </div>
          </div>

          {/* Column 3: Downstream Gateways */}
          <div className="md:col-span-4 space-y-2">
            {gateways.map((gw) => {
              const isDegraded = gw.status === 'degraded';
              return (
                <div
                  key={gw.id}
                  className={`p-2.5 rounded-lg border transition-colors duration-150 ${
                    isDegraded
                      ? 'bg-[#FEF2F2]/60 border-[#FECACA]'
                      : gw.failoverTarget
                      ? 'bg-[#EBF4FF] border-[#022873]'
                      : 'bg-white border-[#DCE7F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {isDegraded ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                      )}
                      <span className="text-[12.5px] font-semibold text-[#0F172A] truncate">
                        {gw.name}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded tabular-nums ${
                        isDegraded
                          ? 'bg-[#FEE2E2] text-[#B91C1C]'
                          : 'bg-[#EBF4FF] text-[#022873]'
                      }`}
                    >
                      {gw.share}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#64748B]">
                    <span className="font-mono">{gw.latency}</span>
                    <span className={isDegraded ? 'text-[#B91C1C] font-medium' : 'text-[#059669] font-medium'}>
                      {gw.sr}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div className="mt-4 pt-3 border-t border-[#DCE7F5] flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="text-[#475569]">
            {simulateFailover ? (
              <span className="text-[#B91C1C] font-medium">
                Primary gateway offline — payments automatically shifted to backup in 84ms.
              </span>
            ) : (
              <span className="text-[#334155]">
                Sample payment ₹48,500 (Visa) routed to Primary Gateway — Approved.
              </span>
            )}
          </div>
          <span className="px-2 py-0.5 rounded bg-[#FFFBEB] border border-[#FDE68A] text-[10.5px] font-mono text-[#B45309] font-semibold">
            ZERO DOWNTIME
          </span>
        </div>
      </div>
    </div>
  );
}
