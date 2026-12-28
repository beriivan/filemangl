import { useEffect, useMemo, useState } from 'react';
import type { DocSectionId } from '../contracts/docTypes';
import { DOC_MODULE_REGISTRY, getDocModuleById } from '../registry/docModuleRegistry';

export function useDocNavigation(initialSection: DocSectionId) {
  const [activeDoc, setActiveDoc] = useState<DocSectionId>(initialSection);

  useEffect(() => {
    setActiveDoc(initialSection);
  }, [initialSection]);

  const activeModule = useMemo(() => getDocModuleById(activeDoc), [activeDoc]);
  const currentIdx = DOC_MODULE_REGISTRY.findIndex((m) => m.id === activeDoc);
  const prevModule = DOC_MODULE_REGISTRY[currentIdx - 1] ?? null;
  const nextModule = DOC_MODULE_REGISTRY[currentIdx + 1] ?? null;

  return { activeDoc, activeModule, prevModule, nextModule, selectModule: setActiveDoc };
}
