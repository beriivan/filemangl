import type { ConfigPropertyDocRow } from './quickStartTypes';

export const ALL_CONFIG_PROPERTIES: ConfigPropertyDocRow[] = [
  // 1. Depolama, Sürücü & Kota Ayarları
  {
    prop: 'volumeName',
    category: 'storage',
    type: 'string',
    defaultVal: "'KURUMSAL_BULUT_VFS'",
  },
  {
    prop: 'mountPath',
    category: 'storage',
    type: 'string',
    defaultVal: "'/var/www/storage/workspace'",
  },
  {
    prop: 'driverType',
    category: 'storage',
    type: "'vfs_localstorage' | 'vfs_memory' | 'rest_connector'",
    defaultVal: "'vfs_localstorage'",
  },
  {
    prop: 'connectorEndpoint',
    category: 'storage',
    type: 'string',
    defaultVal: "'https://api.sirketiniz.com/api/v1/filemanager/connector'",
  },
  {
    prop: 'totalDiskQuotaBytes',
    category: 'storage',
    type: 'number',
    defaultVal: '524288000 (500 MB)',
  },
  {
    prop: 'globalBlockedExtensions',
    category: 'storage',
    type: 'string[]',
    defaultVal: "['exe', 'bat', 'cmd', 'sh', 'php', 'phtml', 'dll']",
  },

  // 2. Tema, Border Radius, Font Ölçeği & Görünüm Modları
  {
    prop: 'theme',
    category: 'theme',
    type: "'dark' | 'light'",
    defaultVal: "'dark'",
  },
  {
    prop: 'defaultViewMode',
    category: 'theme',
    type: "'extra_large_icons' | 'large_icons' | 'medium_icons' | 'small_icons' | 'list' | 'details' | 'tiles' | 'content' | 'webgl_spatial' | 'webgl_diskmap'",
    defaultVal: "'large_icons'",
  },
  {
    prop: 'borderRadius',
    category: 'theme',
    type: "'sharp' | 'squircle' | 'pill' | number",
    defaultVal: "'squircle'",
  },
  {
    prop: 'fontScale',
    category: 'theme',
    type: 'number',
    defaultVal: '100',
  },
  {
    prop: 'accentColor',
    category: 'theme',
    type: 'string | undefined',
    defaultVal: 'undefined (var(--uxu-primary))',
  },
  {
    prop: 'inheritHostTheme',
    category: 'theme',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'locale',
    category: 'theme',
    type: "'tr' | 'en' | 'de' | 'ru'",
    defaultVal: "'tr'",
  },

  // 3. Arayüz Panelleri & Gezgin UX Özellikleri
  {
    prop: 'enableRibbonToolbar',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableDualPane',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'false',
  },
  {
    prop: 'enableFolderTree',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableDetailsInspector',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableBreadcrumbs',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableStatusBar',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableContextMenu',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableDragAndDrop',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableRubberBandSelection',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'showHiddenFiles',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'showFileExtensions',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'showPosixBadgesOnItems',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
  },

  // 4. WebGL2 GPU, Görüntü Stüdyosu, ZIP Arşiv & Üretkenlik
  {
    prop: 'enableWebGLAcceleration',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableWebGLImageShaderStudio',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableWebGLDiskMap',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableArchiveCompression',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableBatchRename',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
  },

  // 5. Güvenlik, NTFS ACL, POSIX (0755) & Denetim İzi
  {
    prop: 'strictPermissionEnforcement',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'respectFolderLocks',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'enableAuditLog',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
  },
  {
    prop: 'activeUserId',
    category: 'security',
    type: 'string',
    defaultVal: "'usr_admin'",
  },
];
