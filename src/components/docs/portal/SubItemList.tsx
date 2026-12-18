import React from 'react';
import type { DocSubSectionItem } from '../contracts/docTypes';


interface SubItemListProps {
    items: ReadonlyArray<DocSubSectionItem>
    activeSubId: string;
    onSelect: (sub: DocSubSectionItem) => void;
}
export const SubItemList: React.FC<SubItemListProps> = ({ items, activeSubId, onSelect }) => (
  <div className="ml-4 pl-3 mt-1 mb-1.5 border-l-2 border-slate-800 flex flex-col gap-1"> {/* soldaki ince çizgili kutu */}
    {items.map((sub) => {
      const isSubActive = activeSubId === sub.id; 
      return (
        <button
          key={sub.id} 
          type="button"
          onClick={() => onSelect(sub)} 
          className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[11px] flex items-center justify-between gap-2 transition ${
            isSubActive
              ? 'bg-blue-600/20 text-blue-300 font-semibold'
              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70'
          }`}
        >
          <span className="leading-snug">{sub.label}</span>
          {sub.badge && (
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-800 shrink-0">
              {sub.badge}
            </span>
          )}
        </button>
      );
    })}
  </div>
);