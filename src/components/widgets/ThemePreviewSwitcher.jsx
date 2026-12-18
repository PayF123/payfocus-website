import React, { useState, useEffect, useRef } from 'react';
import { Palette, X, Check } from 'lucide-react';

export const BACKGROUND_THEMES = [
  {
    id: 'default',
    name: 'Default Navy',
    canvas: '#F0F7FF',
    band: '#F5FAFF',
    border: '#DCE7F5',
    primary: '#022873',
    primaryDark: '#001F3F',
    primarySoft: '#EBF4FF',
    primaryBorder: '#C2D2F2',
    ctaBg: '#001F3F',
    imgFilter: 'none',
  },
  {
    id: 'indigo',
    name: 'Royal Indigo',
    canvas: '#F6F4FF',
    band: '#EDE9FE',
    border: '#DDD6FE',
    primary: '#5B21B6',
    primaryDark: '#4C1D95',
    primarySoft: '#F3E8FF',
    primaryBorder: '#C4B5FD',
    ctaBg: '#2E1065',
    imgFilter: 'hue-rotate(38deg) saturate(1.12)',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Slate',
    canvas: '#F1F5F9',
    band: '#E2E8F0',
    border: '#CBD5E1',
    primary: '#1D4ED8',
    primaryDark: '#1E3A8A',
    primarySoft: '#EFF6FF',
    primaryBorder: '#BFDBFE',
    ctaBg: '#0F172A',
    imgFilter: 'hue-rotate(-8deg) saturate(1.1) contrast(1.03)',
  },
  {
    id: 'emerald',
    name: 'Forest Teal',
    canvas: '#F0FDF9',
    band: '#DCFCE7',
    border: '#A7F3D0',
    primary: '#0F766E',
    primaryDark: '#115E59',
    primarySoft: '#CCFBF1',
    primaryBorder: '#5EEAD4',
    ctaBg: '#134E4A',
    imgFilter: 'hue-rotate(-46deg) saturate(0.95)',
  },
  {
    id: 'platinum',
    name: 'Warm Platinum',
    canvas: '#F7F6F3',
    band: '#EFECE6',
    border: '#E2DDD5',
    primary: '#1E293B',
    primaryDark: '#0F172A',
    primarySoft: '#F1F5F9',
    primaryBorder: '#CBD5E1',
    ctaBg: '#18181B',
    imgFilter: 'saturate(0.32) contrast(1.06)',
  },
];

export default function ThemePreviewSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('default');
  const panelRef = useRef(null);

  const activeTheme =
    BACKGROUND_THEMES.find((t) => t.id === activeId) || BACKGROUND_THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-pf-theme', activeTheme.id);
    root.style.setProperty('--pf-canvas', activeTheme.canvas);
    root.style.setProperty('--pf-band', activeTheme.band);
    root.style.setProperty('--pf-border', activeTheme.border);
    root.style.setProperty('--pf-primary', activeTheme.primary);
    root.style.setProperty('--pf-primary-dark', activeTheme.primaryDark);
    root.style.setProperty('--pf-primary-soft', activeTheme.primarySoft);
    root.style.setProperty('--pf-primary-border', activeTheme.primaryBorder);
    root.style.setProperty('--pf-cta-bg', activeTheme.ctaBg);
    root.style.setProperty('--pf-img-filter', activeTheme.imgFilter);
  }, [activeTheme]);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  return (
    <div
      ref={panelRef}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[9999] flex items-center"
    >
      {/* Compact Popover Panel (opens cleanly to the left of the docked edge tab) */}
      {open && (
        <div
          role="dialog"
          aria-label="Theme Palette Preview"
          className="mr-2 w-[216px] bg-white/95 backdrop-blur-md border border-[#CBD5E1] rounded-xl shadow-xl shadow-[#0F172A]/15 overflow-hidden"
        >
          <div className="px-3 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <span className="text-[11.5px] font-semibold text-[#0F172A]">Theme Palette</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme palette"
              className="p-0.5 rounded text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-1.5 space-y-0.5">
            {BACKGROUND_THEMES.map((theme) => {
              const isSelected = theme.id === activeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setActiveId(theme.id)}
                  className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#F1F5F9] font-semibold'
                      : 'hover:bg-[#F8FAFC] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-5 h-5 rounded border border-[#CBD5E1] shrink-0 overflow-hidden flex flex-col"
                      aria-hidden="true"
                    >
                      <span className="h-[55%] w-full" style={{ backgroundColor: theme.primary }} />
                      <span className="h-[45%] w-full" style={{ backgroundColor: theme.canvas }} />
                    </span>
                    <span
                      className="text-[12px] truncate"
                      style={{ color: isSelected ? theme.primary : '#1E293B' }}
                    >
                      {theme.name}
                    </span>
                  </div>

                  {isSelected && (
                    <span
                      className="w-4 h-4 rounded-full text-white flex items-center justify-center shrink-0"
                      style={{ backgroundColor: theme.primary }}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Ultra-Slim Docked Right-Edge Handle Tab */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle theme palette preview"
        title="Preview Color Themes"
        className="flex flex-col items-center gap-1.5 px-2 py-2.5 rounded-l-xl bg-white/95 backdrop-blur-md border border-r-0 border-[#CBD5E1] shadow-md shadow-[#0F172A]/10 hover:bg-[#F8FAFC] transition-all duration-150"
      >
        <Palette className="w-4 h-4" style={{ color: activeTheme.primary }} />
        <div className="flex flex-col gap-1" aria-hidden="true">
          {BACKGROUND_THEMES.map((t) => (
            <span
              key={t.id}
              className={`w-2 h-2 rounded-full transition-transform ${
                t.id === activeId ? 'scale-125 ring-1 ring-offset-1 ring-[#0F172A]' : 'opacity-60'
              }`}
              style={{ backgroundColor: t.primary }}
            />
          ))}
        </div>
      </button>
    </div>
  );
}
