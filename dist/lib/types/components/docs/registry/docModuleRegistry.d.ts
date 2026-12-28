import { DocSectionId, IDocModuleDefinition } from '../contracts/docTypes';
import type { I18nContextValue } from '../../../core/i18n/I18nProvider';
import type { SupportedLocale } from '../../../core/contracts/types';
export type DocCategory = 'guide' | 'backend' | 'architecture';
export interface DocModuleRegistryEntry extends IDocModuleDefinition {
    readonly category: DocCategory;
    readonly icon: string;
    readonly shortLabels: Record<SupportedLocale, string>;
}
export declare const DOC_CATEGORY_ORDER: ReadonlyArray<DocCategory>;
export declare const DOC_CATEGORY_LABELS: Record<DocCategory, Record<SupportedLocale, string>>;
/**
 * Open/Closed Principle (OCP) Registry:
 * Adding a new documentation chapter requires only registering a new entry here.
 */
export declare const DOC_MODULE_REGISTRY: ReadonlyArray<DocModuleRegistryEntry>;
export declare function getDocModuleById(id: DocSectionId): DocModuleRegistryEntry;
export declare function filterDocModules(query: string, t: I18nContextValue['t'], locale?: SupportedLocale): ReadonlyArray<DocModuleRegistryEntry>;
//# sourceMappingURL=docModuleRegistry.d.ts.map