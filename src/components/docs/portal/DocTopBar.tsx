import React from 'react';
import type { DocSubSectionItem, IDocModuleDefinition } from '../contracts/docTypes';
import { useI18n } from '../../../core/i18n/I18nProvider';

interface DocTopBarProps {
    module: IDocModuleDefinition;
    sidebarCollapsed: boolean;
    activeSubId: string;
    onShowSidebar: () => void;
    onSelectSubItem: (sub: DocSubSectionItem) => void;
}

export const DocTopBar: React.FC<DocTopBarProps> = ({
    module,
    sidebarCollapsed,
    activeSubId,
    onSelectSubItem,
    onShowSidebar,
}) => {
    const { t } = useI18n();
    return (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800/80 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-slate-400 min-w-0">
                {sidebarCollapsed && (
                    <button
                        type="button"
                        onClick={onShowSidebar}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1.5 font-sans font-semibold transition"
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                            left_panel_open
                        </span>
                        <span>{t('docs.portal.showSidebar')}</span>
                    </button>
                )}
                <span className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-blue-400">
                    {module.routeSlug}
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="text-xs text-slate-300 font-sans">{t(module.subtitleKey)}</span>
            </div>

            {module.subItems && module.subItems.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                    {module.subItems.map((sub) => (
                        <button
                            key={sub.id}
                            type="button"
                            onClick={() => onSelectSubItem(sub)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${activeSubId === sub.id
                                ? 'bg-blue-600/20 border-blue-500 text-blue-300 font-semibold'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                                }`}
                        >
                            {sub.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
