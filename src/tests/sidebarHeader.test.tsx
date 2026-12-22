import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SidebarHeader } from '../components/docs/portal/SidebarHeader';

const renderHeader = (allExpanded: boolean) => {
    const onToggleExpandAll = vi.fn();
    const onHide = vi.fn();
    render(
        <SidebarHeader
            allExpanded={allExpanded}
            onToggleExpandAll={onToggleExpandAll}
            onHide={onHide}
        />
    );

    return { onToggleExpandAll, onHide };
};

describe('SidebarHeader', () => {
    it('menüler kapalıyken "Tümünü Aç" yazar ve basınca haber verir', () => {
        const { onToggleExpandAll } = renderHeader(false);
        fireEvent.click(screen.getByText('Tümünü Aç'));
        expect(onToggleExpandAll).toHaveBeenCalledTimes(1);
    });

    it('hepsi açıkken "Daralt" yazar', () => {
        renderHeader(true);
        expect(screen.getByText('Daralt')).toBeInTheDocument();
        expect(screen.queryByText('Tümünü Aç')).toBeNull();
    });

    it('gizle düğmesine basınca yalnızca gizleme çalışır', () => {
        const { onToggleExpandAll, onHide } = renderHeader(false);
        fireEvent.click(screen.getByTitle('Kenar çubuğunu gizle'));
        expect(onHide).toHaveBeenCalledTimes(1);
        expect(onToggleExpandAll).not.toHaveBeenCalled();
    });
});