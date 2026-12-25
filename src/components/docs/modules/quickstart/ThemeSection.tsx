import React from 'react';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { THEME_CONFIG_CODE } from './quickStartCodeSamples';
export const ThemeSection: React.FC = () => (
    <div id="doc-sec-theme-inheritance" className="space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-purple-400" style={{ fontSize: '20px' }}>
                palette
            </span>
            <span>
                1.4 Tema Kalıtsallığı (SheetGL × FileManGL), Border Radius ve Font Ölçeği Ayarlama
            </span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong>FileManGL</strong> ve <strong>SheetGL</strong> aynı tasarım sisteminde (ör.{' '}
            <strong>UXI</strong>) kullanıldığında <code>inheritHostTheme: true</code> sayesinde üst
            temanın <code>--uxu-primary</code> rengini, <code>--uxu-radius-*</code> köşe
            yuvarlaklığını ve <code>--uxu-font-scale</code> yazı ölçeğini otomatik olarak miras alır.
            Ayrıca doğrudan <code>config</code> üzerinden veya CSS değişkenleriyle de
            özelleştirilebilir:
        </p>

        <HighlightedCodeBlock
            id="qs_theme_radius"
            title="1.4 Tema, Border Radius ('sharp' | 'squircle' | 'pill' | px) ve Font Ölçeği Konfigürasyonu"
            language="tsx"
            solidPrinciple="OCP"
            description="SheetGL ile birebir aynı font boyutu (13.5px), köşe yarıçapı ve vurgu rengini paylaşan kurulum örneği."
            code={THEME_CONFIG_CODE}
        />
    </div>

);