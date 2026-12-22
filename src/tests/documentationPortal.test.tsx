import React from 'react'; // JSX için
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { DocumentationPortal } from '../components/docs/DocumentationPortal';
import tr from '../core/i18n/locales/tr.json';
describe('DocumentationPortal davranışı', () => {
  it('açılır listeden bölüm seçilince o bölüm gösterilir', () => {
    render(<DocumentationPortal />);
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'laravel_backend' },
    });
    expect(screen.getByText(tr.docs.laravel_backend.subtitle)).toBeInTheDocument();
  });

  it('arama sol menüdeki bölümleri süzer', () => {
    render(<DocumentationPortal />);
    fireEvent.change(screen.getByPlaceholderText(/konu ara/), {
      target: { value: 'sanctum' },
    });
    const menu = within(screen.getByRole('complementary'));
    const onlyDiv = { selector: 'div' };
    expect(menu.getByText(tr.docs.laravel_backend.title, onlyDiv)).toBeInTheDocument();
    expect(menu.queryByText(tr.docs.quickstart.title, onlyDiv)).toBeNull();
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

  it('kaydedilmiş kenar çubuğu genişliğini kullanır', () => {
    localStorage.setItem('filemangl_docs_sidebar_width', '400');
    render(<DocumentationPortal />);
    expect(screen.getByText(/Genişlik: 400px/)).toBeInTheDocument();
  });

  it('bölüm seçici etiketiyle bağlıdır', () => {
    render(<DocumentationPortal />);
    expect(screen.getByLabelText(/Hızlı Bölüm Seçici/)).toBe(screen.getByRole('combobox'));
  });

  it('"Aramayı temizle" düğmesi arama kutusunu boşaltır', () => {
    render(<DocumentationPortal />);
    const input = screen.getByPlaceholderText(/konu ara/);
    fireEvent.change(input, { target: { value: 'sanctum' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aramayı temizle' }));
    expect(input).toHaveValue('');
  });

  it('menü gizlenip gösterilince arama yazısı korunur', () => {
    render(<DocumentationPortal />);
    fireEvent.change(screen.getByPlaceholderText(/konu ara/), {
      target: { value: 'sanctum' },
    });
    fireEvent.click(screen.getByTitle('Kenar çubuğunu gizle'));
    fireEvent.click(screen.getByText('Menüyü Göster'));
    expect(screen.getByPlaceholderText(/konu ara/)).toHaveValue('sanctum');
  });
});