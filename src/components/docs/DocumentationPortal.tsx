import React, { useMemo, useState } from 'react';
import {
  filterDocModules,
  getDocModuleById,
} from './registry/docModuleRegistry';
import { useI18n } from '../../core/i18n/I18nProvider';
import type { DocumentationPortalProps } from './portal/portalTypes';
import {
  PORTAL_CONTENT_CLASS,
  SIDEBAR_CLASS,
  getPortalRootClass,
  getResizeGripClass,
  getResizeHandleClass,
} from './portal/portalStyles';
import { useSidebarResize } from './portal/useSidebarResize';
import { useDocNavigation } from './portal/useDocNavigation';
import { ResizeHandle } from './portal/ResizeHandle';
import { SidebarFooter } from './portal/SidebarFooter';
import { SidebarSearch } from './portal/SidebarSearch';
import { SectionSelect } from './portal/SectionSelect';
import { SidebarHeader } from './portal/SidebarHeader';
import { DocTopBar } from './portal/DocTopBar';
import { DocFooterNav } from './portal/DocFooterNav';
import { ModuleListItem } from './portal/ModuleListItem';

export type { DocSectionId } from './contracts/docTypes';


export const DocumentationPortal: React.FC<DocumentationPortalProps> = ({
  initialSection = 'quickstart',
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const { t } = useI18n();
  const { sidebarWidth, isResizing, handleStartResize, resetWidth, resetWidthAndSave } =
    useSidebarResize();

  const {
    activeDoc,
    activeSubId,
    expandedModules,
    activeModule,
    prevModule,
    nextModule,
    allExpanded,
    handleSelectModule,
    handleToggleExpandModule,
    handleSelectSubItem,
    toggleExpandAll,
  } = useDocNavigation(initialSection);

  const filteredModules = useMemo(() => {
    return filterDocModules(searchQuery, t);
  }, [searchQuery, t]);

  const ActiveComponent = activeModule.Component;

  return (
    <div
      className={getPortalRootClass(isResizing)}
    >
      {/* ====================================================================
          LEFT RESIZABLE & DROPDOWN / ACCORDION DOCUMENTATION SIDEBAR
      ==================================================================== */}
      {!sidebarCollapsed && (
        <aside
          style={{
            width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? sidebarWidth : undefined,
          }}
          className={SIDEBAR_CLASS}
        >
          {/* Sidebar Header + Expand All / Collapse Button */}
          <div className="pb-3 border-b border-slate-800/80 space-y-2.5">
            <SidebarHeader
              allExpanded={allExpanded}
              onToggleExpandAll={toggleExpandAll}
              onHide={() => setSidebarCollapsed(true)}
            />

            <SectionSelect value={activeDoc} onChange={handleSelectModule} />

            <SidebarSearch value={searchQuery} onChange={setSearchQuery} /> {/* arama kutusu; yazıyı portalın state'ine yazar */}
          </div>

          {/* Hierarchical Dropdown / Accordion Modules List */}
          <div className="flex flex-col gap-1.5 overflow-y-auto pr-0.5">
            {filteredModules.map((item) => {
              const isSelected = activeDoc === item.id;
              const isExpanded = Boolean(
                expandedModules[item.id] || isSelected || searchQuery.trim()
              );

              return (
                <ModuleListItem
                  key={item.id}
                  item={item}
                  isSelected={isSelected}
                  isExpanded={isExpanded}
                  activeSubId={activeSubId}
                  onSelect={() => handleSelectModule(item.id)}
                  onToggleExpand={(e) => handleToggleExpandModule(item.id, e)}
                  onSelectSubItem={(sub) => handleSelectSubItem(item.id, sub)}
                />
              );
            })}
          </div>

          <SidebarFooter width={sidebarWidth} onResetAndSave={resetWidthAndSave} />
        </aside>
      )}

      {/* ====================================================================
          VERTICAL DRAG-TO-RESIZE SPLITTER HANDLE (DESKTOP)
      ==================================================================== */}
      {!sidebarCollapsed && ( // kenar çubuğu gizliyse tutaç da yok (eskisi gibi)
        <ResizeHandle
          isResizing={isResizing} // sürükleme durumu
          onStartResize={handleStartResize} // hook'tan gelen işlev
          onReset={resetWidth} // çift tık = yalnızca ekranda sıfırla (eski davranış aynen kalıyor)
        />
      )}

      {/* ====================================================================
          RIGHT FULL-WIDTH DOCUMENTATION CONTENT AREA
      ==================================================================== */}
      <div className={PORTAL_CONTENT_CLASS}>
        <div className="min-w-0">
          {/* Active Module Top Bar with Sidebar Re-open Button + Sub-Section Pills */}
          <DocTopBar
            module={activeModule}
            sidebarCollapsed={sidebarCollapsed}
            activeSubId={activeSubId}
            onShowSidebar={() => setSidebarCollapsed(false)}
            onSelectSubItem={(sub) => handleSelectSubItem(activeModule.id, sub)}
          />

          {/* Active Module Self-Contained Component */}
          <ActiveComponent />
        </div>

        {/* Footer Chapter Navigation (Previous / Next Module) */}
        <DocFooterNav
          prevModule={prevModule}
          nextModule={nextModule}
          onSelectModule={handleSelectModule}
        />
      </div>
    </div>
  );
};
