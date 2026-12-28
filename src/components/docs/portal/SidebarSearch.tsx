import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { getPortalCopy } from './portalCopy';

interface SidebarSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const SidebarSearch: React.FC<SidebarSearchProps> = ({ value, onChange }) => {
  const { locale } = useI18n();
  const copy = getPortalCopy(locale);

  return (
    <div className="relative">
      <span
        className="material-symbols-outlined text-slate-500 text-[16px] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        search
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={copy.searchPlaceholder}
        aria-label={copy.searchPlaceholder}
        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-8 pr-8 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={copy.clearSearch}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            close
          </span>
        </button>
      )}
    </div>
  );
};
