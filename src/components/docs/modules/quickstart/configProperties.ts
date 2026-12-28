import type { ConfigPropertyDocRow } from './quickStartTypes';

export const ALL_CONFIG_PROPERTIES: ConfigPropertyDocRow[] = [
  // 1. Depolama, Sürücü & Kota Ayarları
  {
    prop: 'volumeName',
    category: 'storage',
    type: 'string',
    defaultVal: "'KURUMSAL_BULUT_VFS'",
    description:
      'Sol klasör ağacında, sekme başlığında ve durum çubuğunda görünen kök disk / sürücü adı.',
  },
  {
    prop: 'mountPath',
    category: 'storage',
    type: 'string',
    defaultVal: "'/var/www/storage/workspace'",
    description:
      'REST sunucu sürücüsünün (Laravel / Node.js) bağlandığı fiziksel veya sanal kök dizin yolu.',
  },
  {
    prop: 'driverType',
    category: 'storage',
    type: "'vfs_localstorage' | 'vfs_memory' | 'rest_connector'",
    defaultVal: "'vfs_localstorage'",
    description:
      'Depolama motoru: Tarayıcı kalıcı VFS (vfs_localstorage), RAM disk (vfs_memory) veya gerçek sunucu API (rest_connector).',
  },
  {
    prop: 'connectorEndpoint',
    category: 'storage',
    type: 'string',
    defaultVal: "'https://api.sirketiniz.com/api/v1/filemanager/connector'",
    description:
      "driverType: 'rest_connector' seçildiğinde tüm dosya işlemlerinin (list, upload, zip, chmod_acl vb.) gönderileceği HTTP uç noktası.",
  },
  {
    prop: 'totalDiskQuotaBytes',
    category: 'storage',
    type: 'number',
    defaultVal: '524288000 (500 MB)',
    description:
      'Diskin maksimum toplam kapasitesi (Byte). Yükleme veya kopyalama sırasında aşılırsa ENOSPC hatası döner.',
  },
  {
    prop: 'globalBlockedExtensions',
    category: 'storage',
    type: 'string[]',
    defaultVal: "['exe', 'bat', 'cmd', 'sh', 'php', 'phtml', 'dll']",
    description:
      'Tüm klasörlerde yüklenmesi ve oluşturulması güvenlik nedeniyle engellenen dosya uzantıları listesi.',
  },

  // 2. Tema, Border Radius, Font Ölçeği & Görünüm Modları
  {
    prop: 'theme',
    category: 'theme',
    type: "'dark' | 'light'",
    defaultVal: "'dark'",
    description:
      'Aktif renk teması. Karanlık (Dark Slate) veya Windows 11 Aydınlık (Clean Light) modunu belirler.',
  },
  {
    prop: 'defaultViewMode',
    category: 'theme',
    type: "'extra_large_icons' | 'large_icons' | 'medium_icons' | 'small_icons' | 'list' | 'details' | 'tiles' | 'content' | 'webgl_spatial' | 'webgl_diskmap'",
    defaultVal: "'large_icons'",
    description:
      'Gezginin açılış görünüm modu (8 standart Windows 11 görünümü + 2 donanım hızlandırmalı WebGL2 3D/Treemap görünümü).',
  },
  {
    prop: 'borderRadius',
    category: 'theme',
    type: "'sharp' | 'squircle' | 'pill' | number",
    defaultVal: "'squircle'",
    description:
      "Köşe yuvarlaklığı: 'sharp' (2-8px keskin), 'squircle' (6-20px dengeli), 'pill' (10-30px tam yuvarlak) veya özel piksel sayısı (ör. 14). SheetGL ve UXI ile birebir aynı yarıçap skalasını paylaşır.",
  },
  {
    prop: 'fontScale',
    category: 'theme',
    type: 'number',
    defaultVal: '100',
    description:
      'Genel yazı ölçeği yüzdesi (%85 ile %125 arası). SheetGL 13.5px standart taban fontu ile senkronize ölçeklenir (--fm-font-scale / --uxu-font-scale).',
  },
  {
    prop: 'accentColor',
    category: 'theme',
    type: 'string | undefined',
    defaultVal: 'undefined (var(--uxu-primary))',
    description:
      "Özel vurgu rengi (ör. '#2997ff', '#10b981', '#8b5cf6'). Belirtilmezse üst tasarım sisteminin (--uxu-primary) rengini otomatik miras alır.",
  },
  {
    prop: 'inheritHostTheme',
    category: 'theme',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Üst uygulamada (UXI / SheetGL) tanımlı --uxu-primary, --uxu-radius-*, --uxu-bg-elevated ve --uxu-font-scale CSS değişkenlerini otomatik miras alır.',
  },
  {
    prop: 'locale',
    category: 'theme',
    type: "'tr' | 'en' | 'de' | 'ru'",
    defaultVal: "'tr'",
    description:
      'Aktif arayüz dili. Modüler JSON sözlüklerinden (tr.json, en.json, de.json, ru.json) anlık çeviri sağlar.',
  },

  // 3. Arayüz Panelleri & Gezgin UX Özellikleri
  {
    prop: 'enableRibbonToolbar',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Windows 11 tarzı üst komut şeridini (Yeni, Yükle, Klasör Yükle, Kes, Kopyala, Yapıştır, ZIP İndir, Görünüm, Sırala) gösterir/gizler.',
  },
  {
    prop: 'enableDualPane',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'false',
    description:
      'Total Commander tarzı yan yana Çift Panel (Dual-Pane) görünümünü ve paneller arası tek tıkla dosya aktarımını etkinleştirir.',
  },
  {
    prop: 'enableFolderTree',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Sol kenar çubuğundaki Hızlı Erişim, Sık Kullanılanlar, Kök Sürücü (Root) ve hiyerarşik klasör ağacını gösterir/gizler.',
  },
  {
    prop: 'enableDetailsInspector',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Sağ kenardaki Güvenlik, SHA-256 Özet, Küçük Resim (Thumbnail), Kota ve Denetim İzi (Inspector) panelini gösterir/gizler.',
  },
  {
    prop: 'enableBreadcrumbs',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'İleri/Geri/Yukarı okları, tıklanabilir Breadcrumb dizin yolu, tam yol düzenleyici (D:\\...) ve arama çubuğunu gösterir/gizler.',
  },
  {
    prop: 'enableStatusBar',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Alt durum çubuğunda toplam öğe sayısı, seçili öğelerin toplam boyutu, disk kota çubuğu ve hızlı görünüm değiştiriciyi gösterir.',
  },
  {
    prop: 'enableContextMenu',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Dosya/klasör üzerinde ve boş alanda sağ tık bağlam menüsünü (Önizle, Kod Düzenle, ZIP Arşivle, ACL İzinleri, Paylaş vb.) açar.',
  },
  {
    prop: 'enableDragAndDrop',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Öğeleri alt klasörlere, sol klasör ağacına veya breadcrumb adımlarına sürükleyip bırakarak taşımayı ve masaüstünden dosya bırakmayı sağlar.',
  },
  {
    prop: 'enableRubberBandSelection',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Gezgin boş alanında fareyle basılı tutup sürükleyerek dikdörtgen seçim alanı (Marquee / Rubber-Band) ile çoklu seçim yapmayı sağlar.',
  },
  {
    prop: 'showHiddenFiles',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Nokta ile başlayan (.env, .gitignore) veya isHidden: true olarak işaretlenmiş gizli sistem dosyalarını listeler.',
  },
  {
    prop: 'showFileExtensions',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Dosya adlarının sonunda (.ts, .png, .pdf, .zip) uzantılarının görünürlüğünü kontrol eder.',
  },
  {
    prop: 'showPosixBadgesOnItems',
    category: 'ui',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Kartların ve liste satırlarının üzerinde POSIX sekizlik izin rozetlerini (0755, 0644, 0700) ve kilit ikonlarını gösterir.',
  },

  // 4. WebGL2 GPU, Görüntü Stüdyosu, ZIP Arşiv & Üretkenlik
  {
    prop: 'enableWebGLAcceleration',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'WebGL2 60 FPS 3D Uzamsal Sahne (webgl_spatial) motorunu ve binlerce düğümlü donanım hızlandırmalı çizimi etkinleştirir.',
  },
  {
    prop: 'enableWebGLImageShaderStudio',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Görsel dosyalar için gerçek zamanlı GLSL Fragment Shader (Pozlama, Kontrast, Doygunluk, Keskinlik, Siberpunk, Termal) stüdyosunu açar.',
  },
  {
    prop: 'enableWebGLDiskMap',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Klasör ve dosya boyutlarını 3D yastık gölgeli (Cushion Treemap) ısı haritası olarak görselleştiren WebGL Disk Map modunu etkinleştirir.',
  },
  {
    prop: 'enableArchiveCompression',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Seçili birden fazla dosyayı veya tüm bir klasörü alt dizinleriyle birlikte gerçek .zip arşivi olarak paketleme ve indirme motorunu açar.',
  },
  {
    prop: 'enableBatchRename',
    category: 'webgl',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Çoklu seçilen öğeler için Önek/Sonek, Bul/Değiştir, Numaralandırma ({n}) ve Büyük/Küçük Harf dönüşümlü Toplu Yeniden Adlandırma penceresini açar.',
  },

  // 5. Güvenlik, NTFS ACL, POSIX (0755) & Denetim İzi
  {
    prop: 'strictPermissionEnforcement',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
    description:
      '5 katmanlı Zero-Trust izin motorunu (Kilit -> Uzantı -> Kota -> NTFS ACL Deny/Allow -> POSIX rwx) tüm işlemlerde zorunlu kılar.',
  },
  {
    prop: 'respectFolderLocks',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'isLocked: true ile kilitlenmiş dosya ve klasörlerin silinmesini, taşınmasını veya yeniden adlandırılmasını engeller (ELOCKED).',
  },
  {
    prop: 'enableAuditLog',
    category: 'security',
    type: 'boolean',
    defaultVal: 'true',
    description:
      'Gerçekleştirilen veya engellenen her dosya işlemini zaman damgası, kullanıcı kimliği ve izin sonucuyla canlı Denetim İzi (Audit Trail) listesine kaydeder.',
  },
  {
    prop: 'activeUserId',
    category: 'security',
    type: 'string',
    defaultVal: "'usr_admin'",
    description:
      "İzin değerlendirmesinde kullanılacak aktif oturum kullanıcısının kimliği ('usr_admin' | 'usr_editor' | 'usr_auditor' | 'usr_guest').",
  },
];
