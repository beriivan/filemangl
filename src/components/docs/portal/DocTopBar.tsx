import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { DOC_CATEGORY_LABELS } from '../registry/docModuleRegistry';
import type { DocModuleRegistryEntry } from '../registry/docModuleRegistry';
import { getPortalCopy } from './portalCopy';

interface DocTopBarProps {
  module: DocModuleRegistryEntry;
  sidebarCollapsed: boolean;
  onShowSidebar: () => void;
}

export const DocTopBar: React.FC<DocTopBarProps> = ({
  module,
  sidebarCollapsed,
  onShowSidebar,
}) => {
  const { locale, t } = useI18n();
  const copy = getPortalCopy(locale);
  const categoryLabels = DOC_CATEGORY_LABELS[module.category];

  return (
    <>
      {sidebarCollapsed && (
        <div>
          <button
            type="button"
            onClick={onShowSidebar}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              left_panel_open
            </span>
            <span>{copy.showSidebar}</span>
          </button>
        </div>
      )}

      <header className="flex flex-col gap-2 pb-5 border-b border-slate-800/80">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
              {module.icon}
            </span>
            <span>{categoryLabels[locale] || categoryLabels.en}</span>
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {t(module.titleKey)}
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">{t(module.subtitleKey)}</p>
      </header>
    </>
  );
};
