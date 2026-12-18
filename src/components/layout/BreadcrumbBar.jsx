import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { getBreadcrumbs, PAGE_SECTIONS } from '../../data/navigationConfig';

export default function BreadcrumbBar() {
  const location = useLocation();
  const sections = PAGE_SECTIONS[location.pathname] || [];

  const [activeSectionId, setActiveSectionId] = useState('');
  const [sectionMenuOpen, setSectionMenuOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const scrollLockUntilRef = useRef(0);

  // Sync active section from URL hash or default to first section on route/hash change
  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId && sections.some((s) => s.id === hashId)) {
      setActiveSectionId(hashId);
      // Pause scroll-spy briefly while smooth scroll animates to the clicked section
      scrollLockUntilRef.current = Date.now() + 800;
    } else if (sections.length > 0) {
      setActiveSectionId(sections[0].id);
    } else {
      setActiveSectionId('');
    }
    setSectionMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Live Scroll-Spy: automatically update active section in breadcrumb as user scrolls
  useEffect(() => {
    if (sections.length === 0) return;

    const handleScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;

      // If scrolled near the bottom of the page (accounting for footer), highlight the last section
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160;
      if (nearBottom) {
        setActiveSectionId(sections[sections.length - 1].id);
        return;
      }

      const scrollOffset = 200;
      let currentId = sections[0].id;

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= scrollOffset) {
            currentId = sec.id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, sections]);

  const scrollToSection = (sectionId) => {
    scrollLockUntilRef.current = Date.now() + 900;
    setActiveSectionId(sectionId);
    setSectionMenuOpen(false);
    window.history.replaceState(null, '', `${location.pathname}#${sectionId}`);
    const el = document.getElementById(sectionId);
    if (el) {
      const targetTop = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  };

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setSectionMenuOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setSectionMenuOpen(false);
    }, 150);
  };

  const crumbs = getBreadcrumbs(location.pathname, location.hash, activeSectionId);

  return (
    <div
      className="relative z-40 backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'color-mix(in srgb, var(--pf-canvas) 95%, transparent)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center">
        {/* Left: Sticky Clickable Breadcrumb Trail with Hover Section Dropdown */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1 sm:gap-1.5 text-[12px] sm:text-[12.5px] min-w-0 flex-wrap sm:flex-nowrap"
        >
          <span className="hidden sm:inline text-[#64748B] font-medium mr-0.5 shrink-0">
            You are here:
          </span>
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            const showHoverDropdown = crumb.isSection && sections.length > 0;
            // On very small mobile screens, hide intermediate parent segments when breadcrumb has 4 items (e.g. Home / Products / Payment Orchestration / Section)
            const hideOnMobile = crumbs.length >= 4 && index < 2;

            return (
              <React.Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && (
                  <span
                    className={`${
                      hideOnMobile || (crumbs.length >= 4 && index === 2) ? 'hidden sm:inline' : ''
                    } text-[#94A3B8] mx-0.5 shrink-0`}
                  >
                    /
                  </span>
                )}

                {showHoverDropdown ? (
                  <div
                    className="relative inline-flex items-center shrink-0"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setSectionMenuOpen((prev) => !prev)}
                      aria-expanded={sectionMenuOpen}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#C2D2F2] text-[#022873] font-semibold hover:border-[#022873] transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>{crumb.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          sectionMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Hover/Tap Dropdown of All Page Sections */}
                    <div
                      className={`absolute top-full left-0 pt-1.5 z-50 transition-all duration-150 ${
                        sectionMenuOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 -translate-y-1 pointer-events-none'
                      }`}
                    >
                      <div className="w-[220px] bg-white border border-[#C2D2F2] rounded-lg shadow-lg shadow-[#0F172A]/10 p-1.5">
                        <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B] border-b border-[#F1F5F9] mb-1">
                          Jump to Section
                        </div>
                        {sections.map((sec) => {
                          const isCurrent = sec.id === activeSectionId;
                          return (
                            <button
                              key={sec.id}
                              type="button"
                              onClick={() => scrollToSection(sec.id)}
                              className={`w-full text-left px-2.5 py-1.5 rounded-md text-[12.5px] transition-colors duration-150 ${
                                isCurrent
                                  ? 'bg-[#EBF4FF] text-[#022873] font-semibold'
                                  : 'text-[#475569] hover:bg-[#F5FAFF] hover:text-[#022873]'
                              }`}
                            >
                              {sec.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : isLast ? (
                  <Link
                    to={crumb.path}
                    aria-current="page"
                    className={`${
                      hideOnMobile ? 'hidden sm:inline' : ''
                    } font-semibold text-[#022873] hover:underline whitespace-nowrap`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <Link
                    to={crumb.path}
                    className={`${
                      hideOnMobile ? 'hidden sm:inline' : ''
                    } text-[#334155] hover:text-[#022873] font-medium transition-colors duration-150 whitespace-nowrap`}
                  >
                    {crumb.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
