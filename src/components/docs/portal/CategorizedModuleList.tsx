import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import type { DocSectionId } from '../contracts/docTypes';
import { DOC_CATEGORY_LABELS, DOC_CATEGORY_ORDER } from '../registry/docModuleRegistry';
import type { DocModuleRegistryEntry } from '../registry/docModuleRegistry';
import { ModuleListItem } from './ModuleListItem';
import { getPortalCopy } from './portalCopy';

interface CategorizedModuleListProps {
  modules: ReadonlyArray<DocModuleRegistryEntry>;
  activeDoc: DocSectionId;
  onSelectModule: (id: DocSectionId) => void;
}

export const CategorizedModuleList: React.FC<CategorizedModuleListProps> = ({
  modules,
  activeDoc,
  onSelectModule,
}) => {
  const { locale } = useI18n();
  const copy = getPortalCopy(locale);
  const groups = DOC_CATEGORY_ORDER.map((category) => ({
    category,
    label: DOC_CATEGORY_LABELS[category][locale] || DOC_CATEGORY_LABELS[category].en,
    items: modules.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <nav className="flex flex-col gap-4 pt-1" aria-label={copy.sidebarTitle}>
      {groups.length === 0 && (
        <p className="px-2 py-4 text-xs text-slate-400 text-center">{copy.noResults}</p>
      )}
      {groups.map((group) => (
        <div key={group.category} className="flex flex-col gap-1">
          <div className="px-3 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {group.label}
          </div>
          {group.items.map((item) => (
            <ModuleListItem
              key={item.id}
              item={item}
              isSelected={activeDoc === item.id}
              onSelect={() => onSelectModule(item.id)}
            />
          ))}
        </div>
      ))}
    </nav>
  );
};
