import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import type { DocSectionId } from '../contracts/docTypes';
import type { DocModuleRegistryEntry } from '../registry/docModuleRegistry';
import { getPortalCopy } from './portalCopy';

interface DocFooterNavProps {
  prevModule: DocModuleRegistryEntry | null;
  nextModule: DocModuleRegistryEntry | null;
  onSelectModule: (id: DocSectionId) => void;
}

export const DocFooterNav: React.FC<DocFooterNavProps> = ({
  prevModule,
  nextModule,
  onSelectModule,
}) => {
  const { locale } = useI18n();
  const copy = getPortalCopy(locale);

  return (
    <footer className="pt-6 mt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      {prevModule ? (
        <button
          type="button"
          onClick={() => onSelectModule(prevModule.id)}
          className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center gap-2.5 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
            arrow_back
          </span>
          <div className="text-left min-w-0">
            <div className="text-[10px] text-slate-400">{copy.prevChapter}</div>
            <div className="font-semibold text-white">
              {prevModule.shortLabels[locale] || prevModule.shortLabels.en}
            </div>
          </div>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {nextModule && (
        <button
          type="button"
          onClick={() => onSelectModule(nextModule.id)}
          className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center justify-between sm:justify-end gap-2.5 transition-colors sm:ml-auto"
        >
          <div className="text-left sm:text-right min-w-0">
            <div className="text-[10px] text-slate-400">{copy.nextChapter}</div>
            <div className="font-semibold text-white">
              {nextModule.shortLabels[locale] || nextModule.shortLabels.en}
            </div>
          </div>
          <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      )}
    </footer>
  );
};
