import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SubItemList } from '../components/docs/portal/SubItemList';

const INSTALL = { id: 'install', label: 'Kurulum', badge: 'CLI' };
const SETTINGS = { id: 'settings', label: 'Ayarlar' };

const renderList = () => {
    const onSelect = vi.fn();
    render(<SubItemList items={[INSTALL, SETTINGS]} activeSubId={INSTALL.id} onSelect={onSelect} />);
    return { onSelect };
};

describe('SubItemList', () => {
    it('alt başlıkları ve varsa etiketini gösterir', () => {
        renderList();
        expect(screen.getAllByRole('button')).toHaveLength(2);
        expect(screen.getByText('CLI')).toBeInTheDocument();
    });

    it('yalnızca seçili alt başlık vurgulanır', () => {
        renderList();
        expect(screen.getByRole('button', { name: /Kurulum/ })).toHaveClass('text-blue-300');
        expect(screen.getByRole('button', { name: 'Ayarlar' })).not.toHaveClass('text-blue-300');
    });

    it('alt başlığa basınca o alt başlığı bildirir', () => {
        const { onSelect } = renderList();
        fireEvent.click(screen.getByRole('button', { name: 'Ayarlar' }));
        expect(onSelect).toHaveBeenCalledWith(SETTINGS);
    });
});
