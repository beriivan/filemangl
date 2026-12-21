import React from 'react';
import { DocSectionId } from '../contracts/docTypes';
import { DOC_MODULE_REGISTRY } from '../registry/docModuleRegistry';
import { useI18n } from '../../../core/i18n/I18nProvider';
import { Option } from 'lucide-react';

interface SelectionSelectProps {
    value: DocSectionId;
    onChange: (id: DocSectionId) => void;
}

export const SectionSelect: React.FC<SelectionSelectProps> = ({ value, onChange }) => {
    const { t } = useI18n();

    return (
        <div>
            <label className='block text-[10px] font-momo uppercase tracking-wider text-slate-400 mb-1'>
                Hızlı Bölüm Seçici (Dropdown)
            </label>
            <select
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