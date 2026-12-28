import React, { useEffect, useMemo, useState } from 'react';
import { DocSectionId } from './contracts/docTypes';
import {
  DOC_CATEGORY_LABELS,
  DOC_MODULE_REGISTRY,
  getDocModuleById,
} from './registry/docModuleRegistry';
import { useI18n } from '../../core/i18n/I18nProvider';
import { getPortalCopy } from './portal/portalCopy';
import type { DocumentationPortalProps } from './portal/portalTypes';
import {
  PORTAL_CONTAINER_CLASS,
  PORTAL_CONTENT_CLASS,
  getPortalRootClass,
  getResizeGripClass,
  getResizeHandleClass,
} from './portal/portalStyles';
import { DocsSidebar } from './portal/DocsSidebar';
import { useSidebarResize } from './portal/useSidebarResize';

export type { DocSectionId } from './contracts/docTypes';

export const DocumentationPortal: React.FC<DocumentationPortalProps> = ({
  initialSection = 'quickstart',
}) => {
  const [activeDoc, setActiveDoc] = useState<DocSectionId>(initialSection);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const { locale, t } = useI18n();
  const copy = getPortalCopy(locale);
  const { sidebarWidth, isResizing, handleStartResize, resetWidthAndSave } =
    useSidebarResize();

  useEffect(() => {
    if (initialSection) {
      setActiveDoc(initialSection);
    }
  }, [initialSection]);

  const activeModule = useMemo(() => getDocModuleById(activeDoc), [activeDoc]);
  const ActiveComponent = activeModule.Component;

  const currentIdx = DOC_MODULE_REGISTRY.findIndex((m) => m.id === activeDoc);
  const prevModule = currentIdx > 0 ? DOC_MODULE_REGISTRY[currentIdx - 1] : null;
  const nextModule =
    currentIdx >= 0 && currentIdx < DOC_MODULE_REGISTRY.length - 1
      ? DOC_MODULE_REGISTRY[currentIdx + 1]
      : null;

  const handleSelectModule = (id: DocSectionId) => {
    setActiveDoc(id);
  };

  return (
    <div className={getPortalRootClass(isResizing)}>
      <div className={PORTAL_CONTAINER_CLASS}>
        {/* Sticky Categorized Left Sidebar */}
        {!sidebarCollapsed && (
          <DocsSidebar
            width={sidebarWidth}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeDoc={activeDoc}
            onHide={() => setSidebarCollapsed(true)}
            onSelectModule={handleSelectModule}
          />
        )}

        {/* Desktop Drag-to-Resize Splitter Handle */}
        {!sidebarCollapsed && (
          <div
            onMouseDown={handleStartResize}
            onDoubleClick={resetWidthAndSave}
            title={copy.resizeHint}
            aria-hidden="true"
            className={getResizeHandleClass(isResizing)}
          >
            <div className={getResizeGripClass(isResizing)} />
          </div>
        )}

        {/* Single-Column Reading Pane */}
        <main className={PORTAL_CONTENT_CLASS}>
          {sidebarCollapsed && (
            <div>
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  left_panel_open
                </span>
                <span>{copy.showSidebar}</span>
              </button>
            </div>
          )}

          {/* Clean Reading Pane Header */}
          <header className="flex flex-col gap-2 pb-5 border-b border-slate-800/80">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-semibold uppercase tracking-wider">
                <span
                  className="material-symbols-outlined text-[13px]"
                  aria-hidden="true"
                >
                  {activeModule.icon}
                </span>
                <span>
                  {DOC_CATEGORY_LABELS[activeModule.category][locale] ||
                    DOC_CATEGORY_LABELS[activeModule.category].en}
                </span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {t(activeModule.titleKey)}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t(activeModule.subtitleKey)}
            </p>
          </header>

          {/* Vertically Stacked Module Content */}
          <div className="min-w-0">
            <ActiveComponent />
          </div>

          {/* Footer Chapter Navigation */}
          <footer className="pt-6 mt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {prevModule ? (
              <button
                type="button"
                onClick={() => handleSelectModule(prevModule.id)}
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center gap-2.5 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[16px] shrink-0"
                  aria-hidden="true"
                >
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
                onClick={() => handleSelectModule(nextModule.id)}
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center justify-between sm:justify-end gap-2.5 transition-colors sm:ml-auto"
              >
                <div className="text-left sm:text-right min-w-0">
                  <div className="text-[10px] text-slate-400">{copy.nextChapter}</div>
                  <div className="font-semibold text-white">
                    {nextModule.shortLabels[locale] || nextModule.shortLabels.en}
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-[16px] shrink-0"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            )}
          </footer>
        </main>
      </div>
    </div>
  );
};
