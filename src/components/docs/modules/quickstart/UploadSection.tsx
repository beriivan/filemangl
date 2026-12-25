import React from 'react';

export const UploadSection: React.FC = () => (
    <div id="doc-sec-upload-zip" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-400" style={{ fontSize: '20px' }}>
                cloud_upload
            </span>
            <span>
                1.5 Yükleme Kuyruğu (%0–100), Klasör Yükleme, Thumbnail Cache &amp; ZIP İndirme
            </span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                <div className="font-bold text-cyan-300">
                    1. Google Drive Tarzı Yükleme Kuyruğu &amp; Klasör Yükleme
                </div>
                <p className="text-slate-400 leading-relaxed">
                    Çoklu dosya ve tüm alt dizinleriyle <strong>Klasör Yükle</strong> (
                    <code>webkitdirectory</code>) desteği sunar. Sağ altta açılan kuyruk tepsisinde her
                    dosya için <code>0% → 100%</code> gerçek zamanlı ilerleme, hız ve SHA-256 doğrulaması
                    gösterilir.
                </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                <div className="font-bold text-emerald-300">
                    2. İki Katmanlı Thumbnail Cache (L1 LRU + IndexedDB)
                </div>
                <p className="text-slate-400 leading-relaxed">
                    Yüklenen görseller <code>ThumbnailCacheService</code> tarafından 256px WebP/PNG küçük
                    resme dönüştürülür; L1 bellek içi LRU ve L2 tarayıcı <code>IndexedDB</code> önbelleğine
                    kaydedilerek klasör geçişlerinde anında yüklenir.
                </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                <div className="font-bold text-amber-300">
                    3. Seçim Dörtgeni (Marquee) &amp; Klasör ZIP İndirme
                </div>
                <p className="text-slate-400 leading-relaxed">
                    <code>enableRubberBandSelection: true</code> ve{' '}
                    <code>enableArchiveCompression: true</code> ile fareyle seçtiğiniz birden fazla öğeyi
                    veya bir klasörü tüm alt klasör hiyerarşisiyle birlikte tek tıkla <code>.zip</code>{' '}
                    olarak indirebilirsiniz.
                </p>
            </div>
        </div>
    </div>

);