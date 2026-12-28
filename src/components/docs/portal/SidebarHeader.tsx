import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { getPortalCopy } from './portalCopy';

interface SidebarHeaderProps {
  onHide: () => void;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({ onHide }) => {
  const { locale } = useI18n();
  const copy = getPortalCopy(locale);

  return (
    <div className="flex items-center justify-between gap-2 px-1">
      <h2 className="text-xs font-semibold text-white flex items-center gap-2 tracking-tight">
        <span className="material-symbols-outlined text-blue-400 text-[18px]" aria-hidden="true">
          menu_book
        </span>
        <span>{copy.sidebarTitle}</span>
      </h2>

      <button
        type="button"
        onClick={onHide}
        title={copy.hideSidebar}
        aria-label={copy.hideSidebar}
        className="hidden lg:inline-flex p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          left_panel_close
        </span>
      </button>
    </div>
  );
};
