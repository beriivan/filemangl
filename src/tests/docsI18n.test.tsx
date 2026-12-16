import { describe, it, expect } from 'vitest';
import tr from '../core/i18n/locales/tr.json';
import en from '../core/i18n/locales/en.json';
import de from '../core/i18n/locales/de.json';
import ru from '../core/i18n/locales/ru.json';
import { DOC_MODULE_REGISTRY, filterDocModules } from '../components/docs/registry/docModuleRegistry';
import { translate } from '../core/i18n/translate';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { useI18n } from '../core/i18n/I18nProvider';


function collectKeys(node: object, prefix = ''): string[] {
    return Object.entries(node).flatMap(([key, value]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        if (typeof value !== 'object' || value == null) return [path];
        return collectKeys(value, path);
    });
}
describe('docs çeviri anahtarları', () => {
    const trKeys = collectKeys(tr.docs).sort();

    it("her docs bölümünün title, subtitle, ve badge anahtarı vardır", () => {
        for (const { id } of DOC_MODULE_REGISTRY) {
            expect(trKeys).toEqual(
                expect.arrayContaining([`${id}.title`, `${id}.subtitle`, `${id}.badge`])
            );
        }
    });
    it("her modül kendi id'sine ait anahtarları kullanır", () => {
        for (const { id, titleKey, subtitleKey, badgeKey } of DOC_MODULE_REGISTRY) { 
            expect([titleKey, subtitleKey, badgeKey]).toEqual([ 
                `docs.${id}.title`,
                `docs.${id}.subtitle`,
                `docs.${id}.badge`,
            ]);
        }
    });

    it.each([
        ['en', en],
        ['de', de],
        ['ru', ru],
    ])('%s sözlüğü tr ile aynı docs anahtarlarına sahiptir', (_locale, dict) => {
        expect(collectKeys(dict.docs).sort()).toEqual(trKeys);
    });
});

function TitleProbe() {
    const { t } = useI18n();
    return <p>{t('docs.quickstart.title')}</p>
}

describe('I18nProvider olmadan t()', () => {
    it('anahtar yerine Türkçe metni döndürür', () => {
        render(<TitleProbe />);

        expect(screen.getByText(tr.docs.quickstart.title)).toBeInTheDocument();
    });
});

describe('docs araması', () => {
    it('seçili dilin metninde arar', () => {
        const tEn = (path: string) => translate(en, path); // İngilizce çeviri fonksiyonu
        const ids = filterDocModules('Installation', tEn).map((m) => m.id);

        expect(ids).toContain('quickstart'); // "Installation" yalnızca İngilizce başlıkta geçiyor
    });
});