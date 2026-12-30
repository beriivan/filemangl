import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ComponentPropsSection } from '../components/docs/modules/quickstart/ComponentPropsSection';
import { InstallSection } from '../components/docs/modules/quickstart/InstallSection';
import { PresetsSection } from '../components/docs/modules/quickstart/PresetsSection';
import { DICTIONARIES, I18nProvider } from '../core/i18n/I18nProvider';
import type { SupportedLocale } from '../core/contracts/types';
import { ThemeSection } from '../components/docs/modules/quickstart/ThemeSection';
import { UploadSection } from '../components/docs/modules/quickstart/UploadSection';
import { ConfigReferenceSection } from '../components/docs/modules/quickstart/ConfigReferenceSection';

const LOCALES: SupportedLocale[] = ['tr', 'en', 'de', 'ru'];

const renderIn = (locale: SupportedLocale, section: React.ReactNode) =>
  render(
    <I18nProvider locale={locale} onLocaleChange={vi.fn()}>
      {section}
    </I18nProvider>
  );

const withoutMarks = (text: string) => text.replace(/\*\*|`/g, '');

describe('QuickStart bölümlerinin dili', () => {
  it.each(LOCALES)('%s dilinde kurulum bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.install;
    const { container } = renderIn(locale, <InstallSection />);

    expect(screen.getByText(texts.chapter)).toBeInTheDocument();
    expect(screen.getByText(texts.heading)).toBeInTheDocument();
    expect(container).toHaveTextContent(withoutMarks(texts.intro));
    expect(screen.getByText(texts.codeTitle)).toBeInTheDocument();
    expect(screen.getByText(texts.codeDescription)).toBeInTheDocument();
  });

  it.each(LOCALES)('%s dilinde tema bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.theme;
    const { container } = renderIn(locale, <ThemeSection />);

    expect(screen.getByText(texts.heading)).toBeInTheDocument();
    expect(container).toHaveTextContent(withoutMarks(texts.intro));
    expect(screen.getByText(texts.codeTitle)).toBeInTheDocument();
    expect(screen.getByText(texts.codeDescription)).toBeInTheDocument();
  });

  it.each(LOCALES)('%s dilinde hazır profiller bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.presets;
    renderIn(locale, <PresetsSection />);

    expect(screen.getByText(texts.heading)).toBeInTheDocument();
    expect(screen.getByText(texts.codeTitle)).toBeInTheDocument();
    expect(screen.getByText(texts.codeDescription)).toBeInTheDocument();
  });

  it.each(LOCALES)('%s dilinde yükleme bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.upload;
    const { container } = renderIn(locale, <UploadSection />);

    Object.values(texts).forEach((text) => {
      expect(container).toHaveTextContent(withoutMarks(text));
    });
  });

  it.each(LOCALES)('%s dilinde props bölümü sözlükten gelir', (locale) => {
    const texts = DICTIONARIES[locale].docs.quickstart.componentProps;
    const { container } = renderIn(locale, <ComponentPropsSection />);

    Object.values(texts).forEach((text) => {
      expect(container).toHaveTextContent(withoutMarks(text));
    });
  });

  it.each(LOCALES)('%s dilinde ayarlar bölümü sözlükten gelir', (locale) => {
    const { searchLabel, searchPlaceholder, ...texts } =
      DICTIONARIES[locale].docs.quickstart.configReference;
    const { container } = renderIn(locale, <ConfigReferenceSection />);

    const searchBox = screen.getByRole('textbox', { name: searchLabel });
    expect(searchBox).toHaveAttribute('placeholder', searchPlaceholder);
    Object.values(texts).forEach((text) => {
      expect(container).toHaveTextContent(text);
    });
  });

  it.each(LOCALES)('%s dilinde ayar açıklamaları görünür ve aranabilir', (locale) => {
    const { configDescriptions, configReference } = DICTIONARIES[locale].docs.quickstart;
    const { container } = renderIn(locale, <ConfigReferenceSection />);

    Object.values(configDescriptions).forEach((text) => {
      expect(container).toHaveTextContent(text);
    });

    const searchBox = screen.getByRole('textbox', { name: configReference.searchLabel });
    fireEvent.change(searchBox, { target: { value: configDescriptions.showHiddenFiles } });
    expect(container.querySelectorAll('tbody tr')).toHaveLength(1);
    expect(screen.getByText('showHiddenFiles')).toBeInTheDocument();
  });

  it.each(LOCALES)('%s dilinde örnek kodların notları sözlükten gelir', (locale) => {
    const { container } = renderIn(
      locale,
      <>
        <InstallSection />
        <ThemeSection />
        <PresetsSection />
      </>
    );

    Object.values(DICTIONARIES[locale].docs.quickstart.codeNotes).forEach((text) => {
      expect(container).toHaveTextContent(text);
    });
  });

  it.each(LOCALES)('%s dilinde kod kutusunun yazıları sözlükten gelir', (locale) => {
    const { lines, copy } = DICTIONARIES[locale].docs.codeBlock;
    const { container } = renderIn(locale, <InstallSection />);

    expect(container).toHaveTextContent(`15 ${lines}`);
    expect(container).toHaveTextContent(copy);
  });
});
