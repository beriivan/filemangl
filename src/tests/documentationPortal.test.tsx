import React from 'react'; // JSX için
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { DocumentationPortal } from '../components/docs/DocumentationPortal';
import tr from '../core/i18n/locales/tr.json'; 
describe('DocumentationPortal davranışı', () => {
  it('kenar çubuğundan kategori ve kısa isimle bölüm seçilir, ham routeSlug gösterilmez', () => {
    render(<DocumentationPortal />);
    const menu = within(screen.getByRole('complementary'));
    expect(menu.getByText('Başlangıç')).toBeInTheDocument();
    expect(menu.getByText('Backend')).toBeInTheDocument();
    expect(menu.getByText('Mimari')).toBeInTheDocument();
    expect(menu.queryByText(/\/documentation\//)).toBeNull();
    expect(menu.queryByRole('combobox')).toBeNull();
    fireEvent.click(menu.getByRole('button', { name: /Laravel/i }));
    expect(screen.getByText(tr.docs.laravel_backend.subtitle)).toBeInTheDocument();
  });

  it('arama sol menüdeki bölümleri süzer', () => {
    render(<DocumentationPortal />);
    fireEvent.change(screen.getByPlaceholderText(/konu ara/i), {
      target: { value: 'sanctum' },
    });
    const menu = within(screen.getByRole('complementary'));
    expect(menu.getByRole('button', { name: /Laravel/i })).toBeInTheDocument();
    expect(menu.queryByRole('button', { name: /Kurulum/i })).toBeNull();
  });

  it('kenar çubuğu gizlenip tekrar gösterilir', () => {
    render(<DocumentationPortal />);
    fireEvent.click(screen.getByTitle('Kenar çubuğunu gizle'));
    expect(screen.queryByRole('complementary')).toBeNull();
    fireEvent.click(screen.getByText('Menüyü Göster'));
    expect(screen.getByRole('complementary')).toBeInTheDocument();
  });

  it('"Sonraki Bölüm" düğmesi bir sonraki bölüme geçer', () => {
    render(<DocumentationPortal />);
    fireEvent.click(screen.getByRole('button', { name: /Sonraki Bölüm/ }));
    expect(screen.getByText(tr.docs.connector_spec.subtitle)).toBeInTheDocument();
  });

  it('kaydedilmiş kenar çubuğu genişliğini uygular ve alt genişlik metnini göstermez', () => {
    localStorage.setItem('filemangl_docs_sidebar_width', '400');
    render(<DocumentationPortal />);
    const sidebar = screen.getByRole('complementary');
    expect(sidebar.getAttribute('style') || '').toContain('400px');
    expect(screen.queryByText(/Genişlik:/)).toBeNull();
  });
  it('menü gizlenip gösterilince arama yazısı korunur', () => {
    render(<DocumentationPortal />);
    fireEvent.change(screen.getByPlaceholderText(/konu ara/i), { target: { value: 'sanctum' } });
    fireEvent.click(screen.getByTitle('Kenar çubuğunu gizle'));
    fireEvent.click(screen.getByText('Menüyü Göster'));
    expect(screen.getByPlaceholderText(/konu ara/i)).toHaveValue('sanctum');
  });
});
