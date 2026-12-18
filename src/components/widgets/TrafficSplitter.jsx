import React, { useState } from 'react';
import { Sliders, ShieldAlert, Check, RotateCcw } from 'lucide-react';

const RULE_PRESETS = [
  {
    id: 'visa_mc',
    label: 'Cards (Visa / Mastercard)',
    condition: 'payment.method == "card" && card.network in ["VISA", "MC"]',
    weights: { hdfc: 65, razorpay: 25, cashfree: 10 },
  },
  {
    id: 'high_ticket',
    label: 'High Ticket (> ₹25,000)',
    condition: 'order.amount_paise > 2500000',
    weights: { hdfc: 80, razorpay: 15, cashfree: 5 },
  },
  {
    id: 'upi_intent',
    label: 'UPI Intent Volume',
    condition: 'payment.method == "upi" && upi.flow == "intent"',
    weights: { hdfc: 40, razorpay: 35, cashfree: 25 },
  },
];

const GATEWAY_META = [
  {
    key: 'hdfc',
    name: 'HDFC Bank Acquirer',
    code: 'gw_hdfc_direct',
    tdr: 1.65,
    sr: 98.8,
    latency: 92,
  },
  {
    key: 'razorpay',
    name: 'Razorpay Enterprise PG',
    code: 'gw_rzp_live_01',
    tdr: 1.85,
    sr: 98.4,
    latency: 108,
  },
  {
    key: 'cashfree',
    name: 'Cashfree Aggregator',
    code: 'gw_cf_prod_04',
    tdr: 1.78,
    sr: 98.1,
    latency: 116,
  },
];

export default function TrafficSplitter() {
  const [activePreset, setActivePreset] = useState(RULE_PRESETS[0].id);
  const [weights, setWeights] = useState(RULE_PRESETS[0].weights);
  const [autoFallback, setAutoFallback] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const currentRule = RULE_PRESETS.find((r) => r.id === activePreset) || RULE_PRESETS[0];

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setWeights(preset.weights);
    setAutoFallback(true);
    setSavedNotice(false);
  };

  const handleWeightChange = (changedKey, newValue) => {
    const val = Math.max(0, Math.min(100, Number(newValue)));
    const otherKeys = Object.keys(weights).filter((k) => k !== changedKey);
    const remaining = 100 - val;
    const currentOtherSum = otherKeys.reduce((acc, k) => acc + weights[k], 0);

    let nextWeights = { ...weights, [changedKey]: val };

    if (currentOtherSum === 0) {
      const half = Math.floor(remaining / 2);
      nextWeights[otherKeys[0]] = half;
      nextWeights[otherKeys[1]] = remaining - half;
    } else {
      const firstShare = Math.round((weights[otherKeys[0]] / currentOtherSum) * remaining);
      nextWeights[otherKeys[0]] = firstShare;
      nextWeights[otherKeys[1]] = remaining - firstShare;
    }

    setWeights(nextWeights);
    setSavedNotice(false);
  };

  const blendedTdr = GATEWAY_META.reduce(
    (sum, gw) => sum + (gw.tdr * weights[gw.key]) / 100,
    0
  ).toFixed(2);

  const blendedSr = (
    GATEWAY_META.reduce((sum, gw) => sum + (gw.sr * weights[gw.key]) / 100, 0) +
    (autoFallback ? 0.65 : 0)
  ).toFixed(2);

  const blendedLatency = Math.round(
    GATEWAY_META.reduce((sum, gw) => sum + (gw.latency * weights[gw.key]) / 100, 0)
  );

  const handlePublish = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  const policyJson = JSON.stringify(
    {
      rule_id: `rule_${activePreset}`,
      condition: currentRule.condition,
      auto_fallback: autoFallback,
      fallback_threshold_ms: 1500,
      distribution: GATEWAY_META.map((gw) => ({
        gateway: gw.code,
        weight_pct: weights[gw.key],
      })),
    },
    null,
    2
  );

  return (
    <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden shadow-sm">
      {/* Top Toolbar */}
      <div className="px-5 py-3.5 bg-[#F5FAFF] border-b border-[#DCE7F5] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#022873]" />
          <span className="text-[13.5px] font-semibold text-[#0F172A]">
            No-Code Traffic Split Simulator
          </span>
          <span className="text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
            LIVE SANDBOX
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset(currentRule)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#475569] bg-white border border-[#DCE7F5] hover:border-[#022873] hover:text-[#022873] transition-colors duration-150"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[12px] font-semibold text-white bg-[#022873] hover:bg-[#001F3F] transition-colors duration-150"
          >
            {savedNotice ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Rule Staged</span>
              </>
            ) : (
              <span>Stage Routing Rule</span>
            )}
          </button>
        </div>
      </div>

      {/* Confirmation Banner when Rule is Staged */}
      {savedNotice && (
        <div className="px-5 py-2.5 bg-[#ECFDF5] border-b border-[#A7F3D0] flex items-center justify-between gap-2 text-[12px] text-[#065F46]">
          <span className="font-medium">
            ✓ Rule staged in preview: HDFC {weights.hdfc}% / Razorpay {weights.razorpay}% / Cashfree{' '}
            {weights.cashfree}% ({autoFallback ? 'Auto-Fallback ON' : 'Auto-Fallback OFF'})
          </span>
          <span className="font-mono text-[11px] text-[#059669]">SANDBOX DEMO</span>
        </div>
      )}

      {/* Rule Selector Tabs */}
      <div className="px-5 py-3 border-b border-[#DCE7F5] flex flex-wrap items-center gap-2 bg-white">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mr-1">
          Rule Scope:
        </span>
        {RULE_PRESETS.map((preset) => {
          const isSelected = preset.id === activePreset;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium border transition-colors duration-150 ${
                isSelected
                  ? 'bg-[#EBF4FF] text-[#022873] border-[#C2D2F2] font-semibold'
                  : 'bg-[#F5FAFF] text-[#475569] border-[#DCE7F5] hover:text-[#0F172A]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE7F5]">
        {/* Left: Interactive Gateway Sliders */}
        <div className="lg:col-span-7 p-5 space-y-5">
          {/* Distribution Bar */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] mb-2">
              <span>TRAFFIC ALLOCATION BAR</span>
              <span className="text-[#0F172A] font-semibold tabular-nums">TOTAL: 100%</span>
            </div>
            <div className="h-3 w-full rounded-sm overflow-hidden flex border border-[#DCE7F5]">
              <div
                style={{ width: `${weights.hdfc}%` }}
                className="bg-[#022873] transition-all duration-150"
                title={`HDFC Bank: ${weights.hdfc}%`}
              />
              <div
                style={{ width: `${weights.razorpay}%` }}
                className="bg-[#F59E0B] transition-all duration-150"
                title={`Razorpay: ${weights.razorpay}%`}
              />
              <div
                style={{ width: `${weights.cashfree}%` }}
                className="bg-[#94A3B8] transition-all duration-150"
                title={`Cashfree: ${weights.cashfree}%`}
              />
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            {GATEWAY_META.map((gw, idx) => {
              const dotColor =
                idx === 0 ? 'bg-[#022873]' : idx === 1 ? 'bg-[#F59E0B]' : 'bg-[#94A3B8]';
              return (
                <div
                  key={gw.key}
                  className="p-3.5 rounded-lg border border-[#DCE7F5] bg-[#F5FAFF]/70"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-sm ${dotColor}`} />
                      <span className="text-[13px] font-semibold text-[#0F172A]">
                        {gw.name}
                      </span>
                      <span className="hidden sm:inline text-[11px] font-mono text-[#64748B]">
                        {gw.code}
                      </span>
                    </div>
                    <span className="text-[14px] font-mono font-bold text-[#022873] tabular-nums">
                      {weights[gw.key]}%
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={weights[gw.key]}
                    onChange={(e) => handleWeightChange(gw.key, e.target.value)}
                    aria-label={`${gw.name} traffic weight percentage`}
                    className="w-full fintech-slider"
                  />

                  <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-[#64748B] tabular-nums">
                    <span>TDR: {gw.tdr}%</span>
                    <span>Base SR: {gw.sr}%</span>
                    <span>P95: {gw.latency}ms</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Auto-Fallback Switch */}
          <div className="flex items-center justify-between p-3.5 rounded-lg border border-[#DCE7F5] bg-white">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#022873] mt-0.5 shrink-0" />
              <div>
                <div className="text-[13px] font-semibold text-[#0F172A]">
                  Automatic Failover Cascading
                </div>
                <div className="text-[12px] text-[#475569]">
                  Instantly reroute to next healthy processor if auth success drops below 92%.
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={autoFallback}
              onClick={() => setAutoFallback((prev) => !prev)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 ${
                autoFallback ? 'bg-[#022873]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-150 ${
                  autoFallback ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right: Projected Telemetry & Generated JSON Policy */}
        <div className="lg:col-span-5 p-5 flex flex-col justify-between bg-[#F5FAFF]/60">
          <div>
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
              Projected Outcome (30-Day Model)
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-lg bg-white border border-[#DCE7F5]">
                <div className="text-[10.5px] font-mono text-[#64748B]">Success Rate</div>
                <div className="mt-1 text-[16px] font-mono font-bold text-[#059669] tabular-nums">
                  {Math.min(99.65, Number(blendedSr)).toFixed(2)}%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#DCE7F5]">
                <div className="text-[10.5px] font-mono text-[#64748B]">Blended TDR</div>
                <div className="mt-1 text-[16px] font-mono font-bold text-[#0F172A] tabular-nums">
                  {blendedTdr}%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#DCE7F5]">
                <div className="text-[10.5px] font-mono text-[#64748B]">Avg Latency</div>
                <div className="mt-1 text-[16px] font-mono font-bold text-[#0F172A] tabular-nums">
                  {blendedLatency}ms
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
                  Compiled Policy JSON
                </span>
                <span className="text-[10.5px] font-mono text-[#022873] font-medium">
                  PUT /v1/routing/rules
                </span>
              </div>
              <pre className="p-3.5 rounded-lg bg-[#0F172A] text-[#E2E8F0] text-[11.5px] font-mono overflow-x-auto leading-relaxed border border-[#1E293B]">
                <code>{policyJson}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
