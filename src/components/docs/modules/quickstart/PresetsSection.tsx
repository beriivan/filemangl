import React from 'react';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { getPresetsCode } from './quickStartCodeSamples';

export const PresetsSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <div id="doc-sec-presets" className="space-y-3 scroll-mt-20">
      <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-blue-400" style={{ fontSize: '20px' }}>
          bolt
        </span>
        <span>{t('docs.quickstart.presets.heading')}</span>
      </h3>
      <HighlightedCodeBlock
        id="qs_presets"
        title={t('docs.quickstart.presets.codeTitle')}
        language="tsx"
        solidPrinciple="DIP"
        description={t('docs.quickstart.presets.codeDescription')}
        code={getPresetsCode(t)}
      />
    </div>
  );
};
