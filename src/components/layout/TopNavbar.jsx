import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { NAVIGATION_ITEMS, LOGIN_NAV_ITEM, isRouteActive } from '../../data/navigationConfig';

export function PayFocusLogo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 sm:gap-3 px-3 py-1.5 rounded-lg bg-[#012060] hover:bg-[#022873] border border-[#022873]/40 shadow-sm transition-colors duration-150 focus:outline-none shrink-0"
    >
      <img
        src="/images/payfocus-logo.png"
        alt="PayFocus"
        className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
      />
      <div className="flex flex-col leading-none">
        <div
          className="flex items-baseline font-normal tracking-wide text-[#E8CCB7] select-none"
          aria-label="PayFocus"
        >
          <span className="text-[19px] sm:text-[22px] leading-none">P</span>
          <span className="text-[14px] sm:text-[16px] leading-none">AY</span>
          <span className="text-[19px] sm:text-[22px] leading-none">F</span>
          <span className="text-[14px] sm:text-[16px] leading-none">OCUS</span>
        </div>
        <span className="text-[8.5px] sm:text-[9.5px] font-normal tracking-tight text-[#E8CCB7]/95 mt-1 whitespace-nowrap">
          Connecting You to the Future of Payment
        </span>
      </div>
    </Link>
  );
}

export default function TopNavbar() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleMouseEnter = (id) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  const isLoginActive = location.pathname === LOGIN_NAV_ITEM.path;

  return (
    <header className="relative z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE7F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <PayFocusLogo />
        </div>

        {/* Center: Horizontal Navigation with Hover-Triggered Dropdowns */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center h-full gap-1">
          {NAVIGATION_ITEMS.map((item) => {
            const active = isRouteActive(item, location.pathname);

            if (item.isDropdown && item.children) {
              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    to={item.path}
                    aria-expanded={isOpen}
                    className={`relative h-full px-3.5 inline-flex items-center gap-1 text-[14px] font-medium transition-colors duration-150 ${
                      active
                        ? 'text-[#022873] font-semibold'
                        : 'text-[#334155] hover:text-[#022873]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#022873]' : ''
                      }`}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#022873] rounded-t-full" />
                    )}
                  </Link>

                  {/* Hover Dropdown Panel */}
                  <div
                    className={`absolute top-[60px] left-0 pt-1.5 z-50 transition-all duration-150 ${
                      isOpen
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-1 pointer-events-none'
                    }`}
                  >
                    <div
                      className={`${
                        item.id === 'developers' ? 'w-[360px]' : 'w-[340px]'
                      } bg-white border border-[#DCE7F5] rounded-xl shadow-lg shadow-[#0F172A]/5 p-2`}
                    >
                      <div className="px-3 py-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#64748B] border-b border-[#F1F5F9] mb-1 flex items-center justify-between">
                        <span>
                          {item.id === 'products' ? 'Core Products' : 'API Reference Sections'}
                        </span>
                        <span className="text-[#D97706] font-semibold">payfocus</span>
                      </div>
                      <div className="space-y-0.5">
                        {item.children.map((child) => {
                          const childPath = child.path.split('#')[0];
                          const childHash = child.path.split('#')[1] || '';
                          const currentHash = location.hash.replace('#', '');
                          const childActive =
                            location.pathname === childPath &&
                            (!childHash || currentHash === childHash);

                          return (
                            <Link
                              key={child.id}
                              to={child.path}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-3 py-2.5 rounded-lg border transition-colors duration-150 ${
                                childActive
                                  ? 'bg-[#EBF4FF] border-[#C2D2F2]'
                                  : 'border-transparent hover:bg-[#F0F7FF] hover:border-[#DBEAFE]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-[13.5px] font-semibold ${
                                    childActive ? 'text-[#022873]' : 'text-[#0F172A]'
                                  }`}
                                >
                                  {child.label}
                                </span>
                                <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                                  {child.badge}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[12px] text-[#475569] leading-snug">
                                {child.tagline}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.path}
                className={`relative h-full px-3.5 inline-flex items-center text-[14px] font-medium transition-colors duration-150 ${
                  active
                    ? 'text-[#022873] font-semibold'
                    : 'text-[#334155] hover:text-[#022873]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#022873] rounded-t-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Login CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <Link
            to={LOGIN_NAV_ITEM.path}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors duration-150 ${
              isLoginActive
                ? 'bg-[#001F3F] text-white'
                : 'bg-[#022873] hover:bg-[#001F3F] text-white'
            }`}
          >
            <span>{LOGIN_NAV_ITEM.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE7F5] text-[#0F172A] hover:bg-[#F0F7FF] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#DCE7F5] px-4 py-4 space-y-2 shadow-lg">
          {NAVIGATION_ITEMS.map((item) => {
            const active = isRouteActive(item, location.pathname);
            return (
              <div key={item.id} className="space-y-1">
                <Link
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-[14px] font-medium ${
                    active
                      ? 'bg-[#EBF4FF] text-[#022873] font-semibold'
                      : 'text-[#334155] hover:bg-[#F0F7FF]'
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1 border-l-2 border-[#DCE9FA] ml-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.id}
                        to={child.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-1.5 rounded-md text-[13px] text-[#475569] hover:text-[#022873] hover:bg-[#EBF4FF]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}
