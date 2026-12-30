import React from 'react';
import { useI18n } from '../../../../core/i18n/I18nProvider';
import { RichText } from '../../ui/RichText';

export const ComponentPropsSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <div id="doc-sec-component-props" className="space-y-3 scroll-mt-20">
      <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-cyan-400" style={{ fontSize: '20px' }}>
          widgets
        </span>
        <span>{t('docs.quickstart.componentProps.heading')}</span>
      </h3>
      <p className="text-xs sm:text-sm text-slate-300">
        <RichText text={t('docs.quickstart.componentProps.intro')} />
      </p>

      <div className="border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-300">
              <th className="py-2.5 px-3.5">{t('docs.quickstart.componentProps.columnName')}</th>
              <th className="py-2.5 px-3.5">{t('docs.quickstart.componentProps.columnType')}</th>
              <th className="py-2.5 px-3.5">{t('docs.quickstart.componentProps.columnRequired')}</th>
              <th className="py-2.5 px-3.5">{t('docs.quickstart.componentProps.columnDescription')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            <tr className="hover:bg-slate-900/40">
              <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">config</td>
              <td className="py-2.5 px-3.5 text-amber-300">IFileManagerConfig</td>
              <td className="py-2.5 px-3.5 text-emerald-400">{t('docs.quickstart.componentProps.yes')}</td>
              <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                <RichText text={t('docs.quickstart.componentProps.config')} />
              </td>
            </tr>
            <tr className="hover:bg-slate-900/40">
              <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">onConfigChange</td>
              <td className="py-2.5 px-3.5 text-amber-300">
                (patch: Partial&lt;IFileManagerConfig&gt;) =&gt; void
              </td>
              <td className="py-2.5 px-3.5 text-slate-400">{t('docs.quickstart.componentProps.optional')}</td>
              <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                {t('docs.quickstart.componentProps.onConfigChange')}
              </td>
            </tr>
            <tr className="hover:bg-slate-900/40">
              <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">customDriver</td>
              <td className="py-2.5 px-3.5 text-amber-300">IFileSystemDriver</td>
              <td className="py-2.5 px-3.5 text-slate-400">{t('docs.quickstart.componentProps.optional')}</td>
              <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                {t('docs.quickstart.componentProps.customDriver')}
              </td>
            </tr>
            <tr className="hover:bg-slate-900/40">
              <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">isFullscreen</td>
              <td className="py-2.5 px-3.5 text-amber-300">boolean</td>
              <td className="py-2.5 px-3.5 text-slate-400">{t('docs.quickstart.componentProps.optional')}</td>
              <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                {t('docs.quickstart.componentProps.isFullscreen')}
              </td>
            </tr>
            <tr className="hover:bg-slate-900/40">
              <td className="py-2.5 px-3.5 text-cyan-300 font-semibold">onToggleFullscreen</td>
              <td className="py-2.5 px-3.5 text-amber-300">() =&gt; void</td>
              <td className="py-2.5 px-3.5 text-slate-400">{t('docs.quickstart.componentProps.optional')}</td>
              <td className="py-2.5 px-3.5 text-slate-300 font-sans">
                {t('docs.quickstart.componentProps.onToggleFullscreen')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
