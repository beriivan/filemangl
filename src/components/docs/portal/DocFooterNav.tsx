import React from 'react';
import type { DocSectionId, IDocModuleDefinition } from '../contracts/docTypes';
import { useI18n } from '../../../core/i18n/I18nProvider';

interface DocFooterNavProps {
  prevModule: IDocModuleDefinition | null;
  nextModule: IDocModuleDefinition | null;
  onSelectModule: (id: DocSectionId) => void;
}

export const DocFooterNav: React.FC<DocFooterNavProps> = ({
  prevModule,
  nextModule,
  onSelectModule,
}) => {
  const { t } = useI18n();

  return (
    <div className="pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-auto"> {/* tüm alt şerit: üstte çizgi, düğmeler yan yana (küçük ekranda alt alta) */}
      {prevModule ? (
        <button
          onClick={() => onSelectModule(prevModule.id)}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center gap-2 transition"
        >
          <span className="material-symbols-outlined shrink-0" style={{ fontSize: '16px' }}>
            arrow_back
          </span>
          <div className="text-left min-w-0">
            <div className="text-[10px] text-slate-400">Önceki Bölüm</div>
            <div className="font-semibold text-white">{t(prevModule.titleKey)}</div>
          </div>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {nextModule && (
        <button
          onClick={() => onSelectModule(nextModule.id)}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center justify-between sm:justify-end gap-2 transition sm:ml-auto"
        >
          <div className="text-left sm:text-right min-w-0">
            <div className="text-[10px] text-slate-400">Sonraki Bölüm</div>
            <div className="font-semibold text-white">{t(nextModule.titleKey)}</div>
          </div>
          <span className="material-symbols-outlined shrink-0" style={{ fontSize: '16px' }}>
            arrow_forward
          </span>
        </button>
      )}
    </div>
  );
};