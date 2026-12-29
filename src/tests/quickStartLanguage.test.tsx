import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PresetsSection } from '../components/docs/modules/quickstart/PresetsSection';
import { DICTIONARIES, I18nProvider } from '../core/i18n/I18nProvider';
import type { SupportedLocale } from '../core/contracts/types';

const LOCALES: SupportedLocale[] = ['tr', 'en', 'de', 'ru'];

const renderIn = (locale: SupportedLocale, section: React.ReactNode) =>
  render(
    <I18nProvider locale={locale} onLocaleChange={vi.fn()}>
      {section}
    </I18nProvider>
  );

describe('QuickStart bölümlerinin dili', () => {
  it.each(LOCALES)('%s dilinde hazır profiller bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.presets;
    renderIn(locale, <PresetsSection />);

    expect(screen.getByText(texts.heading)).toBeInTheDocument();
    expect(screen.getByText(texts.codeTitle)).toBeInTheDocument();
    expect(screen.getByText(texts.codeDescription)).toBeInTheDocument();
  });
});
