import React from 'react';
import type { DocSubSectionItem, IDocModuleDefinition } from '../contracts/docTypes';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { SubItemList } from './SubItemList';

interface ModuleListItemProps {
  item: IDocModuleDefinition;
  isSelected: boolean;
  isExpanded: boolean;
  activeSubId: string;
  onSelect: () => void;
  onToggleExpand: (e: React.MouseEvent) => void;
  onSelectSubItem: (sub: DocSubSectionItem) => void;
}

export const ModuleListItem: React.FC<ModuleListItemProps> = ({
  item,
  isSelected,
  isExpanded,
  activeSubId,
  onSelect,
  onToggleExpand,
  onSelectSubItem,
}) => {
  const { t } = useI18n();
  const subItems = item.subItems ?? [];

  return (
    <div className="flex flex-col">
      <div
        className={`w-full rounded-xl transition flex items-center justify-between border ${isSelected
          ? 'bg-blue-600/20 border-blue-500/60 text-white shadow-sm'
          : 'bg-slate-900/40 border-slate-800/70 text-slate-300 hover:bg-slate-800/70 hover:text-white'
          }`}
      >
        <button
          type="button"
          onClick={onSelect}
          className="flex-1 p-2.5 text-left flex items-start gap-2 min-w-0"
        >
          <span
            className={`material-symbols-outlined shrink-0 mt-0.5 ${item.iconColorClass}`}
            style={{ fontSize: '17px' }}
          >
            {item.iconName}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold leading-snug break-words">
              {t(item.titleKey)}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
              {item.routeSlug}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1 pr-2 shrink-0">
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
            {t(item.badgeKey)}
          </span>
          {subItems.length > 0 && (
            <button
              type="button"
              onClick={onToggleExpand}
              title={t('docs.portal.toggleSubItems')}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px' }}
              >
                {isExpanded ? 'expand_more' : 'chevron_right'}
              </span>
            </button>
          )}
        </div>
      </div>

      {isExpanded && subItems.length > 0 && (
        <SubItemList
          items={subItems}
          activeSubId={isSelected ? activeSubId : ''}
          onSelect={onSelectSubItem}
        />
      )}
    </div>
  );
};