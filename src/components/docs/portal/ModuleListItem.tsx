import React from 'react';
import type { IDocModuleDefinition } from '../contracts/docTypes';
import { useI18n } from '../../../core/i18n/I18nProvider';

interface ModuleListItemProps {
  item: IDocModuleDefinition;
  isSelected: boolean;
  onSelect: () => void;
}

export const ModuleListItem: React.FC<ModuleListItemProps> = ({ item, isSelected, onSelect }) => {
  const { t } = useI18n();

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full p-2.5 rounded-xl transition text-left flex items-start gap-2 border ${
        isSelected
          ? 'bg-blue-600/20 border-blue-500/60 text-white shadow-sm'
          : 'bg-slate-900/40 border-slate-800/70 text-slate-300 hover:bg-slate-800/70 hover:text-white'
      }`}
    >
      <span
        className={`material-symbols-outlined shrink-0 mt-0.5 ${item.iconColorClass}`}
        style={{ fontSize: '17px' }}
      >
        {item.iconName}
      </span>
      <span className="text-xs font-semibold leading-snug break-words">{t(item.titleKey)}</span>
    </button>
  );
};
