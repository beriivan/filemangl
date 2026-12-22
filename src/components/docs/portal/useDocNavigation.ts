import { useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { DocSectionId, DocSubSectionItem } from '../contracts/docTypes';
import { DOC_MODULE_REGISTRY, getDocModuleById } from '../registry/docModuleRegistry';
import { INITIAL_EXPANDED_MODULES } from './portalConstants';



export function useDocNavigation(initialSection: DocSectionId) {

    const [activeDoc, setActiveDoc] = useState<DocSectionId>(initialSection);
    const [activeSubId, setActiveSubId] = useState<string>('');
    const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(
        () => ({ ...INITIAL_EXPANDED_MODULES })
    );
    const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setActiveDoc(initialSection);
        setExpandedModules((prev) => ({ ...prev, [initialSection]: true }));
    }, [initialSection]);

    useEffect(() => {
        return () => {
            if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
        };
    }, []);

    const activeModule = useMemo(() => getDocModuleById(activeDoc), [activeDoc]);
    const currentIdx = DOC_MODULE_REGISTRY.findIndex((m) => m.id === activeDoc);
    const prevModule = currentIdx > 0 ? DOC_MODULE_REGISTRY[currentIdx - 1] : null;
    const nextModule =
        currentIdx >= 0 && currentIdx < DOC_MODULE_REGISTRY.length - 1 ? DOC_MODULE_REGISTRY[currentIdx + 1] : null;
    const handleSelectModule = (id: DocSectionId) => {
        setActiveDoc(id);
        setActiveSubId('');
        setExpandedModules((prev) => ({ ...prev, [id]: true }));
    };
    const handleToggleExpandModule = (id: DocSectionId, e?: MouseEvent) => {
        e?.stopPropagation();
        setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleSelectSubItem = (moduleId: DocSectionId, sub: DocSubSectionItem) => {
        if (activeDoc !== moduleId) {
            setActiveDoc(moduleId);
        }
        setActiveSubId(sub.id);
        setExpandedModules((prev) => ({ ...prev, [moduleId]: true }));
        if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = setTimeout(() => {
            const el = document.getElementById(sub.id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 60);
    };

    const allExpanded = useMemo(
        () => DOC_MODULE_REGISTRY.every((m) => expandedModules[m.id]),
        [expandedModules]
    );

    const toggleExpandAll = () => {
        const nextState: Record<string, boolean> = {};

        for (const m of DOC_MODULE_REGISTRY) {
            nextState[m.id] = !allExpanded;
        }

        setExpandedModules(nextState);
    };
    return {
        activeDoc, activeSubId, expandedModules,
        activeModule, prevModule, nextModule, allExpanded,
        handleSelectModule, handleToggleExpandModule, handleSelectSubItem, toggleExpandAll,
    };

}
