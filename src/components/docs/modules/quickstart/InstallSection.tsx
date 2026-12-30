import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { getInstallCode } from './quickStartCodeSamples';
import { RichText } from '../../ui/RichText';

export const InstallSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <>
      <div id="doc-sec-install" className="scroll-mt-20">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-mono mb-2">
          <span>{t('docs.quickstart.install.chapter')}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          {t('docs.quickstart.install.heading')}
        </h2>
        <p className="text-slate-300 mt-2 leading-relaxed">
          <RichText text={t('docs.quickstart.install.intro')} />
        </p>
      </div>

      <HighlightedCodeBlock
        id="qs_install"
        title={t('docs.quickstart.install.codeTitle')}
        language="bash"
        solidPrinciple="SRP"
        description={t('docs.quickstart.install.codeDescription')}
        code={getInstallCode(t)}
      />
    </>
  );
};
