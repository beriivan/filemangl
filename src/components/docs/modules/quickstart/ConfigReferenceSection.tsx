import React from 'react';
import { ConfigPropertyTable } from './ConfigPropertyTable';
import { ALL_CONFIG_PROPERTIES } from './configProperties';
import type { ConfigCategoryFilter, ConfigPropertyDocRow } from './quickStartTypes';
import { useConfigFilter } from './useConfigFilter';

const countByCategory = (category: ConfigPropertyDocRow['category']) =>
  ALL_CONFIG_PROPERTIES.filter((item) => item.category === category).length;

export const ConfigReferenceSection: React.FC = () => {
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
              1.3 IFileManagerConfig — Tüm Özellikler ve Ayarlar Referansı (
              {ALL_CONFIG_PROPERTIES.length} Özellik)
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Aşağıdaki kategori butonlarıyla veya arama kutusuyla istediğiniz özelliği anında
            filtreleyebilirsiniz.
          </p>
        </div>

        <input
          type="text"
          aria-label="Özellik ara"
          value={propSearch}
          onChange={(e) => setPropSearch(e.target.value)}
          placeholder="Özellik ara (ör. borderRadius, fontScale, quota)..."
          className="w-full sm:w-72 bg-slate-950 border border-slate-700 focus:border-blue-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'all', label: `Tümü (${ALL_CONFIG_PROPERTIES.length})` },
            { id: 'theme', label: `🎨 Tema, Radius & Font (${countByCategory('theme')})` },
            { id: 'storage', label: `💾 Depolama & Kota (${countByCategory('storage')})` },
            { id: 'ui', label: `🖥️ Paneller & Gezgin UX (${countByCategory('ui')})` },
            { id: 'webgl', label: `🚀 WebGL2, ZIP & Üretkenlik (${countByCategory('webgl')})` },
            { id: 'security', label: `🛡️ ACL, POSIX & Güvenlik (${countByCategory('security')})` },
          ] as Array<{ id: ConfigCategoryFilter; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={catFilter === tab.id}
            onClick={() => setCatFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              catFilter === tab.id
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ConfigPropertyTable rows={filteredProps} />
    </div>
  );
};
