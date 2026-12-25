import React from 'react';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { PRESETS_CODE } from './quickStartCodeSamples';

export const PresetsSection: React.FC = () => (
    <div id="doc-sec-presets" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-400" style={{ fontSize: '20px' }}>
                bolt
            </span>
            <span>1.6 Hazır Konfigürasyon Profilleri (CONFIG_PRESETS)</span>
        </h3>
        <HighlightedCodeBlock
            id="qs_presets"
            title="Hazır Profillerle Tek Satırda Mod Değiştirme"
            language="tsx"
            solidPrinciple="DIP"
            description="CONFIG_PRESETS içindeki 4 kurumsal profili doğrudan config state'inize uygulayabilirsiniz."
            code={PRESETS_CODE}
        />
    </div>
);