import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SidebarSearch } from '../components/docs/portal/SidebarSearch';

const renderSearch = (value: string) => {
    const onChange = vi.fn();
    render(<SidebarSearch value={value} onChange={onChange} />);
    return { onChange };
};

describe('SidebarSearch', () => {
    it('yazı yazılınca yeni metni bildirir', () => {
        const { onChange } = renderSearch('');
               fireEvent.change(screen.getByRole('textbox', { name: 'Konu ara...' }), { target: { value: 'acl' } });
        expect(onChange).toHaveBeenCalledWith('acl');
    });

    it('kutu boşken temizle düğmesi çıkmaz', () => {
        renderSearch('');
        expect(screen.queryByRole('button', { name: 'Aramayı temizle' })).toBeNull();
    });

    it('temizle düğmesine basınca boş metin bildirir', () => {
        const { onChange } = renderSearch('acl');
        fireEvent.click(screen.getByRole('button', { name: 'Aramayı temizle' }));
        expect(onChange).toHaveBeenCalledWith('');
    });
});
