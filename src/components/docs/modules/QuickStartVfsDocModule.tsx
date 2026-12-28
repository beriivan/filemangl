import React from 'react';
import type { IDocModuleDefinition } from '../contracts/docTypes';
import { InstallSection } from './quickstart/InstallSection';
import { ComponentPropsSection } from './quickstart/ComponentPropsSection';
import { ConfigReferenceSection } from './quickstart/ConfigReferenceSection';
import { ThemeSection } from './quickstart/ThemeSection';
import { UploadSection } from './quickstart/UploadSection';
import { PresetsSection } from './quickstart/PresetsSection';

const QuickStartVfsComponent: React.FC = () => {
  return (
    <div className="space-y-8">
      <InstallSection />

      <ComponentPropsSection />

      <ConfigReferenceSection />

      <ThemeSection />

      <UploadSection />

      <PresetsSection />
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
