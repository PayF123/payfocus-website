import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import TopNavbar from './TopNavbar';
import BreadcrumbBar from './BreadcrumbBar';
import Footer from './Footer';
import ThemePreviewSwitcher from '../widgets/ThemePreviewSwitcher';

export default function MainLayout({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const targetTop = el.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-theme-canvas text-[#0F172A] transition-colors duration-200">
      {/* Unified Sticky Header Shell (prevents mobile Chrome overlap/clipping) */}
      <div className="sticky top-0 z-50 w-full">
        <TopNavbar />
        <BreadcrumbBar />
      </div>
      <main className="flex-1 w-full overflow-x-clip">{children}</main>
      <Footer />
      <ThemePreviewSwitcher />
    </div>
  );
}
