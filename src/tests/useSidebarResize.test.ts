import type { MouseEvent as ReactMouseEvent } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, renderHook } from '@testing-library/react';
import { useSidebarResize } from '../components/docs/portal/useSidebarResize';
import {
  SIDEBAR_DEFAULT_WIDTH,
  SIDEBAR_MAX_WIDTH,
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_STORAGE_KEY,
} from '../components/docs/portal/portalConstants';

const pressHandle = (clientX: number) =>
  ({ preventDefault: () => {}, clientX }) as unknown as ReactMouseEvent<HTMLDivElement>;

describe('useSidebarResize', () => {
  beforeEach(() => localStorage.clear());

  it('kayıt yoksa varsayılan genişlikle başlar', () => {
    const { result } = renderHook(() => useSidebarResize());
    expect(result.current.sidebarWidth).toBe(SIDEBAR_DEFAULT_WIDTH);
    expect(result.current.isResizing).toBe(false);
  });

  it('kaydedilmiş geçerli genişliği kullanır', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, '400');
    const { result } = renderHook(() => useSidebarResize());
    expect(result.current.sidebarWidth).toBe(400);
  });

  it('sınırların dışındaki kaydı yok sayar', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(SIDEBAR_MAX_WIDTH + 1));
    const { result } = renderHook(() => useSidebarResize());
    expect(result.current.sidebarWidth).toBe(SIDEBAR_DEFAULT_WIDTH);
  });

  it('sürükleyince genişlik değişir, kaydedilir ve bırakınca sürükleme biter', () => {
    const { result } = renderHook(() => useSidebarResize());
    act(() => result.current.handleStartResize(pressHandle(100)));
    expect(result.current.isResizing).toBe(true);
    fireEvent.mouseMove(window, { clientX: 160 });
    expect(result.current.sidebarWidth).toBe(SIDEBAR_DEFAULT_WIDTH + 60);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe(String(SIDEBAR_DEFAULT_WIDTH + 60));
    fireEvent.mouseUp(window);
    expect(result.current.isResizing).toBe(false);
  });

  it('genişlik en az ve en çok sınırında durur', () => {
    const { result } = renderHook(() => useSidebarResize());
    act(() => result.current.handleStartResize(pressHandle(500)));
    fireEvent.mouseMove(window, { clientX: 5000 });
    expect(result.current.sidebarWidth).toBe(SIDEBAR_MAX_WIDTH);
    fireEvent.mouseMove(window, { clientX: -5000 });
    expect(result.current.sidebarWidth).toBe(SIDEBAR_MIN_WIDTH);
  });

  it('resetWidth ekrandaki genişliği sıfırlar ama kaydı değiştirmez', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, '400');
    const { result } = renderHook(() => useSidebarResize());
    act(() => result.current.resetWidth());
    expect(result.current.sidebarWidth).toBe(SIDEBAR_DEFAULT_WIDTH);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('400');
  });

  it('resetWidthAndSave hem sıfırlar hem varsayılanı kaydeder', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, '400');
    const { result } = renderHook(() => useSidebarResize());
    act(() => result.current.resetWidthAndSave());
    expect(result.current.sidebarWidth).toBe(SIDEBAR_DEFAULT_WIDTH);
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe(String(SIDEBAR_DEFAULT_WIDTH));
  });
});
