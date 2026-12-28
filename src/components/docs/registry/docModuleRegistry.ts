import { DocSectionId, IDocModuleDefinition } from '../contracts/docTypes';
import type { I18nContextValue } from '../../../core/i18n/I18nProvider';
import type { SupportedLocale } from '../../../core/contracts/types';
import { QuickStartVfsDocModule } from '../modules/QuickStartVfsDocModule';
import { ConnectorProtocolDocModule } from '../modules/ConnectorProtocolDocModule';
import { LaravelBackendDocModule } from '../modules/LaravelBackendDocModule';
import { NodejsBackendDocModule } from '../modules/NodejsBackendDocModule';
import { PermissionQuotaDocModule } from '../modules/PermissionQuotaDocModule';
import { SolidArchitectureDocModule } from '../modules/SolidArchitectureDocModule';
import { I18nLocalizationDocModule } from '../modules/I18nLocalizationDocModule';
import { TestingAndAutomationDocModule } from '../modules/TestingAndAutomationDocModule';

export type DocCategory = 'guide' | 'backend' | 'architecture';

export interface DocModuleRegistryEntry extends IDocModuleDefinition {
  readonly category: DocCategory;
  readonly icon: string;
  readonly shortLabels: Record<SupportedLocale, string>;
}

export const DOC_CATEGORY_ORDER: ReadonlyArray<DocCategory> = [
  'guide',
  'backend',
  'architecture',
];

export const DOC_CATEGORY_LABELS: Record<
  DocCategory,
  Record<SupportedLocale, string>
> = {
  guide: { tr: 'Başlangıç', en: 'Guide', de: 'Einstieg', ru: 'Старт' },
  backend: { tr: 'Backend', en: 'Backend', de: 'Backend', ru: 'Backend' },
  architecture: {
    tr: 'Mimari',
    en: 'Architecture',
    de: 'Architektur',
    ru: 'Архитектура',
  },
};

/**
 * Open/Closed Principle (OCP) Registry:
 * Adding a new documentation chapter requires only registering a new entry here.
 */
export const DOC_MODULE_REGISTRY: ReadonlyArray<DocModuleRegistryEntry> = [
  {
    ...QuickStartVfsDocModule,
    category: 'guide',
    icon: 'rocket_launch',
    shortLabels: { tr: 'Kurulum', en: 'Install', de: 'Setup', ru: 'Установка' },
  },
  {
    ...ConnectorProtocolDocModule,
    category: 'backend',
    icon: 'api',
    shortLabels: {
      tr: 'Connector',
      en: 'Connector',
      de: 'Connector',
      ru: 'Connector',
    },
  },
  {
    ...LaravelBackendDocModule,
    category: 'backend',
    icon: 'php',
    shortLabels: { tr: 'Laravel', en: 'Laravel', de: 'Laravel', ru: 'Laravel' },
  },
  {
    ...NodejsBackendDocModule,
    category: 'backend',
    icon: 'dns',
    shortLabels: { tr: 'Node.js', en: 'Node.js', de: 'Node.js', ru: 'Node.js' },
  },
  {
    ...PermissionQuotaDocModule,
    category: 'architecture',
    icon: 'shield',
    shortLabels: {
      tr: 'ACL & Kota',
      en: 'ACL & Quota',
      de: 'ACL & Quota',
      ru: 'ACL и квоты',
    },
  },
  {
    ...SolidArchitectureDocModule,
    category: 'architecture',
    icon: 'architecture',
    shortLabels: {
      tr: 'SOLID & WebGL',
      en: 'SOLID & WebGL',
      de: 'SOLID & WebGL',
      ru: 'SOLID & WebGL',
    },
  },
  {
    ...I18nLocalizationDocModule,
    category: 'architecture',
    icon: 'translate',
    shortLabels: { tr: 'i18n', en: 'i18n', de: 'i18n', ru: 'i18n' },
  },
  {
    ...TestingAndAutomationDocModule,
    category: 'guide',
    icon: 'verified',
    shortLabels: { tr: 'Testler', en: 'Tests', de: 'Tests', ru: 'Тесты' },
  },
];

export function getDocModuleById(id: DocSectionId): DocModuleRegistryEntry {
  return (
    DOC_MODULE_REGISTRY.find((m) => m.id === id) || DOC_MODULE_REGISTRY[0]
  );
}

export function filterDocModules(
  query: string,
  t: I18nContextValue['t'],
  locale?: SupportedLocale
): ReadonlyArray<DocModuleRegistryEntry> {
  const q = query.trim().toLowerCase();
  if (!q) return DOC_MODULE_REGISTRY;
  return DOC_MODULE_REGISTRY.filter((m) => {
    const matchesShortLabel = locale
      ? m.shortLabels[locale].toLowerCase().includes(q) ||
        m.shortLabels.en.toLowerCase().includes(q)
      : Object.values(m.shortLabels).some((label) =>
          label.toLowerCase().includes(q)
        );
    return (
      matchesShortLabel ||
      t(m.titleKey).toLowerCase().includes(q) ||
      t(m.subtitleKey).toLowerCase().includes(q) ||
      t(m.badgeKey).toLowerCase().includes(q) ||
      m.solidFocus.some((s) => s.toLowerCase().includes(q)) ||
      m.searchKeywords.some((k) => k.toLowerCase().includes(q))
    );
  });
}
