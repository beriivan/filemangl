import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DocFooterNav } from '../components/docs/portal/DocFooterNav';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const FIRST = DOC_MODULE_REGISTRY[0];
const SECOND = DOC_MODULE_REGISTRY[1];

describe('DocFooterNav', () => {
    it('önceki bölüm yoksa yalnızca "Sonraki Bölüm" düğmesi çıkar', () => {
        render(<DocFooterNav prevModule={null} nextModule={SECOND} onSelectModule={vi.fn()} />);
        expect(screen.queryByRole('button', { name: /Önceki Bölüm/ })).toBeNull();
        expect(screen.getByRole('button', { name: /Sonraki Bölüm/ })).toBeInTheDocument();
    });
    it('sonraki bölüm yoksa yalnızca "Önceki Bölüm" düğmesi çıkar', () => {
        render(<DocFooterNav prevModule={FIRST} nextModule={null} onSelectModule={vi.fn()} />);
        expect(screen.getByRole('button', { name: /Önceki Bölüm/ })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Sonraki Bölüm/ })).toBeNull();
    });

    it('düğmeye basınca o bölümün kimliğini bildirir', () => {
        const onSelectModule = vi.fn();
        render(<DocFooterNav prevModule={FIRST} nextModule={SECOND} onSelectModule={onSelectModule} />);
        fireEvent.click(screen.getByRole('button', { name: /Önceki Bölüm/ }));
        expect(onSelectModule).toHaveBeenLastCalledWith(FIRST.id);
        fireEvent.click(screen.getByRole('button', { name: /Sonraki Bölüm/ }));
        expect(onSelectModule).toHaveBeenLastCalledWith(SECOND.id);
    });
});
