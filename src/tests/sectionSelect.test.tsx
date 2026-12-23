import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SectionSelect } from '../components/docs/portal/SectionSelect';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const renderSelect = () => {
    const onChange = vi.fn();
    render(<SectionSelect value="quickstart" onChange={onChange} />);
    return { onChange };
};

describe('SectionSelect', () => {
    it('kayıttaki her bölüm için bir seçenek gösterir', () => {
        renderSelect();
        expect(screen.getAllByRole('option')).toHaveLength(DOC_MODULE_REGISTRY.length);
    });

    it('verilen bölüm seçili gelir', () => {
        renderSelect();
        expect(screen.getByLabelText(/Hızlı Bölüm Seçici/)).toHaveValue('quickstart');
    });

    it('başka bölüm seçilince o bölümün kimliğini bildirir', () => {
        const { onChange } = renderSelect();
        fireEvent.change(screen.getByRole('combobox'), { target: { value: 'laravel_backend' } });
        expect(onChange).toHaveBeenCalledWith('laravel_backend');
    });
});
