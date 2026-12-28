import { useEffect, useMemo, useRef, useState } from 'react';
import type { DocSectionId, DocSubSectionItem } from '../contracts/docTypes';
import { DOC_MODULE_REGISTRY, getDocModuleById } from '../registry/docModuleRegistry';

export function useDocNavigation(initialSection: DocSectionId) {
  const [activeDoc, setActiveDoc] = useState<DocSectionId>(initialSection);
  const [activeSubId, setActiveSubId] = useState<string>('');
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setActiveDoc(initialSection);
  }, [initialSection]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const activeModule = useMemo(() => getDocModuleById(activeDoc), [activeDoc]);
  const currentIdx = DOC_MODULE_REGISTRY.findIndex((m) => m.id === activeDoc);
  const prevModule = DOC_MODULE_REGISTRY[currentIdx - 1] ?? null;
  const nextModule = DOC_MODULE_REGISTRY[currentIdx + 1] ?? null;

  const handleSelectModule = (id: DocSectionId) => {
    setActiveDoc(id);
    setActiveSubId('');
  };

  const handleSelectSubItem = (moduleId: DocSectionId, sub: DocSubSectionItem) => {
    setActiveDoc(moduleId);
    setActiveSubId(sub.id);
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      document.getElementById(sub.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return {
    activeDoc,
    activeSubId,
    activeModule,
    prevModule,
    nextModule,
    handleSelectModule,
    handleSelectSubItem,
  };
}
