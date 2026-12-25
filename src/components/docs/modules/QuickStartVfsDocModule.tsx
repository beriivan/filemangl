import React from 'react';
import { IDocModuleDefinition } from '../contracts/docTypes';
import { HighlightedCodeBlock } from '../ui/HighlightedCodeBlock';
import { InstallSection } from './quickstart/InstallSection';
import {
  PRESETS_CODE,
  THEME_CONFIG_CODE,
} from './quickstart/quickStartCodeSamples';
import { ComponentPropsSection } from './quickstart/ComponentPropsSection';
import { ConfigReferenceSection } from './quickstart/ConfigReferenceSection';

const QuickStartVfsComponent: React.FC = () => {
    return (
    <div className="space-y-8">
      <InstallSection />

      <ComponentPropsSection />

      <ConfigReferenceSection />
      
      {/* ====================================================================
          1.4 TEMA KALITSALLIĞI (SHEETGL & UXI), BORDER RADIUS VE FONT ÖLÇEĞİ
      ==================================================================== */}
      <div id="doc-sec-theme-inheritance" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-purple-400" style={{ fontSize: '20px' }}>
            palette
          </span>
          <span>
            1.4 Tema Kalıtsallığı (SheetGL × FileManGL), Border Radius ve Font Ölçeği Ayarlama
          </span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong>FileManGL</strong> ve <strong>SheetGL</strong> aynı tasarım sisteminde (ör.{' '}
          <strong>UXI</strong>) kullanıldığında <code>inheritHostTheme: true</code> sayesinde üst
          temanın <code>--uxu-primary</code> rengini, <code>--uxu-radius-*</code> köşe
          yuvarlaklığını ve <code>--uxu-font-scale</code> yazı ölçeğini otomatik olarak miras alır.
          Ayrıca doğrudan <code>config</code> üzerinden veya CSS değişkenleriyle de
          özelleştirilebilir:
        </p>

        <HighlightedCodeBlock
          id="qs_theme_radius"
          title="1.4 Tema, Border Radius ('sharp' | 'squircle' | 'pill' | px) ve Font Ölçeği Konfigürasyonu"
          language="tsx"
          solidPrinciple="OCP"
          description="SheetGL ile birebir aynı font boyutu (13.5px), köşe yarıçapı ve vurgu rengini paylaşan kurulum örneği."
          code={THEME_CONFIG_CODE}
        />
      </div>

      {/* ====================================================================
          1.5 DOSYA & KLASÖR YÜKLEME KUYRUĞU, THUMBNAIL CACHE VE ZIP İNDİRME
      ==================================================================== */}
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

      {/* ====================================================================
          1.6 HAZIR PROFİLLER (CONFIG_PRESETS) KULLANIMI
      ==================================================================== */}
      <div id="doc-sec-presets" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-400" style={{ fontSize: '20px' }}>
            bolt
          </span>
          <span>1.6 Hazır Konfigürasyon Profilleri (CONFIG_PRESETS)</span>
        </h3>
        <HighlightedCodeBlock
          id="qs_presets"
          title="Hazır Profillerle Tek Satırda Mod Değiştirme"
          language="tsx"
          solidPrinciple="DIP"
          description="CONFIG_PRESETS içindeki 4 kurumsal profili doğrudan config state'inize uygulayabilirsiniz."
          code={PRESETS_CODE}
        />
      </div>
    </div>
  );
};

export const QuickStartVfsDocModule: IDocModuleDefinition = {
  id: 'quickstart',
  stepNumber: 1,
  titleKey: 'docs.quickstart.title',
  subtitleKey: 'docs.quickstart.subtitle',
  badgeKey: 'docs.quickstart.badge',
  routeSlug: '/documentation/quickstart',
  solidFocus: ['SRP', 'DIP'],
  searchKeywords: [
    'quickstart',
    'props',
    'config',
    'ifilemanagerconfig',
    'borderradius',
    'fontscale',
    'accentcolor',
    'theme',
    'vfs',
    'kurulum',
    'npm',
    'npx',
  ],
  iconName: 'tune',
  iconColorClass: 'text-blue-400',
  subItems: [
    { id: 'doc-sec-install', label: '1.1 NPM / NPX / CLI Kurulumu', badge: 'CLI' },
    { id: 'doc-sec-component-props', label: '1.2 <FileManGL /> Bileşen Props', badge: '5 Prop' },
    {
      id: 'doc-sec-config-all',
      label: '1.3 IFileManagerConfig Tüm Özellikler',
      badge: '34 Ayar',
    },
    {
      id: 'doc-sec-theme-inheritance',
      label: '1.4 Tema Kalıtsallığı, Radius & Font',
      badge: 'SheetGL/UXI',
    },
    {
      id: 'doc-sec-upload-zip',
      label: '1.5 Yükleme Kuyruğu, Cache & ZIP',
      badge: '0-100%',
    },
    { id: 'doc-sec-presets', label: '1.6 Hazır Profiller (CONFIG_PRESETS)', badge: '4 Preset' },
  ],
  Component: QuickStartVfsComponent,
};
