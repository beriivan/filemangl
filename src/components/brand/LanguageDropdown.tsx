import React, { useEffect, useRef, useState } from 'react';
import { SupportedLocale } from '../../core/contracts/types';
import { LOCALE_LIST } from '../../core/i18n/I18nProvider';
import { ChevronDown, Check } from 'lucide-react';

export interface LanguageDropdownProps {
  locale: SupportedLocale;
  onSelectLocale: (locale: SupportedLocale) => void;
  compact?: boolean;
}

export const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
  locale,
  onSelectLocale,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeMeta =
    LOCALE_LIST.find((l) => l.code === locale) || LOCALE_LIST[0];

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutsideClick);
    return () => window.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block text-left shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${activeMeta.label} (${activeMeta.code.toUpperCase()})`}
        className={`flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition ${
          compact
            ? 'min-w-[68px] h-9 px-2 rounded-[10px] bg-white/[0.05] hover:border-[#38BDF8] border border-white/[0.08] text-[11.5px] font-bold text-slate-100'
            : 'min-w-[84px] h-[34px] sm:h-[38px] px-2.5 rounded-[10px] bg-white/[0.05] hover:border-[#38BDF8] border border-white/[0.08] text-[12px] font-bold text-slate-100'
        }`}
        title={`${activeMeta.label} (${activeMeta.code.toUpperCase()})`}
      >
        <span
          className="material-symbols-outlined text-[16px] text-[#00C8FF] leading-none shrink-0"
          aria-hidden="true"
        >
          language
        </span>
        <span className="font-bold uppercase tracking-wide tabular-nums">
          {activeMeta.code}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180 text-white' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      <div
        role="listbox"
        className={`${
          open ? 'block' : 'hidden'
        } absolute right-0 mt-1.5 w-44 rounded-xl bg-[#0e1525] border border-slate-800 shadow-2xl py-1.5 z-50`}
      >
        {LOCALE_LIST.map((loc) => {
          const isSelected = loc.code === locale;
          return (
            <button
              key={loc.code}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                onSelectLocale(loc.code);
                setOpen(false);
              }}
              title={`${loc.label} (${loc.code}.json)`}
              className={`w-full px-3 py-1.5 text-xs flex items-center justify-between gap-2 whitespace-nowrap transition ${
                isSelected
                  ? 'bg-emerald-500/15 text-[#2FF58E] font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center justify-center w-7 px-1 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[10px] font-mono font-bold uppercase text-slate-200 shrink-0">
                  {loc.code}
                </span>
                <span className="truncate">{loc.label}</span>
              </span>
              {isSelected && (
                <Check className="w-3.5 h-3.5 text-[#2FF58E] shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
