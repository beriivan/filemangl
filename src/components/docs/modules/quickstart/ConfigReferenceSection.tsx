import React from 'react';
import { ALL_CONFIG_PROPERTIES } from './configProperties';
import type { ConfigCategoryFilter } from './quickStartTypes';
import { useConfigFilter } from './useConfigFilter';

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
                value={propSearch}
                onChange={(e) => setPropSearch(e.target.value)}
                placeholder="Özellik ara (ör. borderRadius, fontScale, quota)..."
                className="w-full sm:w-72 bg-slate-950 border border-slate-700 focus:border-blue-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
            </div>
    
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tümü (${ALL_CONFIG_PROPERTIES.length})` },
                  { id: 'theme', label: '🎨 Tema, Radius & Font (7)' },
                  { id: 'storage', label: '💾 Depolama & Kota (6)' },
                  { id: 'ui', label: '🖥️ Paneller & Gezgin UX (12)' },
                  { id: 'webgl', label: '🚀 WebGL2, ZIP & Üretkenlik (5)' },
                  { id: 'security', label: '🛡️ ACL, POSIX & Güvenlik (4)' },
                ] as Array<{ id: ConfigCategoryFilter; label: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCatFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${catFilter === tab.id
                      ? 'bg-blue-600 text-white border-blue-500'
                      : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
    
            {/* Full Properties Table */}
            <div className="border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900/95 border-b border-slate-800 text-slate-300">
                    <th className="py-2.5 px-3.5">Özellik (config.*)</th>
                    <th className="py-2.5 px-3.5">Kategori</th>
                    <th className="py-2.5 px-3.5">Kabul Edilen Değerler / Tip</th>
                    <th className="py-2.5 px-3.5">Varsayılan</th>
                    <th className="py-2.5 px-3.5">Detaylı Açıklama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredProps.map((item) => (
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
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

  );
};