import React from 'react';
import { IDocModuleDefinition } from '../contracts/docTypes';
import { HighlightedCodeBlock } from '../ui/HighlightedCodeBlock';

import { InstallSection } from './quickstart/InstallSection';
import { PRESETS_CODE } from './quickstart/quickStartCodeSamples';
import { ComponentPropsSection } from './quickstart/ComponentPropsSection';
import { ConfigReferenceSection } from './quickstart/ConfigReferenceSection';
import { ThemeSection } from './quickstart/ThemeSection';
import { UploadSection } from './quickstart/UploadSection';

const QuickStartVfsComponent: React.FC = () => {
  return (
    <div className="space-y-8">
      <InstallSection />

      <ComponentPropsSection />

      <ConfigReferenceSection />

      <ThemeSection />

      <UploadSection />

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
