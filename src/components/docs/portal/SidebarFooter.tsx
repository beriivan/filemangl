import React from 'react';
import { useI18n } from '../../../core/i18n/I18nProvider';


interface SidebarFooterProps {
    width: number;
    onResetAndSave: () => void;
}

export const SidebarFooter: React.FC<SidebarFooterProps> = ({ width, onResetAndSave }) => {
    const { t } = useI18n();

    return (
        <div className='hidden lg:flex items-center justify-between pt-2 border-t border-slate-800/70 text-[10px] font-mono text-slate-500 mt-auto'>
            <span>{t('docs.portal.width')}: {width}px ({t('docs.portal.dragToResize')})</span>
            <button
                type='button'
                onClick={onResetAndSave}
                className='text-slate-400 hover:text-cyan-400 underline'
            >
                {t('docs.portal.reset')}
            </button>
        </div>
    );
};
