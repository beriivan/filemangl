import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ModuleListItem } from '../components/docs/portal/ModuleListItem';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const INSTALL = { id: 'install', label: 'Kurulum' };
const MODULE = { ...DOC_MODULE_REGISTRY[0], subItems: [INSTALL] };

const renderItem = (isExpanded: boolean) => {
    const onSelect = vi.fn();
    const onToggleExpand = vi.fn();
    const onSelectSubItem = vi.fn();

    render(
        <ModuleListItem
            item={MODULE}
            isSelected={false}
            isExpanded={isExpanded}
            activeSubId=''
            onSelect={onSelect}
            onToggleExpand={onToggleExpand}
            onSelectSubItem={onSelectSubItem}
        />
    );

    return { onSelect, onToggleExpand, onSelectSubItem };
};

describe('ModuleListItem', () => {
    it('kapalıyken alt başlıklar görünmez', () => {
        renderItem(false);
        expect(screen.queryByText('Kurulum')).toBeNull();
    });

    it('açıkken alt başlığa basınca o alt başlığı bildirir', () => {
        const { onSelectSubItem } = renderItem(true);
        fireEvent.click(screen.getByText('Kurulum'));
        expect(onSelectSubItem).toHaveBeenCalledWith(INSTALL);
    });
    it('satıra basınca bölümü seçer', () => {
        const { onSelect } = renderItem(false);
        fireEvent.click(screen.getByText(MODULE.routeSlug));
        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it('oka basınca yalnızca aç/kapa çalışır, bölüm seçilmez', () => {
        const { onSelect, onToggleExpand } = renderItem(false);
        fireEvent.click(screen.getByTitle('Alt başlıkları aç / kapat'));
        expect(onToggleExpand).toHaveBeenCalledTimes(1);
        expect(onSelect).not.toHaveBeenCalled();
    });
});