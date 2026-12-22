import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DocTopBar } from '../components/docs/portal/DocTopBar';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const INSTALL = { id: 'install', label: 'Kurulum' };
const SETTINGS = { id: 'settings', label: 'Ayarlar' };
const MODULE = { ...DOC_MODULE_REGISTRY[0], subItems: [INSTALL, SETTINGS] };

const renderTopBar = (sideBarCollapsed: boolean) => {
    const onShowSidebar = vi.fn();
    const onSelectSubItem = vi.fn();
    render(
        <DocTopBar
            module={MODULE}
            sidebarCollapsed={sideBarCollapsed}
            activeSubId={INSTALL.id}
            onShowSidebar={onShowSidebar}
            onSelectSubItem={onSelectSubItem}
        />
    );

    return { onShowSidebar, onSelectSubItem };
};

describe('DocTopBar', () => {
    it('menü açıkken "Menüyü Göster" düğmesi çıkmaz', () => {
        renderTopBar(false);
        expect(screen.queryByText('Menüyü Göster')).toBeNull();
    });

    it('menü gizliyken "Menüyü Göster" düğmesine basınca haber verir', () => {
        const { onShowSidebar } = renderTopBar(true);
        fireEvent.click(screen.getByText('Menüyü Göster'));
        expect(onShowSidebar).toHaveBeenCalledTimes(1);
    });

    it('alt bölüm düğmesine basınca o alt bölümü bildirir', () => {
        const { onSelectSubItem } = renderTopBar(false);
        fireEvent.click(screen.getByRole('button', { name: 'Ayarlar' }));
        expect(onSelectSubItem).toHaveBeenCalledWith(SETTINGS);
    });

    it('yalnızca seçili alt bölüm vurgulanır', () => {
        renderTopBar(false);
        expect(screen.getByRole('button', { name: 'Kurulum' })).toHaveClass('text-blue-300');
        expect(screen.getByRole('button', { name: 'Ayarlar' })).not.toHaveClass('text-blue-300');
    });
})