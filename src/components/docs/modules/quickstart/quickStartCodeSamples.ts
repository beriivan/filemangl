type Translate = (path: string) => string;

export const getInstallCode = (t: Translate) => `# 1. ${t('docs.quickstart.codeNotes.installPackage')}
npm install filemangl
pnpm add filemangl
yarn add filemangl
bun add filemangl

# 2. ${t('docs.quickstart.codeNotes.addWorkspace')}
npx filemangl init --dir src/components --lang tr

# 3. ${t('docs.quickstart.codeNotes.createProject')}
npx filemangl create my-cloud-drive

# 4. ${t('docs.quickstart.codeNotes.checkEnvironment')}
npx filemangl doctor
npx filemangl demo`;

export const getThemeConfigCode = (t: Translate) => `import React, { useState } from 'react';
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
    // 1. ${t('docs.quickstart.codeNotes.themeTitle')}
    theme: 'dark',                 // 'dark' | 'light'
    inheritHostTheme: true,        // ${t('docs.quickstart.codeNotes.inheritTheme')}
    accentColor: '#10b981',        // ${t('docs.quickstart.codeNotes.accentColor')}: '#2997ff' | '#10b981' | '#8b5cf6' | '#f59e0b'

    // 2. ${t('docs.quickstart.codeNotes.radiusTitle')}
    // ${t('docs.quickstart.codeNotes.radiusPresets')}
    borderRadius: 'squircle',

    // 3. ${t('docs.quickstart.codeNotes.fontTitle')}
    fontScale: 100,                // ${t('docs.quickstart.codeNotes.fontScale')}

    // 4. ${t('docs.quickstart.codeNotes.viewTitle')}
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

export const getPresetsCode = (t: Translate) => `import { DEFAULT_FILE_MANAGER_CONFIG, CONFIG_PRESETS } from 'filemangl';

// 1. ${t('docs.quickstart.codeNotes.windowsExplorer')}
const win11Config = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.win11_default.patch };

// 2. ${t('docs.quickstart.codeNotes.dualPane')}
const dualPaneConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.total_commander.patch };

// 3. ${t('docs.quickstart.codeNotes.spatialWorkstation')}
const webglConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.webgl_workstation.patch };

// 4. ${t('docs.quickstart.codeNotes.lockedVault')}
const vaultConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.zero_trust_vault.patch };`;
