import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';
import type { DocModuleRegistryEntry } from '../registry/docModuleRegistry';
import { getSidebarItemClass } from './portalStyles';

interface ModuleListItemProps {
  item: DocModuleRegistryEntry;
  isSelected: boolean;
  onSelect: () => void;
}

export const ModuleListItem: React.FC<ModuleListItemProps> = ({ item, isSelected, onSelect }) => {
  const { locale } = useI18n();

  return (
    <button
      type="button"
      onClick={onSelect}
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
      <span className="truncate">{item.shortLabels[locale] || item.shortLabels.en}</span>
    </button>
  );
};
