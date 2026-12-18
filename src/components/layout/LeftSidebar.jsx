import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, X } from 'lucide-react';
import { NAVIGATION_ITEMS, isRouteActive } from '../../data/navigationConfig';

export default function LeftSidebar({ mobileOpen, onCloseMobile }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [expandedSections, setExpandedSections] = useState(() => ({
    products: location.pathname.startsWith('/products'),
    developers: location.pathname.startsWith('/developers'),
  }));

  // Auto-expand parent section when visiting /products/* or /developers
  useEffect(() => {
    setExpandedSections((prev) => ({
      ...prev,
      products: location.pathname.startsWith('/products') ? true : prev.products,
      developers: location.pathname.startsWith('/developers') ? true : prev.developers,
    }));
  }, [location.pathname]);

  const toggleSection = (id) => {
    setExpandedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAnchorClick = (targetPath, anchorId) => {
    const scrollToElement = () => {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (location.pathname === targetPath) {
      window.history.replaceState(null, '', `${targetPath}#${anchorId}`);
      scrollToElement();
    } else {
      navigate(`${targetPath}#${anchorId}`);
      setTimeout(scrollToElement, 120);
    }

    if (onCloseMobile) onCloseMobile();
  };

  const activeHash = location.hash ? location.hash.replace('#', '') : '';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E2E8F0]">
      {/* Mobile Drawer Header */}
      <div className="lg:hidden flex items-center justify-between px-5 h-16 border-b border-[#E2E8F0]">
        <span className="text-[13px] font-semibold text-[#0F172A]">Navigation</span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="p-1.5 rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Minimal Editorial Navigation List */}
      <nav
        aria-label="Contextual Sidebar Navigation"
        className="flex-1 overflow-y-auto px-3.5 py-6 space-y-1"
      >
        {NAVIGATION_ITEMS.map((item) => {
          const active = isRouteActive(item, location.pathname);
          const hasChildren = Boolean(item.isGroup && item.children);
          const hasAnchors = Boolean(item.anchors && item.anchors.length > 0);
          const isExpanded = Boolean(expandedSections[item.id]);

          // Products expandable group
          if (hasChildren) {
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleSection(item.id)}
                  aria-expanded={isExpanded}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13.5px] transition-colors duration-150 ${
                    active
                      ? 'text-[#0F172A] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] font-medium'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform duration-150 ${
                      isExpanded ? 'rotate-90 text-[#2563EB]' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="mt-1 ml-3 pl-3 border-l border-[#E2E8F0] space-y-1">
                    {item.children.map((child) => {
                      const childActive = location.pathname === child.path;
                      return (
                        <div key={child.id}>
                          <Link
                            to={child.path}
                            onClick={onCloseMobile}
                            className={`block px-3 py-1.5 text-[13px] transition-colors duration-150 ${
                              childActive
                                ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold border-l-[3px] border-[#2563EB] rounded-r-md -ml-[13px] pl-[22px]'
                                : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] rounded-md font-medium'
                            }`}
                          >
                            {child.label}
                          </Link>

                          {childActive && child.anchors && (
                            <div className="mt-1 ml-2 pl-3 border-l border-[#E2E8F0] space-y-0.5 py-0.5">
                              {child.anchors.map((anchor) => {
                                const isAnchorActive = activeHash === anchor.id;
                                return (
                                  <button
                                    key={anchor.id}
                                    type="button"
                                    onClick={() => handleAnchorClick(child.path, anchor.id)}
                                    className={`w-full text-left px-2 py-1 rounded text-[12px] transition-colors duration-150 ${
                                      isAnchorActive
                                        ? 'text-[#2563EB] font-medium'
                                        : 'text-[#64748B] hover:text-[#0F172A]'
                                    }`}
                                  >
                                    {anchor.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Developers with auto-expanding section anchors
          if (hasAnchors) {
            return (
              <div key={item.id}>
                <div className="flex items-center">
                  <Link
                    to={item.path}
                    onClick={onCloseMobile}
                    className={`flex-1 px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                      active
                        ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold border-l-[3px] border-[#2563EB] rounded-r-md'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] rounded-md font-medium'
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSection(item.id)}
                    aria-label="Toggle developer sections"
                    className="p-1.5 rounded text-[#94A3B8] hover:text-[#0F172A]"
                  >
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isExpanded ? 'rotate-90 text-[#2563EB]' : ''
                      }`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-1 ml-3 pl-3 border-l border-[#E2E8F0] space-y-0.5 py-0.5">
                    {item.anchors.map((anchor) => {
                      const isAnchorActive = active && activeHash === anchor.id;
                      return (
                        <button
                          key={anchor.id}
                          type="button"
                          onClick={() => handleAnchorClick(item.path, anchor.id)}
                          className={`w-full text-left px-2 py-1 rounded text-[12px] transition-colors duration-150 ${
                            isAnchorActive
                              ? 'text-[#2563EB] font-medium'
                              : 'text-[#64748B] hover:text-[#0F172A]'
                          }`}
                        >
                          {anchor.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Standard leaf route
          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={onCloseMobile}
              className={`block px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                active
                  ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold border-l-[3px] border-[#2563EB] rounded-r-md'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] rounded-md font-medium'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Left Rail (240px) */}
      <aside className="hidden lg:block w-[240px] shrink-0 sticky top-16 h-[calc(100vh-64px)]">
        {sidebarContent}
      </aside>

      {/* Mobile Collapsible Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[260px] max-w-[85vw] h-full z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
