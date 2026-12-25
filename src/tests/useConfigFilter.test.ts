import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useConfigFilter } from '../components/docs/modules/quickstart/useConfigFilter';


describe('useConfigFilter', () => {
    it('başlangıçta 34 ayarın hepsini verir', () => {
        const { result } = renderHook(() => useConfigFilter());
        expect(result.current.filteredProps).toHaveLength(34);
    });
    it('kategori seçilince yalnızca o kategoriyi verir', () => {
        const { result } = renderHook(() => useConfigFilter());
        act(() => result.current.setCatFilter('theme'));
        expect(result.current.filteredProps).toHaveLength(7);
    });
    it('eşleşme yoksa boş liste verir', () => {
        const { result } = renderHook(() => useConfigFilter());
        act(() => result.current.setPropSearch('olmayan-ayar'));
        expect(result.current.filteredProps).toHaveLength(0);
    })
});
