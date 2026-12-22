import React, { useState } from 'react';
import type { DocumentationPortalProps } from './portal/portalTypes';
import { PORTAL_CONTENT_CLASS, getPortalRootClass } from './portal/portalStyles';
import { useSidebarResize } from './portal/useSidebarResize';
import { useDocNavigation } from './portal/useDocNavigation';
import { ResizeHandle } from './portal/ResizeHandle';
import { DocTopBar } from './portal/DocTopBar';
import { DocFooterNav } from './portal/DocFooterNav';
import { DocsSidebar } from './portal/DocsSidebar';

export type { DocSectionId } from './contracts/docTypes';


export const DocumentationPortal: React.FC<DocumentationPortalProps> = ({
  initialSection = 'quickstart',
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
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

  const ActiveComponent = activeModule.Component;

  return (
    <div
      className={getPortalRootClass(isResizing)}
    >
      {/* ====================================================================
          LEFT RESIZABLE & DROPDOWN / ACCORDION DOCUMENTATION SIDEBAR
      ==================================================================== */}
      {!sidebarCollapsed && (
        <DocsSidebar
          width={sidebarWidth}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeDoc={activeDoc}
          activeSubId={activeSubId}
          expandedModules={expandedModules}
          allExpanded={allExpanded}
          onToggleExpandAll={toggleExpandAll}
          onHide={() => setSidebarCollapsed(true)}
          onSelectModule={handleSelectModule}
          onToggleExpandModule={handleToggleExpandModule}
          onSelectSubItem={handleSelectSubItem}
          onResetWidthAndSave={resetWidthAndSave}
        />
      )}

      {/* ====================================================================
          VERTICAL DRAG-TO-RESIZE SPLITTER HANDLE (DESKTOP)
      ==================================================================== */}
      {!sidebarCollapsed && (
        <ResizeHandle
          isResizing={isResizing}
          onStartResize={handleStartResize}
          onReset={resetWidth}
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
