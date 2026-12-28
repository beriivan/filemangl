import React, { useMemo } from 'react';
import type { DocSectionId } from '../contracts/docTypes';
import { filterDocModules } from '../registry/docModuleRegistry';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { SIDEBAR_CLASS } from './portalStyles';
import { SidebarHeader } from './SidebarHeader';
import { SidebarSearch } from './SidebarSearch';
import { CategorizedModuleList } from './CategorizedModuleList';
import { getPortalCopy } from './portalCopy';

interface DocsSidebarProps {
  width: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeDoc: DocSectionId;
  onHide: () => void;
  onSelectModule: (id: DocSectionId) => void;
}

export const DocsSidebar: React.FC<DocsSidebarProps> = ({
  width,
  searchQuery,
  onSearchChange,
  activeDoc,
  onHide,
  onSelectModule,
}) => {
  const { locale, t } = useI18n();
  const copy = getPortalCopy(locale);
  const filteredModules = useMemo(
    () => filterDocModules(searchQuery, t, locale),
    [searchQuery, t, locale]
  );
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

  return (
    <aside
      style={{ width: isDesktop ? width : undefined }}
      className={SIDEBAR_CLASS}
      aria-label={copy.sidebarTitle}
    >
      <SidebarHeader onHide={onHide} />
      <SidebarSearch value={searchQuery} onChange={onSearchChange} />
      <CategorizedModuleList
        modules={filteredModules}
        activeDoc={activeDoc}
        onSelectModule={onSelectModule}
      />
    </aside>
  );
};
