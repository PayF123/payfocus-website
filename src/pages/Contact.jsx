import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Building2,
  Loader2,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!supabase) {
      setErrorMsg(
        'Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.'
      );
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('contact_requests').insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        },
      ]);

      if (error) {
        throw error;
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Unable to submit your request right now. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <section className="pb-6 border-b border-[#DCE7F5] space-y-2.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
          ENTERPRISE CONTACT &amp; SALES
        </div>
        <h1 className="text-[32px] sm:text-[36px] font-bold text-[#0F172A] leading-tight">
          Speak with payfocus Solutions Engineering
        </h1>
        <p className="max-w-2xl text-[15px] text-[#475569] leading-relaxed">
          Request a tailored architecture walkthrough, sandbox API credentials, or volume pricing
          for Payment Orchestration and 24x7 Payouts.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Enterprise Inquiry Form */}
        <div className="lg:col-span-7 fintech-card p-6 sm:p-7">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2 className="text-[20px] font-bold text-[#0F172A]">
                Enterprise Inquiry Received
              </h2>
              <p className="max-w-md mx-auto text-[14px] text-[#475569] leading-relaxed">
                Thank you, <span className="font-semibold text-[#0F172A]">{formData.name}</span>.
                Your request has been saved and our team will respond to{' '}
                <span className="font-mono">{formData.email}</span> within 4 business hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMsg('');
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    message: '',
                  });
                }}
                className="px-4 py-2 rounded-lg text-[13px] font-medium border border-[#93B4E8] text-[#022873] hover:bg-[#EBF4FF]"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="pb-3 border-b border-[#DCE7F5]">
                <h2 className="text-[18px] font-bold text-[#0F172A]">Enterprise Inquiry Form</h2>
                <p className="text-[12.5px] text-[#64748B]">
                  All fields marked with * are required for routing to the right engineering desk.
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#B91C1C] flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[13px] font-medium text-[#0F172A] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    disabled={loading}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Arijeet Sinha"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-[#0F172A] mb-1.5"
                  >
                    Work Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={loading}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="arijeetsinha@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873] disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[13px] font-medium text-[#0F172A] mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  disabled={loading}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873] disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[13px] font-medium text-[#0F172A] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  disabled={loading}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your company name, monthly volume, or integration requirements..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873] disabled:opacity-60"
                />
              </div>

              <div className="pt-1 flex items-center justify-between gap-4">
                <span className="text-[11.5px] font-mono text-[#64748B]">
                  Response SLA: &lt; 4 business hours
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[13.5px] font-semibold transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Office Details & Support Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="fintech-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#022873]">
              <Building2 className="w-3.5 h-3.5" />
              <span>Corporate Offices</span>
            </div>

            <div className="space-y-4 divide-y divide-[#DCE7F5]">
              <div className="space-y-1">
                <div className="text-[14.5px] font-bold text-[#0F172A]">Bengaluru Headquarters</div>
                <div className="flex items-start gap-2 text-[13px] text-[#475569]">
                  <MapPin className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
                  <span>
                    Level 8, Prestige Trade Tower, Palace Road, Bengaluru, Karnataka 560001
                  </span>
                </div>
              </div>

              <div className="pt-4 space-y-1">
                <div className="text-[14.5px] font-bold text-[#0F172A]">Mumbai Enterprise Desk</div>
                <div className="flex items-start gap-2 text-[13px] text-[#475569]">
                  <MapPin className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
                  <span>
                    One BKC, C-Wing, Bandra Kurla Complex, Mumbai, Maharashtra 400051
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="fintech-card p-6 space-y-3.5">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
              Direct Channels
            </div>

            <div className="space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#475569] inline-flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#022873]" />
                  Enterprise Sales
                </span>
                <span className="font-mono text-[12px] text-[#0F172A]">enterprise@payfocus.in</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#475569] inline-flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#022873]" />
                  API &amp; Integration
                </span>
                <span className="font-mono text-[12px] text-[#0F172A]">developers@payfocus.in</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#475569] inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#059669]" />
                  NOC / Incident Desk
                </span>
                <span className="font-mono text-[12px] text-[#059669] font-medium">24x7x365 Live</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
