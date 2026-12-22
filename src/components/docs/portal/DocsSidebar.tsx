import React, { useMemo } from 'react';
import type { DocSectionId, DocSubSectionItem } from '../contracts/docTypes';
import { filterDocModules } from '../registry/docModuleRegistry';
import { SIDEBAR_CLASS } from './portalStyles';
import { SidebarHeader } from './SidebarHeader';
import { SectionSelect } from './SectionSelect';
import { SidebarSearch } from './SidebarSearch';
import { ModuleListItem } from './ModuleListItem';
import { SidebarFooter } from './SidebarFooter';
import { useI18n } from '../../../core/i18n/I18nProvider';


interface DocsSidebarProps {
    width: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    activeDoc: DocSectionId;
    activeSubId: string;
    expandedModules: Record<string, boolean>;
    allExpanded: boolean;
    onToggleExpandAll: () => void;
    onHide: () => void;
    onSelectModule: (id: DocSectionId) => void;
    onToggleExpandModule: (id: DocSectionId, e?: React.MouseEvent) => void;
    onSelectSubItem: (moduleId: DocSectionId, sub: DocSubSectionItem) => void;
    onResetWidthAndSave: () => void;
}

export const DocsSidebar: React.FC<DocsSidebarProps> = ({
    width,
    searchQuery,
    onSearchChange,
    activeDoc,
    activeSubId,
    expandedModules,
    allExpanded,
    onToggleExpandAll,
    onHide,
    onSelectModule,
    onToggleExpandModule,
    onSelectSubItem,
    onResetWidthAndSave,
}) => {
    const { t } = useI18n();
    const filteredModules = useMemo(() => {
        return filterDocModules(searchQuery, t);
    }, [searchQuery, t]);

    return (
        <aside
            style={{
                width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? width : undefined,
            }}
            className={SIDEBAR_CLASS}>
            <div className='pb-3 border-b border-slate-800/80 space-y-2.5'>
                <SidebarHeader
                    allExpanded={allExpanded}
                    onToggleExpandAll={onToggleExpandAll}
                    onHide={onHide}
                />

                <SectionSelect value={activeDoc} onChange={onSelectModule} />
                <SidebarSearch value={searchQuery} onChange={onSearchChange} />
            </div>

            <div className='flex flex-col gap-1.5 overflow-y-auto pr-0.5'>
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
                            onSelect={() => onSelectModule(item.id)}
                            onToggleExpand={(e) => onToggleExpandModule(item.id, e)}
                            onSelectSubItem={(sub) => onSelectSubItem(item.id, sub)}
                        />
                    );
                })}
            </div>

            <SidebarFooter width={width} onResetAndSave={onResetWidthAndSave} />
        </aside>
    );
};