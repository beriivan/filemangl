import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DocumentationPortal } from '../components/docs/DocumentationPortal';
import { DICTIONARIES, I18nProvider } from '../core/i18n/I18nProvider';
import type { SupportedLocale } from '../core/contracts/types';

const LOCALES: SupportedLocale[] = ['tr', 'en', 'de', 'ru'];

const portalIn = (locale: SupportedLocale) => (
  <I18nProvider locale={locale} onLocaleChange={vi.fn()}>
    <DocumentationPortal initialSection="connector_spec" />
  </I18nProvider>
);

describe('docs portalının dili', () => {
  it.each(LOCALES)('%s dilinde menü ve gezinme metinleri sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.portal;
    render(portalIn(locale));

    expect(screen.getByRole('heading', { name: texts.sidebarTitle })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.searchPlaceholder)).toBeInTheDocument();
    expect(screen.getByTitle(texts.resizeHint)).toBeInTheDocument();
    expect(screen.getByText(texts.prevChapter)).toBeInTheDocument();
    expect(screen.getByText(texts.nextChapter)).toBeInTheDocument();
  });

  it.each(LOCALES)('%s dilinde duruma göre çıkan metinler de çevrilir', (locale) => {
    const texts = DICTIONARIES[locale].docs.portal;
    render(portalIn(locale));

    fireEvent.change(screen.getByPlaceholderText(texts.searchPlaceholder), {
      target: { value: 'zzzz' },
    });
    expect(screen.getByText(texts.noResults)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: texts.clearSearch })).toBeInTheDocument();

    fireEvent.click(screen.getByTitle(texts.hideSidebar));
    expect(screen.getByText(texts.showSidebar)).toBeInTheDocument();
  });

  it('dil değişince metinler değişir, açık bölüm korunur', () => {
    const { tr, en } = DICTIONARIES;
    const { rerender } = render(portalIn('tr'));
    fireEvent.click(screen.getByText(tr.docs.portal.nextChapter));

    rerender(portalIn('en'));

    expect(screen.queryByText(tr.docs.portal.nextChapter)).toBeNull();
    expect(screen.getByText(en.docs.portal.nextChapter)).toBeInTheDocument();
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('Laravel');
  });
});
