import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DocTopBar } from '../components/docs/portal/DocTopBar';
import { DOC_MODULE_REGISTRY } from '../components/docs/registry/docModuleRegistry';
import tr from '../core/i18n/locales/tr.json';

const renderTopBar = (sidebarCollapsed: boolean) => {
  const onShowSidebar = vi.fn();
  render(
    <DocTopBar
      module={DOC_MODULE_REGISTRY[0]}
      sidebarCollapsed={sidebarCollapsed}
      onShowSidebar={onShowSidebar}
    />
  );
  return { onShowSidebar };
};

describe('DocTopBar', () => {
  it('bölümün kategorisini, başlığını ve tanıtımını gösterir', () => {
    renderTopBar(false);
    expect(screen.getByText('Başlangıç')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(tr.docs.quickstart.title);
    expect(screen.getByText(tr.docs.quickstart.subtitle)).toBeInTheDocument();
  });

  it('menü açıkken "Menüyü Göster" düğmesi çıkmaz', () => {
    renderTopBar(false);
    expect(screen.queryByText('Menüyü Göster')).toBeNull();
  });

  it('menü gizliyken "Menüyü Göster" düğmesine basınca haber verir', () => {
    const { onShowSidebar } = renderTopBar(true);
    fireEvent.click(screen.getByText('Menüyü Göster'));
    expect(onShowSidebar).toHaveBeenCalledTimes(1);
  });
});
