import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SidebarFooter } from '../components/docs/portal/SidebarFooter';

describe('SidebarFooter', () => { 
    it('menünün genişliğini gösterir', () => {
        render(<SidebarFooter width={320} onResetAndSave={vi.fn()} />);
        expect(screen.getByText(/Genişlik: 320px/)).toBeInTheDocument();
    });

    it('"Sıfırla" düğmesine basınca haber verir', () => {
        const onResetAndSave = vi.fn();
        render(<SidebarFooter width={320} onResetAndSave={onResetAndSave} />);
        fireEvent.click(screen.getByRole('button', { name: 'Sıfırla' }));
        expect(onResetAndSave).toHaveBeenCalledTimes(1);
    });
}); 