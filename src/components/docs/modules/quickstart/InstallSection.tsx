import React from 'react';
import { HighlightedCodeBlock } from '../../ui/HighlightedCodeBlock';
import { INSTALL_CODE } from './quickStartCodeSamples';

export const InstallSection: React.FC = () => (
  <>
    <div id="doc-sec-install" className="scroll-mt-20">
      <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-mono mb-2">
        <span>Bölüm 01 • Kurulum, Bileşen Props & IFileManagerConfig Tam Referansı</span>
      </div>
      <h2 className="text-xl sm:text-2xl font-bold text-white">
        1. Kurulum, &lt;FileManGL /&gt; Props &amp; IFileManagerConfig Özellikleri Rehberi
      </h2>
      <p className="text-slate-300 mt-2 leading-relaxed">
        <strong>FileManGL v1.0.5</strong>, tek bir <code>&lt;FileManGL /&gt;</code> bileşeni ve{' '}
        <code>IFileManagerConfig</code> yapılandırma nesnesi üzerinden tüm görünüm modlarını,
        köşe yuvarlaklığını (<code>borderRadius</code>), yazı ölçeğini (<code>fontScale</code>),
        üst tema renk kalıtsallığını (<code>accentColor</code> / <code>inheritHostTheme</code>),
        dosya/klasör yükleme kuyruğunu, ZIP arşivlemeyi ve 5 katmanlı izin motorunu yönetmenizi
        sağlar.
      </p>
    </div>

    <HighlightedCodeBlock
      id="qs_install"
      title="1.1 Terminal — NPM / NPX / PNPM / YARN / BUN Paket Kurulumu & CLI"
      language="bash"
      solidPrinciple="SRP"
      description="Paketi tercih ettiğiniz paket yöneticisiyle kurun veya npx filemangl CLI ile hazır bileşen/proje oluşturun."
      code={INSTALL_CODE}
    />
  </>
);
