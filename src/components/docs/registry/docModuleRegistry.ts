import { DocSectionId, IDocModuleDefinition } from '../contracts/docTypes';
import type { I18nContextValue } from '../../../core/i18n/I18nProvider'; // t'nin tipi
import { QuickStartVfsDocModule } from '../modules/QuickStartVfsDocModule';
import { ConnectorProtocolDocModule } from '../modules/ConnectorProtocolDocModule';
import { LaravelBackendDocModule } from '../modules/LaravelBackendDocModule';
import { NodejsBackendDocModule } from '../modules/NodejsBackendDocModule';
import { PermissionQuotaDocModule } from '../modules/PermissionQuotaDocModule';
import { SolidArchitectureDocModule } from '../modules/SolidArchitectureDocModule';
import { I18nLocalizationDocModule } from '../modules/I18nLocalizationDocModule';
import { TestingAndAutomationDocModule } from '../modules/TestingAndAutomationDocModule';

/**
 * Open/Closed Principle (OCP) Registry:
 * Adding a new documentation chapter requires only registering a new IDocModuleDefinition here.
 */
export const DOC_MODULE_REGISTRY: ReadonlyArray<IDocModuleDefinition> = [
  QuickStartVfsDocModule,
  ConnectorProtocolDocModule,
  LaravelBackendDocModule,
  NodejsBackendDocModule,
  PermissionQuotaDocModule,
  SolidArchitectureDocModule,
  I18nLocalizationDocModule,
  TestingAndAutomationDocModule,
];

export function getDocModuleById(id: DocSectionId): IDocModuleDefinition {
  return (
    DOC_MODULE_REGISTRY.find((m) => m.id === id) || LaravelBackendDocModule
  );
}

export function filterDocModules(
  query: string, // arama kutusuna yazılan
  t: I18nContextValue['t'] // çeviri fonksiyonu (YENİ parametre)
): ReadonlyArray<IDocModuleDefinition> {
  const q = query.trim().toLowerCase(); // boşlukları at, küçük harfe çevir
  if (!q) return DOC_MODULE_REGISTRY; // arama boşsa hepsini göster
  return DOC_MODULE_REGISTRY.filter(
    (m) =>
      t(m.titleKey).toLowerCase().includes(q) ||    // başlığın çevirisinde ara
      t(m.subtitleKey).toLowerCase().includes(q) || // alt başlıkta ara
      t(m.badgeKey).toLowerCase().includes(q) ||    // etikette ara
      m.solidFocus.some((s) => s.toLowerCase().includes(q)) ||
      m.searchKeywords.some((k) => k.toLowerCase().includes(q))
  );
}
