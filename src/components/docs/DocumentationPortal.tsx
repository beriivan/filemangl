import React, { useState } from 'react';
import { DocsSidebar } from './portal/DocsSidebar';
import { DocFooterNav } from './portal/DocFooterNav';
import { DocTopBar } from './portal/DocTopBar';
import { ResizeHandle } from './portal/ResizeHandle';
import type { DocumentationPortalProps } from './portal/portalTypes';
import {
  PORTAL_CONTAINER_CLASS,
  PORTAL_CONTENT_CLASS,
  getPortalRootClass,
} from './portal/portalStyles';
import { useDocNavigation } from './portal/useDocNavigation';
import { useSidebarResize } from './portal/useSidebarResize';

export type { DocSectionId } from './contracts/docTypes';

export const DocumentationPortal: React.FC<DocumentationPortalProps> = ({
  initialSection = 'quickstart',
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const { sidebarWidth, isResizing, handleStartResize, resetWidthAndSave } = useSidebarResize();
  const { activeDoc, activeModule, prevModule, nextModule, selectModule } =
    useDocNavigation(initialSection);
  const ActiveComponent = activeModule.Component;

  return (
    <div className={getPortalRootClass(isResizing)}>
      <div className={PORTAL_CONTAINER_CLASS}>
        {!sidebarCollapsed && (
          <>
            <DocsSidebar
              width={sidebarWidth}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeDoc={activeDoc}
              onHide={() => setSidebarCollapsed(true)}
              onSelectModule={selectModule}
            />
            <ResizeHandle
              isResizing={isResizing}
              onStartResize={handleStartResize}
              onReset={resetWidthAndSave}
            />
          </>
        )}

        <main className={PORTAL_CONTENT_CLASS}>
          <DocTopBar
            module={activeModule}
            sidebarCollapsed={sidebarCollapsed}
            onShowSidebar={() => setSidebarCollapsed(false)}
          />
          <div className="min-w-0">
            <ActiveComponent />
          </div>
          <DocFooterNav
            prevModule={prevModule}
            nextModule={nextModule}
            onSelectModule={selectModule}
          />
        </main>
      </div>
    </div>
  );
};
