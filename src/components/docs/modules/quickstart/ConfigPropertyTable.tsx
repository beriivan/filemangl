import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import type { ConfigPropertyDocRow } from './quickStartTypes';

interface ConfigPropertyTableProps {
  rows: ConfigPropertyDocRow[];
}

export const ConfigPropertyTable: React.FC<ConfigPropertyTableProps> = ({ rows }) => {
  const { t } = useI18n();

  return (
    <div className="border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-slate-900/95 border-b border-slate-800 text-slate-300">
            <th className="py-2.5 px-3.5">{t('docs.quickstart.configReference.columnName')}</th>
            <th className="py-2.5 px-3.5">{t('docs.quickstart.configReference.columnCategory')}</th>
            <th className="py-2.5 px-3.5">{t('docs.quickstart.configReference.columnType')}</th>
            <th className="py-2.5 px-3.5">{t('docs.quickstart.configReference.columnDefault')}</th>
            <th className="py-2.5 px-3.5">{t('docs.quickstart.configReference.columnDescription')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60 font-mono">
          {rows.map((item) => (
            <tr key={item.prop} className="hover:bg-slate-900/50">
              <td className="py-2.5 px-3.5 text-cyan-300 font-bold whitespace-nowrap">
                {item.prop}
              </td>
              <td className="py-2.5 px-3.5 whitespace-nowrap">
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 uppercase">
                  {item.category}
                </span>
              </td>
              <td className="py-2.5 px-3.5 text-amber-300 max-w-xs break-words">
                {item.type}
              </td>
              <td className="py-2.5 px-3.5 text-emerald-300 whitespace-nowrap">
                {item.defaultVal}
              </td>
              <td className="py-2.5 px-3.5 text-slate-200 font-sans leading-relaxed">
                {t(`docs.quickstart.configDescriptions.${item.prop}`)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
