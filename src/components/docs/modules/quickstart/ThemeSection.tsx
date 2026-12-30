import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { getThemeConfigCode } from './quickStartCodeSamples';
import { RichText } from '../../ui/RichText';

export const ThemeSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <div id="doc-sec-theme-inheritance" className="space-y-3 scroll-mt-20">
      <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-purple-400" style={{ fontSize: '20px' }}>
          palette
        </span>
        <span>{t('docs.quickstart.theme.heading')}</span>
      </h3>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        <RichText text={t('docs.quickstart.theme.intro')} />
      </p>

      <HighlightedCodeBlock
        id="qs_theme_radius"
        title={t('docs.quickstart.theme.codeTitle')}
        solidPrinciple="OCP"
        description={t('docs.quickstart.theme.codeDescription')}
        language="tsx"
        code={getThemeConfigCode(t)}
      />
    </div>
  );
};
