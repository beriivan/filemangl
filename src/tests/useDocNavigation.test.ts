import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useDocNavigation } from '../components/docs/portal/useDocNavigation';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';
import { INITIAL_EXPANDED_MODULES } from '../components/docs/portal/portalConstants';
import type { DocSubSectionItem } from '../components/docs/contracts/docTypes';

const FIRST = DOC_MODULE_REGISTRY[0].id; // listedeki ilk modül
const LAST = DOC_MODULE_REGISTRY[DOC_MODULE_REGISTRY.length - 1].id; // listedeki son modül
const subItem = (id: string) => ({ id }) as unknown as DocSubSectionItem; // sadece id'si olan sahte alt başlık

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
    expect(result.current.expandedModules.laravel_backend).toBe(true); // kapalıydı, açıldı
    expect(result.current.activeDoc).toBe('quickstart'); // modül değişmedi
    expect(stopPropagation).toHaveBeenCalledTimes(1); // tıklama üst satıra gitmedi
    act(() => result.current.handleToggleExpandModule('laravel_backend'));
    expect(result.current.expandedModules.laravel_backend).toBe(false); // tekrar kapandı
  });

  it('alt başlık seçince modüle geçer, işaretler ve oraya kaydırır', () => {
    vi.useFakeTimers();
    const target = document.createElement('div');
    target.id = 'hedef-baslik';
    target.scrollIntoView = vi.fn(); // jsdom'da yok, taklit ediyoruz
    document.body.appendChild(target);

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

  it('tümünü aç/daralt düğmesi hepsini önce açar, sonra kapatır', () => {
    const { result } = renderHook(() => useDocNavigation('quickstart'));
    expect(result.current.allExpanded).toBe(false); // başta bazıları kapalı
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
