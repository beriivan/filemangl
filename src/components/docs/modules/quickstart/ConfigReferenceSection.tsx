import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { ConfigPropertyTable } from './ConfigPropertyTable';
import { ALL_CONFIG_PROPERTIES } from './configProperties';
import type { ConfigCategoryFilter } from './quickStartTypes';
import { useConfigFilter } from './useConfigFilter';

const CATEGORIES: ConfigCategoryFilter[] = ['all', 'theme', 'storage', 'ui', 'webgl', 'security'];

const countByCategory = (category: ConfigCategoryFilter) =>
  ALL_CONFIG_PROPERTIES.filter((item) => category === 'all' || item.category === category).length;

export const ConfigReferenceSection: React.FC = () => {
  const { t } = useI18n();
  const { catFilter, setCatFilter, propSearch, setPropSearch, filteredProps } = useConfigFilter();

  return (
    <div id="doc-sec-config-all" className="space-y-3 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span
              className="material-symbols-outlined text-emerald-400"
              style={{ fontSize: '20px' }}
            >
              tune
            </span>
            <span>
              {t('docs.quickstart.configReference.heading')} ({ALL_CONFIG_PROPERTIES.length}{' '}
              {t('docs.quickstart.configReference.countLabel')})
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {t('docs.quickstart.configReference.intro')}
          </p>
        </div>

        <input
          type="text"
          aria-label={t('docs.quickstart.configReference.searchLabel')}
          value={propSearch}
          onChange={(e) => setPropSearch(e.target.value)}
          placeholder={t('docs.quickstart.configReference.searchPlaceholder')}
          className="w-full sm:w-72 bg-slate-950 border border-slate-700 focus:border-blue-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={catFilter === category}
            onClick={() => setCatFilter(category)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              catFilter === category
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {t(`docs.quickstart.configReference.${category}`)} ({countByCategory(category)})
          </button>
        ))}
      </div>

      <ConfigPropertyTable rows={filteredProps} />
    </div>
  );
};
