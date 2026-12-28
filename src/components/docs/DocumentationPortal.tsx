import React, { useEffect, useMemo, useState } from 'react';
import { DocSectionId } from './contracts/docTypes';
import {
  DOC_CATEGORY_LABELS,
  DOC_CATEGORY_ORDER,
  DOC_MODULE_REGISTRY,
  filterDocModules,
  getDocModuleById,
} from './registry/docModuleRegistry';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { SupportedLocale } from '../../core/contracts/types';
import type { DocumentationPortalProps } from './portal/portalTypes';
import {
  PORTAL_CONTAINER_CLASS,
  PORTAL_CONTENT_CLASS,
  SIDEBAR_CLASS,
  getPortalRootClass,
  getResizeGripClass,
  getResizeHandleClass,
  getSidebarItemClass,
} from './portal/portalStyles';
import { useSidebarResize } from './portal/useSidebarResize';

export type { DocSectionId } from './contracts/docTypes';

const PORTAL_UI_COPY: Record<
  SupportedLocale,
  {
    sidebarTitle: string;
    hideSidebar: string;
    showSidebar: string;
    searchPlaceholder: string;
    clearSearch: string;
    noResults: string;
    prevChapter: string;
    nextChapter: string;
    resizeHint: string;
  }
> = {
  tr: {
    sidebarTitle: 'Dokümantasyon',
    hideSidebar: 'Kenar çubuğunu gizle',
    showSidebar: 'Menüyü Göster',
    searchPlaceholder: 'Konu ara...',
    clearSearch: 'Aramayı temizle',
    noResults: 'Eşleşen bölüm bulunamadı.',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
    resizeHint: 'Genişliği ayarlamak için sürükleyin (Çift tık: Sıfırla)',
  },
  en: {
    sidebarTitle: 'Documentation',
    hideSidebar: 'Hide sidebar',
    showSidebar: 'Show Menu',
    searchPlaceholder: 'Search docs...',
    clearSearch: 'Clear search',
    noResults: 'No matching sections found.',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    resizeHint: 'Drag to resize sidebar (Double-click: Reset)',
  },
  de: {
    sidebarTitle: 'Dokumentation',
    hideSidebar: 'Seitenleiste ausblenden',
    showSidebar: 'Menü anzeigen',
    searchPlaceholder: 'Thema suchen...',
    clearSearch: 'Suche löschen',
    noResults: 'Keine passenden Abschnitte gefunden.',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
    resizeHint: 'Ziehen zum Anpassen (Doppelklick: Zurücksetzen)',
  },
  ru: {
    sidebarTitle: 'Документация',
    hideSidebar: 'Скрыть боковую панель',
    showSidebar: 'Показать меню',
    searchPlaceholder: 'Поиск по разделам...',
    clearSearch: 'Очистить поиск',
    noResults: 'Подходящие разделы не найдены.',
    prevChapter: 'Предыдущий раздел',
    nextChapter: 'Следующий раздел',
    resizeHint: 'Потяните для изменения ширины (Двойной клик: сброс)',
  },
};

export const DocumentationPortal: React.FC<DocumentationPortalProps> = ({
  initialSection = 'quickstart',
}) => {
  const [activeDoc, setActiveDoc] = useState<DocSectionId>(initialSection);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const { locale, t } = useI18n();
  const copy = PORTAL_UI_COPY[locale] || PORTAL_UI_COPY.en;
  const { sidebarWidth, isResizing, handleStartResize, resetWidthAndSave } =
    useSidebarResize();

  useEffect(() => {
    if (initialSection) {
      setActiveDoc(initialSection);
    }
  }, [initialSection]);

  const filteredModules = useMemo(
    () => filterDocModules(searchQuery, t, locale),
    [searchQuery, t, locale]
  );

  const groupedModules = useMemo(() => {
    return DOC_CATEGORY_ORDER.map((category) => ({
      category,
      label: DOC_CATEGORY_LABELS[category][locale] || DOC_CATEGORY_LABELS[category].en,
      items: filteredModules.filter((m) => m.category === category),
    })).filter((group) => group.items.length > 0);
  }, [filteredModules, locale]);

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

  const isDesktopViewport =
    typeof window !== 'undefined' && window.innerWidth >= 1024;

  return (
    <div className={getPortalRootClass(isResizing)}>
      <div className={PORTAL_CONTAINER_CLASS}>
        {/* Sticky Categorized Left Sidebar */}
        {!sidebarCollapsed && (
          <aside
            style={{ width: isDesktopViewport ? sidebarWidth : undefined }}
            className={SIDEBAR_CLASS}
            aria-label={copy.sidebarTitle}
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <h2 className="text-xs font-semibold text-white flex items-center gap-2 tracking-tight">
                <span
                  className="material-symbols-outlined text-blue-400 text-[18px]"
                  aria-hidden="true"
                >
                  menu_book
                </span>
                <span>{copy.sidebarTitle}</span>
              </h2>

              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                title={copy.hideSidebar}
                aria-label={copy.hideSidebar}
                className="hidden lg:inline-flex p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  left_panel_close
                </span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <span
                className="material-symbols-outlined text-slate-500 text-[16px] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-8 pr-8 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={copy.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <span
                    className="material-symbols-outlined text-[15px]"
                    aria-hidden="true"
                  >
                    close
                  </span>
                </button>
              )}
            </div>

            {/* Categorized Navigation Links */}
            <nav className="flex flex-col gap-4 pt-1" aria-label={copy.sidebarTitle}>
              {groupedModules.length === 0 ? (
                <p className="px-2 py-4 text-xs text-slate-400 text-center">
                  {copy.noResults}
                </p>
              ) : (
                groupedModules.map((group) => (
                  <div key={group.category} className="flex flex-col gap-1">
                    <div className="px-3 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {group.label}
                    </div>
                    {group.items.map((item) => {
                      const isSelected = activeDoc === item.id;
                      const label = item.shortLabels[locale] || item.shortLabels.en;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectModule(item.id)}
                          aria-current={isSelected ? 'page' : undefined}
                          className={getSidebarItemClass(isSelected)}
                        >
                          <span
                            className={`material-symbols-outlined text-[18px] shrink-0 ${
                              isSelected ? 'text-blue-400' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                          <span className="truncate">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </nav>
          </aside>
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
