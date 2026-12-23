import React, { useId } from 'react';
import type { DocSectionId } from '../contracts/docTypes';
import { DOC_MODULE_REGISTRY } from '../registry/docModuleRegistry';
import { useI18n } from '../../../core/i18n/I18nProvider';


interface SectionSelectProps {
    value: DocSectionId;
    onChange: (id: DocSectionId) => void;
}
export const SectionSelect: React.FC<SectionSelectProps> = ({ value, onChange }) => {
    const { t } = useI18n();
    const selectId = useId();

    return (
        <div>
            <label htmlFor={selectId} className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                {t('docs.portal.sectionSelect')}
            </label>
            <select
                id={selectId}
                value={value}
                onChange={(e) => onChange(e.target.value as DocSectionId)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-2.5 py-1.5 text-xs text-white font-semibold focus:outline-none cursor-pointer"
            >
                {DOC_MODULE_REGISTRY.map((m) => (
                    <option key={m.id} value={m.id}>
                        {t(m.titleKey)} ({t(m.badgeKey)})
                    </option>
                ))}
            </select>
        </div>
    );
};