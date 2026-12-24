import React from 'react';

export const ComponentPropsSection: React.FC = () => (



<div id="doc-sec-component-props" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-cyan-400" style={{ fontSize: '20px' }}>
            widgets
          </span>
          <span>1.2 &lt;FileManGL /&gt; Ana Bileşen Props (FileManGLProps)</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          <code>&lt;FileManGL /&gt;</code> bileşenine doğrudan geçilebilen üst seviye React
          prop&apos;ları:
        </p>

        <div className="border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-300">
                <th className="py-2.5 px-3.5">Prop Adı</th>
                <th className="py-2.5 px-3.5">TypeScript Tipi</th>
                <th className="py-2.5 px-3.5">Zorunlu</th>
                <th className="py-2.5 px-3.5">Açıklama &amp; Kullanım Amacı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              <tr className="hover:bg-slate-900/40">
                <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">config</td>
                <td className="py-2.5 px-3.5 text-amber-300">IFileManagerConfig</td>
                <td className="py-2.5 px-3.5 text-emerald-400">Evet</td>
                <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                  Görünüm, tema, border-radius, font ölçeği, sürücü, kota ve yetki bayraklarını
                  tutan ana konfigürasyon nesnesi (<code>DEFAULT_FILE_MANAGER_CONFIG</code> ile
                  genişletilebilir).
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">onConfigChange</td>
                <td className="py-2.5 px-3.5 text-amber-300">
                  (patch: Partial&lt;IFileManagerConfig&gt;) =&gt; void
                </td>
                <td className="py-2.5 px-3.5 text-slate-400">Opsiyonel</td>
                <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                  Kullanıcı gezgin içinden tema, dil, çift panel (dual-pane) veya görünüm modunu
                  değiştirdiğinde tetiklenir; üst state&apos;i senkronize tutar.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">customDriver</td>
                <td className="py-2.5 px-3.5 text-amber-300">IFileSystemDriver</td>
                <td className="py-2.5 px-3.5 text-slate-400">Opsiyonel</td>
                <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                  Kendi yazdığınız özel depolama sürücüsünü (ör. AWS S3, Supabase, IndexedDB, GraphQL)
                  doğrudan enjekte etmenizi sağlar.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">isFullscreen</td>
                <td className="py-2.5 px-3.5 text-amber-300">boolean</td>
                <td className="py-2.5 px-3.5 text-slate-400">Opsiyonel</td>
                <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                  Gezginin tam ekran (fixed inset-0 z-50) modunda çalışıp çalışmadığını belirler.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">onToggleFullscreen</td>
                <td className="py-2.5 px-3.5 text-amber-300">() =&gt; void</td>
                <td className="py-2.5 px-3.5 text-slate-400">Opsiyonel</td>
                <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                  Sağ üst tam ekran butonuna tıklandığında çağrılan geri çağırma fonksiyonu.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
);