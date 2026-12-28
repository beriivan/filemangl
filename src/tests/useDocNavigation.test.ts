import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useDocNavigation } from '../components/docs/portal/useDocNavigation';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';
import type { DocSectionId } from '../components/docs/contracts/docTypes';

const FIRST = DOC_MODULE_REGISTRY[0].id;
const LAST = DOC_MODULE_REGISTRY[DOC_MODULE_REGISTRY.length - 1].id;

describe('useDocNavigation', () => {
  it('verilen bölümle başlar', () => {
    const { result } = renderHook(() => useDocNavigation('permission_engine'));
    expect(result.current.activeDoc).toBe('permission_engine');
    expect(result.current.activeModule.id).toBe('permission_engine');
  });

  it('bölüm seçince o bölüme geçer', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.selectModule('laravel_backend'));
    expect(result.current.activeModule.id).toBe('laravel_backend');
  });

  it('ilk bölümde önceki yoktur, son bölümde sonraki yoktur', () => {
    const { result } = renderHook(() => useDocNavigation(FIRST));
    expect(result.current.prevModule).toBeNull();
    expect(result.current.nextModule?.id).toBe(DOC_MODULE_REGISTRY[1].id);
    act(() => result.current.selectModule(LAST));
    expect(result.current.nextModule).toBeNull();
    expect(result.current.prevModule?.id).toBe(DOC_MODULE_REGISTRY[DOC_MODULE_REGISTRY.length - 2].id);
  });

  it('dışarıdan gelen bölüm değişince o bölüme geçer', () => {
    const { result, rerender } = renderHook(
      ({ section }: { section: DocSectionId }) => useDocNavigation(section),
      { initialProps: { section: 'quickstart' } }
    );
    rerender({ section: 'testing_automation' });
    expect(result.current.activeDoc).toBe('testing_automation');
  });
});
