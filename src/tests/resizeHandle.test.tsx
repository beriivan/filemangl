import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ResizeHandle } from '../components/docs/portal/ResizeHandle';

const renderHandle = () => {
    const onStartResize = vi.fn();
    const onReset = vi.fn();
    render(<ResizeHandle isResizing={false} onStartResize={onStartResize} onReset={onReset} />);
    return { handle: screen.getByTitle(/Kenar çubuğu genişliğini/), onStartResize, onReset };
};

describe('ResizeHandle', () => {
    it('fareyle basınca sürüklemeyi başlatır', () => {
        const { handle, onStartResize, onReset } = renderHandle();
        fireEvent.mouseDown(handle);
        expect(onStartResize).toHaveBeenCalledTimes(1);
        expect(onReset).not.toHaveBeenCalled();
    });

    it('çift tıklayınca genişliği sıfırlar', () => {
        const { handle, onReset } = renderHandle();
        fireEvent.doubleClick(handle);
        expect(onReset).toHaveBeenCalledTimes(1);
    });
});
