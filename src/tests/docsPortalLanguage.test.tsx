import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DocumentationPortal } from '../components/docs/DocumentationPortal';
import { DICTIONARIES, I18nProvider } from '../core/i18n/I18nProvider';
import type { SupportedLocale } from '../core/contracts/types';

const portalIn = (locale: SupportedLocale) => (
    <I18nProvider locale={locale} onLocaleChange={vi.fn()}>
        <DocumentationPortal initialSection="connector_spec" />
    </I18nProvider>
);

const LOCALES: SupportedLocale[] = ['tr', 'en', 'de', 'ru'];

describe('docs portalının dili', () => {
    it.each(LOCALES)('%s dilinde menü ve gezinme metinleri sözlükten gelir', (locale) => {
        const texts = DICTIONARIES[locale].docs.portal;
        render(portalIn(locale));

        expect(screen.getByText(texts.title)).toBeInTheDocument();
        expect(screen.getByLabelText(texts.sectionSelect)).toHaveValue('connector_spec');
        expect(screen.getByPlaceholderText(texts.searchPlaceholder)).toBeInTheDocument();
        expect(screen.getAllByTitle(texts.toggleSubItems).length).toBeGreaterThan(0);
        expect(screen.getByTitle(texts.resizeHint)).toBeInTheDocument();
        expect(screen.getByText(/\d+px/)).toHaveTextContent(
            new RegExp(`^${texts.width}: \\d+px \\(${texts.dragToResize}\\)$`)
        );
        expect(screen.getByRole('button', { name: texts.reset })).toBeInTheDocument();
        expect(screen.getByText(texts.previousSection)).toBeInTheDocument();
        expect(screen.getByText(texts.nextSection)).toBeInTheDocument();
    });

    it.each(LOCALES)('%s dilinde duruma göre çıkan düğmeler de çevrilir', (locale) => {
        const texts = DICTIONARIES[locale].docs.portal;
        render(portalIn(locale));

        fireEvent.click(screen.getByTitle(texts.expandAllHint));
        expect(screen.getByTitle(texts.collapseAllHint)).toHaveTextContent(texts.collapseAll);

        fireEvent.change(screen.getByPlaceholderText(texts.searchPlaceholder), {
            target: { value: 'sanctum' },
        });
        expect(screen.getByRole('button', { name: texts.clearSearch })).toBeInTheDocument();

        fireEvent.click(screen.getByTitle(texts.hideSidebar));
        expect(screen.getByText(texts.showSidebar)).toBeInTheDocument();
    });

    it('dil değişince metinler değişir, açık bölüm korunur', () => {
        const { tr, en } = DICTIONARIES;
        const { rerender } = render(portalIn('tr'));
        fireEvent.click(screen.getByText(tr.docs.portal.nextSection));

        rerender(portalIn('en'));

        expect(screen.queryByText(tr.docs.portal.nextSection)).toBeNull();
        expect(screen.getByText(en.docs.portal.nextSection)).toBeInTheDocument();
        expect(screen.getByLabelText(en.docs.portal.sectionSelect)).toHaveValue('laravel_backend');
    });
});
