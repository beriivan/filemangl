export const INSTALL_CODE = `# 1. Mevcut React 18 / 19 projenize FileManGL paketini kurun
npm install filemangl
pnpm add filemangl
yarn add filemangl
bun add filemangl

# 2. Hazır <FileManGLWorkspace /> bileşenini projenize otomatik ekleyin (NPX / NPMX CLI)
npx filemangl init --dir src/components --lang tr

# 3. Sıfırdan Vite + React + TypeScript + FileManGL başlangıç projesi oluşturun
npx filemangl create my-cloud-drive

# 4. Ortam uyumluluğunu (Node, React, WebGL2) denetleyin veya canlı demoyu açın
npx filemangl doctor
npx filemangl demo`;

export const THEME_CONFIG_CODE = `import React, { useState } from 'react';
import {
  FileManGL,
  DEFAULT_FILE_MANAGER_CONFIG,
  IFileManagerConfig,
  I18nProvider,
} from 'filemangl';
import 'filemangl/style.css';

export function CustomThemedExplorer() {
  const [config, setConfig] = useState<IFileManagerConfig>({
    ...DEFAULT_FILE_MANAGER_CONFIG,
    // 1. Tema & Renk Kalıtsallığı
    theme: 'dark',                 // 'dark' | 'light'
    inheritHostTheme: true,        // Üst temadan (--uxu-primary, --uxu-radius-*) otomatik miras alır
    accentColor: '#10b981',        // Veya özel vurgu rengi: '#2997ff' | '#10b981' | '#8b5cf6' | '#f59e0b'

    // 2. Köşe Geometrisi (Border Radius)
    // Ön ayarlar: 'sharp' (4px) | 'squircle' (12px) | 'pill' (18px) veya piksel sayısı (ör. 14)
    borderRadius: 'squircle',

    // 3. SheetGL Standart Yazı Ölçeği (%85 - %125)
    fontScale: 100,                // 100 = 13.5px birincil metin, 12.5px üstbilgi (SheetGL standardı)

    // 4. Başlangıç Görünüm Modu & Paneller
    defaultViewMode: 'large_icons', // 'details' | 'large_icons' | 'webgl_spatial' | 'webgl_diskmap' ...
    enableRibbonToolbar: true,
    enableDualPane: false,
    enableFolderTree: true,
    enableDetailsInspector: true,
  });

  return (
    <I18nProvider
      locale={config.locale}
      onLocaleChange={(locale) => setConfig((prev) => ({ ...prev, locale }))}
    >
      <FileManGL
        config={config}
        onConfigChange={(patch) => setConfig((prev) => ({ ...prev, ...patch }))}
      />
    </I18nProvider>
  );
}`;

export const PRESETS_CODE = `import { DEFAULT_FILE_MANAGER_CONFIG, CONFIG_PRESETS } from 'filemangl';

// 1. Windows 11 Standart Gezgin
const win11Config = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.win11_default.patch };

// 2. Total Commander Çift Panel (Dual-Pane) Modu
const dualPaneConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.total_commander.patch };

// 3. WebGL2 3D Uzamsal İş İstasyonu
const webglConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.webgl_workstation.patch };

// 4. Zero-Trust Kilitli Kasa (Misafir / Salt-Okunur Denetim Modu)
const vaultConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.zero_trust_vault.patch };`;
