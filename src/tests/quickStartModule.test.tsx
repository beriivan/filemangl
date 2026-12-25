import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { QuickStartVfsDocModule } from '../components/docs/modules/QuickStartVfsDocModule';


const renderPage = () => {
    const Page = QuickStartVfsDocModule.Component;
    return render(<Page />);
};

const visibleProps = () => {
    const heading = screen.getByText('Özellik (config.*)');
    const cells = heading.closest('table')!.querySelectorAll('tbody tr td:first-child');
    return Array.from(cells, (cell) => cell.textContent);
};

const searchFor = (text: string) =>
    fireEvent.change(screen.getByPlaceholderText(/Özellik ara/), { target: { value: text } });

describe('QuickStart sayfası', () => {
    it('menüdeki her alt başlığın sayfada karşılığı vardır', () => {
        const { container } = renderPage();
        const ids = (QuickStartVfsDocModule.subItems ?? []).map((sub) => sub.id);
        expect(ids).toHaveLength(6);
        for (const id of ids) {
            expect(container.querySelector(`#${id}`)).not.toBeNull();
        }
    });

    it('başlangıçta 34 ayarın tamamını listeler', () => {
        renderPage();
        expect(visibleProps()).toHaveLength(34);
    });
    it('kategori düğmesi yalnızca o kategorinin ayarlarını gösterir', () => {
        renderPage();
        fireEvent.click(screen.getByRole('button', { name: /ACL, POSIX & Güvenlik/ }));
        expect(visibleProps()).toEqual([
            'strictPermissionEnforcement',
            'respectFolderLocks',
            'enableAuditLog',
            'activeUserId',
        ]);
    });

    it('arama büyük/küçük harfe bakmadan ayarları süzer', () => {
        renderPage();
        searchFor('BORDERRADIUS');
        expect(visibleProps()).toEqual(['borderRadius']);
    });

    it('kategori ve arama birlikte çalışır', () => {
        renderPage();
        searchFor('borderRadius');
        fireEvent.click(screen.getByRole('button', { name: /ACL, POSIX & Güvenlik/ }));
        expect(visibleProps()).toEqual([]);
    });
});
