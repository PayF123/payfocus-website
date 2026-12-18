import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(
      `Prototype preview: Sign-in request captured for ${email || 'user@company.com'}.`
    );
  };

  const handleSso = () => {
    setNotice('Prototype preview: Enterprise SSO (SAML 2.0 / OIDC) flow ready for backend integration.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center">
      <div className="w-full max-w-[430px] space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#B45309]">
            payfocus ACCOUNT ACCESS
          </div>
          <h1 className="text-[28px] font-bold text-[#0F172A]">Sign in to payfocus</h1>
          <p className="text-[14px] text-[#475569]">
            Access your payfocus workspace with your work email or enterprise SSO.
          </p>
        </div>

        <div className="fintech-card p-7 space-y-5 shadow-sm">
          {notice && (
            <div className="p-3 rounded-lg bg-[#EBF4FF] border border-[#C2D2F2] text-[12.5px] text-[#001F3F] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#022873] shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-[13px] font-medium text-[#0F172A] mb-1.5"
              >
                Work Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arijeetsinha@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-[13px] font-medium text-[#0F172A]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setNotice('Password reset link will be sent to your verified work email.')
                  }
                  className="text-[12.5px] font-medium text-[#022873] hover:text-[#001F3F]"
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#022873] focus:ring-1 focus:ring-[#022873]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#022873] hover:bg-[#001F3F] text-white text-[14px] font-semibold transition-colors duration-150"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#DCE7F5]" />
            <span className="mx-3 text-[11px] font-mono uppercase text-[#94A3B8]">OR</span>
            <div className="flex-grow border-t border-[#DCE7F5]" />
          </div>

          <button
            type="button"
            onClick={handleSso}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#EBF4FF] text-[#0F172A] border border-[#93B4E8] hover:border-[#022873] text-[13.5px] font-medium transition-colors duration-150"
          >
            <KeyRound className="w-4 h-4 text-[#022873]" />
            <span>Sign in with Enterprise SSO</span>
          </button>

          <div className="pt-3 border-t border-[#DCE7F5] flex items-center justify-between text-[11.5px] font-mono text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
              MFA Protected
            </span>
            <span>TLS 1.3</span>
          </div>
        </div>

        <p className="text-center text-[13px] text-[#64748B]">
          New to payfocus?{' '}
          <Link to="/contact" className="font-semibold text-[#022873] hover:text-[#001F3F]">
            Contact sales
          </Link>
        </p>
      </div>
    </div>
  );
}
