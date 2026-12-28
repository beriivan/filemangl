import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CategorizedModuleList } from '../components/docs/portal/CategorizedModuleList';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';

const renderList = (modules = DOC_MODULE_REGISTRY) => {
  const onSelectModule = vi.fn();
  render(
    <CategorizedModuleList
      modules={modules}
      activeDoc="quickstart"
      onSelectModule={onSelectModule}
    />
  );
  return { onSelectModule };
};

describe('CategorizedModuleList', () => {
  it('bölümleri üç kategori başlığı altında gösterir', () => {
    renderList();
    expect(screen.getByText('Başlangıç')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.getByText('Mimari')).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(DOC_MODULE_REGISTRY.length);
  });

  it('içinde bölüm kalmayan kategorinin başlığı görünmez', () => {
    renderList(DOC_MODULE_REGISTRY.filter((item) => item.category === 'backend'));
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.queryByText('Mimari')).toBeNull();
  });

  it('hiç bölüm yoksa bilgi mesajı gösterir', () => {
    renderList([]);
    expect(screen.getByText('Eşleşen bölüm bulunamadı.')).toBeInTheDocument();
  });

  it('yalnızca açık bölümü işaretler ve basılan bölümü bildirir', () => {
    const { onSelectModule } = renderList();
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('Kurulum');
    fireEvent.click(screen.getByRole('button', { name: 'Laravel' }));
    expect(onSelectModule).toHaveBeenCalledWith('laravel_backend');
  });
});
