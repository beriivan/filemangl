import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SidebarHeader } from '../components/docs/portal/SidebarHeader';

describe('SidebarHeader', () => {
  it('gizle düğmesine basınca haber verir', () => {
    const onHide = vi.fn();
    render(<SidebarHeader onHide={onHide} />);
    fireEvent.click(screen.getByTitle('Kenar çubuğunu gizle'));
    expect(onHide).toHaveBeenCalledTimes(1);
  });
  
  it('menünün başlığını gösterir', () => {
    render(<SidebarHeader onHide={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'Dokümantasyon' })).toBeInTheDocument();
  });
  
});
