import React, { useMemo } from 'react';
import type { DocSectionId } from '../contracts/docTypes';
import { filterDocModules } from '../registry/docModuleRegistry';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { SIDEBAR_CLASS } from './portalStyles';
import { SidebarHeader } from './SidebarHeader';
import { SidebarSearch } from './SidebarSearch';
import { ModuleListItem } from './ModuleListItem';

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
  const { t } = useI18n();
  const filteredModules = useMemo(() => filterDocModules(searchQuery, t), [searchQuery, t]);
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

  return (
    <aside style={{ width: isDesktop ? width : undefined }} className={SIDEBAR_CLASS}>
      <SidebarHeader onHide={onHide} />
      <SidebarSearch value={searchQuery} onChange={onSearchChange} />

      <div className="flex flex-col gap-1.5">
        {filteredModules.map((item) => (
          <ModuleListItem
            key={item.id}
            item={item}
            isSelected={activeDoc === item.id}
            onSelect={() => onSelectModule(item.id)}
          />
        ))}
      </div>
    </aside>
  );
};
