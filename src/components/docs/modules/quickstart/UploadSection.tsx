import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { RichText } from '../../ui/RichText';

export const UploadSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <div id="doc-sec-upload-zip" className="space-y-3 scroll-mt-20">
      <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-amber-400" style={{ fontSize: '20px' }}>
          cloud_upload
        </span>
        <span>{t('docs.quickstart.upload.heading')}</span>
      </h3>
      <div className="flex flex-col gap-3 text-xs">
        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
          <div className="font-bold text-cyan-300">{t('docs.quickstart.upload.queueTitle')}</div>
          <p className="text-slate-400 leading-relaxed">
            <RichText text={t('docs.quickstart.upload.queueText')} />
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
          <div className="font-bold text-emerald-300">{t('docs.quickstart.upload.cacheTitle')}</div>
          <p className="text-slate-400 leading-relaxed">
            <RichText text={t('docs.quickstart.upload.cacheText')} />
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
          <div className="font-bold text-amber-300">{t('docs.quickstart.upload.zipTitle')}</div>
          <p className="text-slate-400 leading-relaxed">
            <RichText text={t('docs.quickstart.upload.zipText')} />
          </p>
        </div>
      </div>
    </div>
  );
};
