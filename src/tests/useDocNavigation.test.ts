import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useDocNavigation } from '../components/docs/portal/useDocNavigation';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';
import { INITIAL_EXPANDED_MODULES } from '../components/docs/portal/portalConstants';
import type { DocSubSectionItem } from '../components/docs/contracts/docTypes';

const FIRST = DOC_MODULE_REGISTRY[0].id;
const LAST = DOC_MODULE_REGISTRY[DOC_MODULE_REGISTRY.length - 1].id;
const subItem = (id: string): DocSubSectionItem => ({ id, label: id });
const addTarget = (id: string) => {
  const target = document.createElement('div');
  target.id = id;
  target.scrollIntoView = vi.fn();
  document.body.appendChild(target);
  return target;
};

describe('useDocNavigation', () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('verilen bölümle başlar ve alt başlık seçili değildir', () => {
    const { result } = renderHook(() => useDocNavigation('permission_engine'));
    expect(result.current.activeDoc).toBe('permission_engine');
    expect(result.current.activeModule.id).toBe('permission_engine');
    expect(result.current.activeSubId).toBe('');
  });

  it('menü başlangıçta sabitteki açık/kapalı durumla gelir', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    expect(result.current.expandedModules).toEqual(INITIAL_EXPANDED_MODULES);
  });

  it('modül seçince o modül açılır, alt başlık sıfırlanır ve listesi açılır', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.handleSelectModule('laravel_backend'));
    expect(result.current.activeDoc).toBe('laravel_backend');
    expect(result.current.activeSubId).toBe('');
    expect(result.current.expandedModules.laravel_backend).toBe(true);
  });

  it('ilk modülde önceki yoktur, son modülde sonraki yoktur', () => {
    const { result } = renderHook(() => useDocNavigation(FIRST));
    expect(result.current.prevModule).toBeNull();
    expect(result.current.nextModule?.id).toBe(DOC_MODULE_REGISTRY[1].id);
    act(() => result.current.handleSelectModule(LAST));
    expect(result.current.nextModule).toBeNull();
    expect(result.current.prevModule?.id).toBe(DOC_MODULE_REGISTRY[DOC_MODULE_REGISTRY.length - 2].id);
  });

  it('ok işareti yalnızca alt listeyi açıp kapatır, modülü değiştirmez', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    const stopPropagation = vi.fn();
    const event = { stopPropagation } as unknown as React.MouseEvent;
    act(() => result.current.handleToggleExpandModule('laravel_backend', event));
    expect(result.current.expandedModules.laravel_backend).toBe(true);
    expect(result.current.activeDoc).toBe('quickstart');
    expect(stopPropagation).toHaveBeenCalledTimes(1);
    act(() => result.current.handleToggleExpandModule('laravel_backend'));
    expect(result.current.expandedModules.laravel_backend).toBe(false);
  });

  it('alt başlık seçince modüle geçer, işaretler ve oraya kaydırır', () => {
    vi.useFakeTimers();
    const target = addTarget('hedef-baslik');

    const { result } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.handleSelectSubItem('nodejs_backend', subItem('hedef-baslik')));
    expect(result.current.activeDoc).toBe('nodejs_backend');
    expect(result.current.activeSubId).toBe('hedef-baslik');
    expect(result.current.expandedModules.nodejs_backend).toBe(true);

    act(() => {
      vi.advanceTimersByTime(60);
    });
    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('hedef başlık sayfada yoksa kaydırma hata vermez', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.handleSelectSubItem('quickstart', subItem('yok')));
    expect(() => act(() => void vi.advanceTimersByTime(60))).not.toThrow();
  });

  it('art arda iki alt başlık seçilince yalnızca sonuncusuna kaydırır', () => {
    vi.useFakeTimers();
    const first = addTarget('ilk');
    const second = addTarget('ikinci');
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.handleSelectSubItem('quickstart', subItem('ilk')));
    act(() => result.current.handleSelectSubItem('quickstart', subItem('ikinci')));
    act(() => void vi.advanceTimersByTime(60));
    expect(first.scrollIntoView).not.toHaveBeenCalled();
    expect(second.scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('sayfadan çıkılınca bekleyen kaydırma iptal edilir', () => {
    vi.useFakeTimers();
    const target = addTarget('hedef');
    const { result, unmount } = renderHook(() => useDocNavigation('quickstart'));
    act(() => result.current.handleSelectSubItem('quickstart', subItem('hedef')));
    unmount();
    vi.advanceTimersByTime(60);
    expect(target.scrollIntoView).not.toHaveBeenCalled();
  });

  it('tümünü aç/daralt düğmesi hepsini önce açar, sonra kapatır', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    expect(result.current.allExpanded).toBe(false);
    act(() => result.current.toggleExpandAll());
    expect(result.current.allExpanded).toBe(true);
    act(() => result.current.toggleExpandAll());
    expect(DOC_MODULE_REGISTRY.every((m) => result.current.expandedModules[m.id] === false)).toBe(true);
  });

  it('dışarıdan gelen bölüm değişince o modül açılır', () => {
    const { result, rerender } = renderHook(({ section }) => useDocNavigation(section), {
      initialProps: { section: 'quickstart' as typeof FIRST },
    });
    rerender({ section: 'testing_automation' });
    expect(result.current.activeDoc).toBe('testing_automation');
    expect(result.current.expandedModules.testing_automation).toBe(true);
  });
});
