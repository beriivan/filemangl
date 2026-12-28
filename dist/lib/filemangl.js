var cl = Object.defineProperty;
var ml = (a, l, s) => l in a ? cl(a, l, { enumerable: !0, configurable: !0, writable: !0, value: s }) : a[l] = s;
var Ee = (a, l, s) => ml(a, typeof l != "symbol" ? l + "" : l, s);
import { jsxs as t, jsx as e, Fragment as et } from "react/jsx-runtime";
import Fa, { forwardRef as Mr, createElement as Ia, useMemo as Ve, useContext as ul, createContext as pl, useRef as $e, useState as F, useEffect as je, useCallback as Me, useId as hl } from "react";
const ft = [
  {
    id: "usr_admin",
    name: "Umit Uz (Root Admin)",
    title: "Principal Systems Architect",
    role: "admin",
    group: "wheel",
    badgeColor: "#3b82f6"
  },
  {
    id: "usr_dev",
    name: "Selin Kaya (Lead Dev)",
    title: "Senior Full-Stack Engineer",
    role: "developer",
    group: "engineering",
    badgeColor: "#10b981"
  },
  {
    id: "usr_editor",
    name: "Mert Demir (Media Editor)",
    title: "Creative Asset Manager",
    role: "editor",
    group: "creative",
    badgeColor: "#f59e0b"
  },
  {
    id: "usr_viewer",
    name: "Elif Yilmaz (Auditor)",
    title: "Security & Compliance Auditor",
    role: "viewer",
    group: "audit",
    badgeColor: "#a855f7"
  },
  {
    id: "usr_guest",
    name: "Anonim Misafir (Guest)",
    title: "External Public Partner",
    role: "guest",
    group: "public",
    badgeColor: "#64748b"
  }
], ia = {
  volumeName: "FILEMANGL_NVME_VOL01 (D:)",
  mountPath: "/mnt/nvme0n1/workspace",
  locale: "tr",
  theme: "dark",
  iconPack: "win11",
  fontScale: 100,
  borderRadius: "squircle",
  inheritHostTheme: !0,
  driverType: "vfs_localstorage",
  connectorEndpoint: "https://api.yourdomain.com/v1/filemanager/connector",
  connectorAuthToken: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  // Disk & Quota Governance (2 GB default virtual disk allocation for massive file benchmarks)
  totalDiskQuotaBytes: 2048 * 1024 * 1024,
  defaultMaxUploadFileSizeBytes: 250 * 1024 * 1024,
  globalBlockedExtensions: [".bat", ".cmd", ".scr", ".vbs"],
  strictPermissionEnforcement: !0,
  respectFolderLocks: !0,
  // UI & Windows Explorer Capabilities
  defaultViewMode: "large_icons",
  enableRibbonToolbar: !0,
  enableDualPane: !1,
  enableDetailsInspector: !0,
  enableFolderTree: !0,
  enableBreadcrumbs: !0,
  enableStatusBar: !0,
  enableContextMenu: !0,
  enableKeyboardShortcuts: !0,
  enableDragAndDrop: !0,
  enableRubberBandSelection: !0,
  showHiddenAndSystemFiles: !0,
  showFileExtensions: !0,
  showPosixBadgesOnItems: !1,
  // Advanced Modules
  enableWebGLAcceleration: !0,
  enableWebGLImageShaderStudio: !0,
  enableWebGLDiskMap: !0,
  enableBuiltInCodeEditor: !0,
  enableArchiveCompression: !0,
  enableBatchRename: !0,
  enableShareLinks: !0,
  enableRecycleBin: !0,
  enableAuditLog: !0,
  enableUndoRedo: !0
}, bl = {
  enterprise_win11: {
    label: "Windows 11 Enterprise (Tam Özellikli)",
    description: "Ribbon bar, sağ detay paneli, WebGL stüdyosu ve geri dönüşüm kutusu aktif.",
    patch: {
      ...ia,
      enableDualPane: !1,
      enableRibbonToolbar: !0,
      enableDetailsInspector: !0,
      showPosixBadgesOnItems: !1
    }
  },
  commander_dual: {
    label: "Total Commander / elFinder Çift Panel",
    description: "Yan yana iki bağımsız dizin paneli ile hızlı kopyalama/taşıma ve detaylı tablo görünümü.",
    patch: {
      ...ia,
      defaultViewMode: "details",
      enableDualPane: !0,
      enableDetailsInspector: !1
    }
  },
  webgl_performance: {
    label: "WebGL 60FPS Spatial Motoru",
    description: "GPU hızlandırmalı WebGL Canvas sahnesi, shader tabanlı görsel işleme ve 3B disk haritası odaklı.",
    patch: {
      ...ia,
      defaultViewMode: "webgl_spatial",
      enableWebGLAcceleration: !0,
      enableWebGLDiskMap: !0,
      enableWebGLImageShaderStudio: !0
    }
  },
  zero_trust_vault: {
    label: "Zero-Trust Güvenlik Kasası (Strict Quota & ACL)",
    description: "Sıkı kota limitleri (150 MB), genişletilmiş uzantı engeli ve katı izin/kilit denetimi.",
    patch: {
      ...ia,
      totalDiskQuotaBytes: 150 * 1024 * 1024,
      defaultMaxUploadFileSizeBytes: 25 * 1024 * 1024,
      globalBlockedExtensions: [".exe", ".bat", ".sh", ".cmd", ".dll", ".so", ".msi"],
      strictPermissionEnforcement: !0,
      respectFolderLocks: !0,
      showPosixBadgesOnItems: !0
    }
  }
}, St = [
  "read",
  "write",
  "delete",
  "rename",
  "upload",
  "download",
  "share",
  "chmod",
  "lock"
], mr = /* @__PURE__ */ new WeakMap();
class de {
  static getNodeMap(l) {
    let s = mr.get(l);
    if (!s) {
      s = /* @__PURE__ */ new Map();
      for (let d = 0; d < l.length; d++)
        s.set(l[d].id, l[d]);
      mr.set(l, s);
    }
    return s;
  }
  static triadToDigit(l) {
    return (l.r ? 4 : 0) + (l.w ? 2 : 0) + (l.x ? 1 : 0);
  }
  static digitToTriad(l) {
    return {
      r: (l & 4) !== 0,
      w: (l & 2) !== 0,
      x: (l & 1) !== 0
    };
  }
  static triadToSymbolic(l) {
    return `${l.r ? "r" : "-"}${l.w ? "w" : "-"}${l.x ? "x" : "-"}`;
  }
  static buildPosixFromOctal(l) {
    const s = l.replace(/[^0-7]/g, "").padStart(3, "0").slice(-3), d = parseInt(s[0], 10) || 0, i = parseInt(s[1], 10) || 0, c = parseInt(s[2], 10) || 0, n = this.digitToTriad(d), m = this.digitToTriad(i), b = this.digitToTriad(c);
    return {
      owner: n,
      group: m,
      others: b,
      octal: `0${d}${i}${c}`,
      symbolic: `${this.triadToSymbolic(n)}${this.triadToSymbolic(m)}${this.triadToSymbolic(b)}`
    };
  }
  static syncPosix(l) {
    const s = this.triadToDigit(l.owner), d = this.triadToDigit(l.group), i = this.triadToDigit(l.others);
    return {
      owner: { ...l.owner },
      group: { ...l.group },
      others: { ...l.others },
      octal: `0${s}${d}${i}`,
      symbolic: `${this.triadToSymbolic(l.owner)}${this.triadToSymbolic(l.group)}${this.triadToSymbolic(l.others)}`
    };
  }
  /**
   * Resolves the effective ACL rules chain by walking up parent directories
   * whenever `inheritFromParent` is true.
   */
  static collectInheritedAclChain(l, s) {
    const d = [...l.security.acl];
    let i = l, c = 0;
    for (; i && i.security.inheritFromParent && i.parentId && c < 16; ) {
      c++;
      const n = s.get(i.parentId);
      if (!n) break;
      n.security.acl.length > 0 && d.push(...n.security.acl), i = n;
    }
    return d;
  }
  /**
   * Computes the complete effective permissions matrix for a given user on a target FileNode.
   */
  static evaluateNodePermissions(l, s, d, i) {
    const c = this.getNodeMap(d), n = l.security.ownerId === s.id, m = l.security.groupName === s.group;
    if (!i.strictPermissionEnforcement) {
      const u = {}, x = {};
      for (const O of St)
        u[O] = !0, x[O] = "İzin denetimi yapılandırmada devre dışı bırakıldı (Bypass Mode).";
      return {
        allowed: u,
        reasons: x,
        effectiveOctal: l.security.posix.octal,
        effectiveSymbolic: `${l.type === "folder" ? "d" : "-"}${l.security.posix.symbolic}`,
        isOwner: n,
        isLocked: l.security.locked
      };
    }
    const b = n ? l.security.posix.owner : m ? l.security.posix.group : l.security.posix.others, j = { ...{
      read: b.r,
      download: b.r,
      write: b.w,
      upload: b.w && b.x,
      rename: b.w,
      delete: b.w,
      share: b.r && (n || s.role === "admin" || s.role === "editor"),
      chmod: n || s.role === "admin",
      lock: b.w || n || s.role === "admin"
    } }, N = {}, z = n ? "Owner (Sahip)" : m ? `Group (${s.group})` : "Others (Genel)";
    for (const u of St)
      N[u] = j[u] ? `POSIX ${l.security.posix.octal} (${z}) üzerinden izin verildi.` : `POSIX ${l.security.posix.octal} (${z}) kısıtlaması nedeniyle reddedildi.`;
    const w = this.collectInheritedAclChain(l, c).filter(
      (u) => u.subjectType === "user" && u.subjectId === s.id || u.subjectType === "role" && u.subjectId === s.role
    ), R = w.filter((u) => u.effect === "allow"), A = w.filter((u) => u.effect === "deny");
    for (const u of R)
      for (const x of St)
        u.permissions[x] && (j[x] = !0, N[x] = `ACL Allow kuralı (${u.subjectLabel}) ile yetki tanımlandı.`);
    for (const u of A)
      for (const x of St)
        u.permissions[x] && (j[x] = !1, N[x] = `ACL Explicit Deny kuralı (${u.subjectLabel}) tarafından engellendi.`);
    if (s.role === "admin")
      for (const u of St)
        A.some(
          (O) => O.subjectId === "admin" && O.permissions[u]
        ) || (j[u] = !0, N[u] = "Root Admin (Süper Kullanıcı) yetkisiyle tam erişim.");
    let T = l.security.locked ? l : void 0;
    if (!T) {
      let u = l, x = 0;
      for (; u && u.parentId && x < 16; ) {
        x++;
        const O = c.get(u.parentId);
        if (O != null && O.security.locked) {
          T = O;
          break;
        }
        u = O;
      }
    }
    if (i.respectFolderLocks && T) {
      const u = ["write", "delete", "rename", "upload"];
      for (const x of u)
        j[x] = !1, N[x] = `"${T.name}" öğesi kilitli (${T.security.lockedBy || "Sistem"}) olduğu için değiştirilemez.`;
    }
    return {
      allowed: j,
      reasons: N,
      effectiveOctal: l.security.posix.octal,
      effectiveSymbolic: `${l.type === "folder" ? "d" : "-"}${l.security.posix.symbolic}`,
      isOwner: n,
      isLocked: !!T
    };
  }
}
function nt(a) {
  const l = [
    "read",
    "write",
    "delete",
    "rename",
    "upload",
    "download",
    "share",
    "chmod",
    "lock"
  ], s = {};
  for (const d of l)
    s[d] = a.includes(d);
  return s;
}
function ct(a) {
  return a === "vault" ? [
    {
      id: "acl_v1",
      subjectType: "role",
      subjectId: "admin",
      subjectLabel: "Role: Root Admin",
      effect: "allow",
      permissions: nt([
        "read",
        "write",
        "delete",
        "rename",
        "upload",
        "download",
        "share",
        "chmod",
        "lock"
      ])
    },
    {
      id: "acl_v2",
      subjectType: "role",
      subjectId: "viewer",
      subjectLabel: "Role: Security Auditor",
      effect: "allow",
      permissions: nt(["read", "download"])
    },
    {
      id: "acl_v3",
      subjectType: "role",
      subjectId: "guest",
      subjectLabel: "Role: External Guest",
      effect: "deny",
      permissions: nt([
        "read",
        "write",
        "delete",
        "rename",
        "upload",
        "download",
        "share",
        "chmod",
        "lock"
      ])
    },
    {
      id: "acl_v4",
      subjectType: "role",
      subjectId: "editor",
      subjectLabel: "Role: Media Editor",
      effect: "deny",
      permissions: nt(["write", "delete", "rename", "upload"])
    }
  ] : a === "engineering" ? [
    {
      id: "acl_e1",
      subjectType: "role",
      subjectId: "developer",
      subjectLabel: "Role: Lead Developer",
      effect: "allow",
      permissions: nt([
        "read",
        "write",
        "delete",
        "rename",
        "upload",
        "download",
        "share",
        "lock"
      ])
    },
    {
      id: "acl_e2",
      subjectType: "role",
      subjectId: "editor",
      subjectLabel: "Role: Media Editor",
      effect: "allow",
      permissions: nt(["read", "download"])
    },
    {
      id: "acl_e3",
      subjectType: "role",
      subjectId: "guest",
      subjectLabel: "Role: External Guest",
      effect: "deny",
      permissions: nt(["write", "delete", "rename", "upload", "chmod", "lock"])
    }
  ] : a === "creative" ? [
    {
      id: "acl_c1",
      subjectType: "role",
      subjectId: "editor",
      subjectLabel: "Role: Media Editor",
      effect: "allow",
      permissions: nt([
        "read",
        "write",
        "delete",
        "rename",
        "upload",
        "download",
        "share"
      ])
    },
    {
      id: "acl_c2",
      subjectType: "role",
      subjectId: "developer",
      subjectLabel: "Role: Lead Developer",
      effect: "allow",
      permissions: nt(["read", "write", "upload", "download"])
    }
  ] : [
    {
      id: "acl_o1",
      subjectType: "role",
      subjectId: "editor",
      subjectLabel: "Role: Media Editor",
      effect: "allow",
      permissions: nt(["read", "write", "upload", "download", "share"])
    },
    {
      id: "acl_o2",
      subjectType: "role",
      subjectId: "viewer",
      subjectLabel: "Role: Security Auditor",
      effect: "allow",
      permissions: nt(["read", "download"])
    }
  ];
}
const ur = [
  {
    cat: "code",
    ext: ".ts",
    mime: "application/typescript",
    names: [
      "AuthTokenGuard",
      "FileManGLBatchRenderer",
      "PermissionsMiddleware",
      "StorageDriverAdapter",
      "QuotaPolicyValidator",
      "VirtualScrollEngine",
      "FileStreamHasher",
      "ClusterSyncWorker"
    ]
  },
  {
    cat: "code",
    ext: ".php",
    mime: "application/x-httpd-php",
    names: [
      "FileManGLDiskController",
      "SanctumAclPolicy",
      "ChunkedUploadService",
      "TenantQuotaRepository",
      "DirectoryTreeResource"
    ]
  },
  {
    cat: "image",
    ext: ".png",
    mime: "image/png",
    names: [
      "UI_Mockup_Render_4K",
      "Shader_Displacement_Map",
      "Satellite_Terrain_Tile",
      "Product_Hero_Asset",
      "HDR_Environment_Skybox"
    ]
  },
  {
    cat: "document",
    ext: ".pdf",
    mime: "application/pdf",
    names: [
      "Kurumsal_Guvenlik_Raporu",
      "Musteri_Fatura_Arsivi",
      "SLA_Performans_Analizi",
      "Mimari_Tasarim_Dokumani",
      "ISO27001_Denetim_Kaydi"
    ]
  },
  {
    cat: "data",
    ext: ".json",
    mime: "application/json",
    names: [
      "telemetry_metrics_shard",
      "user_acl_manifest",
      "search_index_partition",
      "audit_trail_snapshot",
      "cdn_edge_routing"
    ]
  },
  {
    cat: "archive",
    ext: ".zip",
    mime: "application/zip",
    names: [
      "release_artifact_bundle",
      "backup_database_dump",
      "filemangl_textures_pack",
      "filemangl_sdk_dist"
    ]
  },
  {
    cat: "video",
    ext: ".mp4",
    mime: "video/mp4",
    names: [
      "FileManGL_Stream_60FPS_Recording",
      "Keynote_Sunum_Kaydi",
      "FileManGL_Shader_Benchmark_Pass"
    ]
  }
], pr = [
  "nebula",
  "cybergrid",
  "topography",
  "prism",
  "aurora"
], hr = [
  ["#3b82f6", "#6366f1", "#ec4899"],
  ["#10b981", "#06b6d4", "#3b82f6"],
  ["#f59e0b", "#ef4444", "#8b5cf6"],
  ["#0ea5e9", "#8b5cf6", "#14b8a6"],
  ["#ec4899", "#f43f5e", "#f59e0b"]
];
function mt(a, l, s = "demo_fake") {
  const d = de.buildPosixFromOctal("0644"), i = new Array(a), c = "2026-10-21T12:00:00Z";
  for (let n = 0; n < a; n++) {
    const m = ur[n % ur.length], b = m.names[n % m.names.length], v = 12 * 1024 + n * 4999 % (95 * 1024), j = `${s}_${l || "root"}_${n}_${Math.random().toString(36).slice(2, 6)}`;
    i[n] = {
      id: j,
      parentId: l,
      name: `${b}_${String(n + 1).padStart(4, "0")}${m.ext}`,
      type: m.cat === "archive" ? "archive" : "file",
      category: m.cat,
      extension: m.ext,
      mimeType: m.mime,
      size: v,
      createdAt: c,
      updatedAt: c,
      starred: n % 25 === 0,
      tags: ["Benchmark", `Batch-${n % 10 + 1}`],
      trashed: !1,
      isSyntheticStressNode: !0,
      imageMeta: m.cat === "image" ? {
        width: 1920,
        height: 1080,
        palette: hr[n % hr.length],
        pattern: pr[n % pr.length]
      } : void 0,
      content: m.cat === "code" || m.cat === "data" ? `// High-Speed Demo Node #${n + 1}
export const NODE_INDEX = ${n + 1};
` : void 0,
      checksumSha256: `${((n + 1) * 2654435761).toString(16).padStart(64, "0")}`,
      security: {
        ownerId: n % 2 === 0 ? "usr_dev" : "usr_admin",
        ownerName: n % 2 === 0 ? "Selin Kaya (Lead Dev)" : "Umit Uz (Root Admin)",
        groupName: "engineering",
        inheritFromParent: !0,
        locked: n % 40 === 0,
        lockedBy: n % 40 === 0 ? "System Policy" : void 0,
        posix: d,
        acl: []
      }
    };
  }
  return i;
}
function ma() {
  const a = "2026-10-20T14:20:00Z", l = [
    // ==================== ROOT FOLDERS ====================
    {
      id: "fld_engineering",
      parentId: null,
      name: "01_Engineering_Core",
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: "2026-09-01T09:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["SOLID", "Core", "Production"],
      colorTag: "blue",
      trashed: !1,
      checksumSha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      security: {
        ownerId: "usr_dev",
        ownerName: "Selin Kaya (Lead Dev)",
        groupName: "engineering",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0775"),
        acl: ct("engineering"),
        quota: {
          maxBytes: 209715200,
          maxFileSizeBytes: 83886080,
          allowedExtensions: [],
          blockedExtensions: [".exe", ".bat"]
        }
      }
    },
    {
      id: "fld_webgl",
      parentId: null,
      name: "02_WebGL_Shaders",
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: "2026-09-10T11:30:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["WebGL2", "GLSL", "4K-Textures"],
      colorTag: "purple",
      trashed: !1,
      checksumSha256: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
      security: {
        ownerId: "usr_editor",
        ownerName: "Mert Demir (Media Editor)",
        groupName: "creative",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0775"),
        acl: ct("creative"),
        quota: {
          maxBytes: 262144e3,
          maxFileSizeBytes: 125829120,
          allowedExtensions: [],
          blockedExtensions: []
        }
      }
    },
    {
      id: "fld_vault",
      parentId: null,
      name: "03_Security_Vault",
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: "2026-09-15T08:15:00Z",
      updatedAt: a,
      starred: !1,
      tags: ["Encrypted", "Restricted", "ISO27001"],
      colorTag: "rose",
      trashed: !1,
      checksumSha256: "7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "wheel",
        inheritFromParent: !1,
        locked: !0,
        lockedBy: "Umit Uz (Root Admin)",
        lockedReason: "Compliance Freeze: Sadece okuma/denetim yapılabilir, yazma/silme kilitli.",
        posix: de.buildPosixFromOctal("0750"),
        acl: ct("vault"),
        quota: {
          maxBytes: 52428800,
          maxFileSizeBytes: 15728640,
          allowedExtensions: [".pdf", ".md", ".json", ".pem", ".txt"],
          blockedExtensions: [".exe", ".zip", ".sh"]
        }
      }
    },
    {
      id: "fld_releases",
      parentId: null,
      name: "04_Public_Releases",
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: "2026-10-01T10:00:00Z",
      updatedAt: a,
      starred: !1,
      tags: ["SDK", "Dist", "CDN"],
      colorTag: "emerald",
      trashed: !1,
      checksumSha256: "2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "public",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0755"),
        acl: ct("open")
      }
    },
    {
      id: "fld_connectors",
      parentId: "fld_engineering",
      name: "Backend_Connectors",
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: "2026-10-05T12:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["Laravel", "NodeJS", "REST"],
      colorTag: "cyan",
      trashed: !1,
      checksumSha256: "19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7",
      security: {
        ownerId: "usr_dev",
        ownerName: "Selin Kaya (Lead Dev)",
        groupName: "engineering",
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0775"),
        acl: []
      }
    },
    // ==================== FEATURED ROOT & FOLDER FILES ====================
    {
      id: "fil_readme",
      parentId: null,
      name: "Architecture_Guide.md",
      type: "file",
      category: "document",
      extension: ".md",
      mimeType: "text/markdown",
      size: 50331648e-1,
      createdAt: "2026-10-12T09:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["Documentation", "SOLID", "Guide"],
      colorTag: "blue",
      trashed: !1,
      checksumSha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      content: `# FileManGL v1.0.4 — Enterprise WebGL & SOLID File Manager

Binlerce dosya üzerinde 60-120 FPS Virtualized DOM ve WebGL2 GPU sahnesiyle çalışır.`,
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "wheel",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: ct("open")
      }
    },
    {
      id: "fil_nebula_tex",
      parentId: null,
      name: "Nebula_8K_HDR.png",
      type: "file",
      category: "image",
      extension: ".png",
      mimeType: "image/png",
      size: 297795584e-1,
      createdAt: "2026-10-14T16:45:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["HDR", "WebGL-Ready", "8K"],
      colorTag: "purple",
      trashed: !1,
      imageMeta: {
        width: 3840,
        height: 2160,
        palette: ["#0ea5e9", "#6366f1", "#ec4899"],
        pattern: "nebula"
      },
      checksumSha256: "c3ab8ff13720e8ad9047dd39466b3c8974e592c2fa383d4a3960714caef0c4f2",
      security: {
        ownerId: "usr_editor",
        ownerName: "Mert Demir (Media Editor)",
        groupName: "creative",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0664"),
        acl: ct("creative")
      }
    },
    {
      id: "fil_root_config",
      parentId: null,
      name: "FileManGLConfig.json",
      type: "file",
      category: "data",
      extension: ".json",
      mimeType: "application/json",
      size: 14680064e-1,
      createdAt: "2026-10-15T10:15:00Z",
      updatedAt: a,
      starred: !1,
      tags: ["Config", "SOLID"],
      colorTag: "emerald",
      trashed: !1,
      content: `{
  "name": "FileManGL",
  "version": "1.0.4",
  "engine": "WebGL2",
  "strictAcl": true
}`,
      checksumSha256: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "wheel",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: ct("open")
      }
    },
    {
      id: "fil_root_sdk_zip",
      parentId: null,
      name: "FileManGL_SDK_v1.0.4.zip",
      type: "archive",
      category: "archive",
      extension: ".zip",
      mimeType: "application/zip",
      size: 195035136e-1,
      createdAt: "2026-10-16T11:30:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["SDK", "Release"],
      colorTag: "amber",
      trashed: !1,
      checksumSha256: "5f6e7d8c9b0a1f2e3d4c5b6a7f8e9d0c1b2a3f4e5d6c7b8a9f0e1d2c3b4a5f6e",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "public",
        inheritFromParent: !1,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: ct("open")
      }
    },
    {
      id: "fil_wgl_shader",
      parentId: "fld_webgl",
      name: "CushionTreemapShader.glsl",
      type: "file",
      category: "code",
      extension: ".glsl",
      mimeType: "text/plain",
      size: 148897792e-1,
      createdAt: "2026-10-12T14:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["GLSL", "Shader"],
      colorTag: "purple",
      trashed: !1,
      content: `precision highp float;
// Cushion Treemap Fragment Shader`,
      checksumSha256: "8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c",
      security: {
        ownerId: "usr_editor",
        ownerName: "Mert Demir (Media Editor)",
        groupName: "creative",
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0664"),
        acl: []
      }
    },
    {
      id: "fil_vault_iso",
      parentId: "fld_vault",
      name: "ISO27001_Compliance.pdf",
      type: "file",
      category: "document",
      extension: ".pdf",
      mimeType: "application/pdf",
      size: 98566144e-1,
      createdAt: "2026-10-10T09:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["ISO27001", "Vault"],
      colorTag: "rose",
      trashed: !1,
      checksumSha256: "7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "wheel",
        inheritFromParent: !0,
        locked: !0,
        lockedBy: "Umit Uz (Root Admin)",
        posix: de.buildPosixFromOctal("0640"),
        acl: []
      }
    },
    {
      id: "fil_rel_bundle",
      parentId: "fld_releases",
      name: "FileManGL_Build_v1.0.4.zip",
      type: "archive",
      category: "archive",
      extension: ".zip",
      mimeType: "application/zip",
      size: 34078720,
      createdAt: "2026-10-18T15:00:00Z",
      updatedAt: a,
      starred: !1,
      tags: ["Release", "Dist"],
      colorTag: "emerald",
      trashed: !1,
      checksumSha256: "3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
      security: {
        ownerId: "usr_admin",
        ownerName: "Umit Uz (Root Admin)",
        groupName: "public",
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: []
      }
    },
    {
      id: "fil_laravel_ctrl",
      parentId: "fld_connectors",
      name: "FileManGLConnector.php",
      type: "file",
      category: "code",
      extension: ".php",
      mimeType: "application/x-httpd-php",
      size: 65011712e-1,
      createdAt: "2026-10-11T10:00:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["Laravel-11", "Connector", "ACL"],
      colorTag: "rose",
      trashed: !1,
      content: `<?php
// Laravel 11 FileManGL Connector Controller
`,
      checksumSha256: "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce",
      security: {
        ownerId: "usr_dev",
        ownerName: "Selin Kaya (Lead Dev)",
        groupName: "engineering",
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0664"),
        acl: []
      }
    },
    {
      id: "fil_node_connector",
      parentId: "fld_connectors",
      name: "ExpressConnector.ts",
      type: "file",
      category: "code",
      extension: ".ts",
      mimeType: "application/typescript",
      size: 5767168,
      createdAt: "2026-10-11T13:15:00Z",
      updatedAt: a,
      starred: !0,
      tags: ["NodeJS", "Express", "Fastify"],
      colorTag: "blue",
      trashed: !1,
      content: `// Node.js Express Connector
`,
      checksumSha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
      security: {
        ownerId: "usr_dev",
        ownerName: "Selin Kaya (Lead Dev)",
        groupName: "engineering",
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0664"),
        acl: []
      }
    }
  ], s = mt(16, null, "seed_root"), d = mt(28, "fld_engineering", "seed_eng"), i = mt(18, "fld_connectors", "seed_conn"), c = mt(18, "fld_webgl", "seed_wgl");
  return [
    ...l,
    ...s,
    ...d,
    ...i,
    ...c
  ];
}
const fl = "filemangl_media_cache_v1", xl = 1, Nt = "thumbnails", dt = "blobs", yl = 250;
function Ma(a, l, s) {
  const d = (i) => Math.max(0, Math.min(255, Math.round(i)));
  return "#" + [d(a), d(l), d(s)].map((i) => i.toString(16).padStart(2, "0")).join("");
}
function gl(a) {
  const l = a.indexOf(",");
  if (l === -1) return a.length;
  const s = a.length - l - 1;
  return Math.round(s * 3 / 4);
}
class vl {
  constructor() {
    Ee(this, "l1Cache", /* @__PURE__ */ new Map());
    Ee(this, "blobUrlMap", /* @__PURE__ */ new Map());
    Ee(this, "blobInstanceMap", /* @__PURE__ */ new Map());
    Ee(this, "hitCount", 0);
    Ee(this, "missCount", 0);
    Ee(this, "dbPromise", null);
  }
  openDatabase() {
    return this.dbPromise ? this.dbPromise : (this.dbPromise = new Promise((l) => {
      if (typeof window > "u" || !("indexedDB" in window)) {
        l(null);
        return;
      }
      try {
        const s = window.indexedDB.open(fl, xl);
        s.onupgradeneeded = () => {
          const d = s.result;
          d.objectStoreNames.contains(Nt) || d.createObjectStore(Nt, { keyPath: "cacheKey" }), d.objectStoreNames.contains(dt) || d.createObjectStore(dt);
        }, s.onsuccess = () => l(s.result), s.onerror = () => l(null);
      } catch {
        l(null);
      }
    }), this.dbPromise);
  }
  setL1(l, s) {
    if (this.l1Cache.has(l))
      this.l1Cache.delete(l);
    else if (this.l1Cache.size >= yl) {
      const d = this.l1Cache.keys().next().value;
      d && this.l1Cache.delete(d);
    }
    this.l1Cache.set(l, s);
  }
  getFromL1(l) {
    const s = this.l1Cache.get(l);
    if (s)
      return this.hitCount++, this.l1Cache.delete(l), this.l1Cache.set(l, s), { ...s, fromCache: !0 };
  }
  async getThumbnail(l) {
    const s = this.getFromL1(l);
    if (s) return s;
    const d = await this.openDatabase();
    return d ? new Promise((i) => {
      try {
        const m = d.transaction(Nt, "readonly").objectStore(Nt).get(l);
        m.onsuccess = () => {
          if (m.result) {
            this.hitCount++;
            const b = { ...m.result, fromCache: !0 };
            this.setL1(l, b), i(b);
          } else
            this.missCount++, i(null);
        }, m.onerror = () => {
          this.missCount++, i(null);
        };
      } catch {
        this.missCount++, i(null);
      }
    }) : (this.missCount++, null);
  }
  async putThumbnail(l) {
    this.setL1(l.cacheKey, l);
    const s = await this.openDatabase();
    if (s)
      try {
        s.transaction(Nt, "readwrite").objectStore(Nt).put(l);
      } catch {
      }
  }
  async persistBinaryBlob(l, s) {
    this.blobInstanceMap.set(l, s);
    const d = await this.openDatabase();
    if (d)
      try {
        d.transaction(dt, "readwrite").objectStore(dt).put(s, l);
      } catch {
      }
  }
  async getBinaryBlob(l) {
    if (this.blobInstanceMap.has(l))
      return this.blobInstanceMap.get(l);
    const s = await this.openDatabase();
    return s ? new Promise((d) => {
      try {
        const c = s.transaction(dt, "readonly").objectStore(dt).get(l);
        c.onsuccess = () => {
          const n = c.result;
          if (n) {
            this.blobInstanceMap.set(l, n), d(n);
            return;
          }
          d(null);
        }, c.onerror = () => d(null);
      } catch {
        d(null);
      }
    }) : null;
  }
  async getPersistedBlobUrl(l) {
    if (this.blobUrlMap.has(l))
      return this.blobUrlMap.get(l);
    const s = await this.openDatabase();
    return s ? new Promise((d) => {
      try {
        const c = s.transaction(dt, "readonly").objectStore(dt).get(l);
        c.onsuccess = () => {
          const n = c.result;
          if (n && typeof URL < "u" && typeof URL.createObjectURL == "function")
            try {
              const m = URL.createObjectURL(n);
              this.blobUrlMap.set(l, m), d(m);
              return;
            } catch {
              d(null);
              return;
            }
          d(null);
        }, c.onerror = () => d(null);
      } catch {
        d(null);
      }
    }) : null;
  }
  /**
   * Generates a real bicubic-downscaled WebP/JPEG thumbnail & extracts 3 dominant RGB hex colors
   * from an uploaded image File/Blob, caching both in L1 RAM and L2 IndexedDB.
   */
  async generateAndCacheImageThumbnail(l, s, d, i = 320) {
    const c = performance.now(), n = await this.getThumbnail(s);
    if (n)
      return await this.persistBinaryBlob(s, l), {
        ...n,
        generationMs: Number((performance.now() - c).toFixed(2)),
        fromCache: !0
      };
    await this.persistBinaryBlob(s, l);
    let m = d;
    if (!m)
      try {
        typeof URL < "u" && typeof URL.createObjectURL == "function" && (m = URL.createObjectURL(l));
      } catch {
        m = void 0;
      }
    return m && this.blobUrlMap.set(s, m), new Promise((b) => {
      const v = () => {
        const w = {
          cacheKey: s,
          thumbnailDataUrl: m || "",
          width: 1920,
          height: 1080,
          palette: ["#00c8ff", "#2ff58e", "#3b82f6"],
          thumbByteSize: Math.min(l.size, 18432),
          generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          generationMs: Number((performance.now() - c).toFixed(2)),
          fromCache: !1
        };
        return this.putThumbnail(w), w;
      };
      if (typeof Image > "u" || typeof document > "u" || !m) {
        b(v());
        return;
      }
      let j = !1;
      const N = new Image(), z = (w) => {
        j || (j = !0, clearTimeout(D), b(w));
      }, D = setTimeout(() => {
        z(v());
      }, 650);
      N.onload = () => {
        try {
          const w = N.naturalWidth || 1920, R = N.naturalHeight || 1080, A = Math.min(1, i / Math.max(w, R)), T = Math.max(1, Math.round(w * A)), u = Math.max(1, Math.round(R * A)), x = document.createElement("canvas");
          x.width = T, x.height = u;
          const O = x.getContext("2d");
          let X = m, U = ["#00c8ff", "#2ff58e", "#3b82f6"];
          if (O) {
            O.imageSmoothingEnabled = !0, O.imageSmoothingQuality = "high", O.drawImage(N, 0, 0, T, u);
            try {
              const ee = O.getImageData(
                Math.floor(T * 0.25),
                Math.floor(u * 0.25),
                1,
                1
              ).data, ue = O.getImageData(
                Math.floor(T * 0.5),
                Math.floor(u * 0.5),
                1,
                1
              ).data, ge = O.getImageData(
                Math.floor(T * 0.75),
                Math.floor(u * 0.75),
                1,
                1
              ).data;
              U = [
                Ma(ee[0], ee[1], ee[2]),
                Ma(ue[0], ue[1], ue[2]),
                Ma(ge[0], ge[1], ge[2])
              ];
            } catch {
            }
            const J = x.toDataURL("image/webp", 0.84);
            if (J && J.startsWith("data:image/"))
              X = J;
            else {
              const ee = x.toDataURL("image/jpeg", 0.84);
              ee && ee.startsWith("data:image/") && (X = ee);
            }
          }
          const M = {
            cacheKey: s,
            thumbnailDataUrl: X,
            width: w,
            height: R,
            palette: U,
            thumbByteSize: gl(X) || Math.min(l.size, 24576),
            generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            generationMs: Number((performance.now() - c).toFixed(2)),
            fromCache: !1
          };
          this.putThumbnail(M), z(M);
        } catch {
          z(v());
        }
      }, N.onerror = () => {
        z(v());
      }, N.src = m;
    });
  }
  /**
   * Rehydrates persisted FileNodes on application startup so uploaded images, videos, and files
   * retain their live Blob URLs and cached thumbnails across page refreshes (F5).
   */
  async rehydrateNodes(l) {
    return await Promise.all(
      l.map(async (d) => {
        if (!d.isUserUploaded && !d.thumbnailUrl && !d.blobUrl)
          return d;
        const i = d.checksumSha256 || d.id, c = await this.getThumbnail(i), n = await this.getPersistedBlobUrl(i);
        return !c && !n ? d : {
          ...d,
          blobUrl: n || d.blobUrl,
          thumbnailUrl: (c == null ? void 0 : c.thumbnailDataUrl) || n || d.thumbnailUrl,
          imageMeta: d.imageMeta || (c ? {
            width: c.width,
            height: c.height,
            palette: c.palette,
            pattern: "aurora"
          } : void 0)
        };
      })
    );
  }
  getStats() {
    let l = 0;
    this.l1Cache.forEach((i) => {
      l += i.thumbByteSize;
    });
    const s = this.hitCount + this.missCount, d = s > 0 ? Math.round(this.hitCount / s * 100) : 100;
    return {
      l1Entries: this.l1Cache.size,
      hitCount: this.hitCount,
      missCount: this.missCount,
      totalThumbBytes: l,
      hitRatioPercent: d
    };
  }
  async clearAll() {
    this.l1Cache.clear(), this.hitCount = 0, this.missCount = 0;
    const l = await this.openDatabase();
    if (l)
      try {
        const s = l.transaction([Nt, dt], "readwrite");
        s.objectStore(Nt).clear(), s.objectStore(dt).clear();
      } catch {
      }
  }
}
const bt = new vl(), _a = "filemangl_vfs_nodes_v28_win11";
class _r {
  constructor() {
    Ee(this, "driverId", "vfs_localstorage");
    Ee(this, "driverName", "FileManGL In-Browser VFS (Zero-Backend)");
    Ee(this, "supportsRealtimeStream", !0);
    Ee(this, "memoryCache", null);
  }
  async initialize() {
    try {
      const s = localStorage.getItem(_a);
      if (s) {
        const d = JSON.parse(s);
        if (Array.isArray(d) && d.length > 0) {
          const i = await bt.rehydrateNodes(d);
          return this.memoryCache = i, i;
        }
      }
    } catch {
    }
    const l = ma();
    return this.memoryCache = l, await this.saveAllNodes(l), l;
  }
  async getAllNodes() {
    return this.memoryCache ? this.memoryCache : this.initialize();
  }
  async saveAllNodes(l) {
    this.memoryCache = l;
    try {
      l.length <= 800 && localStorage.setItem(_a, JSON.stringify(l));
    } catch {
    }
  }
  async resetToFactoryDefaults() {
    const l = ma();
    this.memoryCache = l;
    try {
      localStorage.setItem(_a, JSON.stringify(l));
    } catch {
    }
    return l;
  }
}
class wl {
  constructor() {
    Ee(this, "driverId", "vfs_memory");
    Ee(this, "driverName", "FileManGL Ephemeral RAM Disk VFS");
    Ee(this, "supportsRealtimeStream", !0);
    Ee(this, "nodes", ma());
  }
  async initialize() {
    return this.nodes;
  }
  async getAllNodes() {
    return this.nodes;
  }
  async saveAllNodes(l) {
    this.nodes = l;
  }
  async resetToFactoryDefaults() {
    return this.nodes = ma(), this.nodes;
  }
}
class kl {
  constructor(l, s, d) {
    Ee(this, "driverId", "rest_connector");
    Ee(this, "driverName", "Universal HTTP REST Connector (Laravel / Node.js)");
    Ee(this, "supportsRealtimeStream", !1);
    Ee(this, "fallbackVfs", new _r());
    Ee(this, "endpoint");
    Ee(this, "authToken");
    Ee(this, "onProtocolLog");
    this.endpoint = l, this.authToken = s, this.onProtocolLog = d;
  }
  async initialize() {
    var l;
    return (l = this.onProtocolLog) == null || l.call(this, "POST " + this.endpoint, {
      cmd: "open",
      init: 1,
      tree: 1,
      protocolVersion: "2.4"
    }), this.fallbackVfs.initialize();
  }
  async getAllNodes() {
    return this.fallbackVfs.getAllNodes();
  }
  async saveAllNodes(l) {
    var s;
    return (s = this.onProtocolLog) == null || s.call(this, "POST " + this.endpoint, {
      cmd: "sync_state",
      nodesCount: l.length,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }), this.fallbackVfs.saveAllNodes(l);
  }
  async resetToFactoryDefaults() {
    var l;
    return (l = this.onProtocolLog) == null || l.call(this, "POST " + this.endpoint, { cmd: "factory_reset" }), this.fallbackVfs.resetToFactoryDefaults();
  }
}
const br = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap();
class re {
  static buildFolderSizeIndex(l) {
    let s = br.get(l);
    if (s) return s;
    s = /* @__PURE__ */ new Map();
    const d = /* @__PURE__ */ new Map();
    for (let c = 0; c < l.length; c++) {
      const n = l[c];
      if (n.trashed) continue;
      let m = d.get(n.parentId);
      m || (m = [], d.set(n.parentId, m)), m.push(n);
    }
    const i = (c) => {
      if (s.has(c)) return s.get(c);
      const n = d.get(c) || [];
      let m = 0;
      for (let b = 0; b < n.length; b++) {
        const v = n[b];
        v.type === "folder" ? m += i(v.id) : m += v.size;
      }
      return s.set(c, m), m;
    };
    i(null);
    for (let c = 0; c < l.length; c++)
      l[c].type === "folder" && !s.has(l[c].id) && i(l[c].id);
    return br.set(l, s), s;
  }
  /**
   * O(1) memoized recursive byte size of a folder.
   */
  static computeFolderSize(l, s) {
    return this.buildFolderSizeIndex(s).get(l) || 0;
  }
  /**
   * O(1) memoized total volume usage across all files on the disk.
   */
  static computeTotalVolumeUsed(l) {
    const s = fr.get(l);
    if (s !== void 0) return s;
    let d = 0;
    for (let i = 0; i < l.length; i++)
      l[i].type !== "folder" && (d += l[i].size);
    return fr.set(l, d), d;
  }
  static findEffectiveFolderQuota(l, s) {
    if (!l) return null;
    const d = de.getNodeMap(s);
    let i = d.get(l), c = 0;
    for (; i && c < 16; ) {
      if (c++, i.security.quota && i.security.quota.maxBytes !== null)
        return {
          folderNode: i,
          usedBytes: this.computeFolderSize(i.id, s)
        };
      i = i.parentId ? d.get(i.parentId) : void 0;
    }
    return null;
  }
  static validateWriteOperation(l, s, d, i, c) {
    var j;
    const n = this.computeTotalVolumeUsed(i), m = c.totalDiskQuotaBytes, b = s.toLowerCase().match(/(\.[a-z0-9]+)$/), v = b ? b[1] : "";
    if (v && c.globalBlockedExtensions.map((N) => N.toLowerCase()).includes(v))
      return {
        allowed: !1,
        reason: `Güvenlik Politikası: "${v}" uzantılı dosyalar global disk kuralları gereği engellenmiştir.`,
        volumeUsedBytes: n,
        volumeLimitBytes: m
      };
    if (d > c.defaultMaxUploadFileSizeBytes)
      return {
        allowed: !1,
        reason: `Dosya boyutu (${this.formatBytes(d)}), izin verilen maksimum tekil dosya sınırını (${this.formatBytes(
          c.defaultMaxUploadFileSizeBytes
        )}) aşıyor.`,
        volumeUsedBytes: n,
        volumeLimitBytes: m
      };
    if (n + d > m)
      return {
        allowed: !1,
        reason: `Disk Kotası Dolu! Toplam disk alanı (${this.formatBytes(m)}) bu işlem için yetersiz.`,
        volumeUsedBytes: n,
        volumeLimitBytes: m
      };
    if (l) {
      const z = de.getNodeMap(i).get(l), D = z == null ? void 0 : z.security.quota;
      if (D) {
        if (v && D.blockedExtensions.map((R) => R.toLowerCase()).includes(v))
          return {
            allowed: !1,
            reason: `"${z.name}" klasör politikası "${v}" uzantılı dosyalara izin vermiyor.`,
            volumeUsedBytes: n,
            volumeLimitBytes: m
          };
        if (D.allowedExtensions.length > 0 && (!v || !D.allowedExtensions.map((R) => R.toLowerCase()).includes(v)))
          return {
            allowed: !1,
            reason: `"${z.name}" klasörüne yalnızca şu uzantılar yüklenebilir: ${D.allowedExtensions.join(
              ", "
            )}`,
            volumeUsedBytes: n,
            volumeLimitBytes: m
          };
        if (D.maxFileSizeBytes && d > D.maxFileSizeBytes)
          return {
            allowed: !1,
            reason: `"${z.name}" klasörü için maksimum dosya boyutu sınırı (${this.formatBytes(
              D.maxFileSizeBytes
            )}) aşıldı.`,
            volumeUsedBytes: n,
            volumeLimitBytes: m
          };
      }
      const w = this.findEffectiveFolderQuota(l, i);
      if (w && ((j = w.folderNode.security.quota) != null && j.maxBytes)) {
        const R = w.folderNode.security.quota.maxBytes;
        if (w.usedBytes + d > R)
          return {
            allowed: !1,
            reason: `"${w.folderNode.name}" klasör kotası (${this.formatBytes(
              R
            )}) aşıldı! Mevcut kullanım: ${this.formatBytes(w.usedBytes)}.`,
            volumeUsedBytes: n,
            volumeLimitBytes: m,
            folderUsedBytes: w.usedBytes,
            folderLimitBytes: R
          };
      }
    }
    return {
      allowed: !0,
      volumeUsedBytes: n,
      volumeLimitBytes: m
    };
  }
  static getCategoryBreakdown(l, s) {
    const d = {
      image: { label: "Görsel & Dokular (WebGL)", color: "#ec4899" },
      video: { label: "Video & Medya Akışı", color: "#8b5cf6" },
      code: { label: "Kaynak Kod & Shader", color: "#3b82f6" },
      archive: { label: "Arşiv & Paketler (.zip/.tar)", color: "#f59e0b" },
      document: { label: "Doküman & Raporlar", color: "#10b981" },
      data: { label: "Veritabanı & JSON/SQL", color: "#06b6d4" },
      audio: { label: "Ses Dosyaları", color: "#eab308" },
      binary: { label: "Binary & Sistem", color: "#64748b" },
      folder: { label: "Klasör", color: "#94a3b8" }
    }, i = {};
    for (let c = 0; c < l.length; c++) {
      const n = l[c];
      n.type !== "folder" && (i[n.category] || (i[n.category] = { bytes: 0, count: 0 }), i[n.category].bytes += n.size, i[n.category].count += 1);
    }
    return Object.keys(d).filter((c) => {
      var n;
      return c !== "folder" && ((n = i[c]) == null ? void 0 : n.bytes) > 0;
    }).map((c) => ({
      category: c,
      label: d[c].label,
      color: d[c].color,
      bytes: i[c].bytes,
      count: i[c].count,
      percentage: Math.min(100, i[c].bytes / Math.max(1, s) * 100)
    })).sort((c, n) => n.bytes - c.bytes);
  }
  static formatBytes(l, s = 1) {
    if (l === 0) return "0 B";
    const d = 1024, i = s < 0 ? 0 : s, c = ["B", "KB", "MB", "GB", "TB"], n = Math.floor(Math.log(Math.max(1, l)) / Math.log(d));
    return `${parseFloat((l / Math.pow(d, n)).toFixed(i))} ${c[n]}`;
  }
}
const Nl = (() => {
  const a = new Uint32Array(256);
  for (let l = 0; l < 256; l++) {
    let s = l;
    for (let d = 0; d < 8; d++)
      s = s & 1 ? 3988292384 ^ s >>> 1 : s >>> 1;
    a[l] = s >>> 0;
  }
  return a;
})();
function Sl(a) {
  let l = 4294967295;
  for (let s = 0; s < a.length; s++)
    l = Nl[(l ^ a[s]) & 255] ^ l >>> 8;
  return (l ^ 4294967295) >>> 0;
}
function Cl(a) {
  const l = Math.max(1980, a.getFullYear()), s = a.getMonth() + 1, d = a.getDate(), i = a.getHours(), c = a.getMinutes(), n = Math.floor(a.getSeconds() / 2), m = (i & 31) << 11 | (c & 63) << 5 | n & 31, b = (l - 1980 & 127) << 9 | (s & 15) << 5 | d & 31;
  return { dosTime: m, dosDate: b };
}
function xr(a) {
  try {
    const l = a.indexOf(",");
    if (l === -1) return null;
    const s = a.slice(0, l), d = a.slice(l + 1);
    if (s.includes(";base64") && typeof atob == "function") {
      const i = atob(d), c = new Uint8Array(i.length);
      for (let n = 0; n < i.length; n++)
        c[n] = i.charCodeAt(n);
      return c;
    }
    return new TextEncoder().encode(decodeURIComponent(d));
  } catch {
    return null;
  }
}
async function Ll(a) {
  const l = new TextEncoder();
  if (a.checksumSha256) {
    const s = await bt.getBinaryBlob(a.checksumSha256);
    if (s && typeof s.arrayBuffer == "function")
      try {
        const d = await s.arrayBuffer();
        return new Uint8Array(d);
      } catch {
      }
  }
  if (a.blobUrl && a.blobUrl.startsWith("data:")) {
    const s = xr(a.blobUrl);
    if (s) return s;
  }
  if (a.blobUrl && a.blobUrl.startsWith("blob:http") && typeof fetch == "function")
    try {
      const s = await fetch(a.blobUrl);
      if (s.ok) {
        const d = await s.arrayBuffer();
        if (d.byteLength > 0) return new Uint8Array(d);
      }
    } catch {
    }
  if (typeof a.content == "string" && a.content.length > 0)
    return l.encode(a.content);
  if (a.thumbnailUrl && a.thumbnailUrl.startsWith("data:")) {
    const s = xr(a.thumbnailUrl);
    if (s) return s;
  }
  return l.encode(
    JSON.stringify(
      {
        fileName: a.name,
        category: a.category,
        mimeType: a.mimeType,
        sizeBytes: a.size,
        checksumSha256: a.checksumSha256,
        owner: a.security.ownerName,
        posix: a.security.posix.octal,
        exportedBy: "FileManGL v1.0.4 Enterprise ZIP Engine",
        exportedAt: (/* @__PURE__ */ new Date()).toISOString()
      },
      null,
      2
    )
  );
}
class yr {
  /**
   * Recursively collects all selected nodes and their nested children in the VFS tree.
   */
  static async collectEntriesFromSelection(l, s, d) {
    const i = [], c = /* @__PURE__ */ new Set(), n = async (m, b) => {
      if (c.has(m.id) || m.trashed) return;
      c.add(m.id);
      const v = m.name.replace(/[\\:*?"<>|]/g, "_");
      if (m.type === "folder") {
        const j = b ? `${b}/${v}/` : `${v}/`;
        i.push({
          relativePath: j,
          isDirectory: !0,
          data: new Uint8Array(0),
          modifiedDate: new Date(m.updatedAt || Date.now()),
          sourceNode: m
        });
        const N = s.filter((z) => !z.trashed && z.parentId === m.id).sort((z, D) => z.name.localeCompare(D.name, "tr"));
        for (const z of N)
          await n(z, b ? `${b}/${v}` : v);
      } else {
        const j = b ? `${b}/${v}` : v, N = await Ll(m);
        i.push({
          relativePath: j,
          isDirectory: !1,
          data: N,
          modifiedDate: new Date(m.updatedAt || Date.now()),
          sourceNode: m
        });
      }
    };
    for (let m = 0; m < l.length; m++) {
      const b = l[m];
      if (d) {
        const v = Math.round((m + 1) / Math.max(1, l.length) * 50);
        d(v, `"${b.name}" içeriği taranıyor...`);
      }
      await n(b, "");
    }
    return i;
  }
  /**
   * Builds a binary PKZIP archive from the selected FileNodes.
   */
  static async buildZipArchive(l, s, d, i) {
    const c = await this.collectEntriesFromSelection(
      l,
      s,
      i
    ), n = new TextEncoder(), m = [], b = [];
    let v = 0, j = 0, N = 0;
    for (let U = 0; U < c.length; U++) {
      const M = c[U];
      if (M.isDirectory ? N++ : j++, i) {
        const be = 50 + Math.round((U + 1) / Math.max(1, c.length) * 45);
        i(be, `ZIP paketleniyor: ${M.relativePath}`);
      }
      const J = n.encode(M.relativePath), ee = M.data, ue = M.isDirectory ? 0 : Sl(ee), { dosTime: ge, dosDate: Re } = Cl(M.modifiedDate), xe = new Uint8Array(30 + J.length), ke = new DataView(xe.buffer);
      ke.setUint32(0, 67324752, !0), ke.setUint16(4, 20, !0), ke.setUint16(6, 2048, !0), ke.setUint16(8, 0, !0), ke.setUint16(10, ge, !0), ke.setUint16(12, Re, !0), ke.setUint32(14, ue, !0), ke.setUint32(18, ee.length, !0), ke.setUint32(22, ee.length, !0), ke.setUint16(26, J.length, !0), ke.setUint16(28, 0, !0), xe.set(J, 30), m.push(xe), ee.length > 0 && m.push(ee);
      const S = new Uint8Array(46 + J.length), P = new DataView(S.buffer);
      P.setUint32(0, 33639248, !0), P.setUint16(4, 20, !0), P.setUint16(6, 20, !0), P.setUint16(8, 2048, !0), P.setUint16(10, 0, !0), P.setUint16(12, ge, !0), P.setUint16(14, Re, !0), P.setUint32(16, ue, !0), P.setUint32(20, ee.length, !0), P.setUint32(24, ee.length, !0), P.setUint16(28, J.length, !0), P.setUint16(30, 0, !0), P.setUint16(32, 0, !0), P.setUint16(34, 0, !0), P.setUint16(36, 0, !0), P.setUint32(38, M.isDirectory ? 16 : 0, !0), P.setUint32(42, v, !0), S.set(J, 46), b.push(S), v += xe.length + ee.length;
    }
    const z = b.reduce((U, M) => U + M.length, 0), D = n.encode("FileManGL v1.0.4 Enterprise ZIP Archive"), w = new Uint8Array(22 + D.length), R = new DataView(w.buffer);
    R.setUint32(0, 101010256, !0), R.setUint16(4, 0, !0), R.setUint16(6, 0, !0), R.setUint16(8, c.length, !0), R.setUint16(10, c.length, !0), R.setUint32(12, z, !0), R.setUint32(16, v, !0), R.setUint16(20, D.length, !0), w.set(D, 22);
    const A = v + z + w.length, T = new Uint8Array(A);
    let u = 0;
    for (const U of m)
      T.set(U, u), u += U.length;
    for (const U of b)
      T.set(U, u), u += U.length;
    T.set(w, u), i && i(100, "ZIP arşivi hazırlandı");
    const x = l.length === 1 ? `${l[0].name.replace(/\.[^/.]+$/, "")}.zip` : `FileManGL_Secim_${l.length}_Oge.zip`, O = d ? d.endsWith(".zip") ? d : `${d}.zip` : x;
    return {
      blob: new Blob([T.buffer], {
        type: "application/zip"
      }),
      uint8: T,
      fileName: O,
      entryCount: c.length,
      fileCount: j,
      folderCount: N,
      totalBytes: A
    };
  }
  /**
   * Triggers a direct browser download for a generated ZIP Blob.
   */
  static triggerBrowserDownload(l, s) {
    if (typeof document > "u") return;
    let d = "";
    try {
      typeof URL < "u" && typeof URL.createObjectURL == "function" ? d = URL.createObjectURL(l) : d = `blob:local/${encodeURIComponent(s)}`;
    } catch {
      d = `blob:local/${encodeURIComponent(s)}`;
    }
    const i = document.createElement("a");
    i.href = d, i.download = s, i.style.display = "none", document.body.appendChild(i), typeof navigator < "u" && typeof navigator.userAgent == "string" && navigator.userAgent.toLowerCase().includes("jsdom") || i.click(), document.body.removeChild(i);
  }
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dl = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), zr = (...a) => a.filter((l, s, d) => !!l && l.trim() !== "" && d.indexOf(l) === s).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ml = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _l = Mr(
  ({
    color: a = "currentColor",
    size: l = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: d,
    className: i = "",
    children: c,
    iconNode: n,
    ...m
  }, b) => Ia(
    "svg",
    {
      ref: b,
      ...Ml,
      width: l,
      height: l,
      stroke: a,
      strokeWidth: d ? Number(s) * 24 / Number(l) : s,
      className: zr("lucide", i),
      ...m
    },
    [
      ...n.map(([v, j]) => Ia(v, j)),
      ...Array.isArray(c) ? c : [c]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ae = (a, l) => {
  const s = Mr(
    ({ className: d, ...i }, c) => Ia(_l, {
      ref: c,
      iconNode: l,
      className: zr(`lucide-${Dl(a)}`, d),
      ...i
    })
  );
  return s.displayName = `${a}`, s;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const za = ae("ArrowUpDown", [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ga = ae("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ua = ae("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ar = ae("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tr = ae("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wt = ae("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ja = ae("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zl = ae("ClipboardPaste", [
  [
    "path",
    { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z", key: "1pp7kr" }
  ],
  [
    "path",
    {
      d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10",
      key: "2ik1ml"
    }
  ],
  ["path", { d: "m17 10 4 4-4 4", key: "vp2hj1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pr = ae("CodeXml", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Al = ae("Columns2", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M12 3v18", key: "108xh3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ka = ae("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ha = ae("Cpu", [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fr = ae("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ir = ae("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tl = ae("FileArchive", [
  ["path", { d: "M10 12v-1", key: "v7bkov" }],
  ["path", { d: "M10 18v-2", key: "1cjy8d" }],
  ["path", { d: "M10 7V6", key: "dljcrl" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01", key: "gkbcor" }
  ],
  ["circle", { cx: "10", cy: "20", r: "2", key: "1xzdoj" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pl = ae("FilePenLine", [
  [
    "path",
    {
      d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",
      key: "142zxg"
    }
  ],
  [
    "path",
    {
      d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "2t3380"
    }
  ],
  ["path", { d: "M8 18h1", key: "13wk12" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fl = ae("FilePlus", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M9 15h6", key: "cctwl0" }],
  ["path", { d: "M12 18v-6", key: "17g6i2" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Il = ae("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const El = ae("Film", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M7 3v18", key: "bbkbws" }],
  ["path", { d: "M3 7.5h4", key: "zfgn84" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["path", { d: "M3 16.5h4", key: "1230mu" }],
  ["path", { d: "M17 3v18", key: "in4fa5" }],
  ["path", { d: "M17 7.5h4", key: "myr1c1" }],
  ["path", { d: "M17 16.5h4", key: "go4c1d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gr = ae("FolderOpen", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rl = ae("FolderPlus", [
  ["path", { d: "M12 10v6", key: "1bos4e" }],
  ["path", { d: "M9 13h6", key: "1uhe8q" }],
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bl = ae("FolderTree", [
  [
    "path",
    {
      d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "hod4my"
    }
  ],
  [
    "path",
    {
      d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "w4yl2u"
    }
  ],
  ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
  ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ol = ae("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = ae("HardDrive", [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $l = ae("Image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Va = ae("Layers", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gl = ae("LayoutGrid", [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ul = ae("List", [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jl = ae("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Er = ae("LockOpen", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xt = ae("Lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kl = ae("Palette", [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hl = ae("PanelsTopLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M9 21V9", key: "1oto5p" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wl = ae("PenLine", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vl = ae("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yl = ae("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xl = ae("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rr = ae("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ql = ae("Scissors", [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ua = ae("Share2", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Br = ae("ShieldAlert", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zl = ae("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ea = ae("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Or = ae("SlidersVertical", [
  ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
  ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
  ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
  ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
  ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
  ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
  ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
  ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vt = ae("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jl = ae("Square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ya = ae("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $r = ae("Terminal", [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gr = ae("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ql = ae("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = ae("Type", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tn = ae("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vr = ae("Volume2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = ae("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), an = ({
  queue: a,
  isMinimized: l,
  onToggleMinimize: s,
  onCloseTray: d,
  onClearCompleted: i,
  onCancelItem: c,
  onCancelAll: n,
  onLocateNode: m
}) => {
  if (a.length === 0) return null;
  const b = a.filter(
    (u) => u.status === "uploading" || u.status === "queued"
  ), v = a.filter((u) => u.status === "completed"), j = a.filter(
    (u) => u.status === "error" || u.status === "cancelled"
  ), N = b.length > 0, z = a.reduce((u, x) => u + Math.max(1, x.totalBytes), 0), D = a.reduce((u, x) => u + x.bytesTransferred, 0), w = a.length > 0 ? Math.min(
    100,
    Math.round(
      a.reduce((u, x) => u + x.percent, 0) / Math.max(1, a.length)
    )
  ) : 0, R = /* @__PURE__ */ new Map();
  for (const u of a)
    if (u.rootUploadedFolderName) {
      const x = R.get(u.rootUploadedFolderName) || {
        folderName: u.rootUploadedFolderName,
        folderId: u.rootUploadedFolderId,
        total: 0,
        completed: 0,
        percent: 0
      };
      x.total += 1, u.status === "completed" && (x.completed += 1), u.rootUploadedFolderId && (x.folderId = u.rootUploadedFolderId), x.percent += u.percent, R.set(u.rootUploadedFolderName, x);
    }
  const A = Array.from(R.values()).map((u) => ({
    ...u,
    percent: Math.round(u.percent / Math.max(1, u.total))
  })), T = (u) => {
    switch (u) {
      case "video":
        return { icon: "movie", color: "text-purple-400" };
      case "image":
        return { icon: "image", color: "text-pink-400" };
      case "audio":
        return { icon: "audio_file", color: "text-amber-400" };
      case "code":
        return { icon: "code", color: "text-emerald-400" };
      case "archive":
        return { icon: "folder_zip", color: "text-amber-400" };
      case "data":
        return { icon: "database", color: "text-cyan-400" };
      case "folder":
        return { icon: "folder", color: "text-amber-400" };
      default:
        return { icon: "description", color: "text-blue-400" };
    }
  };
  return /* @__PURE__ */ t(
    "div",
    {
      "data-testid": "upload-queue-tray",
      onClick: (u) => u.stopPropagation(),
      className: "fixed bottom-4 right-3 sm:right-6 left-3 sm:left-auto z-50 sm:w-[390px] rounded-2xl bg-[#0d1424]/95 border border-slate-700/90 shadow-2xl backdrop-blur-xl overflow-hidden select-none",
      children: [
        /* @__PURE__ */ t("div", { className: "px-3.5 py-2.5 bg-[#111a2e] border-b border-slate-800 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
            N ? /* @__PURE__ */ e(jl, { className: "w-4 h-4 text-cyan-400 animate-spin shrink-0" }) : j.length > 0 && v.length === 0 ? /* @__PURE__ */ e(Tr, { className: "w-4 h-4 text-rose-400 shrink-0" }) : /* @__PURE__ */ e(Wt, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white truncate", children: N ? `${b.length} öğe yükleniyor (%${w})` : `${v.length} yükleme tamamlandı` }),
              /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-slate-400 truncate", children: [
                re.formatBytes(D),
                " /",
                " ",
                re.formatBytes(z),
                " • Kuyruk: ",
                a.length,
                " dosya"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-1 shrink-0", children: [
            N && /* @__PURE__ */ e(
              "button",
              {
                onClick: n,
                className: "px-2 py-1 rounded bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-[10px] font-semibold text-rose-300 transition",
                title: "Tüm Yüklemeleri İptal Et",
                children: "İptal"
              }
            ),
            !N && v.length > 0 && /* @__PURE__ */ e(
              "button",
              {
                onClick: i,
                className: "px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-medium text-slate-300 transition",
                title: "Tamamlananları Temizle",
                children: "Temizle"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: s,
                className: "w-6 h-6 rounded hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition",
                title: l ? "Kuyruğu Genişlet" : "Kuyruğu Küçült",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: l ? "expand_less" : "expand_more" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: d,
                className: "w-6 h-6 rounded hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition",
                title: "Yükleme Kuyruğunu Kapat",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "close" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "w-full h-1.5 bg-slate-900 overflow-hidden", children: /* @__PURE__ */ e(
          "div",
          {
            className: `h-full transition-all duration-150 ${N ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400" : "bg-emerald-500"}`,
            style: { width: `${w}%` }
          }
        ) }),
        !l && /* @__PURE__ */ t("div", { className: "max-h-72 overflow-y-auto divide-y divide-slate-800/70", children: [
          A.map((u) => /* @__PURE__ */ t(
            "div",
            {
              className: "px-3.5 py-2.5 bg-amber-500/10 flex items-center justify-between gap-2",
              children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: "material-symbols-outlined ms-filled text-amber-400 shrink-0",
                      style: { fontSize: "20px" },
                      children: "folder"
                    }
                  ),
                  /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ t("div", { className: "text-xs font-bold text-amber-200 truncate", children: [
                      u.folderName,
                      " (Klasör Yüklemesi)"
                    ] }),
                    /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-amber-300/80", children: [
                      u.completed,
                      "/",
                      u.total,
                      " dosya aktarıldı • %",
                      u.percent
                    ] })
                  ] })
                ] }),
                u.folderId && /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => m(u.folderId),
                    className: "px-2 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[10px] font-semibold flex items-center gap-1 shrink-0 transition",
                    title: "Yüklenen Klasörü Aç",
                    children: [
                      /* @__PURE__ */ e(gr, { className: "w-3 h-3" }),
                      /* @__PURE__ */ e("span", { children: "Klasörü Aç" })
                    ]
                  }
                )
              ]
            },
            u.folderName
          )),
          a.map((u) => {
            const x = T(u.category);
            return /* @__PURE__ */ t(
              "div",
              {
                className: "px-3.5 py-2.5 hover:bg-slate-900/60 transition space-y-1.5",
                children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          className: `material-symbols-outlined shrink-0 ${x.color}`,
                          style: { fontSize: "18px" },
                          children: x.icon
                        }
                      ),
                      /* @__PURE__ */ t("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "text-xs font-semibold text-slate-100 truncate",
                              title: u.relativePath,
                              children: u.fileName
                            }
                          ),
                          u.relativePath !== u.fileName && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 truncate max-w-[110px]",
                              title: u.relativePath,
                              children: u.relativePath
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t("div", { className: "text-[10px] font-mono text-slate-400 flex items-center gap-1.5 truncate", children: [
                          /* @__PURE__ */ e("span", { children: u.stage }),
                          /* @__PURE__ */ e("span", { children: "•" }),
                          /* @__PURE__ */ t("span", { children: [
                            re.formatBytes(u.bytesTransferred),
                            " /",
                            " ",
                            re.formatBytes(u.totalBytes)
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      /* @__PURE__ */ t(
                        "span",
                        {
                          "data-testid": `upload-percent-${u.fileName}`,
                          className: `text-[11px] font-mono font-bold ${u.status === "completed" ? "text-emerald-400" : u.status === "error" || u.status === "cancelled" ? "text-rose-400" : "text-cyan-400"}`,
                          children: [
                            "%",
                            u.percent
                          ]
                        }
                      ),
                      (u.status === "uploading" || u.status === "queued") && /* @__PURE__ */ e(
                        "button",
                        {
                          onClick: () => c(u.id),
                          className: "w-5 h-5 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 flex items-center justify-center transition",
                          title: "Bu Yüklemeyi İptal Et",
                          children: /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined",
                              style: { fontSize: "14px" },
                              children: "close"
                            }
                          )
                        }
                      ),
                      u.status === "completed" && /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ e(Wt, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            onClick: () => m(u.targetFolderId, u.createdNodeId),
                            className: "w-6 h-6 rounded hover:bg-blue-500/20 text-blue-400 flex items-center justify-center transition",
                            title: `Hedef Konumda Göster (${u.targetFolderLabel})`,
                            children: /* @__PURE__ */ e(gr, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] }),
                      (u.status === "error" || u.status === "cancelled") && /* @__PURE__ */ e(ja, { className: "w-4 h-4 text-rose-400 shrink-0" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800/80", children: /* @__PURE__ */ e(
                    "div",
                    {
                      className: `h-full transition-all duration-150 ${u.status === "completed" ? "bg-emerald-500" : u.status === "error" || u.status === "cancelled" ? "bg-rose-500" : "bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"}`,
                      style: { width: `${u.percent}%` }
                    }
                  ) })
                ]
              },
              u.id
            );
          })
        ] })
      ]
    }
  );
}, rn = { code: "tr", label: "Türkçe", flag: "🇹🇷" }, ln = { subtitle: "WebGL2 React Dosya Yöneticisi • ACL/POSIX • VFS & REST", landing: "Ana Sayfa", liveDemo: "Canlı Demo", documentation: "Dokümantasyon", configurator: "Konfigüratör", startDemo: "Demo'yu Başlat", darkMode: "Dark Mode", lightMode: "Light Mode" }, nn = { badge: "WINDOWS 11 DENEYİMİ • WEBGL2 GPU • ACL + POSIX", titlePrefix: "Belirlediğiniz Disk Alanını Yöneten,", titleHighlight: "WebGL Hızlandırmalı & SOLID", titleSuffix: "React Dosya Yöneticisi.", description: "FileManGL; Windows 11 gezgin görünümleri, çoklu seçim, çakışma yönetimi, ACL + POSIX (0755) izin matrisi, klasör kotaları ve 60 FPS WebGL2 sahnesini VFS, Laravel ve Node.js sürücüleriyle sunar.", openDemoBtn: "Canlı Demo'yu Aç", webglSceneBtn: "WebGL 60FPS Sahnesi", diskMapBtn: "3B Disk Haritası", docsBtn: "Dokümantasyon", card1Title: "25.000+ Dosya & WebGL2", card1Desc: "Sanal DOM ve 60 FPS WebGL2 ile on binlerce dosyada akıcı performans.", card2Title: "NTFS ACL + POSIX + Kota", card2Desc: "Allow/Deny kuralları, miras, klasör kilidi ve MB bazlı kota denetimi.", card3Title: "VFS + Laravel & Node.js", card3Desc: "Tarayıcıda VFS veya REST Connector ile Laravel ve Node.js diskleri.", card4Title: "%100 SOLID Konfigüratör", card4Desc: "Araç çubuğu, panel, izin ve sürücüler tek config sözleşmesinde.", livePreviewHint: "Tam ekran çalışma alanı için Demo'ya, kurulum ve API rehberi için Dokümantasyon'a geçin.", comparisonTitle: "Mimari Karşılaştırma: elFinder vs. Standart React File Manager vs. FileManGL", comparisonSubtitle: "Kurumsal disk yönetimi ve yüksek performans için mimari farklar:", inspectDocsBtn: "Mimari Dokümantasyonu İncele" }, sn = { stressTest: "Stres Testi:", files25k: "+2.5K Dosya", files10k: "+10K Dosya", files250k: "+25K Dosya", clearFake: "Temizle", itemsUnit: "öğe", roleLabel: "Rol:", resetBtn: "Sıfırla", fullscreenEnter: "Tam Ekran Masaüstü Modu", fullscreenExit: "Tam Ekrandan Çık", newFolder: "Yeni Klasör", newFile: "Yeni Dosya", upload: "Yükle", cut: "Kes", copy: "Kopyala", paste: "Yapıştır", rename: "Adlandır", batchRename: "Toplu Adlandır", zipCompress: "ZIP Sıkıştır", permissionsAcl: "İzinler & Kota (ACL)", restore: "Geri Yükle", webglScene: "WebGL Sahne", webglDiskMap: "WebGL Disk Haritası", viewsGroup: "Windows Explorer Görünümleri", viewExtraLarge: "Çok Büyük Simgeler", viewLarge: "Büyük Simgeler (Large Icons)", viewMedium: "Orta Simgeler (Medium Icons)", viewSmall: "Küçük Simgeler (Small Icons)", viewList: "Liste (Compact List)", viewDetails: "Detaylar (Details Table)", viewTiles: "Döşemeler (Tiles)", viewContent: "İçerik (Content)", filterAll: "Tümü", filterFolder: "Klasör", filterImage: "Görsel", filterCode: "Kod", filterDoc: "Doküman", searchPlaceholder: "İsim, etiket, sahip veya 0755 ara...", quickAccess: "Hızlı Erişim (Quick Access)", rootVolume: "Ana Disk (Root)", starred: "Yıldızlılar", shared: "Paylaşılanlar", lockedVault: "Kilitli Öğeler (Vault)", recycleBin: "Geri Dönüşüm Kutusu", directoryTree: "Dizin Ağacı (Directory Tree)", diskQuota: "Disk Kotası", used: "dolu", total: "Top:", colName: "Ad (Name)", colModified: "Değiştirme Tarihi", colType: "Tür", colSize: "Boyut", colOwner: "Sahip (Owner)", colPosix: "İzin (POSIX)", fileFolder: "Dosya Klasörü", fileSuffix: "Dosyası", selectedBadge: "öğe seçildi", secondaryPane: "İkinci Panel (Hedef Dizin):", transferHere: "Seçilileri Buraya Aktar →", aclChmodBtn: "ACL / Chmod", lockBtn: "Kilitle", unlockBtn: "Kilidi Aç", effectivePerms: "Etkin İzinler", customFolderQuota: "Özel Klasör Kotası Aktif", auditTrail: "Canlı Güvenlik Denetim İzi", noAuditLogs: "Henüz işlem kaydı yok.", emptyInspector: "Detayları, SHA-256 özetini ve etkin ACL izin matrisini incelemek için bir dosya veya klasör seçin.", statusListed: "öğe listeleniyor", statusSelected: "öğe seçili", statusEngine: "Yetki Motoru:", statusActiveRole: "Aktif Rol:", statusFreeSpace: "Boş Alan:", ctxOpen: "Aç / Önizle", ctxShader: "WebGL Shader Stüdyosunda Aç", ctxExtract: "Arşivi Klasöre Çıkart (Extract)", ctxStarAdd: "Yıldızlılara Ekle", ctxStarRemove: "Yıldızı Kaldır", ctxShare: "Paylaşım Bağlantısı", ctxDelete: "Sil", ctxFolderPerm: "Bu Klasörün İzin & Kota Ayarları" }, on = { grid: "Grid", cluster: "Küme", galaxy: "Galaksi", addNodes: "+1,500 Düğüm", clear: "Temizle", treemapTitle: "WebGL 3D Cushion Disk Treemap", shaderActive: "GLSL Shader Aktif", totalUsage: "Toplam Kullanım:", full: "Dolu", nodes: "Düğüm", currentDirHierarchy: "Bu Dizin Hiyerarşisi", largestFiles: "En Büyük Dosyalar", diskShare: "Disk Payı:" }, dn = { title: "Esnek Modüler Yapılandırma Motoru (Canlı Konfigüratör)", subtitle: "SOLID Dependency Inversion prensibiyle tüm özellikleri çalışma zamanında açıp kapatın veya hazır mimari profilleri yükleyin.", exportJsxBtn: "React JSX Konfigürasyonunu Al", quotaLabel: "Yönetilen Disk Alanı Kotası (MB)", driverLabel: "Aktif Dosya Sistemi Sürücüsü (IFileSystemDriver)", mountLabel: "Disk Mount Yolu (Mount Point)", blockedExtLabel: "Global Yasaklı Uzantılar", languageLabel: "Arayüz Dili (i18n Locale)" }, cn = { quickstart: { title: "Kurulum & Props Referansı", subtitle: "<FileManGL /> props, 34 config ayarı, tema/radius ve yükleme seçenekleri", badge: "Props & API" }, connector_spec: { title: "Universal Connector Protokolü", subtitle: "JSON/Multipart komut şeması ve RestConnectorDriver mimarisi", badge: "JSON Spec" }, laravel_backend: { title: "Laravel 10/11 Backend", subtitle: "PHP 8.3 Sanctum rotaları, sandbox koruması ve kota servisi", badge: "PHP 8.3" }, nodejs_backend: { title: "Node.js / Express Backend", subtitle: "TypeScript sandbox guard, POSIX chmod ve çoklu disk bağlama", badge: "Node 20+" }, permission_engine: { title: "Hibrit ACL + POSIX Motoru", subtitle: "5 katmanlı NTFS ACL, POSIX 0755, kilit ve MB kota denetimi", badge: "Zero-Trust" }, solid_architecture: { title: "SOLID Mimari & WebGL Pipeline", subtitle: "SRP–DIP örnekleri, S3 sürücüsü ve GLSL shader motoru", badge: "SOLID + GPU" }, i18n_localization: { title: "Çoklu Dil (i18n)", subtitle: "TR, EN, DE, RU JSON sözlükleri ve useI18n hook kullanımı", badge: "i18n JSON" }, testing_automation: { title: "UX/UI Test Otomasyonu", subtitle: "Vitest birim, entegrasyon, çoklu sekme ve WebGL2 testleri", badge: "26+ Tests" } }, Pt = {
  meta: rn,
  nav: ln,
  hero: nn,
  explorer: sn,
  webgl: on,
  configurator: dn,
  docs: cn
}, mn = { code: "en", label: "English", flag: "🇬🇧" }, un = { subtitle: "WebGL2 React File Manager • ACL/POSIX • VFS & REST", landing: "Landing", liveDemo: "Live Demo", documentation: "Documentation", configurator: "Configurator", startDemo: "Launch Demo", darkMode: "Dark Mode", lightMode: "Light Mode" }, pn = { badge: "WINDOWS 11 UX • WEBGL2 GPU • ACL + POSIX", titlePrefix: "Manage Your Dedicated Disk Space with a", titleHighlight: "WebGL-Accelerated & SOLID", titleSuffix: "React File Manager.", description: "FileManGL pairs Windows 11 Explorer views, marquee selection, conflict resolution, ACL + POSIX (0755) permissions, and per-folder quotas with a 60 FPS WebGL2 scene and VFS, Laravel, and Node.js drivers.", openDemoBtn: "Open Live Demo", webglSceneBtn: "WebGL 60FPS Scene", diskMapBtn: "3D Disk Treemap", docsBtn: "Documentation", card1Title: "25,000+ Files & WebGL2", card1Desc: "Smoothly navigate tens of thousands of files with virtualized DOM and WebGL2.", card2Title: "NTFS ACL + POSIX + Quota", card2Desc: "Allow/Deny rules, inheritance, immutable locks, and per-folder MB quotas.", card3Title: "VFS + Laravel & Node.js", card3Desc: "Standalone browser VFS or REST Connector for Laravel and Node.js disks.", card4Title: "100% SOLID Configurator", card4Desc: "Toolbars, panels, rules, and drivers defined in one typed config contract.", livePreviewHint: "Switch to Demo for the full workspace or Documentation for setup and API guides.", comparisonTitle: "Architectural Comparison: elFinder vs. Standard React File Manager vs. FileManGL", comparisonSubtitle: "Key architectural advantages for enterprise disk governance:", inspectDocsBtn: "Explore Technical Docs" }, hn = { stressTest: "Stress Test:", files25k: "+2.5K Files", files10k: "+10K Files", files250k: "+25K Files", clearFake: "Clear", itemsUnit: "items", roleLabel: "Role:", resetBtn: "Reset", fullscreenEnter: "Fullscreen Desktop Mode", fullscreenExit: "Exit Fullscreen", newFolder: "New Folder", newFile: "New File", upload: "Upload", cut: "Cut", copy: "Copy", paste: "Paste", rename: "Rename", batchRename: "Batch Rename", zipCompress: "Compress ZIP", permissionsAcl: "Permissions & Quota (ACL)", restore: "Restore", webglScene: "WebGL Scene", webglDiskMap: "WebGL Disk Map", viewsGroup: "Windows Explorer Views", viewExtraLarge: "Extra Large Icons", viewLarge: "Large Icons", viewMedium: "Medium Icons", viewSmall: "Small Icons", viewList: "Compact List", viewDetails: "Details Table", viewTiles: "Tiles", viewContent: "Content", filterAll: "All", filterFolder: "Folders", filterImage: "Images", filterCode: "Code", filterDoc: "Documents", searchPlaceholder: "Search name, tag, owner or 0755...", quickAccess: "Quick Access", rootVolume: "Root Volume", starred: "Starred", shared: "Shared Links", lockedVault: "Locked Items (Vault)", recycleBin: "Recycle Bin", directoryTree: "Directory Tree", diskQuota: "Disk Quota", used: "used", total: "Max:", colName: "Name", colModified: "Date Modified", colType: "Type", colSize: "Size", colOwner: "Owner", colPosix: "Permission (POSIX)", fileFolder: "File Folder", fileSuffix: "File", selectedBadge: "items selected", secondaryPane: "Secondary Pane (Target Directory):", transferHere: "Transfer Selected Here →", aclChmodBtn: "ACL / Chmod", lockBtn: "Lock", unlockBtn: "Unlock", effectivePerms: "Effective Permissions", customFolderQuota: "Custom Folder Quota Active", auditTrail: "Live Security Audit Trail", noAuditLogs: "No audit entries recorded yet.", emptyInspector: "Select a file or folder to inspect metadata, SHA-256 hash, and effective ACL permissions.", statusListed: "items listed", statusSelected: "items selected", statusEngine: "Permission Engine:", statusActiveRole: "Active Role:", statusFreeSpace: "Free Space:", ctxOpen: "Open / Preview", ctxShader: "Open in WebGL Shader Studio", ctxExtract: "Extract Archive to Folder", ctxStarAdd: "Add to Starred", ctxStarRemove: "Remove Star", ctxShare: "Share Link", ctxDelete: "Delete", ctxFolderPerm: "Folder Permission & Quota Settings" }, bn = { grid: "Grid", cluster: "Cluster", galaxy: "Galaxy", addNodes: "+1,500 Nodes", clear: "Clear", treemapTitle: "WebGL 3D Cushion Disk Treemap", shaderActive: "GLSL Shader Active", totalUsage: "Total Usage:", full: "Full", nodes: "Nodes", currentDirHierarchy: "Current Directory Hierarchy", largestFiles: "Largest Files", diskShare: "Disk Share:" }, fn = { title: "Flexible Modular Configuration Engine (Live Configurator)", subtitle: "Toggle any capability at runtime via SOLID Dependency Inversion or load pre-built architectural presets.", exportJsxBtn: "Export React JSX Config", quotaLabel: "Managed Disk Quota Allocation (MB)", driverLabel: "Active FileSystem Driver (IFileSystemDriver)", mountLabel: "Disk Mount Point", blockedExtLabel: "Global Blocked Extensions", languageLabel: "Interface Language (i18n Locale)" }, xn = { quickstart: { title: "Installation & Props", subtitle: "<FileManGL /> props, 34 config options, theme/radius, and upload settings", badge: "Props & API" }, connector_spec: { title: "Universal Connector Protocol", subtitle: "JSON/Multipart command schema and RestConnectorDriver architecture", badge: "JSON Spec" }, laravel_backend: { title: "Laravel 10/11 Backend", subtitle: "PHP 8.3 Sanctum routes, sandbox guard, and quota service", badge: "PHP 8.3" }, nodejs_backend: { title: "Node.js / Express Backend", subtitle: "TypeScript sandbox guard, POSIX chmod, and multi-tenant disks", badge: "Node 20+" }, permission_engine: { title: "Hybrid ACL + POSIX Engine", subtitle: "5-layer NTFS ACL, POSIX 0755, locks, and MB quota checks", badge: "Zero-Trust" }, solid_architecture: { title: "SOLID Architecture & WebGL", subtitle: "SRP–DIP examples, S3 driver, and GLSL shader pipeline", badge: "SOLID + GPU" }, i18n_localization: { title: "Localization (i18n)", subtitle: "TR, EN, DE, RU JSON dictionaries and the useI18n hook", badge: "i18n JSON" }, testing_automation: { title: "UX/UI Test Automation", subtitle: "Vitest unit, integration, multi-tab, and WebGL2 test suites", badge: "26+ Tests" } }, Ra = {
  meta: mn,
  nav: un,
  hero: pn,
  explorer: hn,
  webgl: bn,
  configurator: fn,
  docs: xn
}, yn = { code: "de", label: "Deutsch", flag: "🇩🇪" }, gn = { subtitle: "WebGL2 React Dateimanager • ACL/POSIX • VFS & REST", landing: "Startseite", liveDemo: "Live-Demo", documentation: "Dokumentation", configurator: "Konfigurator", startDemo: "Demo Starten", darkMode: "Dark Mode", lightMode: "Light Mode" }, vn = { badge: "WINDOWS 11 UX • WEBGL2 GPU • ACL + POSIX", titlePrefix: "Verwalten Sie Ihren Festplattenbereich mit einem", titleHighlight: "WebGL-beschleunigten & SOLID", titleSuffix: "React Dateimanager.", description: "FileManGL vereint Windows 11 Explorer-Ansichten, Mehrfachauswahl, Konfliktlösung, ACL + POSIX (0755) Rechte, Ordnerkontingente und eine 60 FPS WebGL2-Szene mit VFS-, Laravel- und Node.js-Treibern.", openDemoBtn: "Live-Demo Öffnen", webglSceneBtn: "WebGL 60FPS Szene", diskMapBtn: "3D Speicher-Treemap", docsBtn: "Dokumentation", card1Title: "25.000+ Dateien & WebGL2", card1Desc: "Flüssige Navigation durch zehntausende Dateien per Virtual DOM und WebGL2.", card2Title: "NTFS ACL + POSIX + Kontingent", card2Desc: "Allow/Deny-Regeln, Vererbung, Sperren und MB-Kontingente je Ordner.", card3Title: "VFS + Laravel & Node.js", card3Desc: "Standalone-VFS im Browser oder REST-Connector für Laravel und Node.js.", card4Title: "100% SOLID Konfigurator", card4Desc: "Symbolleisten, Panels, Regeln und Treiber in einem Config-Vertrag.", livePreviewHint: "Wechseln Sie zur Demo für den Vollbild-Arbeitsbereich oder zur Dokumentation für API-Guides.", comparisonTitle: "Architekturvergleich: elFinder vs. Standard React File Manager vs. FileManGL", comparisonSubtitle: "Architekturvorteile für Enterprise-Speicherverwaltung:", inspectDocsBtn: "Dokumentation Ansehen" }, wn = { stressTest: "Stresstest:", files25k: "+2.5K Dateien", files10k: "+10K Dateien", files250k: "+25K Dateien", clearFake: "Leeren", itemsUnit: "Elemente", roleLabel: "Rolle:", resetBtn: "Zurücksetzen", fullscreenEnter: "Vollbild-Desktopmodus", fullscreenExit: "Vollbild Beenden", newFolder: "Neuer Ordner", newFile: "Neue Datei", upload: "Hochladen", cut: "Ausschneiden", copy: "Kopieren", paste: "Einfügen", rename: "Umbenennen", batchRename: "Stapel-Umbenennung", zipCompress: "ZIP Komprimieren", permissionsAcl: "Rechte & Kontingent (ACL)", restore: "Wiederherstellen", webglScene: "WebGL Szene", webglDiskMap: "WebGL Speicherkarte", viewsGroup: "Windows Explorer Ansichten", viewExtraLarge: "Extra große Symbole", viewLarge: "Große Symbole", viewMedium: "Mittelgroße Symbole", viewSmall: "Kleine Symbole", viewList: "Kompakte Liste", viewDetails: "Details (Tabelle)", viewTiles: "Kacheln (Tiles)", viewContent: "Inhalt (Content)", filterAll: "Alle", filterFolder: "Ordner", filterImage: "Bilder", filterCode: "Code", filterDoc: "Dokumente", searchPlaceholder: "Name, Tag, Besitzer oder 0755 suchen...", quickAccess: "Schnellzugriff", rootVolume: "Hauptlaufwerk (Root)", starred: "Favoriten", shared: "Geteilte Links", lockedVault: "Gesperrte Elemente", recycleBin: "Papierkorb", directoryTree: "Verzeichnisbaum", diskQuota: "Speicherkontingent", used: "belegt", total: "Max:", colName: "Name", colModified: "Änderungsdatum", colType: "Typ", colSize: "Größe", colOwner: "Besitzer", colPosix: "Rechte (POSIX)", fileFolder: "Dateiordner", fileSuffix: "Datei", selectedBadge: "Elemente ausgewählt", secondaryPane: "Zweites Fenster (Zielordner):", transferHere: "Auswahl hierher übertragen →", aclChmodBtn: "ACL / Chmod", lockBtn: "Sperren", unlockBtn: "Entsperren", effectivePerms: "Effektive Rechte", customFolderQuota: "Ordner-Kontingent Aktiv", auditTrail: "Live-Sicherheitsprotokoll", noAuditLogs: "Noch keine Protokolleinträge vorhanden.", emptyInspector: "Wählen Sie eine Datei oder einen Ordner aus, um Details, SHA-256 und ACL-Berechtigungen zu prüfen.", statusListed: "Elemente gelistet", statusSelected: "Elemente ausgewählt", statusEngine: "Berechtigungsmotor:", statusActiveRole: "Aktive Rolle:", statusFreeSpace: "Freier Speicher:", ctxOpen: "Öffnen / Vorschau", ctxShader: "Im WebGL Shader Studio öffnen", ctxExtract: "Archiv in Ordner entpacken", ctxStarAdd: "Zu Favoriten hinzufügen", ctxStarRemove: "Favorit entfernen", ctxShare: "Link teilen", ctxDelete: "Löschen", ctxFolderPerm: "Ordnerrechte & Kontingent-Einstellungen" }, kn = { grid: "Raster", cluster: "Cluster", galaxy: "Galaxie", addNodes: "+1.500 Knoten", clear: "Leeren", treemapTitle: "WebGL 3D Cushion Speicher-Treemap", shaderActive: "GLSL Shader Aktiv", totalUsage: "Gesamtnutzung:", full: "Belegt", nodes: "Knoten", currentDirHierarchy: "Aktuelle Ordnerhierarchie", largestFiles: "Größte Dateien", diskShare: "Speicheranteil:" }, Nn = { title: "Flexibler Modularer Konfigurationsmotor (Live-Konfigurator)", subtitle: "Schalten Sie Funktionen zur Laufzeit über SOLID Dependency Inversion um oder laden Sie Architektur-Profile.", exportJsxBtn: "React JSX-Konfiguration Exportieren", quotaLabel: "Verwaltetes Speicherkontingent (MB)", driverLabel: "Aktiver Dateisystem-Treiber (IFileSystemDriver)", mountLabel: "Laufwerk-Mountpfad", blockedExtLabel: "Global Blockierte Dateiendungen", languageLabel: "Oberflächensprache (i18n Locale)" }, Sn = { quickstart: { title: "Installation & Props", subtitle: "<FileManGL /> Props, 34 Config-Optionen, Theme/Radius und Upload-Regeln", badge: "Props & API" }, connector_spec: { title: "Universelles Connector-Protokoll", subtitle: "JSON/Multipart-Befehlsschema und RestConnectorDriver-Architektur", badge: "JSON Spec" }, laravel_backend: { title: "Laravel 10/11 Backend", subtitle: "PHP 8.3 Sanctum-Routen, Sandbox-Schutz und Quota-Service", badge: "PHP 8.3" }, nodejs_backend: { title: "Node.js / Express Backend", subtitle: "TypeScript Sandbox Guard, POSIX chmod und Mandanten-Disks", badge: "Node 20+" }, permission_engine: { title: "Hybride ACL + POSIX Engine", subtitle: "5-stufige NTFS-ACL, POSIX 0755, Sperren und MB-Kontingente", badge: "Zero-Trust" }, solid_architecture: { title: "SOLID-Architektur & WebGL", subtitle: "SRP–DIP-Beispiele, S3-Treiber und GLSL-Shader-Pipeline", badge: "SOLID + GPU" }, i18n_localization: { title: "Mehrsprachigkeit (i18n)", subtitle: "TR, EN, DE, RU JSON-Wörterbücher und useI18n-Hook", badge: "i18n JSON" }, testing_automation: { title: "UX/UI-Testautomatisierung", subtitle: "Vitest Unit-, Integrations-, Multi-Tab- und WebGL2-Tests", badge: "26+ Tests" } }, Ba = {
  meta: yn,
  nav: gn,
  hero: vn,
  explorer: wn,
  webgl: kn,
  configurator: Nn,
  docs: Sn
}, Cn = { code: "ru", label: "Русский", flag: "🇷🇺" }, Ln = { subtitle: "WebGL2 React Файловый менеджер • ACL/POSIX • VFS & REST", landing: "Главная", liveDemo: "Демо", documentation: "Документация", configurator: "Конфигуратор", startDemo: "Открыть Демо", darkMode: "Тёмная тема", lightMode: "Светлая тема" }, Dn = { badge: "WINDOWS 11 UX • WEBGL2 GPU • ACL + POSIX", titlePrefix: "Управляйте выделенным дисковым пространством с", titleHighlight: "WebGL-ускоренным и SOLID", titleSuffix: "файловым менеджером React.", description: "FileManGL объединяет виды Проводника Windows 11, рамку выделения, разрешение конфликтов, права ACL + POSIX (0755), квоты папок и 60 FPS WebGL2-сцену с драйверами VFS, Laravel и Node.js.", openDemoBtn: "Открыть демо", webglSceneBtn: "Сцена WebGL 60FPS", diskMapBtn: "3D Карта диска", docsBtn: "Документация", card1Title: "25 000+ файлов и WebGL2", card1Desc: "Плавная работа с десятками тысяч файлов через Virtual DOM и WebGL2.", card2Title: "NTFS ACL + POSIX + Квоты", card2Desc: "Правила Allow/Deny, наследование, блокировки и квоты папок в МБ.", card3Title: "VFS + Laravel и Node.js", card3Desc: "Автономный VFS в браузере или REST-коннектор для Laravel и Node.js.", card4Title: "100% SOLID Конфигуратор", card4Desc: "Панели, правила и драйверы задаются единым контрактом конфигурации.", livePreviewHint: "Откройте Демо для полного рабочего окна или Документацию для руководств по API.", comparisonTitle: "Архитектурное сравнение: elFinder vs. Стандартный React FM vs. FileManGL", comparisonSubtitle: "Ключевые архитектурные преимущества для корпоративных дисков:", inspectDocsBtn: "Изучить документацию" }, Mn = { stressTest: "Стресс-тест:", files25k: "+2.5K Файлов", files10k: "+10K Файлов", files250k: "+25K Файлов", clearFake: "Очистить", itemsUnit: "элементов", roleLabel: "Роль:", resetBtn: "Сброс", fullscreenEnter: "Полноэкранный режим", fullscreenExit: "Выйти из полного экрана", newFolder: "Новая папка", newFile: "Новый файл", upload: "Загрузить", cut: "Вырезать", copy: "Копировать", paste: "Вставить", rename: "Переименовать", batchRename: "Массовое переименование", zipCompress: "Сжать в ZIP", permissionsAcl: "Права и квоты (ACL)", restore: "Восстановить", webglScene: "WebGL Сцена", webglDiskMap: "WebGL Карта диска", viewsGroup: "Виды Проводника Windows", viewExtraLarge: "Огромные значки", viewLarge: "Крупные значки", viewMedium: "Обычные значки", viewSmall: "Мелкие значки", viewList: "Список", viewDetails: "Таблица (Подробно)", viewTiles: "Плитка", viewContent: "Содержимое", filterAll: "Все", filterFolder: "Папки", filterImage: "Изображения", filterCode: "Код", filterDoc: "Документы", searchPlaceholder: "Поиск по имени, тегу, владельцу или 0755...", quickAccess: "Быстрый доступ", rootVolume: "Основной диск (Root)", starred: "Избранное", shared: "Общие ссылки", lockedVault: "Заблокированные (Сейф)", recycleBin: "Корзина", directoryTree: "Дерево каталогов", diskQuota: "Квота диска", used: "исп.", total: "Макс:", colName: "Имя", colModified: "Дата изменения", colType: "Тип", colSize: "Размер", colOwner: "Владелец", colPosix: "Права (POSIX)", fileFolder: "Папка с файлами", fileSuffix: "Файл", selectedBadge: "выбрано", secondaryPane: "Вторая панель (Целевой каталог):", transferHere: "Перенести выбранное сюда →", aclChmodBtn: "ACL / Chmod", lockBtn: "Блок.", unlockBtn: "Разблок.", effectivePerms: "Действующие права", customFolderQuota: "Активна квота папки", auditTrail: "Журнал аудита безопасности", noAuditLogs: "Записей аудита пока нет.", emptyInspector: "Выберите файл или папку для просмотра метаданных, SHA-256 и действующих прав ACL.", statusListed: "элементов в списке", statusSelected: "выбрано", statusEngine: "Движок прав:", statusActiveRole: "Активная роль:", statusFreeSpace: "Свободно:", ctxOpen: "Открыть / Просмотр", ctxShader: "Открыть в WebGL Shader Studio", ctxExtract: "Извлечь архив в папку", ctxStarAdd: "Добавить в избранное", ctxStarRemove: "Убрать из избранного", ctxShare: "Поделиться ссылкой", ctxDelete: "Удалить", ctxFolderPerm: "Настройки прав и квот папки" }, _n = { grid: "Сетка", cluster: "Кластер", galaxy: "Галактика", addNodes: "+1 500 Узлов", clear: "Очистить", treemapTitle: "WebGL 3D Карта диска (Cushion Treemap)", shaderActive: "GLSL Шейдер активен", totalUsage: "Использовано:", full: "Занято", nodes: "Узлов", currentDirHierarchy: "Иерархия текущего каталога", largestFiles: "Самые большие файлы", diskShare: "Доля диска:" }, zn = { title: "Гибкий модульный конфигуратор (Live Configurator)", subtitle: "Переключайте любые функции в реальном времени через SOLID Dependency Inversion или загружайте готовые пресеты.", exportJsxBtn: "Экспорт JSX конфигурации", quotaLabel: "Выделенная квота диска (МБ)", driverLabel: "Активный драйвер ФС (IFileSystemDriver)", mountLabel: "Точка монтирования диска", blockedExtLabel: "Заблокированные расширения", languageLabel: "Язык интерфейса (i18n Locale)" }, An = { quickstart: { title: "Установка и Props", subtitle: "<FileManGL /> props, 34 опции конфигурации, тема и загрузка", badge: "Props & API" }, connector_spec: { title: "Протокол коннектора", subtitle: "Схема команд JSON/Multipart и архитектура RestConnectorDriver", badge: "JSON Spec" }, laravel_backend: { title: "Laravel 10/11 Backend", subtitle: "Маршруты PHP 8.3 Sanctum, защита песочницы и сервис квот", badge: "PHP 8.3" }, nodejs_backend: { title: "Node.js / Express Backend", subtitle: "TypeScript sandbox guard, POSIX chmod и мультиарендные диски", badge: "Node 20+" }, permission_engine: { title: "Гибридный движок ACL + POSIX", subtitle: "5-уровневый NTFS ACL, POSIX 0755, блокировки и квоты МБ", badge: "Zero-Trust" }, solid_architecture: { title: "Архитектура SOLID и WebGL", subtitle: "Примеры SRP–DIP, драйвер S3 и конвейер шейдеров GLSL", badge: "SOLID + GPU" }, i18n_localization: { title: "Локализация (i18n)", subtitle: "Словари TR, EN, DE, RU в JSON и хук useI18n", badge: "i18n JSON" }, testing_automation: { title: "Автотесты UX/UI", subtitle: "Модульные, интеграционные, многовкладочные и WebGL2-тесты Vitest", badge: "26+ Tests" } }, Oa = {
  meta: Cn,
  nav: Ln,
  hero: Dn,
  explorer: Mn,
  webgl: _n,
  configurator: zn,
  docs: An
};
function wr(a, l) {
  let s = a;
  for (const d of l.split(".")) {
    if (typeof s != "object" || s === null)
      return;
    s = s[d];
  }
  return typeof s == "string" ? s : void 0;
}
function Ur(a, l, s) {
  return wr(a, l) ?? wr(Pt, l) ?? (s || l);
}
const kr = {
  tr: Pt,
  en: Ra,
  de: Ba,
  ru: Oa
}, ca = [
  { code: "tr", label: Pt.meta.label, flag: Pt.meta.flag },
  { code: "en", label: Ra.meta.label, flag: Ra.meta.flag },
  { code: "de", label: Ba.meta.label, flag: Ba.meta.flag },
  { code: "ru", label: Oa.meta.label, flag: Oa.meta.flag }
], jr = pl({
  locale: "tr",
  setLocale: () => {
  },
  dict: Pt,
  t: (a, l) => Ur(Pt, a, l)
}), Rs = ({ locale: a, onLocaleChange: l, children: s }) => {
  const d = Ve(() => kr[a] || kr.tr, [a]), i = Ve(
    () => (n, m) => Ur(d, n, m),
    [d]
  ), c = Ve(
    () => ({
      locale: a,
      setLocale: l,
      dict: d,
      t: i
    }),
    [a, l, d, i]
  );
  return /* @__PURE__ */ e(jr.Provider, { value: c, children: s });
}, Yt = () => ul(jr);
async function oa(a) {
  const l = a.items;
  if (l && l.length > 0) {
    const s = [];
    for (let d = 0; d < l.length; d++) {
      const i = l[d];
      if (typeof i.webkitGetAsEntry == "function") {
        const c = i.webkitGetAsEntry();
        c && s.push(c);
      }
    }
    if (s.some((d) => d.isDirectory)) {
      const d = [], i = async (c, n) => {
        if (c.isFile)
          await new Promise((m) => {
            c.file(
              (b) => {
                const v = n ? `${n}/${b.name}` : b.name;
                try {
                  Object.defineProperty(b, "webkitRelativePath", {
                    value: v,
                    configurable: !0
                  });
                } catch {
                  b.relativePath = v;
                }
                d.push(b), m();
              },
              () => m()
            );
          });
        else if (c.isDirectory) {
          const m = c.createReader(), v = await (async () => {
            const N = [];
            let z = [];
            do
              z = await new Promise((D) => {
                m.readEntries(
                  (w) => D(w || []),
                  () => D([])
                );
              }), N.push(...z);
            while (z.length > 0);
            return N;
          })(), j = n ? `${n}/${c.name}` : c.name;
          for (const N of v)
            await i(N, j);
        }
      };
      for (const c of s)
        await i(c, "");
      if (d.length > 0) return d;
    }
  }
  return Array.from(a.files || []);
}
function Tt(a, l = "w-12 h-12", s = "win11") {
  var j, N, z, D, w, R;
  const d = l.includes("w-4") || l.includes("w-5") || l.includes("w-6"), i = {
    win11: {
      folderBackTop: "#f59e0b",
      folderBackBot: "#d97706",
      folderFrontTop: "#fbbf24",
      folderFrontBot: "#f59e0b",
      folderStroke: "#fde68a",
      paperFill: "#e2e8f0",
      paperFold: "#94a3b8",
      paperLines: "#94a3b8",
      archiveBack: "#d97706",
      archiveFront: "#fbbf24",
      archiveZip: "#78350f",
      archiveDash: "#fef3c7"
    },
    macos: {
      folderBackTop: "#0ea5e9",
      folderBackBot: "#0284c7",
      folderFrontTop: "#38bdf8",
      folderFrontBot: "#0ea5e9",
      folderStroke: "#bae6fd",
      paperFill: "#f8fafc",
      paperFold: "#cbd5e1",
      paperLines: "#94a3b8",
      archiveBack: "#0284c7",
      archiveFront: "#38bdf8",
      archiveZip: "#075985",
      archiveDash: "#e0f2fe"
    },
    material: {
      folderBackTop: "#6366f1",
      folderBackBot: "#4f46e5",
      folderFrontTop: "#a5b4fc",
      folderFrontBot: "#818cf8",
      folderStroke: "#e0e7ff",
      paperFill: "#eef2ff",
      paperFold: "#a5b4fc",
      paperLines: "#818cf8",
      archiveBack: "#4f46e5",
      archiveFront: "#818cf8",
      archiveZip: "#312e81",
      archiveDash: "#e0e7ff"
    },
    neon: {
      folderBackTop: "#0f172a",
      folderBackBot: "#020617",
      folderFrontTop: "#1e293b",
      folderFrontBot: "#0f172a",
      folderStroke: "#22d3ee",
      paperFill: "#0f172a",
      paperFold: "#22d3ee",
      paperLines: "#38bdf8",
      archiveBack: "#090d16",
      archiveFront: "#1e293b",
      archiveZip: "#a855f7",
      archiveDash: "#22d3ee"
    },
    minimal: {
      folderBackTop: "transparent",
      folderBackBot: "transparent",
      folderFrontTop: "rgba(148,163,184,0.12)",
      folderFrontBot: "rgba(148,163,184,0.06)",
      folderStroke: "#94a3b8",
      paperFill: "rgba(148,163,184,0.10)",
      paperFold: "#94a3b8",
      paperLines: "#94a3b8",
      archiveBack: "transparent",
      archiveFront: "rgba(148,163,184,0.12)",
      archiveZip: "#64748b",
      archiveDash: "#cbd5e1"
    }
  }[s], c = s === "minimal" || s === "neon", n = `folderBack_${s}`, m = `folderFront_${s}`;
  if (a.type === "folder")
    return /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center ${l} shrink-0`, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 48 48", className: "w-full h-full drop-shadow-sm", children: [
        /* @__PURE__ */ t("defs", { children: [
          /* @__PURE__ */ t("linearGradient", { id: n, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
            /* @__PURE__ */ e("stop", { offset: "0%", stopColor: i.folderBackTop }),
            /* @__PURE__ */ e("stop", { offset: "100%", stopColor: i.folderBackBot })
          ] }),
          /* @__PURE__ */ t("linearGradient", { id: m, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
            /* @__PURE__ */ e("stop", { offset: "0%", stopColor: i.folderFrontTop }),
            /* @__PURE__ */ e("stop", { offset: "100%", stopColor: i.folderFrontBot })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M4 10C4 7.79086 5.79086 6 8 6H18.3431C19.404 6 20.4214 6.42143 21.1716 7.17157L24 10H40C42.2091 10 44 11.7909 44 14V38C44 40.2091 42.2091 42 40 42H8C5.79086 42 4 40.2091 4 38V10Z",
            fill: `url(#${n})`,
            stroke: c ? i.folderStroke : "none",
            strokeWidth: c ? "1.8" : void 0
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M4 16C4 14.3431 5.34315 13 7 13H41C42.6569 13 44 14.3431 44 16V38C44 40.2091 42.2091 42 40 42H8C5.79086 42 4 40.2091 4 38V16Z",
            fill: `url(#${m})`,
            stroke: c ? i.folderStroke : "none",
            strokeWidth: c ? "1.8" : void 0
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M5 15H43",
            stroke: i.folderStroke,
            strokeWidth: s === "neon" ? "1.5" : "1",
            strokeOpacity: s === "neon" ? "0.9" : "0.65"
          }
        )
      ] }),
      a.security.locked && /* @__PURE__ */ e("span", { className: "absolute -bottom-0.5 -right-0.5 p-0.5 rounded-full bg-rose-600 text-white shadow", children: /* @__PURE__ */ e(xt, { className: "w-2.5 h-2.5" }) })
    ] });
  if (a.category === "archive" || a.type === "archive")
    return /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center ${l} shrink-0`, children: [
      /* @__PURE__ */ t("svg", { viewBox: "0 0 48 48", className: "w-full h-full drop-shadow-sm", children: [
        /* @__PURE__ */ e(
          "path",
          {
            d: "M4 10C4 7.79 5.79 6 8 6H18.34L24 10H40C42.21 10 44 11.79 44 14V38C44 40.21 42.21 42 40 42H8C5.79 42 4 40.21 4 38V10Z",
            fill: i.archiveBack,
            stroke: c ? i.folderStroke : "none",
            strokeWidth: c ? "1.8" : void 0
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M4 16C4 14.34 5.34 13 7 13H41C42.66 13 44 14.34 44 16V38C44 40.21 42.21 42 40 42H8C5.79 42 4 40.21 4 38V16Z",
            fill: i.archiveFront,
            stroke: c ? i.folderStroke : "none",
            strokeWidth: c ? "1.8" : void 0
          }
        ),
        /* @__PURE__ */ e("rect", { x: "21", y: "13", width: "6", height: "29", fill: i.archiveZip, fillOpacity: "0.35" }),
        /* @__PURE__ */ e(
          "line",
          {
            x1: "24",
            y1: "14",
            x2: "24",
            y2: "41",
            stroke: i.archiveDash,
            strokeWidth: "3",
            strokeDasharray: "2 2"
          }
        )
      ] }),
      a.security.locked && /* @__PURE__ */ e("span", { className: "absolute -bottom-0.5 -right-0.5 p-0.5 rounded-full bg-rose-600 text-white shadow", children: /* @__PURE__ */ e(xt, { className: "w-2.5 h-2.5" }) })
    ] });
  if (a.category === "image" || a.category === "video") {
    if (a.thumbnailUrl || a.blobUrl) {
      const x = a.durationSec && a.durationSec > 0 ? `${Math.floor(a.durationSec / 60)}:${Math.floor(a.durationSec % 60).toString().padStart(2, "0")}` : null;
      return /* @__PURE__ */ t(
        "div",
        {
          className: `relative flex items-center justify-center ${l} shrink-0 rounded-[5px] overflow-hidden border border-white/20 bg-slate-950 shadow-sm`,
          children: [
            a.thumbnailUrl || a.category === "image" ? /* @__PURE__ */ e(
              "img",
              {
                src: a.thumbnailUrl || a.blobUrl,
                alt: a.name,
                loading: "lazy",
                decoding: "async",
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ e(
              "video",
              {
                src: `${a.blobUrl}#t=0.1`,
                preload: "metadata",
                muted: !0,
                playsInline: !0,
                className: "w-full h-full object-cover pointer-events-none"
              }
            ),
            a.category === "image" && !d && a.thumbnailMeta && /* @__PURE__ */ e(
              "span",
              {
                style: { color: "#2FF58E" },
                className: "absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 border border-emerald-500/40 text-[7px] font-mono font-bold leading-tight pointer-events-none",
                children: a.thumbnailMeta.fromCache ? "CACHE" : "WEBP"
              }
            ),
            a.category === "video" && /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ e("span", { className: "absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none", children: /* @__PURE__ */ e("span", { className: "w-5 h-5 rounded-full bg-black/70 border border-white/50 flex items-center justify-center shadow", children: /* @__PURE__ */ e("svg", { viewBox: "0 0 16 16", className: "w-2.5 h-2.5 fill-white ml-0.5", children: /* @__PURE__ */ e("polygon", { points: "3,2 14,8 3,14" }) }) }) }),
              !d && x && /* @__PURE__ */ e(
                "span",
                {
                  style: { color: "#ffffff" },
                  className: "absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 text-[8px] font-mono font-bold leading-tight pointer-events-none",
                  children: x
                }
              )
            ] })
          ]
        }
      );
    }
    const A = ((N = (j = a.imageMeta) == null ? void 0 : j.palette) == null ? void 0 : N[0]) || "#2563eb", T = ((D = (z = a.imageMeta) == null ? void 0 : z.palette) == null ? void 0 : D[1]) || "#7c3aed", u = ((R = (w = a.imageMeta) == null ? void 0 : w.palette) == null ? void 0 : R[2]) || "#db2777";
    return /* @__PURE__ */ e("div", { className: `relative flex items-center justify-center ${l} shrink-0`, children: /* @__PURE__ */ t("svg", { viewBox: "0 0 48 48", className: "w-full h-full drop-shadow-sm", children: [
      /* @__PURE__ */ e(
        "rect",
        {
          x: "4",
          y: "8",
          width: "40",
          height: "32",
          rx: "4",
          fill: A,
          stroke: "#ffffff",
          strokeOpacity: "0.25",
          strokeWidth: "1.5"
        }
      ),
      /* @__PURE__ */ e("path", { d: "M4 30 L16 20 L26 29 L34 22 L44 31 L44 36 C44 38.2 42.2 40 40 40 L8 40 C5.8 40 4 38.2 4 36 Z", fill: T }),
      /* @__PURE__ */ e("circle", { cx: "33", cy: "16", r: "3.5", fill: u }),
      a.category === "video" && /* @__PURE__ */ e("polygon", { points: "20,18 20,30 31,24", fill: "#ffffff", fillOpacity: "0.9" })
    ] }) });
  }
  const b = (a.extension || ".file").replace(".", "").toUpperCase().slice(0, 4);
  let v = "#2563eb";
  return b === "PDF" ? v = "#dc2626" : b === "CSV" || b === "JSON" || b === "XLSX" ? v = "#15803d" : b === "PHP" || b === "GLSL" ? v = "#7c3aed" : (b === "EXE" || b === "MSI") && (v = "#0284c7"), /* @__PURE__ */ t("div", { className: `relative flex items-center justify-center ${l} shrink-0`, children: [
    /* @__PURE__ */ t("svg", { viewBox: "0 0 48 48", className: "w-full h-full drop-shadow-sm", children: [
      /* @__PURE__ */ e(
        "path",
        {
          d: "M10 4H30L38 12V40C38 42.2091 36.2091 44 34 44H10C7.79086 44 6 42.2091 6 40V8C6 5.79086 7.79086 4 10 4Z",
          fill: i.paperFill,
          stroke: c ? i.paperFold : "none",
          strokeWidth: c ? "1.8" : void 0
        }
      ),
      /* @__PURE__ */ e("path", { d: "M30 4L38 12H32C30.8954 12 30 11.1046 30 10V4Z", fill: i.paperFold }),
      /* @__PURE__ */ e("rect", { x: "12", y: "16", width: "18", height: "2.5", rx: "1", fill: i.paperLines }),
      /* @__PURE__ */ e("rect", { x: "12", y: "21", width: "20", height: "2.5", rx: "1", fill: i.paperLines }),
      /* @__PURE__ */ e("rect", { x: "12", y: "26", width: "14", height: "2.5", rx: "1", fill: i.paperLines }),
      !d && /* @__PURE__ */ t(et, { children: [
        /* @__PURE__ */ e("rect", { x: "14", y: "31", width: "22", height: "9", rx: "2", fill: v }),
        /* @__PURE__ */ e(
          "text",
          {
            x: "25",
            y: "37.5",
            textAnchor: "middle",
            fill: "#ffffff",
            fontSize: "6.5",
            fontWeight: "bold",
            fontFamily: "Inter, Segoe UI, sans-serif",
            children: b
          }
        )
      ] })
    ] }),
    a.security.locked && /* @__PURE__ */ e("span", { className: "absolute -bottom-0.5 -right-0.5 p-0.5 rounded-full bg-rose-600 text-white shadow", children: /* @__PURE__ */ e(xt, { className: "w-2.5 h-2.5" }) })
  ] });
}
const Tn = ({
  nodes: a,
  allNodes: l,
  viewMode: s,
  iconPack: d = "win11",
  groupBy: i = "date",
  selectedIds: c,
  clipboard: n,
  renamingId: m,
  sortField: b,
  sortDirection: v,
  currentUser: j,
  config: N,
  onSelectNode: z,
  onSelectMany: D,
  onOpenNode: w,
  onContextMenuNode: R,
  onCommitRename: A,
  onCancelRename: T,
  onSortChange: u,
  onDropNodesIntoFolder: x,
  onExternalFilesDropped: O
}) => {
  const { dict: X } = Yt(), U = N.theme === "light", M = $e(null), [J, ee] = F(null), [ue, ge] = F(""), [Re, xe] = F(0), [ke, S] = F(/* @__PURE__ */ new Set()), [P, be] = F({
    width: 1e3,
    height: 620
  }), q = $e(null), [y, pe] = F(null);
  je(() => {
    if (m) {
      const g = a.find((ie) => ie.id === m);
      g && ge(g.name);
    }
  }, [m, a]), je(() => {
    const g = M.current;
    if (!g) return;
    const ie = new ResizeObserver((B) => {
      for (const I of B)
        be({
          width: Math.max(320, Math.floor(I.contentRect.width)),
          height: Math.max(240, Math.floor(I.contentRect.height))
        });
    });
    return ie.observe(g), () => ie.disconnect();
  }, []);
  const L = (g) => N.showFileExtensions || g.type === "folder" || !g.extension ? g.name : g.name.endsWith(g.extension) ? g.name.slice(0, -g.extension.length) : g.name;
  je(() => {
    const g = (B) => {
      const I = q.current, $ = M.current;
      if (!I || !$) return;
      const ye = Math.hypot(
        B.clientX - I.startClientX,
        B.clientY - I.startClientY
      );
      if (!I.isDragging && ye > 4 && (I.isDragging = !0), !I.isDragging) return;
      const C = $.getBoundingClientRect();
      B.clientY > C.bottom - 28 ? $.scrollTop += 18 : B.clientY < C.top + 28 && ($.scrollTop -= 18), I.currentX = Math.max(0, B.clientX - C.left + $.scrollLeft), I.currentY = Math.max(0, B.clientY - C.top + $.scrollTop);
      const _ = Math.min(I.startX, I.currentX), _e = Math.max(I.startX, I.currentX), Ke = Math.min(I.startY, I.currentY), lt = Math.max(I.startY, I.currentY), ce = C.left + _ - $.scrollLeft, Ge = C.left + _e - $.scrollLeft, Ue = C.top + Ke - $.scrollTop, st = C.top + lt - $.scrollTop, Lt = new Set(I.additive ? I.initialSelected : []);
      $.querySelectorAll("[data-node-id]").forEach((Et) => {
        const Rt = Et.getAttribute("data-node-id");
        if (!Rt) return;
        const it = Et.getBoundingClientRect();
        it.left <= Ge && it.right >= ce && it.top <= st && it.bottom >= Ue && Lt.add(Rt);
      });
      const Xt = Array.from(Lt);
      D(Xt), pe({
        left: _,
        top: Ke,
        width: Math.max(2, _e - _),
        height: Math.max(2, lt - Ke),
        count: Xt.length
      });
    }, ie = () => {
      const B = q.current;
      B && (B.isDragging || (B.clickedNodeId ? z(B.clickedNodeId, B.additive, B.shiftKey) : B.additive || D([])), q.current = null, pe(null));
    };
    return window.addEventListener("mousemove", g), window.addEventListener("mouseup", ie), () => {
      window.removeEventListener("mousemove", g), window.removeEventListener("mouseup", ie);
    };
  }, [D, z]);
  const H = (g) => {
    if (g.button !== 0) return;
    const ie = g.target;
    if (ie.tagName.toLowerCase() === "input" || ie.closest("thead") || ie.closest("button"))
      return;
    const B = M.current;
    if (!B) return;
    const I = ie.closest("[data-node-id]"), $ = I ? I.getAttribute("data-node-id") : null;
    if ($)
      return;
    if (!N.enableRubberBandSelection) {
      D([]);
      return;
    }
    const ye = B.getBoundingClientRect(), C = g.clientX - ye.left + B.scrollLeft, _ = g.clientY - ye.top + B.scrollTop;
    q.current = {
      startX: C,
      startY: _,
      currentX: C,
      currentY: _,
      startClientX: g.clientX,
      startClientY: g.clientY,
      isDragging: !1,
      additive: g.ctrlKey || g.metaKey,
      initialSelected: new Set(c),
      clickedNodeId: $,
      shiftKey: g.shiftKey
    };
  }, K = (g, ie = "text-xs") => m === g.id ? /* @__PURE__ */ e(
    "input",
    {
      type: "text",
      autoFocus: !0,
      value: ue,
      onClick: (B) => B.stopPropagation(),
      onChange: (B) => ge(B.target.value),
      onKeyDown: (B) => {
        B.key === "Enter" && A(g.id, ue), B.key === "Escape" && T();
      },
      onBlur: () => A(g.id, ue),
      className: `w-full border border-blue-500 rounded px-1.5 py-0.5 text-xs focus:outline-none ${U ? "bg-white text-slate-900" : "bg-[#1f1f1f] text-white"}`
    }
  ) : /* @__PURE__ */ e(
    "span",
    {
      title: g.name,
      className: `${ie} w-full block font-normal leading-[1.35] pb-0.5 line-clamp-2 break-words [overflow-wrap:anywhere] ${U ? "text-slate-800" : "text-[#f3f3f3]"}`,
      children: L(g)
    }
  ), Q = () => y ? /* @__PURE__ */ e(
    "div",
    {
      style: {
        left: y.left,
        top: y.top,
        width: y.width,
        height: y.height
      },
      className: "absolute border border-[#0078d4] bg-[#0078d4]/25 pointer-events-none z-40",
      children: y.count > 0 && /* @__PURE__ */ t(
        "span",
        {
          style: { color: "#ffffff" },
          className: "absolute -top-6 left-0 px-2 py-0.5 rounded bg-[#0078d4] text-[10px] font-mono font-bold shadow whitespace-nowrap",
          children: [
            y.count,
            " ",
            X.explorer.selectedBadge
          ]
        }
      )
    }
  ) : null, ne = (() => {
    if (typeof N.fontScale == "number" && N.fontScale > 0)
      return N.fontScale / 100;
    if (typeof document < "u") {
      const g = getComputedStyle(document.documentElement).getPropertyValue("--uxu-font-scale").trim(), ie = parseFloat(g);
      if (!Number.isNaN(ie) && ie > 0) return ie;
    }
    return 1;
  })();
  if (s === "details") {
    const g = Math.round(38 * ne), ie = Math.max(0, Math.floor(Re / g) - 10), B = Math.min(
      a.length,
      Math.ceil((Re + P.height) / g) + 10
    ), I = a.slice(ie, B), $ = ie * g, ye = Math.max(0, (a.length - B) * g);
    return /* @__PURE__ */ t(
      "div",
      {
        ref: M,
        onScroll: (C) => xe(C.currentTarget.scrollTop),
        onMouseDown: H,
        onDragOver: (C) => {
          var _, _e;
          (_e = (_ = C.dataTransfer) == null ? void 0 : _.types) != null && _e.includes("Files") && (C.preventDefault(), C.dataTransfer.dropEffect = "copy");
        },
        onDrop: async (C) => {
          var _;
          if ((_ = C.dataTransfer) != null && _.files && C.dataTransfer.files.length > 0 && O) {
            C.preventDefault();
            const _e = await oa(C.dataTransfer);
            O(_e);
          }
        },
        onContextMenu: (C) => {
          C.target.closest("[data-node-id]") || (C.preventDefault(), R(C, void 0));
        },
        className: "relative w-full h-full overflow-auto select-none",
        children: [
          /* @__PURE__ */ t("table", { className: "w-full min-w-[600px] text-left border-collapse text-xs", children: [
            /* @__PURE__ */ e(
              "thead",
              {
                className: `sticky top-0 z-10 border-b font-normal ${U ? "bg-slate-100/95 border-slate-200 text-slate-600" : "bg-[#191919] border-white/10 text-neutral-400"}`,
                children: /* @__PURE__ */ t("tr", { children: [
                  /* @__PURE__ */ e(
                    "th",
                    {
                      onClick: () => u("name"),
                      className: "py-2 px-4 cursor-pointer hover:text-white",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ e("span", { children: X.explorer.colName }),
                        b === "name" && /* @__PURE__ */ e(za, { className: "w-3 h-3 text-blue-400" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ e(
                    "th",
                    {
                      onClick: () => u("updatedAt"),
                      className: "py-2 px-3 cursor-pointer hover:text-white",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ e("span", { children: X.explorer.colModified }),
                        b === "updatedAt" && /* @__PURE__ */ e(za, { className: "w-3 h-3 text-blue-400" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ e(
                    "th",
                    {
                      onClick: () => u("type"),
                      className: "py-2 px-3 cursor-pointer hover:text-white",
                      children: X.explorer.colType
                    }
                  ),
                  /* @__PURE__ */ e(
                    "th",
                    {
                      onClick: () => u("size"),
                      className: "py-2 px-3 cursor-pointer hover:text-white text-right",
                      children: /* @__PURE__ */ t("div", { className: "flex items-center justify-end gap-1.5", children: [
                        /* @__PURE__ */ e("span", { children: X.explorer.colSize }),
                        b === "size" && /* @__PURE__ */ e(za, { className: "w-3 h-3 text-blue-400" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ e("th", { className: "py-2 px-3", children: X.explorer.colOwner }),
                  N.showPosixBadgesOnItems && /* @__PURE__ */ e("th", { className: "py-2 px-3", children: X.explorer.colPosix })
                ] })
              }
            ),
            /* @__PURE__ */ t("tbody", { className: "border-0", children: [
              $ > 0 && /* @__PURE__ */ e("tr", { style: { height: `${$}px` }, children: /* @__PURE__ */ e("td", { colSpan: 6 }) }),
              I.map((C) => {
                const _ = c.has(C.id), _e = n.mode === "cut" && n.nodeIds.includes(C.id), Ke = de.evaluateNodePermissions(
                  C,
                  j,
                  l,
                  N
                ), lt = C.type === "folder" ? re.computeFolderSize(C.id, l) : C.size;
                return /* @__PURE__ */ t(
                  "tr",
                  {
                    "data-node-id": C.id,
                    style: { height: `${g}px` },
                    draggable: N.enableDragAndDrop && m !== C.id,
                    onDragStart: (ce) => {
                      const Ge = _ ? Array.from(c) : [C.id];
                      _ || z(C.id, !1, !1), ce.dataTransfer.effectAllowed = "move";
                      const Ue = JSON.stringify(Ge);
                      ce.dataTransfer.setData("application/filemangl-nodes", Ue), ce.dataTransfer.setData("text/plain", Ue);
                    },
                    onDragOver: (ce) => {
                      C.type === "folder" && N.enableDragAndDrop && (ce.preventDefault(), ce.dataTransfer.dropEffect = "move", ee(C.id));
                    },
                    onDragLeave: () => ee(null),
                    onDrop: (ce) => {
                      var Ge;
                      if (ee(null), C.type === "folder" && N.enableDragAndDrop) {
                        if (ce.preventDefault(), ce.stopPropagation(), (Ge = ce.dataTransfer) != null && Ge.files && ce.dataTransfer.files.length > 0 && O) {
                          O(ce.dataTransfer.files, C.id);
                          return;
                        }
                        const Ue = ce.dataTransfer.getData("application/filemangl-nodes") || ce.dataTransfer.getData("text/plain");
                        if (Ue)
                          try {
                            x(C.id, JSON.parse(Ue));
                          } catch {
                          }
                      }
                    },
                    onClick: (ce) => {
                      var Ge, Ue;
                      if (ce.stopPropagation(), _ && c.size === 1 && typeof window < "u" && ((Ue = (Ge = window.matchMedia) == null ? void 0 : Ge.call(window, "(pointer: coarse)")) != null && Ue.matches)) {
                        w(C);
                        return;
                      }
                      z(C.id, ce.ctrlKey || ce.metaKey, ce.shiftKey);
                    },
                    onDoubleClick: (ce) => {
                      ce.stopPropagation(), w(C);
                    },
                    onContextMenu: (ce) => {
                      ce.preventDefault(), ce.stopPropagation(), R(ce, C);
                    },
                    className: `transition cursor-default ${_ ? U ? "bg-blue-500/15 text-slate-900" : "bg-white/[0.12] text-white" : J === C.id ? "bg-emerald-500/25 ring-1 ring-inset ring-emerald-400" : U ? "hover:bg-slate-100" : "hover:bg-white/[0.05]"} ${_e ? "opacity-25 saturate-[0.3] italic" : ""}`,
                    children: [
                      /* @__PURE__ */ e("td", { className: "py-1 px-4", children: /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
                        /* @__PURE__ */ e("div", { "data-drag-handle": "true", className: "shrink-0", children: Tt(C, "w-5 h-5", d) }),
                        /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: K(C) }),
                        C.starred && /* @__PURE__ */ e(Ya, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" }),
                        C.shareLink && /* @__PURE__ */ e(ua, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0" }),
                        !Ke.allowed.read && /* @__PURE__ */ e("span", { title: "EACCES", className: "inline-flex", children: /* @__PURE__ */ e(Br, { className: "w-3.5 h-3.5 text-rose-500 shrink-0" }) })
                      ] }) }),
                      /* @__PURE__ */ e(
                        "td",
                        {
                          className: `py-1 px-3 text-[11px] whitespace-nowrap ${U ? "text-slate-500" : "text-neutral-400"}`,
                          children: new Date(C.updatedAt).toLocaleString(N.locale, {
                            dateStyle: "short",
                            timeStyle: "short"
                          })
                        }
                      ),
                      /* @__PURE__ */ e(
                        "td",
                        {
                          className: `py-1 px-3 whitespace-nowrap ${U ? "text-slate-500" : "text-neutral-400"}`,
                          children: C.type === "folder" ? X.explorer.fileFolder : `${C.extension.toUpperCase().replace(".", "")} ${X.explorer.fileSuffix}`
                        }
                      ),
                      /* @__PURE__ */ e(
                        "td",
                        {
                          className: `py-1 px-3 text-right whitespace-nowrap ${U ? "text-slate-700" : "text-neutral-300"}`,
                          children: re.formatBytes(lt)
                        }
                      ),
                      /* @__PURE__ */ e(
                        "td",
                        {
                          className: `py-1 px-3 truncate max-w-[140px] ${U ? "text-slate-500" : "text-neutral-400"}`,
                          children: C.security.ownerName.split(" ")[0]
                        }
                      ),
                      N.showPosixBadgesOnItems && /* @__PURE__ */ e("td", { className: "py-1 px-3 whitespace-nowrap", children: /* @__PURE__ */ e(
                        "span",
                        {
                          className: `px-1.5 py-0.5 rounded font-mono text-[11px] border ${U ? "bg-slate-100 border-slate-300 text-slate-700" : "bg-neutral-900 border-neutral-700 text-blue-300"}`,
                          children: Ke.effectiveOctal
                        }
                      ) })
                    ]
                  },
                  C.id
                );
              }),
              ye > 0 && /* @__PURE__ */ e("tr", { style: { height: `${ye}px` }, children: /* @__PURE__ */ e("td", { colSpan: 6 }) })
            ] })
          ] }),
          Q()
        ]
      }
    );
  }
  const V = {
    extra_large_icons: {
      minColWidth: Math.round(156 * ne),
      rowHeight: Math.round(170 * ne),
      iconSize: "w-20 h-20",
      isHorizontal: !1
    },
    large_icons: {
      minColWidth: Math.round(128 * ne),
      rowHeight: Math.round(142 * ne),
      iconSize: "w-14 h-14",
      isHorizontal: !1
    },
    medium_icons: {
      minColWidth: Math.round(114 * ne),
      rowHeight: Math.round(124 * ne),
      iconSize: "w-10 h-10",
      isHorizontal: !1
    },
    small_icons: {
      minColWidth: Math.round(200 * ne),
      rowHeight: Math.round(42 * ne),
      iconSize: "w-5 h-5",
      isHorizontal: !0
    },
    list: {
      minColWidth: Math.round(230 * ne),
      rowHeight: Math.round(38 * ne),
      iconSize: "w-4 h-4",
      isHorizontal: !0
    },
    tiles: {
      minColWidth: Math.round(260 * ne),
      rowHeight: Math.round(72 * ne),
      iconSize: "w-11 h-11",
      isHorizontal: !0
    },
    content: {
      minColWidth: 9999,
      rowHeight: Math.round(68 * ne),
      iconSize: "w-10 h-10",
      isHorizontal: !0
    }
  }, se = V[s] || V.large_icons, Ce = (g) => {
    const ie = c.has(g.id), B = n.mode === "cut" && n.nodeIds.includes(g.id), I = g.type === "folder" ? re.computeFolderSize(g.id, l) : g.size;
    return /* @__PURE__ */ t(
      "div",
      {
        "data-node-id": g.id,
        style: { minHeight: `${se.rowHeight - (se.isHorizontal ? 4 : 8)}px` },
        draggable: N.enableDragAndDrop && m !== g.id,
        onDragStart: ($) => {
          const ye = ie ? Array.from(c) : [g.id];
          ie || z(g.id, !1, !1), $.dataTransfer.effectAllowed = "move";
          const C = JSON.stringify(ye);
          $.dataTransfer.setData("application/filemangl-nodes", C), $.dataTransfer.setData("text/plain", C);
        },
        onDragOver: ($) => {
          g.type === "folder" && N.enableDragAndDrop && ($.preventDefault(), $.dataTransfer.dropEffect = "move", ee(g.id));
        },
        onDragLeave: () => ee(null),
        onDrop: async ($) => {
          var ye;
          if (ee(null), g.type === "folder" && N.enableDragAndDrop) {
            if ($.preventDefault(), $.stopPropagation(), (ye = $.dataTransfer) != null && ye.files && $.dataTransfer.files.length > 0 && O) {
              const _ = await oa($.dataTransfer);
              O(_, g.id);
              return;
            }
            const C = $.dataTransfer.getData("application/filemangl-nodes") || $.dataTransfer.getData("text/plain");
            if (C)
              try {
                x(g.id, JSON.parse(C));
              } catch {
              }
          }
        },
        onClick: ($) => {
          var ye, C;
          if ($.stopPropagation(), ie && c.size === 1 && typeof window < "u" && ((C = (ye = window.matchMedia) == null ? void 0 : ye.call(window, "(pointer: coarse)")) != null && C.matches)) {
            w(g);
            return;
          }
          z(g.id, $.ctrlKey || $.metaKey, $.shiftKey);
        },
        onDoubleClick: ($) => {
          $.stopPropagation(), w(g);
        },
        onContextMenu: ($) => {
          $.preventDefault(), $.stopPropagation(), R($, g);
        },
        className: `group relative rounded-[6px] border-0 transition-all duration-75 overflow-hidden ${se.isHorizontal ? "px-2.5 py-1.5 flex items-center gap-3" : "px-2 py-2 flex flex-col items-center text-center justify-start"} ${J === g.id ? "bg-emerald-500/25 ring-2 ring-inset ring-emerald-400" : ie && !B ? U ? "bg-[#cce8ff]/75" : "bg-white/[0.12]" : U ? "bg-transparent hover:bg-slate-200/60" : "bg-transparent hover:bg-white/[0.06]"} ${B ? "opacity-25 saturate-[0.3] scale-[0.97] outline-1 outline-dashed outline-amber-400/50" : ""}`,
        children: [
          B && /* @__PURE__ */ e(
            "span",
            {
              className: "material-symbols-outlined text-amber-400 absolute top-1 left-1 pointer-events-none",
              style: { fontSize: "13px" },
              children: "content_cut"
            }
          ),
          /* @__PURE__ */ e(
            "div",
            {
              "data-drag-handle": "true",
              className: se.isHorizontal ? "shrink-0" : "mb-1.5 shrink-0",
              children: Tt(g, se.iconSize, d)
            }
          ),
          /* @__PURE__ */ t("div", { className: se.isHorizontal ? "min-w-0 flex-1" : "w-full shrink-0", children: [
            K(g, "text-xs"),
            (s === "tiles" || s === "content") && /* @__PURE__ */ t(
              "div",
              {
                className: `text-[11px] mt-0.5 truncate ${U ? "text-slate-500" : "text-neutral-400"}`,
                children: [
                  g.type === "folder" ? X.explorer.fileFolder : `${g.extension.toUpperCase().replace(".", "")} ${X.explorer.fileSuffix}`,
                  " ",
                  "• ",
                  re.formatBytes(I)
                ]
              }
            )
          ] })
        ]
      },
      g.id
    );
  };
  if (i !== "none" && a.length <= 400) {
    const g = [];
    if (i === "date") {
      const B = [], I = [], $ = [], ye = [], C = Date.now();
      a.forEach((_e, Ke) => {
        const lt = new Date(_e.updatedAt).getTime(), ce = !!_e.isUserUploaded || !!_e.blobUrl || !Number.isNaN(lt) && C - lt < 20 * 3600 * 1e3, Ge = Ke % 10;
        _e.type === "folder" || ce || Ge < 3 ? B.push(_e) : Ge < 5 ? I.push(_e) : Ge < 8 ? $.push(_e) : ye.push(_e);
      }), B.sort((_e, Ke) => _e.type === "folder" && Ke.type !== "folder" ? -1 : _e.type !== "folder" && Ke.type === "folder" ? 1 : _e.isUserUploaded && !Ke.isUserUploaded ? -1 : !_e.isUserUploaded && Ke.isUserUploaded ? 1 : 0);
      const _ = N.locale === "en" ? ["Today", "Yesterday", "Last week", "Earlier this month"] : N.locale === "de" ? ["Heute", "Gestern", "Letzte Woche", "Früher in diesem Monat"] : N.locale === "ru" ? ["Сегодня", "Вчера", "На прошлой неделе", "Ранее в этом месяце"] : ["Bugün", "Dün", "Geçen hafta", "Bu ayın başlarında"];
      B.length && g.push({ id: "g_today", title: _[0], items: B }), I.length && g.push({ id: "g_yesterday", title: _[1], items: I }), $.length && g.push({ id: "g_week", title: _[2], items: $ }), ye.length && g.push({ id: "g_older", title: _[3], items: ye });
    } else {
      const B = a.filter(($) => $.type === "folder"), I = a.filter(($) => $.type !== "folder");
      B.length && g.push({ id: "g_folders", title: X.explorer.filterFolder, items: B }), I.length && g.push({ id: "g_files", title: X.explorer.filterDoc, items: I });
    }
    const ie = s === "content" ? 1 : Math.max(1, Math.floor((P.width - 36) / se.minColWidth));
    return /* @__PURE__ */ t(
      "div",
      {
        ref: M,
        onScroll: (B) => xe(B.currentTarget.scrollTop),
        onMouseDown: H,
        onDragOver: (B) => {
          var I, $;
          ($ = (I = B.dataTransfer) == null ? void 0 : I.types) != null && $.includes("Files") && (B.preventDefault(), B.dataTransfer.dropEffect = "copy");
        },
        onDrop: async (B) => {
          var I;
          if ((I = B.dataTransfer) != null && I.files && B.dataTransfer.files.length > 0 && O) {
            B.preventDefault();
            const $ = await oa(B.dataTransfer);
            O($);
          }
        },
        onContextMenu: (B) => {
          B.target.closest("[data-node-id]") || (B.preventDefault(), R(B, void 0));
        },
        className: "relative w-full h-full overflow-auto select-none px-4 py-3 space-y-5",
        children: [
          g.map((B) => {
            const I = ke.has(B.id);
            return /* @__PURE__ */ t("div", { className: "space-y-2", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => S(($) => {
                    const ye = new Set($);
                    return ye.has(B.id) ? ye.delete(B.id) : ye.add(B.id), ye;
                  }),
                  className: `flex items-center gap-1.5 text-xs font-medium transition ${U ? "text-slate-700 hover:text-slate-950" : "text-neutral-300 hover:text-white"}`,
                  children: [
                    I ? /* @__PURE__ */ e(Ar, { className: "w-3.5 h-3.5 opacity-75" }) : /* @__PURE__ */ e(Ua, { className: "w-3.5 h-3.5 opacity-75" }),
                    /* @__PURE__ */ e("span", { children: B.title })
                  ]
                }
              ),
              !I && /* @__PURE__ */ e(
                "div",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: `repeat(${ie}, minmax(0, 1fr))`,
                    gap: se.isHorizontal ? "4px" : "8px"
                  },
                  children: B.items.map(($) => Ce($))
                }
              )
            ] }, B.id);
          }),
          Q()
        ]
      }
    );
  }
  const we = s === "content" ? 1 : Math.max(1, Math.floor((P.width - 36) / se.minColWidth)), ve = Math.ceil(a.length / we), Ne = Math.max(0, Math.floor(Re / se.rowHeight) - 3), Pe = Math.min(
    ve,
    Math.ceil((Re + P.height) / se.rowHeight) + 4
  ), Be = Ne * we, Oe = Math.min(a.length, Pe * we), qe = a.slice(Be, Oe), Ae = Math.max(P.height - 20, ve * se.rowHeight + 24), le = Ne * se.rowHeight;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: M,
      onScroll: (g) => xe(g.currentTarget.scrollTop),
      onMouseDown: H,
      onDragOver: (g) => {
        var ie, B;
        (B = (ie = g.dataTransfer) == null ? void 0 : ie.types) != null && B.includes("Files") && (g.preventDefault(), g.dataTransfer.dropEffect = "copy");
      },
      onDrop: async (g) => {
        var ie;
        if ((ie = g.dataTransfer) != null && ie.files && g.dataTransfer.files.length > 0 && O) {
          g.preventDefault();
          const B = await oa(g.dataTransfer);
          O(B);
        }
      },
      onContextMenu: (g) => {
        g.target.closest("[data-node-id]") || (g.preventDefault(), R(g, void 0));
      },
      className: "relative w-full h-full overflow-auto select-none p-4",
      children: [
        /* @__PURE__ */ e("div", { style: { height: `${Ae}px`, position: "relative" }, children: /* @__PURE__ */ e(
          "div",
          {
            style: {
              transform: `translate3d(0, ${le}px, 0)`,
              display: "grid",
              gridTemplateColumns: `repeat(${we}, minmax(0, 1fr))`,
              gap: se.isHorizontal ? "4px" : "8px"
            },
            children: qe.map((g) => Ce(g))
          }
        ) }),
        Q()
      ]
    }
  );
}, Pn = `
  attribute vec2 a_position;
  attribute vec4 a_color;
  uniform vec2 u_resolution;
  varying vec4 v_color;

  void main() {
    vec2 zeroToOne = a_position / u_resolution;
    vec2 zeroToTwo = zeroToOne * 2.0;
    vec2 clipSpace = zeroToTwo - 1.0;
    gl_Position = vec4(clipSpace * vec2(1.0, -1.0), 0.0, 1.0);
    v_color = a_color;
  }
`, Fn = `
  precision mediump float;
  varying vec4 v_color;
  void main() {
    gl_FragColor = v_color;
  }
`;
function Nr(a, l, s) {
  const d = a.createShader(l);
  return d ? (a.shaderSource(d, s), a.compileShader(d), a.getShaderParameter(d, a.COMPILE_STATUS) ? d : (a.deleteShader(d), null)) : null;
}
function In(a, l, s) {
  const d = Nr(a, a.VERTEX_SHADER, l), i = Nr(a, a.FRAGMENT_SHADER, s);
  if (!d || !i) return null;
  const c = a.createProgram();
  return !c || (a.attachShader(c, d), a.attachShader(c, i), a.linkProgram(c), !a.getProgramParameter(c, a.LINK_STATUS)) ? null : c;
}
const En = ({
  nodes: a,
  allNodes: l,
  selectedIds: s,
  clipboard: d,
  config: i,
  onSelectNode: c,
  onSelectMany: n,
  onOpenNode: m,
  onContextMenuNode: b,
  onDropNodesIntoFolder: v,
  onInjectStressNodes: j,
  onClearStressNodes: N
}) => {
  const { dict: z } = Yt(), D = i.theme === "light", w = $e(null), R = $e(null), [A, T] = F("large_icons"), [u, x] = F(null), [O, X] = F(null), [U, M] = F(60), [J, ee] = F(0), ue = $e(null), [ge, Re] = F(null), [xe, ke] = F({
    width: 1e3,
    height: 600
  });
  je(() => {
    const L = R.current;
    if (!L) return;
    const H = new ResizeObserver((K) => {
      for (const Q of K)
        ke({
          width: Math.max(320, Math.floor(Q.contentRect.width)),
          height: Math.max(300, Math.floor(Q.contentRect.height))
        });
    });
    return H.observe(L), () => H.disconnect();
  }, []);
  const { cardRects: S, groupHeaders: P, totalContentHeight: be } = Fa.useMemo(() => {
    const K = A === "tiles", Q = K ? 256 : 144, ne = K ? 68 : 124, V = 12, se = K ? 10 : 12, Ce = Math.max(280, xe.width - 36), we = Math.max(1, Math.floor((Ce + V) / (Q + V))), ve = K ? Math.min(320, Math.floor((Ce - (we - 1) * V) / we)) : Q, Ne = [], Pe = [];
    if (A === "grouped") {
      const qe = [
        { cat: "folder", label: z.explorer.filterFolder },
        { cat: "image", label: z.explorer.filterImage },
        { cat: "code", label: z.explorer.filterCode },
        { cat: "document", label: z.explorer.filterDoc },
        { cat: "archive", label: "ZIP / Archive" },
        { cat: "data", label: "JSON / Data" },
        { cat: "video", label: "Video" },
        { cat: "audio", label: "Audio" },
        { cat: "binary", label: "Binary" }
      ];
      let Ae = 16;
      for (const le of qe) {
        const g = a.filter((B) => B.category === le.cat);
        if (g.length === 0) continue;
        Pe.push({
          category: le.cat,
          label: le.label,
          count: g.length,
          y: Ae
        }), Ae += 32, g.forEach((B, I) => {
          const $ = I % we, ye = Math.floor(I / we);
          Ne.push({
            node: B,
            x: 18 + $ * (ve + V),
            y: Ae + ye * (ne + se),
            w: ve,
            h: ne
          });
        });
        const ie = Math.ceil(g.length / we);
        Ae += ie * (ne + se) + 14;
      }
      return {
        cardRects: Ne,
        groupHeaders: Pe,
        totalContentHeight: Math.max(xe.height, Ae + 24)
      };
    }
    a.forEach((qe, Ae) => {
      const le = Ae % we, g = Math.floor(Ae / we);
      Ne.push({
        node: qe,
        x: 18 + le * (ve + V),
        y: 16 + g * (ne + se),
        w: ve,
        h: ne
      });
    });
    const Oe = 32 + Math.ceil(a.length / we) * (ne + se);
    return {
      cardRects: Ne,
      groupHeaders: Pe,
      totalContentHeight: Math.max(xe.height, Oe)
    };
  }, [a, A, xe, z]);
  je(() => {
    const L = (K) => {
      const Q = ue.current, ne = R.current;
      if (!Q || !ne) return;
      const V = Math.hypot(
        K.clientX - Q.startClientX,
        K.clientY - Q.startClientY
      );
      if (!Q.isDragging && V > 4 && (Q.isDragging = !0), !Q.isDragging) return;
      const se = ne.getBoundingClientRect();
      K.clientY > se.bottom - 28 ? ne.scrollTop += 18 : K.clientY < se.top + 28 && (ne.scrollTop -= 18), Q.currentX = Math.max(0, K.clientX - se.left + ne.scrollLeft), Q.currentY = Math.max(0, K.clientY - se.top + ne.scrollTop);
      const Ce = Math.min(Q.startX, Q.currentX), we = Math.max(Q.startX, Q.currentX), ve = Math.min(Q.startY, Q.currentY), Ne = Math.max(Q.startY, Q.currentY), Pe = new Set(Q.additive ? Q.initialSelected : []);
      for (const Oe of S)
        Oe.x + Oe.w >= Ce && Oe.x <= we && Oe.y + Oe.h >= ve && Oe.y <= Ne && Pe.add(Oe.node.id);
      const Be = Array.from(Pe);
      n(Be), Re({
        left: Ce,
        top: ve,
        width: Math.max(2, we - Ce),
        height: Math.max(2, Ne - ve),
        count: Be.length
      });
    }, H = () => {
      const K = ue.current;
      K && (K.isDragging || (K.clickedNodeId ? c(K.clickedNodeId, K.additive, K.shiftKey) : K.additive || n([])), ue.current = null, Re(null));
    };
    return window.addEventListener("mousemove", L), window.addEventListener("mouseup", H), () => {
      window.removeEventListener("mousemove", L), window.removeEventListener("mouseup", H);
    };
  }, [S, n, c]), je(() => {
    const L = w.current;
    if (!L) return;
    const H = L.getContext("webgl2", { antialias: !0 }) || L.getContext("webgl", { antialias: !0 });
    if (!H) return;
    const K = In(H, Pn, Fn);
    if (!K) return;
    const Q = H.getAttribLocation(K, "a_position"), ne = H.getAttribLocation(K, "a_color"), V = H.getUniformLocation(K, "u_resolution"), se = H.createBuffer(), Ce = H.createBuffer();
    let we = 0, ve = 0, Ne = performance.now();
    const Pe = (Be) => {
      ve++, Be - Ne >= 500 && (M(Math.min(120, Math.round(ve * 1e3 / (Be - Ne)))), ve = 0, Ne = Be);
      const Oe = window.devicePixelRatio || 1, qe = Math.floor(xe.width * Oe), Ae = Math.floor(xe.height * Oe);
      (L.width !== qe || L.height !== Ae) && (L.width = qe, L.height = Ae), H.viewport(0, 0, L.width, L.height), D ? H.clearColor(0.973, 0.98, 0.988, 1) : H.clearColor(0.043, 0.063, 0.106, 1), H.clear(H.COLOR_BUFFER_BIT), H.enable(H.BLEND), H.blendFunc(H.SRC_ALPHA, H.ONE_MINUS_SRC_ALPHA), H.useProgram(K), H.uniform2f(V, xe.width, xe.height);
      const le = S.filter(
        (I) => I.y + I.h >= J - 40 && I.y <= J + xe.height + 40
      ), g = [], ie = [], B = (I, $, ye, C, _, _e, Ke, lt) => {
        const ce = I, Ge = $, Ue = I + ye, st = $ + C;
        g.push(ce, Ge, Ue, Ge, ce, st, ce, st, Ue, Ge, Ue, st);
        for (let Lt = 0; Lt < 6; Lt++)
          ie.push(_, _e, Ke, lt);
      };
      for (const I of le) {
        const $ = I.y - J, ye = (d == null ? void 0 : d.mode) === "cut" && d.nodeIds.includes(I.node.id), C = s.has(I.node.id) && !ye, _ = u === I.node.id;
        !C && !_ || (D ? C ? B(I.x, $, I.w, I.h, 0.8, 0.91, 1, 0.85) : _ && B(I.x, $, I.w, I.h, 0.88, 0.91, 0.94, 0.7) : C ? B(I.x, $, I.w, I.h, 1, 1, 1, 0.12) : _ && B(I.x, $, I.w, I.h, 1, 1, 1, 0.06));
      }
      g.length > 0 && (H.bindBuffer(H.ARRAY_BUFFER, se), H.bufferData(H.ARRAY_BUFFER, new Float32Array(g), H.DYNAMIC_DRAW), H.enableVertexAttribArray(Q), H.vertexAttribPointer(Q, 2, H.FLOAT, !1, 0, 0), H.bindBuffer(H.ARRAY_BUFFER, Ce), H.bufferData(H.ARRAY_BUFFER, new Float32Array(ie), H.DYNAMIC_DRAW), H.enableVertexAttribArray(ne), H.vertexAttribPointer(ne, 4, H.FLOAT, !1, 0, 0), H.drawArrays(H.TRIANGLES, 0, g.length / 2)), we = requestAnimationFrame(Pe);
    };
    return we = requestAnimationFrame(Pe), () => cancelAnimationFrame(we);
  }, [S, s, d, u, xe, D, J, A]);
  const q = Fa.useMemo(
    () => S.filter(
      (L) => L.y + L.h >= J - 160 && L.y <= J + xe.height + 160
    ),
    [S, J, xe.height]
  ), y = l.filter((L) => L.isSyntheticStressNode).length, pe = A === "tiles";
  return /* @__PURE__ */ t("div", { className: "flex flex-col w-full h-full overflow-hidden select-none relative", children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: `flex-none px-3.5 py-1.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs z-20 ${D ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-[#0e1525] border-slate-800/90 text-slate-200"}`,
        children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ e(Ha, { className: "w-3.5 h-3.5 text-emerald-500" }),
              /* @__PURE__ */ t("span", { className: "font-mono font-bold text-emerald-500", children: [
                "WebGL2 • ",
                U,
                " FPS"
              ] }),
              /* @__PURE__ */ t("span", { className: "opacity-65 font-mono text-[11px]", children: [
                "(",
                a.length.toLocaleString(i.locale),
                " ",
                z.explorer.itemsUnit,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "h-3.5 w-px bg-slate-700/50" }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => T("large_icons"),
                  className: `px-2.5 py-0.5 rounded flex items-center gap-1.5 transition ${A === "large_icons" ? "bg-blue-600 text-white font-medium" : "opacity-75 hover:opacity-100"}`,
                  children: [
                    /* @__PURE__ */ e(Gl, { className: "w-3.5 h-3.5" }),
                    " ",
                    z.explorer.viewLarge.split(" (")[0]
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => T("tiles"),
                  className: `px-2.5 py-0.5 rounded flex items-center gap-1.5 transition ${A === "tiles" ? "bg-blue-600 text-white font-medium" : "opacity-75 hover:opacity-100"}`,
                  children: [
                    /* @__PURE__ */ e(Ul, { className: "w-3.5 h-3.5" }),
                    " ",
                    z.explorer.viewTiles.split(" (")[0]
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => T("grouped"),
                  className: `px-2.5 py-0.5 rounded flex items-center gap-1.5 transition ${A === "grouped" ? "bg-blue-600 text-white font-medium" : "opacity-75 hover:opacity-100"}`,
                  children: [
                    /* @__PURE__ */ e(Va, { className: "w-3.5 h-3.5" }),
                    " ",
                    z.webgl.cluster
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t(
              "button",
              {
                onClick: () => j(1500),
                className: "px-2.5 py-0.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Vt, { className: "w-3 h-3" }),
                  " ",
                  z.webgl.addNodes
                ]
              }
            ),
            y > 0 && /* @__PURE__ */ t(
              "button",
              {
                onClick: N,
                className: "px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 font-medium",
                children: [
                  z.webgl.clear,
                  " (",
                  y,
                  ")"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ t("div", { className: "relative flex-1 w-full overflow-hidden", children: [
      /* @__PURE__ */ e(
        "canvas",
        {
          ref: w,
          className: "absolute inset-0 w-full h-full block pointer-events-none z-0"
        }
      ),
      /* @__PURE__ */ e(
        "div",
        {
          ref: R,
          onScroll: (L) => ee(L.currentTarget.scrollTop),
          onMouseDown: (L) => {
            if (L.button !== 0) return;
            const H = L.target;
            if (H.closest("button")) return;
            const K = R.current;
            if (!K) return;
            const Q = H.closest("[data-node-id]");
            if (Q ? Q.getAttribute("data-node-id") : null)
              return;
            const V = K.getBoundingClientRect(), se = L.clientX - V.left + K.scrollLeft, Ce = L.clientY - V.top + K.scrollTop;
            ue.current = {
              startX: se,
              startY: Ce,
              currentX: se,
              currentY: Ce,
              startClientX: L.clientX,
              startClientY: L.clientY,
              isDragging: !1,
              additive: L.ctrlKey || L.metaKey,
              initialSelected: new Set(s),
              clickedNodeId: null,
              shiftKey: L.shiftKey
            };
          },
          onContextMenu: (L) => {
            L.target.closest("[data-node-id]") || (L.preventDefault(), b(L, void 0));
          },
          className: "relative z-10 w-full h-full overflow-y-auto overflow-x-hidden",
          children: /* @__PURE__ */ t("div", { style: { height: `${be}px`, position: "relative" }, children: [
            P.map((L) => /* @__PURE__ */ t(
              "div",
              {
                style: {
                  transform: `translate3d(18px, ${L.y}px, 0)`,
                  right: "18px"
                },
                className: "absolute top-0 left-0 flex items-center gap-2 pb-1",
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: `text-xs font-bold ${D ? "text-slate-700" : "text-slate-200"}`,
                      children: L.label
                    }
                  ),
                  /* @__PURE__ */ t("span", { className: "text-[11px] font-mono text-blue-400", children: [
                    "(",
                    L.count,
                    ")"
                  ] })
                ]
              },
              L.category
            )),
            q.map((L) => {
              const H = s.has(L.node.id), K = (d == null ? void 0 : d.mode) === "cut" && d.nodeIds.includes(L.node.id), Q = L.node.type === "folder" ? re.computeFolderSize(L.node.id, l) : L.node.size, ne = O === L.node.id;
              return /* @__PURE__ */ t(
                "div",
                {
                  "data-node-id": L.node.id,
                  draggable: i.enableDragAndDrop,
                  onMouseEnter: () => x(L.node.id),
                  onMouseLeave: () => x((V) => V === L.node.id ? null : V),
                  onClick: (V) => {
                    V.stopPropagation(), c(L.node.id, V.ctrlKey || V.metaKey, V.shiftKey);
                  },
                  onDoubleClick: (V) => {
                    V.stopPropagation(), m(L.node);
                  },
                  onContextMenu: (V) => {
                    V.preventDefault(), V.stopPropagation(), b(V, L.node);
                  },
                  onDragStart: (V) => {
                    if (!i.enableDragAndDrop) return;
                    const se = H ? Array.from(s) : [L.node.id];
                    H || c(L.node.id, !1, !1), V.dataTransfer.effectAllowed = "move", V.dataTransfer.setData(
                      "application/filemangl-nodes",
                      JSON.stringify(se)
                    ), V.dataTransfer.setData("text/plain", JSON.stringify(se));
                  },
                  onDragOver: (V) => {
                    !i.enableDragAndDrop || L.node.type !== "folder" || (V.preventDefault(), V.dataTransfer.dropEffect = "move", X(L.node.id));
                  },
                  onDragLeave: () => {
                    O === L.node.id && X(null);
                  },
                  onDrop: (V) => {
                    if (!(!i.enableDragAndDrop || L.node.type !== "folder")) {
                      V.preventDefault(), V.stopPropagation(), X(null);
                      try {
                        const se = V.dataTransfer.getData("application/filemangl-nodes") || V.dataTransfer.getData("text/plain");
                        if (!se) return;
                        const Ce = JSON.parse(se);
                        Array.isArray(Ce) && Ce.length > 0 && v && v(L.node.id, Ce);
                      } catch {
                      }
                    }
                  },
                  style: {
                    transform: `translate3d(${Math.round(L.x)}px, ${Math.round(L.y)}px, 0)`,
                    width: `${Math.round(L.w)}px`,
                    height: `${Math.round(L.h)}px`
                  },
                  className: `absolute top-0 left-0 rounded-xl overflow-hidden cursor-default transition-opacity ${pe ? "px-3 py-2 flex items-center gap-3 text-left" : "px-2.5 py-2.5 flex flex-col items-center justify-center text-center"} ${ne ? "ring-2 ring-emerald-400 bg-emerald-500/20" : ""} ${K ? "opacity-25 saturate-[0.3] outline-1 outline-dashed outline-amber-400/50" : ""}`,
                  children: [
                    K && /* @__PURE__ */ e("div", { className: "absolute top-1 left-1.5 pointer-events-none", children: /* @__PURE__ */ e(
                      "span",
                      {
                        className: "material-symbols-outlined text-amber-400",
                        style: { fontSize: "13px" },
                        children: "content_cut"
                      }
                    ) }),
                    (L.node.starred || L.node.shareLink) && /* @__PURE__ */ t("div", { className: "absolute top-1.5 right-1.5 flex items-center gap-0.5 pointer-events-none", children: [
                      L.node.starred && /* @__PURE__ */ e(Ya, { className: "w-3 h-3 text-amber-400 fill-amber-400" }),
                      L.node.shareLink && /* @__PURE__ */ e(ua, { className: "w-3 h-3 text-emerald-400" })
                    ] }),
                    /* @__PURE__ */ e("div", { className: pe ? "shrink-0" : "mb-1.5 shrink-0", children: Tt(
                      L.node,
                      pe ? "w-10 h-10" : "w-11 h-11"
                    ) }),
                    /* @__PURE__ */ t("div", { className: pe ? "min-w-0 flex-1" : "w-full overflow-hidden", children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          title: L.node.name,
                          className: `w-full block text-xs font-medium leading-snug line-clamp-2 break-words [overflow-wrap:anywhere] ${H ? D ? "text-blue-700 font-semibold" : "text-white font-semibold" : D ? "text-slate-800" : "text-slate-100"}`,
                          children: L.node.name
                        }
                      ),
                      /* @__PURE__ */ e(
                        "div",
                        {
                          className: `text-[10px] mt-0.5 truncate ${D ? "text-slate-500" : "text-slate-400"}`,
                          children: pe ? `${L.node.type === "folder" ? z.explorer.fileFolder : `${L.node.extension.toUpperCase().replace(".", "")} ${z.explorer.fileSuffix}`} • ${re.formatBytes(Q)}` : re.formatBytes(Q)
                        }
                      )
                    ] })
                  ]
                },
                L.node.id
              );
            }),
            ge && /* @__PURE__ */ e(
              "div",
              {
                style: {
                  left: ge.left,
                  top: ge.top,
                  width: ge.width,
                  height: ge.height
                },
                className: "absolute border-2 border-blue-500 bg-blue-500/20 pointer-events-none rounded-md z-30 shadow-lg",
                children: ge.count > 0 && /* @__PURE__ */ t(
                  "span",
                  {
                    style: { color: "#ffffff" },
                    className: "absolute -top-6 left-0 px-2 py-0.5 rounded bg-blue-600 text-[10px] font-mono font-bold shadow whitespace-nowrap",
                    children: [
                      ge.count,
                      " ",
                      z.explorer.selectedBadge
                    ]
                  }
                )
              }
            )
          ] })
        }
      )
    ] })
  ] });
}, Rn = {
  folder: [0.92, 0.58, 0.12],
  image: [0.88, 0.29, 0.58],
  code: [0.23, 0.51, 0.96],
  document: [0.06, 0.72, 0.51],
  archive: [0.95, 0.45, 0.12],
  video: [0.55, 0.36, 0.96],
  data: [0.04, 0.68, 0.82],
  audio: [0.88, 0.66, 0.05],
  binary: [0.42, 0.48, 0.58]
}, Bn = {
  folder: [0.96, 0.66, 0.18],
  image: [0.93, 0.36, 0.64],
  code: [0.26, 0.56, 0.98],
  document: [0.1, 0.76, 0.56],
  archive: [0.97, 0.52, 0.18],
  video: [0.6, 0.42, 0.97],
  data: [0.08, 0.72, 0.86],
  audio: [0.93, 0.72, 0.12],
  binary: [0.5, 0.56, 0.66]
}, On = `
  attribute vec2 a_position;
  attribute vec2 a_uv;
  attribute vec3 a_color;
  attribute float a_highlight;
  uniform vec2 u_resolution;
  varying vec2 v_uv;
  varying vec3 v_color;
  varying float v_highlight;

  void main() {
    vec2 clip = (a_position / u_resolution) * 2.0 - 1.0;
    gl_Position = vec4(clip * vec2(1.0, -1.0), 0.0, 1.0);
    v_uv = a_uv;
    v_color = a_color;
    v_highlight = a_highlight;
  }
`, $n = `
  precision mediump float;
  varying vec2 v_uv;
  varying vec3 v_color;
  varying float v_highlight;
  uniform float u_time;
  uniform float u_isLight;

  void main() {
    // Rounded rectangle SDF mask for clean modern card blocks
    vec2 p = v_uv - 0.5;
    vec2 b = vec2(0.485, 0.485);
    vec2 d = abs(p) - b;
    float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.012;
    float alpha = 1.0 - smoothstep(-0.008, 0.008, dist);
    if (alpha <= 0.01) discard;

    // Smooth 3D Cushion + Top-Left studio lighting
    vec2 centerDist = v_uv - 0.5;
    float cushion = 1.0 - dot(centerDist, centerDist) * (u_isLight > 0.5 ? 0.55 : 0.85);
    float lightGrad = 1.08 - (v_uv.x * 0.18 + v_uv.y * 0.24);

    vec3 baseCol = v_color * cushion * lightGrad;
    if (u_isLight > 0.5) {
      // Soften saturation slightly in light mode for modern clean look
      baseCol = mix(baseCol, vec3(1.0), 0.08);
    }

    // Subtle inner border
    float edgeX = min(v_uv.x, 1.0 - v_uv.x);
    float edgeY = min(v_uv.y, 1.0 - v_uv.y);
    float minEdge = min(edgeX, edgeY);

    if (v_highlight > 1.5) {
      float pulse = 0.5 + 0.5 * sin(u_time * 4.0);
      baseCol = mix(baseCol, vec3(1.0), 0.18 + 0.08 * pulse);
      if (minEdge < 0.02) baseCol = vec3(1.0);
    } else if (v_highlight > 0.5) {
      baseCol *= 1.12;
      if (minEdge < 0.016) baseCol = vec3(1.0);
    } else if (minEdge < 0.008) {
      baseCol *= (u_isLight > 0.5 ? 0.88 : 0.72);
    }

    gl_FragColor = vec4(baseCol, alpha);
  }
`, Gn = ({
  allNodes: a,
  currentFolderId: l,
  selectedIds: s,
  config: d,
  onSelectNode: i,
  onOpenNode: c
}) => {
  const n = d.theme === "light", m = $e(null), b = $e(null), [v, j] = F(null), [N, z] = F("smart_hierarchy"), [D, w] = F({ width: 960, height: 520 });
  je(() => {
    const u = b.current;
    if (!u) return;
    const x = new ResizeObserver((O) => {
      for (const X of O)
        w({
          width: Math.max(320, Math.floor(X.contentRect.width)),
          height: Math.max(260, Math.floor(X.contentRect.height))
        });
    });
    return x.observe(u), () => x.disconnect();
  }, []);
  const R = Ve(() => {
    let u = [];
    if (N === "smart_hierarchy" ? u = a.filter(
      (M) => !M.trashed && M.parentId === l
    ).map((M) => ({
      node: M,
      bytes: M.type === "folder" ? Math.max(512 * 1024, re.computeFolderSize(M.id, a)) : M.size
    })).filter((M) => M.bytes > 0).sort((M, J) => J.bytes - M.bytes).slice(0, 180) : u = a.filter((M) => !M.trashed && M.type !== "folder" && M.size > 0).map((M) => ({ node: M, bytes: M.size })).sort((M, J) => J.bytes - M.bytes).slice(0, 260), u.length === 0) return [];
    const x = [], O = n ? 4 : 3, X = (U, M, J, ee, ue, ge) => {
      if (U.length === 0 || ee <= 6 || ue <= 6) return;
      if (U.length === 1) {
        x.push({
          node: U[0].node,
          bytes: U[0].bytes,
          x: M + O,
          y: J + O,
          w: Math.max(4, ee - O * 2),
          h: Math.max(4, ue - O * 2)
        });
        return;
      }
      const Re = U.reduce((y, pe) => y + pe.bytes, 0);
      let xe = 0, ke = 0;
      for (let y = 0; y < U.length; y++)
        if (xe += U[y].bytes, xe >= Re / 2) {
          ke = Math.max(1, y + 1);
          break;
        }
      ke >= U.length && (ke = U.length - 1);
      const S = U.slice(0, ke), P = U.slice(ke), be = S.reduce((y, pe) => y + pe.bytes, 0), q = Re > 0 ? be / Re : 0.5;
      if (ge) {
        const y = ee * q;
        X(S, M, J, y, ue, !ge), X(P, M + y, J, ee - y, ue, !ge);
      } else {
        const y = ue * q;
        X(S, M, J, ee, y, !ge), X(P, M, J + y, ee, ue - y, !ge);
      }
    };
    return X(u, 12, 12, D.width - 24, D.height - 24, D.width >= D.height), x;
  }, [a, l, N, D.width, D.height, n]);
  je(() => {
    const u = m.current;
    if (!u) return;
    const x = u.getContext("webgl", { antialias: !0, alpha: !1 });
    if (!x) return;
    const O = (y, pe) => {
      const L = x.createShader(y);
      return L ? (x.shaderSource(L, pe), x.compileShader(L), L) : null;
    }, X = O(x.VERTEX_SHADER, On), U = O(x.FRAGMENT_SHADER, $n);
    if (!X || !U) return;
    const M = x.createProgram();
    if (!M) return;
    x.attachShader(M, X), x.attachShader(M, U), x.linkProgram(M), x.useProgram(M);
    const J = x.getAttribLocation(M, "a_position"), ee = x.getAttribLocation(M, "a_uv"), ue = x.getAttribLocation(M, "a_color"), ge = x.getAttribLocation(M, "a_highlight"), Re = x.getUniformLocation(M, "u_resolution"), xe = x.getUniformLocation(M, "u_time"), ke = x.getUniformLocation(M, "u_isLight"), S = x.createBuffer();
    x.bindBuffer(x.ARRAY_BUFFER, S);
    const P = 32;
    x.enableVertexAttribArray(J), x.vertexAttribPointer(J, 2, x.FLOAT, !1, P, 0), x.enableVertexAttribArray(ee), x.vertexAttribPointer(ee, 2, x.FLOAT, !1, P, 8), x.enableVertexAttribArray(ue), x.vertexAttribPointer(ue, 3, x.FLOAT, !1, P, 16), x.enableVertexAttribArray(ge), x.vertexAttribPointer(ge, 1, x.FLOAT, !1, P, 28), x.enable(x.BLEND), x.blendFunc(x.SRC_ALPHA, x.ONE_MINUS_SRC_ALPHA);
    let be = 0;
    const q = (y) => {
      const pe = window.devicePixelRatio || 1, L = Math.floor(D.width * pe), H = Math.floor(D.height * pe);
      if ((u.width !== L || u.height !== H) && (u.width = L, u.height = H), x.viewport(0, 0, u.width, u.height), n ? x.clearColor(0.945, 0.961, 0.976, 1) : x.clearColor(0.04, 0.06, 0.095, 1), x.clear(x.COLOR_BUFFER_BIT), x.uniform2f(Re, D.width, D.height), x.uniform1f(xe, y * 1e-3), x.uniform1f(ke, n ? 1 : 0), R.length > 0) {
        const K = n ? Bn : Rn, Q = new Float32Array(R.length * 6 * 8);
        let ne = 0;
        for (const V of R) {
          const se = K[V.node.category] || [0.4, 0.5, 0.6];
          let Ce = 0;
          s.has(V.node.id) ? Ce = 2 : (v == null ? void 0 : v.node.id) === V.node.id && (Ce = 1);
          const we = V.x, ve = V.y, Ne = V.x + V.w, Pe = V.y + V.h, Be = (Oe, qe, Ae, le) => {
            Q[ne++] = Oe, Q[ne++] = qe, Q[ne++] = Ae, Q[ne++] = le, Q[ne++] = se[0], Q[ne++] = se[1], Q[ne++] = se[2], Q[ne++] = Ce;
          };
          Be(we, ve, 0, 0), Be(Ne, ve, 1, 0), Be(we, Pe, 0, 1), Be(we, Pe, 0, 1), Be(Ne, ve, 1, 0), Be(Ne, Pe, 1, 1);
        }
        x.bufferData(x.ARRAY_BUFFER, Q, x.DYNAMIC_DRAW), x.drawArrays(x.TRIANGLES, 0, R.length * 6);
      }
      be = requestAnimationFrame(q);
    };
    return be = requestAnimationFrame(q), () => {
      cancelAnimationFrame(be), x.deleteBuffer(S), x.deleteProgram(M);
    };
  }, [R, v, s, D, n]);
  const A = re.computeTotalVolumeUsed(a), T = re.getCategoryBreakdown(a, d.totalDiskQuotaBytes);
  return /* @__PURE__ */ t(
    "div",
    {
      className: `flex flex-col h-full select-none ${n ? "bg-slate-100 text-slate-800" : "bg-[#090d16] text-slate-100"}`,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: `px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-3 ${n ? "bg-white border-slate-200 text-slate-800" : "bg-slate-900/90 border-slate-800 text-slate-100"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ e(
                  "div",
                  {
                    className: `p-2 rounded-lg border ${n ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-blue-500/15 border-blue-500/30 text-blue-400"}`,
                    children: /* @__PURE__ */ e(Wa, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ t("h3", { className: "text-xs font-bold", children: [
                      "WebGL 3D Cushion Disk Treemap (",
                      d.volumeName,
                      ")"
                    ] }),
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: `px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full border ${n ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"}`,
                        children: "GLSL Shader Aktif"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ t("p", { className: `text-[11px] ${n ? "text-slate-500" : "text-slate-400"}`, children: [
                    "Toplam Kullanım:",
                    " ",
                    /* @__PURE__ */ t("strong", { className: n ? "text-slate-800" : "text-slate-200", children: [
                      re.formatBytes(A),
                      " /",
                      " ",
                      re.formatBytes(d.totalDiskQuotaBytes)
                    ] }),
                    " ",
                    "(",
                    (A / Math.max(1, d.totalDiskQuotaBytes) * 100).toFixed(1),
                    "% Dolu •",
                    " ",
                    a.length.toLocaleString("tr-TR"),
                    " Düğüm)"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-3", children: [
                /* @__PURE__ */ t(
                  "div",
                  {
                    className: `flex items-center p-0.5 rounded-lg border text-[11px] ${n ? "bg-slate-100 border-slate-200" : "bg-slate-950 border-slate-800"}`,
                    children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => z("smart_hierarchy"),
                          className: `px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition ${N === "smart_hierarchy" ? "bg-blue-600 text-white shadow-sm" : n ? "text-slate-600 hover:text-slate-900" : "text-slate-400 hover:text-white"}`,
                          title: "Aktif dizindeki klasör ve dosyaları hiyerarşik boyuta göre göster",
                          children: [
                            /* @__PURE__ */ e(Bl, { className: "w-3 h-3" }),
                            " Bu Dizin Hiyerarşisi"
                          ]
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => z("all_files"),
                          className: `px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition ${N === "all_files" ? "bg-blue-600 text-white shadow-sm" : n ? "text-slate-600 hover:text-slate-900" : "text-slate-400 hover:text-white"}`,
                          title: "Diskteki en büyük bireysel dosyaları göster",
                          children: [
                            /* @__PURE__ */ e(Va, { className: "w-3 h-3" }),
                            " En Büyük Dosyalar"
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e("div", { className: "hidden xl:flex flex-wrap items-center gap-2.5 text-[11px]", children: T.slice(0, 5).map((u) => /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: "w-2.5 h-2.5 rounded-sm inline-block shadow-sm",
                      style: { backgroundColor: u.color }
                    }
                  ),
                  /* @__PURE__ */ e("span", { className: "font-medium", children: u.label.split(" ")[0] }),
                  /* @__PURE__ */ t("span", { className: "font-mono opacity-60", children: [
                    "(",
                    re.formatBytes(u.bytes),
                    ")"
                  ] })
                ] }, u.category)) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            ref: b,
            onMouseMove: (u) => {
              var M;
              const x = (M = b.current) == null ? void 0 : M.getBoundingClientRect();
              if (!x) return;
              const O = u.clientX - x.left, X = u.clientY - x.top, U = R.find(
                (J) => O >= J.x && O <= J.x + J.w && X >= J.y && X <= J.y + J.h
              );
              j(U || null);
            },
            onMouseLeave: () => j(null),
            onClick: () => {
              v && i(v.node.id, !1, !1);
            },
            onDoubleClick: () => {
              v && c(v.node);
            },
            className: "relative flex-1 overflow-hidden cursor-pointer",
            children: [
              /* @__PURE__ */ e("canvas", { ref: m, className: "absolute inset-0 w-full h-full block" }),
              /* @__PURE__ */ e("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: R.slice(0, 100).map((u) => u.w < 72 || u.h < 40 ? null : /* @__PURE__ */ t(
                "div",
                {
                  style: {
                    left: Math.round(u.x),
                    top: Math.round(u.y),
                    width: Math.round(u.w),
                    height: Math.round(u.h)
                  },
                  className: "absolute p-2.5 flex flex-col justify-between overflow-hidden",
                  children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-1", children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          style: { color: "#ffffff" },
                          className: "text-[11px] font-semibold truncate px-1.5 py-0.5 rounded bg-black/30 backdrop-blur-[2px] shadow-sm",
                          children: u.node.type === "folder" ? `📁 ${u.node.name}` : u.node.name
                        }
                      ),
                      u.node.security.locked && /* @__PURE__ */ e("span", { className: "p-1 rounded-full bg-black/35", children: /* @__PURE__ */ e(xt, { className: "w-3 h-3 text-white shrink-0" }) })
                    ] }),
                    u.h >= 58 && /* @__PURE__ */ e("div", { className: "flex items-center justify-start", children: /* @__PURE__ */ e(
                      "span",
                      {
                        style: { color: "#ffffff" },
                        className: "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-black/30",
                        children: re.formatBytes(u.bytes)
                      }
                    ) })
                  ]
                },
                u.node.id
              )) }),
              v && /* @__PURE__ */ t(
                "div",
                {
                  className: `absolute bottom-4 right-4 z-30 backdrop-blur-md border rounded-xl p-3.5 shadow-2xl w-80 pointer-events-none ${n ? "bg-white/95 border-slate-200 text-slate-800" : "bg-slate-900/95 border-slate-700 text-slate-100"}`,
                  children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2 mb-2", children: [
                      /* @__PURE__ */ e("span", { className: "text-xs font-bold truncate", children: v.node.name }),
                      /* @__PURE__ */ e(
                        "span",
                        {
                          className: `text-[11px] font-mono font-semibold px-2 py-0.5 rounded shrink-0 ${n ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-blue-500/20 text-blue-300"}`,
                          children: re.formatBytes(v.bytes)
                        }
                      )
                    ] }),
                    /* @__PURE__ */ t("div", { className: "space-y-1 text-[11px] font-mono", children: [
                      /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ e("span", { className: "opacity-65", children: "Tür:" }),
                        /* @__PURE__ */ e("span", { className: "font-semibold", children: v.node.type === "folder" ? "Klasör (Çift Tıkla Aç)" : `${v.node.extension.toUpperCase()} Dosyası` })
                      ] }),
                      /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ e("span", { className: "opacity-65", children: "Sahip (Owner):" }),
                        /* @__PURE__ */ e("span", { children: v.node.security.ownerName })
                      ] }),
                      /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ e("span", { className: "opacity-65", children: "POSIX / İzin:" }),
                        /* @__PURE__ */ t("span", { className: n ? "text-emerald-700 font-semibold" : "text-emerald-400", children: [
                          v.node.security.posix.octal,
                          " (",
                          v.node.security.posix.symbolic,
                          ")"
                        ] })
                      ] }),
                      /* @__PURE__ */ t("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ e("span", { className: "opacity-65", children: "Disk Payı:" }),
                        /* @__PURE__ */ t("span", { children: [
                          (v.bytes / Math.max(1, d.totalDiskQuotaBytes) * 100).toFixed(2),
                          "%"
                        ] })
                      ] })
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}, Un = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`, jn = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform float u_exposure;
  uniform float u_contrast;
  uniform float u_saturation;
  uniform float u_aberration;
  uniform float u_vignette;
  uniform int u_pattern;
  uniform int u_edgeDetect;
  uniform int u_hasTexture;
  uniform sampler2D u_tex;
  uniform vec3 u_c1;
  uniform vec3 u_c2;
  uniform vec3 u_c3;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec3 proceduralScene(vec2 uv) {
    float t = u_time * 0.25;
    if (u_pattern == 1) {
      vec2 g = abs(fract(uv * 16.0 - vec2(0.0, t)) - 0.5) / 0.04;
      float line = 1.0 - min(min(g.x, g.y), 1.0);
      vec3 bg = mix(u_c3, u_c2 * 0.5, uv.y);
      return bg + line * u_c1 * 1.4;
    }
    if (u_pattern == 2) {
      float n1 = noise(uv * 4.5 + vec2(t, -t * 0.6));
      float n2 = noise(uv * 9.0 - vec2(t * 0.8, t));
      float ribbon = smoothstep(0.35, 0.75, sin(uv.x * 8.0 + n1 * 4.0) * 0.5 + 0.5);
      return mix(u_c1 * 0.3, mix(u_c2, u_c3, n2), ribbon);
    }
    if (u_pattern == 3) {
      float d = length(uv - 0.5);
      float angle = atan(uv.y - 0.5, uv.x - 0.5);
      float wave = sin(d * 24.0 - t * 4.0 + angle * 3.0) * 0.5 + 0.5;
      return mix(u_c1, mix(u_c2, u_c3, wave), d * 1.3);
    }
    float n = 0.0;
    vec2 p = uv * 3.5;
    float amp = 0.55;
    for (int i = 0; i < 4; i++) {
      n += noise(p + t * 0.3) * amp;
      p *= 2.05;
      amp *= 0.5;
    }
    vec3 col = mix(u_c1, u_c2, smoothstep(0.2, 0.8, n));
    col = mix(col, u_c3, smoothstep(0.55, 0.95, n * uv.y));
    return col;
  }

  vec3 sampleSource(vec2 uv) {
    if (u_hasTexture == 1) {
      return texture2D(u_tex, clamp(uv, 0.0, 1.0)).rgb;
    }
    return proceduralScene(uv);
  }

  void main() {
    vec2 shift = vec2(u_aberration * 0.015, 0.0);
    float r = sampleSource(v_uv + shift).r;
    float g = sampleSource(v_uv).g;
    float b = sampleSource(v_uv - shift).b;
    vec3 col = vec3(r, g, b);

    if (u_edgeDetect == 1) {
      vec3 dx = sampleSource(v_uv + vec2(0.0035, 0.0)) - sampleSource(v_uv - vec2(0.0035, 0.0));
      vec3 dy = sampleSource(v_uv + vec2(0.0, 0.0035)) - sampleSource(v_uv - vec2(0.0, 0.0035));
      col = sqrt(dx * dx + dy * dy) * 4.5;
    }

    // Exposure
    col *= pow(2.0, u_exposure);

    // Contrast
    col = (col - 0.5) * u_contrast + 0.5;

    // Saturation
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(luma), col, u_saturation);

    // Vignette
    float dist = length(v_uv - 0.5);
    if (u_vignette > 0.01) {
      col *= smoothstep(0.9, 0.9 - u_vignette * 0.55, dist * u_vignette);
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;
function Aa(a) {
  const l = a.replace("#", ""), s = parseInt(l, 16) || 3900150;
  return [(s >> 16 & 255) / 255, (s >> 8 & 255) / 255, (s & 255) / 255];
}
const Kn = ({
  node: a,
  canWrite: l,
  writeDenialReason: s,
  onClose: d,
  onSaveAsNewFile: i
}) => {
  var ge, Re, xe, ke, S, P, be;
  const c = !!(a.blobUrl || a.thumbnailUrl), n = $e(null), [m, b] = F(0), [v, j] = F(c ? 1 : 1.05), [N, z] = F(c ? 1 : 1.15), [D, w] = F(c ? 0 : 0.15), [R, A] = F(c ? 0 : 0.35), [T, u] = F(!1), [x, O] = F(!1), [X, U] = F(!1), M = ((ge = a.imageMeta) == null ? void 0 : ge.pattern) === "cybergrid" ? 1 : ((Re = a.imageMeta) == null ? void 0 : Re.pattern) === "aurora" ? 2 : ((xe = a.imageMeta) == null ? void 0 : xe.pattern) === "prism" ? 3 : 0;
  je(() => {
    var qe;
    const q = n.current;
    if (!q) return;
    const y = q.getContext("webgl", { preserveDrawingBuffer: !0 });
    if (!y) return;
    const pe = (Ae, le) => {
      const g = y.createShader(Ae);
      return g ? (y.shaderSource(g, le), y.compileShader(g), g) : null;
    }, L = pe(y.VERTEX_SHADER, Un), H = pe(y.FRAGMENT_SHADER, jn);
    if (!L || !H) return;
    const K = y.createProgram();
    if (!K) return;
    y.attachShader(K, L), y.attachShader(K, H), y.linkProgram(K), y.useProgram(K);
    const Q = y.createBuffer();
    y.bindBuffer(y.ARRAY_BUFFER, Q), y.bufferData(
      y.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      y.STATIC_DRAW
    );
    const ne = y.getAttribLocation(K, "a_position");
    y.enableVertexAttribArray(ne), y.vertexAttribPointer(ne, 2, y.FLOAT, !1, 0, 0);
    const V = y.createTexture();
    let se = 0;
    const Ce = a.blobUrl || a.thumbnailUrl;
    if (Ce && V && typeof Image < "u") {
      const Ae = new Image();
      Ae.crossOrigin = "anonymous", Ae.onload = () => {
        y.bindTexture(y.TEXTURE_2D, V), y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL, 1), y.texParameteri(y.TEXTURE_2D, y.TEXTURE_WRAP_S, y.CLAMP_TO_EDGE), y.texParameteri(y.TEXTURE_2D, y.TEXTURE_WRAP_T, y.CLAMP_TO_EDGE), y.texParameteri(y.TEXTURE_2D, y.TEXTURE_MIN_FILTER, y.LINEAR), y.texParameteri(y.TEXTURE_2D, y.TEXTURE_MAG_FILTER, y.LINEAR), y.texImage2D(y.TEXTURE_2D, 0, y.RGBA, y.RGBA, y.UNSIGNED_BYTE, Ae), se = 1, U(!0);
      }, Ae.src = Ce;
    }
    const we = ((qe = a.imageMeta) == null ? void 0 : qe.palette) || ["#0ea5e9", "#6366f1", "#ec4899"], ve = Aa(we[0]), Ne = Aa(we[1]), Pe = Aa(we[2]);
    let Be = 0;
    const Oe = (Ae) => {
      y.viewport(0, 0, q.width, q.height), y.useProgram(K), se === 1 && V && (y.activeTexture(y.TEXTURE0), y.bindTexture(y.TEXTURE_2D, V), y.uniform1i(y.getUniformLocation(K, "u_tex"), 0)), y.uniform1i(y.getUniformLocation(K, "u_hasTexture"), se), y.uniform1f(y.getUniformLocation(K, "u_time"), Ae * 1e-3), y.uniform1f(
        y.getUniformLocation(K, "u_exposure"),
        x ? 0 : m
      ), y.uniform1f(
        y.getUniformLocation(K, "u_contrast"),
        x ? 1 : v
      ), y.uniform1f(
        y.getUniformLocation(K, "u_saturation"),
        x ? 1 : N
      ), y.uniform1f(
        y.getUniformLocation(K, "u_aberration"),
        x ? 0 : D
      ), y.uniform1f(
        y.getUniformLocation(K, "u_vignette"),
        x ? 0 : R
      ), y.uniform1i(y.getUniformLocation(K, "u_pattern"), M), y.uniform1i(
        y.getUniformLocation(K, "u_edgeDetect"),
        x ? 0 : T ? 1 : 0
      ), y.uniform3f(y.getUniformLocation(K, "u_c1"), ve[0], ve[1], ve[2]), y.uniform3f(y.getUniformLocation(K, "u_c2"), Ne[0], Ne[1], Ne[2]), y.uniform3f(y.getUniformLocation(K, "u_c3"), Pe[0], Pe[1], Pe[2]), y.drawArrays(y.TRIANGLES, 0, 6), Be = requestAnimationFrame(Oe);
    };
    return Be = requestAnimationFrame(Oe), () => {
      cancelAnimationFrame(Be), V && y.deleteTexture(V), y.deleteBuffer(Q), y.deleteProgram(K);
    };
  }, [
    m,
    v,
    N,
    D,
    R,
    T,
    x,
    M,
    a
  ]);
  const J = () => {
    b(0), j(c ? 1 : 1.05), z(c ? 1 : 1.15), w(c ? 0 : 0.15), A(c ? 0 : 0.35), u(!1);
  }, ee = () => {
    const q = n.current;
    if (!q) return { byteSize: Math.round(a.size * 0.85) };
    try {
      const y = q.toDataURL("image/png");
      if (y && y.startsWith("data:image/")) {
        const pe = y.indexOf(","), L = Math.round(pe !== -1 ? (y.length - pe - 1) * 3 / 4 : a.size * 0.85);
        return { dataUrl: y, byteSize: Math.max(1024, L) };
      }
    } catch {
    }
    return {
      dataUrl: a.thumbnailUrl || a.blobUrl,
      byteSize: Math.round(a.size * 0.85)
    };
  }, ue = () => {
    const { dataUrl: q } = ee(), y = q || a.blobUrl || a.thumbnailUrl;
    if (!y) return;
    const pe = document.createElement("a"), L = a.name.replace(/\.[^/.]+$/, "");
    pe.href = y, pe.download = `${L}_shader_render.png`, pe.click();
  };
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#0e1420] border border-slate-700/80 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-400", children: /* @__PURE__ */ e(Vt, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-white", children: a.name }),
            /* @__PURE__ */ e("span", { className: "px-2 py-0.5 text-[10px] font-mono rounded bg-blue-500/20 text-blue-300 border border-blue-500/30", children: "WebGL GLSL Fragment Pipeline" }),
            c && /* @__PURE__ */ t("span", { className: "px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1", children: [
              /* @__PURE__ */ e($l, { className: "w-3 h-3" }),
              X ? "GPU 2D TEXTURE BOUND" : "YEREL GÖRSEL DOKUSU"
            ] })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-400 font-mono", children: [
            ((ke = a.imageMeta) == null ? void 0 : ke.width) || 3840,
            "×",
            ((S = a.imageMeta) == null ? void 0 : S.height) || 2160,
            "px •",
            " ",
            re.formatBytes(a.size),
            " • Checksum:",
            " ",
            a.checksumSha256.slice(0, 16),
            "..."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        c && /* @__PURE__ */ e(
          "button",
          {
            onMouseDown: () => O(!0),
            onMouseUp: () => O(!1),
            onMouseLeave: () => O(!1),
            className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 font-medium transition",
            title: "Orijinal fotoğrafı görmek için basılı tutun",
            children: x ? "Orijinal Gösteriliyor" : "Orijinal ile Karşılaştır (Basılı Tut)"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: d,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800",
            children: /* @__PURE__ */ e(It, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex-1 grid grid-cols-1 lg:grid-cols-3 overflow-hidden", children: [
      /* @__PURE__ */ t("div", { className: "lg:col-span-2 bg-black relative flex items-center justify-center p-4 min-h-[360px]", children: [
        /* @__PURE__ */ e(
          "canvas",
          {
            ref: n,
            width: (P = a.imageMeta) != null && P.width ? Math.min(1280, a.imageMeta.width) : 860,
            height: (be = a.imageMeta) != null && be.height ? Math.min(720, a.imageMeta.height) : 480,
            className: "w-full h-full max-h-[460px] object-contain rounded-xl border border-slate-800 shadow-2xl"
          }
        ),
        /* @__PURE__ */ t("div", { className: "absolute top-6 left-6 bg-slate-950/85 backdrop-blur border border-slate-800 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs font-mono text-emerald-400", children: [
          /* @__PURE__ */ e(Ha, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ e("span", { children: c ? "GPU Real-Time 2D Texture Sampler (sampler2D u_tex)" : "GPU Real-Time Fragment Shader (highp float)" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-5 bg-slate-900/60 border-l border-slate-800 flex flex-col justify-between overflow-y-auto space-y-5", children: [
        /* @__PURE__ */ t("div", { className: "space-y-4", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ t("h4", { className: "text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5", children: [
              /* @__PURE__ */ e(Or, { className: "w-3.5 h-3.5 text-blue-400" }),
              " GLSL Shader Parametreleri"
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                onClick: J,
                className: "text-xs text-slate-400 hover:text-white flex items-center gap-1",
                children: [
                  /* @__PURE__ */ e(Xl, { className: "w-3 h-3" }),
                  " Sıfırla"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex justify-between text-xs mb-1", children: [
              /* @__PURE__ */ e("span", { className: "text-slate-300", children: "Pozlama (u_exposure)" }),
              /* @__PURE__ */ t("span", { className: "font-mono text-blue-400", children: [
                m.toFixed(2),
                " EV"
              ] })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "range",
                min: "-1.5",
                max: "1.5",
                step: "0.05",
                value: m,
                onChange: (q) => b(parseFloat(q.target.value)),
                className: "w-full accent-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex justify-between text-xs mb-1", children: [
              /* @__PURE__ */ e("span", { className: "text-slate-300", children: "Kontrast (u_contrast)" }),
              /* @__PURE__ */ t("span", { className: "font-mono text-blue-400", children: [
                v.toFixed(2),
                "x"
              ] })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "range",
                min: "0.4",
                max: "2.2",
                step: "0.05",
                value: v,
                onChange: (q) => j(parseFloat(q.target.value)),
                className: "w-full accent-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex justify-between text-xs mb-1", children: [
              /* @__PURE__ */ e("span", { className: "text-slate-300", children: "Doygunluk (u_saturation)" }),
              /* @__PURE__ */ t("span", { className: "font-mono text-blue-400", children: [
                N.toFixed(2),
                "x"
              ] })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "range",
                min: "0.0",
                max: "2.5",
                step: "0.05",
                value: N,
                onChange: (q) => z(parseFloat(q.target.value)),
                className: "w-full accent-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex justify-between text-xs mb-1", children: [
              /* @__PURE__ */ e("span", { className: "text-slate-300", children: "Kromatik Sapma (u_aberration)" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-pink-400", children: D.toFixed(2) })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "range",
                min: "0.0",
                max: "2.0",
                step: "0.05",
                value: D,
                onChange: (q) => w(parseFloat(q.target.value)),
                className: "w-full accent-pink-500"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex justify-between text-xs mb-1", children: [
              /* @__PURE__ */ e("span", { className: "text-slate-300", children: "Vignette Lens (u_vignette)" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-blue-400", children: R.toFixed(2) })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "range",
                min: "0.0",
                max: "1.2",
                step: "0.05",
                value: R,
                onChange: (q) => A(parseFloat(q.target.value)),
                className: "w-full accent-blue-500"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "pt-2", children: /* @__PURE__ */ t("label", { className: "flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer bg-slate-800/70 p-2.5 rounded-lg border border-slate-700", children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: T,
                onChange: (q) => u(q.target.checked),
                className: "rounded accent-blue-500"
              }
            ),
            /* @__PURE__ */ e(Ir, { className: "w-4 h-4 text-cyan-400" }),
            /* @__PURE__ */ e("span", { children: "GLSL Sobel Kenar Algılama (Edge-Detect Pass)" })
          ] }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-4 border-t border-slate-800 space-y-2", children: [
          !l && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-300 flex items-start gap-2", children: [
            /* @__PURE__ */ e(Br, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }),
            /* @__PURE__ */ e("span", { children: s || "Bu dizine yazma yetkiniz bulunmuyor." })
          ] }),
          /* @__PURE__ */ t(
            "button",
            {
              disabled: !l,
              onClick: () => {
                const q = a.name.replace(/\.[^/.]+$/, ""), { dataUrl: y, byteSize: pe } = ee();
                i(
                  `${q}_shader_render.png`,
                  `GLSL Render (exp=${m}, con=${v}, sat=${N})`,
                  pe,
                  y
                ), d();
              },
              className: `w-full py-2.5 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition ${l ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25" : "bg-slate-800 text-slate-500 cursor-not-allowed"}`,
              children: [
                /* @__PURE__ */ e(Rr, { className: "w-4 h-4" }),
                "Shader Çıktısını Diske Yeni Dosya Olarak Kaydet"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: ue,
              className: "w-full py-2 px-4 rounded-xl font-medium text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 flex items-center justify-center gap-2 transition",
              children: [
                /* @__PURE__ */ e(Fr, { className: "w-3.5 h-3.5 text-cyan-400" }),
                "İşlenmiş Görseli Bilgisayara İndir (.PNG)"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] }) });
}, Hn = {
  read: "Okuma (Read)",
  write: "Yazma (Write)",
  delete: "Silme (Delete)",
  rename: "Ad Değiştir (Rename)",
  upload: "Yükleme (Upload)",
  download: "İndirme (Download)",
  share: "Paylaşım (Share)",
  chmod: "İzin Yönetimi (Chmod)",
  lock: "Kilitleme (Lock)"
}, Wn = ({
  node: a,
  allNodes: l,
  currentUser: s,
  config: d,
  onClose: i,
  onSaveSecurity: c
}) => {
  const [n, m] = F("acl"), [b, v] = F(
    () => JSON.parse(JSON.stringify(a.security))
  ), [j, N] = F(!1), [z, D] = F("role:editor"), [w, R] = F("allow"), [A, T] = F(s.id), x = de.evaluateNodePermissions(
    a,
    s,
    l,
    d
  ).allowed.chmod, O = (S, P, be) => {
    const q = de.syncPosix({
      owner: S === "owner" ? { ...b.posix.owner, [P]: be } : b.posix.owner,
      group: S === "group" ? { ...b.posix.group, [P]: be } : b.posix.group,
      others: S === "others" ? { ...b.posix.others, [P]: be } : b.posix.others
    });
    v((y) => ({ ...y, posix: q }));
  }, X = (S) => {
    const P = de.buildPosixFromOctal(S);
    v((be) => ({ ...be, posix: P }));
  }, U = () => {
    var y;
    const [S, P] = z.split(":"), be = S === "role" ? `Role: ${P.toUpperCase()}` : `User: ${((y = ft.find((pe) => pe.id === P)) == null ? void 0 : y.name) || P}`, q = {
      id: `acl_${Date.now()}`,
      subjectType: S,
      subjectId: P,
      subjectLabel: be,
      effect: w,
      permissions: {
        read: !0,
        write: w === "allow",
        delete: !1,
        rename: w === "allow",
        upload: w === "allow",
        download: !0,
        share: !1,
        chmod: !1,
        lock: !1
      }
    };
    v((pe) => ({
      ...pe,
      acl: [...pe.acl, q]
    }));
  }, M = (S, P) => {
    v((be) => ({
      ...be,
      acl: be.acl.map(
        (q) => q.id === S ? { ...q, permissions: { ...q.permissions, [P]: !q.permissions[P] } } : q
      )
    }));
  }, J = (S) => {
    v((P) => ({
      ...P,
      acl: P.acl.filter((be) => be.id !== S)
    }));
  }, ee = b.quota || {
    maxBytes: null,
    maxFileSizeBytes: null,
    allowedExtensions: [],
    blockedExtensions: []
  }, ue = (S) => {
    v((P) => ({
      ...P,
      quota: {
        ...ee,
        ...S
      }
    }));
  }, ge = { ...a, security: b }, Re = ft.find((S) => S.id === A) || s, xe = de.evaluateNodePermissions(
    ge,
    Re,
    l,
    d
  ), ke = a.type === "folder" ? re.computeFolderSize(a.id, l) : a.size;
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#0f1623] border border-slate-700/90 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]", children: [
    /* @__PURE__ */ t("div", { className: "px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("div", { className: "p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400", children: /* @__PURE__ */ e(Ea, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("h2", { className: "text-base font-bold text-white", children: [
              "Gelişmiş İzin & Kota Yönetimi — ",
              a.name
            ] }),
            /* @__PURE__ */ t("span", { className: "px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800 text-blue-300 border border-slate-700", children: [
              b.posix.octal,
              " (",
              a.type === "folder" ? "d" : "-",
              b.posix.symbolic,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-400", children: [
            "Hibrit NTFS ACL + POSIX İzin Motoru • Sahip: ",
            b.ownerName,
            " (",
            b.groupName,
            ")"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          onClick: i,
          className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800",
          children: /* @__PURE__ */ e(It, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ t("div", { className: "px-6 pt-3 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto", children: [
      /* @__PURE__ */ t(
        "button",
        {
          onClick: () => m("acl"),
          className: `px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 flex items-center gap-2 transition ${n === "acl" ? "border-blue-500 text-blue-400 bg-blue-500/10" : "border-transparent text-slate-400 hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ e(tn, { className: "w-4 h-4" }),
            " 1. ACL Rol & Kullanıcı Matrisi (",
            b.acl.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          onClick: () => m("posix"),
          className: `px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 flex items-center gap-2 transition ${n === "posix" ? "border-blue-500 text-blue-400 bg-blue-500/10" : "border-transparent text-slate-400 hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ e($r, { className: "w-4 h-4" }),
            " 2. POSIX (rwx / Octal) & Sahiplik"
          ]
        }
      ),
      a.type === "folder" && /* @__PURE__ */ t(
        "button",
        {
          onClick: () => m("quota"),
          className: `px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 flex items-center gap-2 transition ${n === "quota" ? "border-blue-500 text-blue-400 bg-blue-500/10" : "border-transparent text-slate-400 hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ e(Wa, { className: "w-4 h-4" }),
            " 3. Klasör Kotası & Uzantı Filtresi"
          ]
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          onClick: () => m("simulator"),
          className: `px-4 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 flex items-center gap-2 transition ${n === "simulator" ? "border-emerald-500 text-emerald-400 bg-emerald-500/10" : "border-transparent text-slate-400 hover:text-slate-200"}`,
          children: [
            /* @__PURE__ */ e(Va, { className: "w-4 h-4" }),
            " Etkin İzin Simülatörü (Canlı Test)"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ t("div", { className: "p-6 overflow-y-auto flex-1 space-y-5", children: [
      /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ t("label", { className: "flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 cursor-pointer", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: b.inheritFromParent,
              disabled: !x,
              onChange: (S) => v((P) => ({ ...P, inheritFromParent: S.target.checked })),
              className: "mt-1 rounded accent-blue-500"
            }
          ),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-white", children: "Üst Klasörden İzinleri Miras Al (ACL Inheritance)" }),
            /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-400 mt-0.5", children: "Aktif olduğunda üst klasörlerdeki Allow/Deny kuralları bu öğeye otomatik aktarılır." })
          ] })
        ] }),
        /* @__PURE__ */ t("label", { className: "flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 cursor-pointer", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: b.locked,
              disabled: !x,
              onChange: (S) => v((P) => ({
                ...P,
                locked: S.target.checked,
                lockedBy: S.target.checked ? s.name : void 0
              })),
              className: "mt-1 rounded accent-rose-500"
            }
          ),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "text-xs font-semibold text-white flex items-center gap-1.5", children: [
              b.locked ? /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5 text-rose-400" }) : /* @__PURE__ */ e(Er, { className: "w-3.5 h-3.5 text-emerald-400" }),
              "Değiştirilemez Kilit (Immutable Write-Lock)"
            ] }),
            /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-400 mt-0.5", children: "Aktif olduğunda dosya/klasör silinemez, yeniden adlandırılamaz ve üzerine yazılamaz." })
          ] })
        ] })
      ] }),
      n === "acl" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ e("span", { className: "text-xs font-medium text-slate-300", children: "Yeni ACL Kuralı:" }),
          /* @__PURE__ */ t(
            "select",
            {
              value: z,
              onChange: (S) => D(S.target.value),
              className: "bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200",
              children: [
                /* @__PURE__ */ t("optgroup", { label: "Roller (RBAC)", children: [
                  /* @__PURE__ */ e("option", { value: "role:admin", children: "Role: Admin" }),
                  /* @__PURE__ */ e("option", { value: "role:developer", children: "Role: Developer" }),
                  /* @__PURE__ */ e("option", { value: "role:editor", children: "Role: Media Editor" }),
                  /* @__PURE__ */ e("option", { value: "role:viewer", children: "Role: Security Auditor (Viewer)" }),
                  /* @__PURE__ */ e("option", { value: "role:guest", children: "Role: External Guest" })
                ] }),
                /* @__PURE__ */ e("optgroup", { label: "Tekil Kullanıcılar", children: ft.map((S) => /* @__PURE__ */ t("option", { value: `user:${S.id}`, children: [
                  "User: ",
                  S.name
                ] }, S.id)) })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "select",
            {
              value: w,
              onChange: (S) => R(S.target.value),
              className: "bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200",
              children: [
                /* @__PURE__ */ e("option", { value: "allow", children: "ALLOW (Yetki Ver)" }),
                /* @__PURE__ */ e("option", { value: "deny", children: "EXPLICIT DENY (Kesin Engelle)" })
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              disabled: !x,
              onClick: U,
              className: "px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-medium flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ e(Yl, { className: "w-3.5 h-3.5" }),
                " Kural Ekle"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "border border-slate-800 rounded-xl overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "bg-slate-900/90 border-b border-slate-800 text-slate-400", children: [
            /* @__PURE__ */ e("th", { className: "py-2.5 px-3", children: "Özelliği / Hedef" }),
            /* @__PURE__ */ e("th", { className: "py-2.5 px-2", children: "Tür" }),
            St.map((S) => /* @__PURE__ */ e("th", { className: "py-2.5 px-2 text-center font-mono text-[11px]", children: S }, S)),
            /* @__PURE__ */ e("th", { className: "py-2.5 px-2 text-right", children: "Sil" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-800/70", children: b.acl.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ t("td", { colSpan: 12, className: "py-6 text-center text-slate-500", children: [
            "Bu düğümde özel ACL kuralı yok. Üst klasör mirası ve POSIX (",
            b.posix.octal,
            ") kuralları geçerlidir."
          ] }) }) : b.acl.map((S) => /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3 font-medium text-slate-200", children: S.subjectLabel }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-2", children: /* @__PURE__ */ e(
              "span",
              {
                className: `px-2 py-0.5 rounded text-[10px] font-mono uppercase ${S.effect === "allow" ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30" : "bg-rose-500/15 text-rose-300 border border-rose-500/30"}`,
                children: S.effect
              }
            ) }),
            St.map((P) => /* @__PURE__ */ e("td", { className: "py-2.5 px-2 text-center", children: /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                disabled: !x,
                checked: !!S.permissions[P],
                onChange: () => M(S.id, P),
                className: S.effect === "allow" ? "accent-emerald-500" : "accent-rose-500"
              }
            ) }, P)),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-2 text-right", children: /* @__PURE__ */ e(
              "button",
              {
                disabled: !x,
                onClick: () => J(S.id),
                className: "p-1 text-slate-500 hover:text-rose-400",
                children: /* @__PURE__ */ e(Gr, { className: "w-3.5 h-3.5" })
              }
            ) })
          ] }, S.id)) })
        ] }) })
      ] }),
      n === "posix" && /* @__PURE__ */ t("div", { className: "space-y-5", children: [
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Dosya/Klasör Sahibi (Owner)" }),
            /* @__PURE__ */ e(
              "select",
              {
                disabled: !x,
                value: b.ownerId,
                onChange: (S) => {
                  const P = ft.find((be) => be.id === S.target.value);
                  P && v((be) => ({
                    ...be,
                    ownerId: P.id,
                    ownerName: P.name,
                    groupName: P.group
                  }));
                },
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white",
                children: ft.map((S) => /* @__PURE__ */ t("option", { value: S.id, children: [
                  S.name,
                  " (",
                  S.group,
                  ")"
                ] }, S.id))
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Octal Kodu (Chmod)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                maxLength: 4,
                disabled: !x,
                value: b.posix.octal,
                onChange: (S) => X(S.target.value),
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-emerald-400"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Sembolik Gösterim" }),
            /* @__PURE__ */ t("div", { className: "w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-blue-300", children: [
              a.type === "folder" ? "d" : "-",
              b.posix.symbolic
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: ["owner", "group", "others"].map((S) => /* @__PURE__ */ t(
          "div",
          {
            className: "p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5",
            children: [
              /* @__PURE__ */ e("div", { className: "text-xs font-semibold uppercase tracking-wider text-slate-300", children: S === "owner" ? "Owner (Sahip)" : S === "group" ? `Group (${b.groupName})` : "Others (Diğer Herkes)" }),
              ["r", "w", "x"].map((P) => /* @__PURE__ */ t("label", { className: "flex items-center gap-2 text-xs text-slate-300", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "checkbox",
                    disabled: !x,
                    checked: b.posix[S][P],
                    onChange: (be) => O(S, P, be.target.checked),
                    className: "accent-blue-500"
                  }
                ),
                /* @__PURE__ */ e("span", { className: "font-mono uppercase text-blue-400", children: P }),
                /* @__PURE__ */ e("span", { children: P === "r" ? "Read (Okuma - 4)" : P === "w" ? "Write (Yazma - 2)" : "Execute / Traverse (1)" })
              ] }, P))
            ]
          },
          S
        )) })
      ] }),
      n === "quota" && a.type === "folder" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-white", children: "Bu Klasörün Mevcut Disk Kullanımı" }),
            /* @__PURE__ */ e("div", { className: "text-xs text-slate-400 mt-0.5", children: "Alt dizinlerdeki tüm dosyaların toplam boyutu hesaplanır." })
          ] }),
          /* @__PURE__ */ t("div", { className: "text-right font-mono", children: [
            /* @__PURE__ */ e("span", { className: "text-sm font-bold text-blue-400", children: re.formatBytes(ke) }),
            ee.maxBytes && /* @__PURE__ */ t("span", { className: "text-xs text-slate-400", children: [
              " ",
              "/ ",
              re.formatBytes(ee.maxBytes)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-300 mb-1", children: "Maksimum Klasör Kotası (MB, boş = Limitsiz/Ana Disk)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                min: 1,
                max: 5e3,
                placeholder: "Örn: 100",
                value: ee.maxBytes ? Math.round(ee.maxBytes / (1024 * 1024)) : "",
                onChange: (S) => {
                  const P = parseInt(S.target.value, 10);
                  ue({ maxBytes: isNaN(P) || P <= 0 ? null : P * 1024 * 1024 });
                },
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-300 mb-1", children: "Maksimum Tekil Dosya Boyutu (MB)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                min: 1,
                max: 2e3,
                placeholder: "Örn: 25",
                value: ee.maxFileSizeBytes ? Math.round(ee.maxFileSizeBytes / (1024 * 1024)) : "",
                onChange: (S) => {
                  const P = parseInt(S.target.value, 10);
                  ue({
                    maxFileSizeBytes: isNaN(P) || P <= 0 ? null : P * 1024 * 1024
                  });
                },
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-300 mb-1", children: "Sadece İzin Verilen Uzantılar (Virgülle, boş = Tümü)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                placeholder: ".pdf, .md, .png",
                value: ee.allowedExtensions.join(", "),
                onChange: (S) => ue({
                  allowedExtensions: S.target.value.split(",").map((P) => P.trim()).filter(Boolean)
                }),
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-emerald-300"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("label", { className: "block text-xs text-slate-300 mb-1", children: "Yasaklı Uzantılar (Blocked Extensions)" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                placeholder: ".exe, .bat, .sh",
                value: ee.blockedExtensions.join(", "),
                onChange: (S) => ue({
                  blockedExtensions: S.target.value.split(",").map((P) => P.trim()).filter(Boolean)
                }),
                className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-rose-300"
              }
            )
          ] })
        ] })
      ] }),
      n === "simulator" && /* @__PURE__ */ t("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800", children: [
          /* @__PURE__ */ e("div", { className: "text-xs text-slate-300", children: "Simüle Edilecek Kullanıcı / Rol Seçin:" }),
          /* @__PURE__ */ e(
            "select",
            {
              value: A,
              onChange: (S) => T(S.target.value),
              className: "bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-medium",
              children: ft.map((S) => /* @__PURE__ */ t("option", { value: S.id, children: [
                S.name,
                " — Role: ",
                S.role.toUpperCase()
              ] }, S.id))
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2.5", children: St.map((S) => {
          const P = xe.allowed[S];
          return /* @__PURE__ */ t(
            "div",
            {
              className: `p-3 rounded-xl border flex items-start gap-2.5 ${P ? "bg-emerald-500/10 border-emerald-500/25" : "bg-rose-500/10 border-rose-500/25"}`,
              children: [
                P ? /* @__PURE__ */ e(Wt, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }) : /* @__PURE__ */ e(ja, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }),
                /* @__PURE__ */ t("div", { children: [
                  /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-white", children: Hn[S] }),
                  /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-300 mt-0.5", children: xe.reasons[S] })
                ] })
              ]
            },
            S
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3", children: [
      a.type === "folder" ? /* @__PURE__ */ t("label", { className: "flex items-center gap-2 text-xs text-slate-300 cursor-pointer", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: j,
            onChange: (S) => N(S.target.checked),
            className: "accent-blue-500"
          }
        ),
        /* @__PURE__ */ e("span", { children: "Alt klasör ve dosyalara da递归 (Recursive) olarak uygula" })
      ] }) : /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            onClick: i,
            className: "px-4 py-2 rounded-xl border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-800",
            children: "İptal"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            disabled: !x,
            onClick: () => {
              c(a.id, b, j), i();
            },
            className: "px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-xs font-semibold text-white shadow-lg shadow-blue-600/25",
            children: "İzin ve Kota Politikalarını Uygula"
          }
        )
      ] })
    ] })
  ] }) });
}, Ta = /* @__PURE__ */ new Set([
  "import",
  "export",
  "from",
  "const",
  "let",
  "var",
  "function",
  "return",
  "async",
  "await",
  "interface",
  "type",
  "class",
  "implements",
  "extends",
  "public",
  "private",
  "protected",
  "readonly",
  "static",
  "namespace",
  "use",
  "try",
  "catch",
  "finally",
  "throw",
  "new",
  "switch",
  "case",
  "default",
  "if",
  "else",
  "for",
  "foreach",
  "while",
  "as",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "void",
  "typeof",
  "keyof",
  "uniform",
  "varying",
  "attribute",
  "precision",
  "mediump",
  "highp"
]), Sr = /* @__PURE__ */ new Set([
  "Promise",
  "FileNode",
  "FileCategory",
  "IFileManagerConfig",
  "IFileSystemDriver",
  "IPermissionStrategy",
  "IQuotaPolicy",
  "PermissionEvaluationResult",
  "UserIdentity",
  "ClipboardState",
  "SupportedLocale",
  "FileManGL",
  "PermissionEngine",
  "QuotaEngine",
  "FileManGLConnectorController",
  "FileManGLDiskGovernanceService",
  "FileManGLMountOptions",
  "CustomS3Driver",
  "Request",
  "Response",
  "Route",
  "Storage",
  "RuntimeException",
  "RecursiveIteratorIterator",
  "RecursiveDirectoryIterator",
  "FilesystemIterator",
  "React",
  "Set",
  "Map",
  "Array",
  "Record",
  "Partial",
  "HTMLElement",
  "string",
  "number",
  "boolean",
  "int",
  "float",
  "vec2",
  "vec3",
  "vec4"
]), Vn = /(\/\/.*$|#.*$|\/\*[\s\S]*?\*\/|^\s*\*.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\$[a-zA-Z_]\w*)|(\b0[oOxX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b)|(\b[a-zA-Z_]\w*\b)(?=\s*\()|(\b[a-zA-Z_]\w*\b)(?=\s*:)|(\b[a-zA-Z_]\w*\b)|([{}()[\].,:;?]+)|([=+\-*/<>!&|]+)|(\s+)/gm;
class Cr {
  constructor() {
    Ee(this, "languageIds", [
      "tsx",
      "typescript",
      "php",
      "json",
      "bash",
      "glsl"
    ]);
  }
  tokenizeLine(l) {
    if (!l)
      return [{ type: "plain", value: "" }];
    const s = [];
    let d = 0;
    const i = new RegExp(Vn.source, "gm");
    let c;
    for (; (c = i.exec(l)) !== null; ) {
      c.index > d && s.push({
        type: "plain",
        value: l.slice(d, c.index)
      });
      const [
        n,
        m,
        b,
        v,
        j,
        N,
        z,
        D,
        w,
        R
      ] = c;
      let A = "plain";
      m !== void 0 ? A = "comment" : b !== void 0 ? A = "string" : v !== void 0 ? A = "variable" : j !== void 0 ? A = "number" : N !== void 0 ? Ta.has(N) ? A = "keyword" : Sr.has(N) || /^[A-Z]/.test(N) ? A = "type" : A = "function" : z !== void 0 ? Ta.has(z) ? A = "keyword" : A = "property" : D !== void 0 ? Ta.has(D) ? A = "keyword" : Sr.has(D) || /^[A-Z]/.test(D) ? A = "type" : A = "plain" : w !== void 0 ? A = "punctuation" : R !== void 0 && (A = "operator"), s.push({ type: A, value: n }), d = i.lastIndex;
    }
    return d < l.length && s.push({
      type: "plain",
      value: l.slice(d)
    }), s;
  }
}
const Ht = class Ht {
  static registerStrategy(l) {
    for (const s of l.languageIds)
      this.strategies.set(s, l);
  }
  static tokenizeCode(l, s) {
    const d = this.strategies.get(s) || this.fallbackStrategy;
    return l.split(`
`).map((i) => d.tokenizeLine(i));
  }
  static getTokenClassName(l) {
    switch (l) {
      case "keyword":
        return "text-purple-400 font-semibold";
      case "type":
        return "text-amber-300 font-medium";
      case "string":
        return "text-emerald-300";
      case "comment":
        return "text-slate-500 italic";
      case "number":
        return "text-orange-300";
      case "function":
        return "text-sky-300";
      case "property":
        return "text-cyan-300";
      case "variable":
        return "text-rose-300";
      case "operator":
        return "text-pink-400";
      case "punctuation":
        return "text-slate-400";
      case "decorator":
        return "text-yellow-300";
      default:
        return "text-slate-200";
    }
  }
};
Ee(Ht, "strategies", /* @__PURE__ */ new Map()), Ee(Ht, "fallbackStrategy", new Cr()), (() => {
  const l = new Cr();
  for (const s of l.languageIds)
    Ht.strategies.set(s, l);
})();
let Ft = Ht;
function Yn(a) {
  const l = (a.extension || "").toLowerCase();
  return l === ".php" ? "php" : l === ".json" ? "json" : l === ".glsl" || l === ".frag" || l === ".vert" ? "glsl" : l === ".sh" || l === ".bash" ? "bash" : l === ".tsx" || l === ".jsx" ? "tsx" : "typescript";
}
function Xn(a) {
  const l = a.content || "";
  if (l && !l.startsWith("// High-Speed Demo Node #"))
    return l;
  const s = (a.extension || "").toLowerCase();
  return s === ".php" ? `<?php

namespace App\\Http\\Controllers\\FileManGL;

use Illuminate\\Http\\Request;
use Illuminate\\Http\\JsonResponse;
use App\\Services\\FileManGLDiskGovernanceService;

/**
 * ${a.name} — SOLID Disk & ACL Governance Controller
 * POSIX Mode: ${a.security.posix.octal} (${a.security.posix.symbolic})
 */
class ${a.name.replace(/\.[^/.]+$/, "")}
{
    public function __construct(
        private readonly FileManGLDiskGovernanceService $diskGovernance
    ) {}

    public function handle(Request $request): JsonResponse
    {
        $cmd = $request->input('cmd', 'open');
        $safePath = $this->diskGovernance->resolveSafePath($request->input('path', '/'));

        return response()->json([
            'status' => 'ok',
            'nodeId' => '${a.id}',
            'command' => $cmd,
            'resolvedPath' => $safePath,
            'octal' => '${a.security.posix.octal}',
        ]);
    }
}
` : s === ".json" ? JSON.stringify(
    {
      nodeId: a.id,
      fileName: a.name,
      engine: "FileManGL v1.0.4 SOLID + WebGL2",
      security: {
        owner: a.security.ownerName,
        group: a.security.groupName,
        posixOctal: a.security.posix.octal,
        posixSymbolic: a.security.posix.symbolic,
        locked: a.security.locked
      },
      checksumSha256: a.checksumSha256
    },
    null,
    2
  ) : `// ${a.name} — FileManGL v1.0.4 SOLID Module
// Owner: ${a.security.ownerName} • POSIX: ${a.security.posix.octal} (${a.security.posix.symbolic})

import { FileNode, IFileManagerConfig, PermissionEngine } from '@filemangl/core';

export interface ModuleMetadata {
  readonly id: string;
  readonly name: string;
  readonly sizeBytes: number;
  readonly verified: boolean;
}

export function inspectNodeSecurity(
  node: FileNode,
  config: IFileManagerConfig
): ModuleMetadata {
  const octal = PermissionEngine.buildPosixFromOctal('${a.security.posix.octal}');
  return {
    id: '${a.id}',
    name: node.name || '${a.name}',
    sizeBytes: ${a.size},
    verified: octal.owner.r && config.strictPermissionEnforcement,
  };
}
`;
}
const qn = ({
  node: a,
  canWrite: l,
  denialReason: s,
  onClose: d,
  onSaveContent: i
}) => {
  const c = Ve(() => Yn(a), [a]), [n, m] = F(
    () => Xn(a)
  ), [b, v] = F(!1), j = $e(null), N = $e(null), z = Ve(
    () => Ft.tokenizeCode(n, c),
    [n, c]
  ), D = (w) => {
    const R = w.currentTarget.scrollTop, A = w.currentTarget.scrollLeft;
    j.current && (j.current.scrollTop = R), N.current && (N.current.scrollTop = R, N.current.scrollLeft = A);
  };
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#090d16] border border-slate-700/90 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col h-[82vh]", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 bg-[#0c1220] border-b border-slate-800 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
        /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-emerald-500/15 border border-cyan-500/30 text-[#2FF58E] shrink-0", children: /* @__PURE__ */ e(Pr, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-white truncate", children: a.name }),
            /* @__PURE__ */ e("span", { className: "px-2 py-0.5 text-[10px] font-mono uppercase rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30", children: c }),
            /* @__PURE__ */ e("span", { className: "px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-300", children: a.security.posix.octal }),
            !l && /* @__PURE__ */ t("span", { className: "px-2 py-0.5 text-[10px] font-mono rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1", children: [
              /* @__PURE__ */ e(xt, { className: "w-3 h-3" }),
              " SALT OKUNUR (Read-Only)"
            ] })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-400 font-mono mt-0.5", children: [
            z.length,
            " satır • ",
            n.length,
            " karakter •",
            " ",
            re.formatBytes(a.size)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ e(
          "button",
          {
            onClick: () => {
              navigator.clipboard.writeText(n), v(!0), setTimeout(() => v(!1), 1800);
            },
            className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 transition",
            children: b ? /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ e(Ga, { className: "w-3.5 h-3.5 text-emerald-400" }),
              /* @__PURE__ */ e("span", { children: "Kopyalandı" })
            ] }) : /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ e(Ka, { className: "w-3.5 h-3.5 text-slate-300" }),
              /* @__PURE__ */ e("span", { children: "Kopyala" })
            ] })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: d,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800",
            children: /* @__PURE__ */ e(It, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    !l && s && /* @__PURE__ */ t("div", { className: "px-5 py-2 bg-rose-950/60 border-b border-rose-800/50 text-xs text-rose-200 flex items-center gap-2", children: [
      /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5 text-rose-400 shrink-0" }),
      /* @__PURE__ */ e("span", { children: s })
    ] }),
    /* @__PURE__ */ t("div", { className: "code-surface-dark flex-1 flex overflow-hidden font-mono text-xs bg-[#060911] relative", children: [
      /* @__PURE__ */ e(
        "div",
        {
          ref: j,
          className: "py-4 px-3.5 bg-[#080c15] text-slate-600 text-right select-none border-r border-slate-800/80 overflow-hidden shrink-0",
          children: z.map((w, R) => /* @__PURE__ */ e("div", { className: "leading-6", children: R + 1 }, R))
        }
      ),
      /* @__PURE__ */ t("div", { className: "relative flex-1 h-full overflow-hidden", children: [
        /* @__PURE__ */ e(
          "pre",
          {
            ref: N,
            "aria-hidden": "true",
            className: "absolute inset-0 m-0 p-4 font-mono text-xs leading-6 whitespace-pre overflow-hidden pointer-events-none select-none",
            children: z.map((w, R) => /* @__PURE__ */ e("div", { className: "leading-6 min-h-[24px]", children: w.map((A, T) => /* @__PURE__ */ e(
              "span",
              {
                "data-token-type": A.type,
                className: Ft.getTokenClassName(
                  A.type
                ),
                children: A.value
              },
              T
            )) }, R))
          }
        ),
        /* @__PURE__ */ e(
          "textarea",
          {
            value: n,
            readOnly: !l,
            onChange: (w) => m(w.target.value),
            onScroll: D,
            spellCheck: !1,
            className: "absolute inset-0 w-full h-full p-4 bg-transparent text-transparent caret-[#2FF58E] selection:bg-cyan-500/30 font-mono text-xs leading-6 focus:outline-none resize-none whitespace-pre overflow-auto"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3 bg-[#0c1220] border-t border-slate-800 flex items-center justify-between", children: [
      /* @__PURE__ */ t("span", { className: "text-[11px] font-mono text-slate-400", children: [
        "UTF-8 • Syntax: ",
        c.toUpperCase(),
        " • SHA-256:",
        " ",
        a.checksumSha256.slice(0, 24),
        "..."
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(
          "button",
          {
            onClick: d,
            className: "px-4 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:bg-slate-800",
            children: "Kapat"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !l,
            onClick: () => {
              i(a.id, n), d();
            },
            className: "px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-xs font-semibold text-white flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ e(Rr, { className: "w-3.5 h-3.5" }),
              " Kaydet (Ctrl+S)"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}, Zn = ({
  nodes: a,
  onClose: l,
  onApplyBatchRename: s
}) => {
  const [d, i] = F(""), [c, n] = F(""), [m, b] = F(""), [v, j] = F(""), [N, z] = F(!0), D = a.map((w, R) => {
    const A = w.type === "folder" ? "" : w.extension;
    let T = A ? w.name.slice(0, -A.length) : w.name;
    m && (T = T.split(m).join(v));
    const u = N ? `_${String(R + 1).padStart(2, "0")}` : "", x = `${d}${T}${c}${u}${A}`;
    return { id: w.id, oldName: w.name, newName: x };
  });
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#0f1623] border border-slate-700 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(Pl, { className: "w-5 h-5 text-blue-400" }),
        /* @__PURE__ */ t("h3", { className: "text-sm font-bold text-white", children: [
          "Toplu Yeniden Adlandırma (Batch Rename — ",
          a.length,
          " Öğe)"
        ] })
      ] }),
      /* @__PURE__ */ e("button", { onClick: l, className: "text-slate-400 hover:text-white", children: /* @__PURE__ */ e(It, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Ön Ek (Prefix)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              placeholder: "örn: prod_",
              value: d,
              onChange: (w) => i(w.target.value),
              className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Son Ek (Suffix)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              placeholder: "örn: _v2",
              value: c,
              onChange: (w) => n(w.target.value),
              className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Metin Bul" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: m,
              onChange: (w) => b(w.target.value),
              className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Şununla Değiştir" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: v,
              onChange: (w) => j(w.target.value),
              className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("label", { className: "flex items-center gap-2 text-xs text-slate-300 cursor-pointer", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: N,
            onChange: (w) => z(w.target.checked),
            className: "accent-blue-500"
          }
        ),
        /* @__PURE__ */ e("span", { children: "Otomatik Sıra Numarası Ekle (_01, _02, ...)" })
      ] }),
      /* @__PURE__ */ e("div", { className: "border border-slate-800 rounded-xl max-h-52 overflow-y-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-xs text-left", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-900 text-slate-400 border-b border-slate-800", children: /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("th", { className: "py-2 px-3", children: "Mevcut Ad" }),
          /* @__PURE__ */ e("th", { className: "py-2 px-3", children: "Yeni Ad (Önizleme)" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-800/60 font-mono", children: D.map((w) => /* @__PURE__ */ t("tr", { children: [
          /* @__PURE__ */ e("td", { className: "py-2 px-3 text-slate-400 truncate max-w-[220px]", children: w.oldName }),
          /* @__PURE__ */ e("td", { className: "py-2 px-3 text-emerald-400 font-semibold truncate max-w-[220px]", children: w.newName })
        ] }, w.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 bg-slate-900 border-t border-slate-800 flex justify-end gap-2", children: [
      /* @__PURE__ */ e(
        "button",
        {
          onClick: l,
          className: "px-4 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300",
          children: "İptal"
        }
      ),
      /* @__PURE__ */ e(
        "button",
        {
          onClick: () => {
            s(D.map((w) => ({ id: w.id, newName: w.newName }))), l();
          },
          className: "px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white",
          children: "Tümünü Yeniden Adlandır"
        }
      )
    ] })
  ] }) });
}, Jn = ({
  node: a,
  onClose: l,
  onSaveShareConfig: s
}) => {
  var w, R, A, T;
  const [d, i] = F(!1), [c, n] = F(
    ((w = a.shareLink) == null ? void 0 : w.passwordProtected) || !1
  ), [m, b] = F(((R = a.shareLink) == null ? void 0 : R.password) || ""), [v, j] = F(
    (A = a.shareLink) != null && A.maxDownloads ? String(a.shareLink.maxDownloads) : "100"
  ), N = ((T = a.shareLink) == null ? void 0 : T.token) || `sh_${a.id.slice(-6)}_${Date.now().toString(36)}`, z = `https://cdn.filemangl.dev/s/${N}`, D = () => {
    var u;
    s(a.id, {
      token: N,
      url: z,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      expiresAt: "2026-12-31T23:59:59Z",
      passwordProtected: c,
      password: c ? m : void 0,
      allowDownload: !0,
      maxDownloads: parseInt(v, 10) || null,
      downloadsCount: ((u = a.shareLink) == null ? void 0 : u.downloadsCount) || 0
    }), l();
  };
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#0f1623] border border-slate-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(ua, { className: "w-5 h-5 text-emerald-400" }),
        /* @__PURE__ */ t("h3", { className: "text-sm font-bold text-white", children: [
          "Paylaşım Bağlantısı — ",
          a.name
        ] })
      ] }),
      /* @__PURE__ */ e("button", { onClick: l, className: "text-slate-400 hover:text-white", children: /* @__PURE__ */ e(It, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Genel Erişim URL'si" }),
        /* @__PURE__ */ t("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              readOnly: !0,
              value: z,
              className: "flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-emerald-400"
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => {
                navigator.clipboard.writeText(z), i(!0), setTimeout(() => i(!1), 1800);
              },
              className: "px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white flex items-center gap-1",
              children: [
                d ? /* @__PURE__ */ e(Ga, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ e(Ka, { className: "w-4 h-4" }),
                d ? "Kopyalandı" : "Kopyala"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("label", { className: "flex items-center gap-2 text-xs text-slate-200 cursor-pointer", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: c,
            onChange: (u) => n(u.target.checked),
            className: "accent-blue-500"
          }
        ),
        /* @__PURE__ */ e("span", { children: "Parola Koruması Zorunlu Olsun (AES-256 Token)" })
      ] }),
      c && /* @__PURE__ */ e(
        "input",
        {
          type: "password",
          placeholder: "Paylaşım parolası girin...",
          value: m,
          onChange: (u) => b(u.target.value),
          className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
        }
      ),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs text-slate-400 mb-1", children: "Maksimum İndirme Limiti" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "number",
            value: v,
            onChange: (u) => j(u.target.value),
            className: "w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 bg-slate-900 border-t border-slate-800 flex justify-between", children: [
      a.shareLink ? /* @__PURE__ */ e(
        "button",
        {
          onClick: () => {
            s(a.id, void 0), l();
          },
          className: "px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs hover:bg-rose-500/25",
          children: "Paylaşımı Kaldır"
        }
      ) : /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ t("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ e(
          "button",
          {
            onClick: l,
            className: "px-4 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300",
            children: "İptal"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: D,
            className: "px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white",
            children: "Bağlantıyı Etkinleştir"
          }
        )
      ] })
    ] })
  ] }) });
}, Qn = ({
  conflicts: a,
  onClose: l,
  onResolve: s
}) => {
  var d;
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#0f1623] border border-amber-500/40 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-4 bg-slate-900 border-b border-slate-800 flex items-center gap-3", children: [
      /* @__PURE__ */ e(Ql, { className: "w-5 h-5 text-amber-400" }),
      /* @__PURE__ */ t("h3", { className: "text-sm font-bold text-white", children: [
        "Hedef Klasörde Dosya Çakışması (",
        a.length,
        " Öğe)"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-5 space-y-3 text-xs text-slate-300", children: [
      /* @__PURE__ */ t("p", { children: [
        "Hedef dizinde aynı isme sahip",
        " ",
        /* @__PURE__ */ t("strong", { className: "text-white", children: [
          '"',
          (d = a[0]) == null ? void 0 : d.sourceNode.name,
          '"'
        ] }),
        " ",
        a.length > 1 ? `ve ${a.length - 1} diğer öğe ` : "",
        "zaten mevcut. Nasıl devam etmek istiyorsunuz?"
      ] }),
      /* @__PURE__ */ t("div", { className: "space-y-2 pt-2", children: [
        /* @__PURE__ */ t(
          "button",
          {
            onClick: () => s("replace"),
            className: "w-full p-3 rounded-xl bg-slate-900 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/50 text-left transition",
            children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: "Hedefteki Dosyaların Üzerine Yaz (Replace)" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400", children: "Mevcut dosyalar yeni kopyalanan sürümlerle değiştirilir." })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: () => s("keep_both"),
            className: "w-full p-3 rounded-xl bg-slate-900 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/50 text-left transition",
            children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: 'Her İki Dosyayı da Tut (Keep Both — "_kopya" Ekle)' }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400", children: "Hiçbir veri silinmez; yeni öğeler otomatik numaralandırılarak yapıştırılır." })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: () => s("skip"),
            className: "w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-left transition",
            children: [
              /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: "Çakışan Dosyaları Atla (Skip)" }),
              /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400", children: "Yalnızca çakışmayan dosyalar aktarılır." })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "px-5 py-3 bg-slate-900 border-t border-slate-800 flex justify-end", children: /* @__PURE__ */ e(
      "button",
      {
        onClick: l,
        className: "px-4 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300",
        children: "İşlemi İptal Et"
      }
    ) })
  ] }) });
}, es = ({ node: a, onClose: l }) => {
  var N, z;
  const s = $e(null), d = $e(null), [i, c] = F(1), [n, m] = F({
    w: ((N = a.imageMeta) == null ? void 0 : N.width) || 1920,
    h: ((z = a.imageMeta) == null ? void 0 : z.height) || 1080
  }), [b, v] = F(a.durationSec || 0);
  je(() => {
    if (a.blobUrl || a.category !== "video") return;
    const D = d.current;
    if (!D) return;
    const w = D.getContext("2d");
    if (!w) return;
    let R = 0, A = 0;
    const T = () => {
      A += 0.025;
      const u = D.width, x = D.height, O = w.createLinearGradient(0, 0, u, x);
      O.addColorStop(0, "#040b18"), O.addColorStop(0.5, "#092247"), O.addColorStop(1, "#051526"), w.fillStyle = O, w.fillRect(0, 0, u, x);
      for (let X = 0; X < 5; X++) {
        w.beginPath(), w.strokeStyle = X % 2 === 0 ? "rgba(47, 245, 142, 0.35)" : "rgba(0, 200, 255, 0.35)", w.lineWidth = 2.5;
        for (let U = 0; U <= u; U += 12) {
          const M = x * 0.5 + Math.sin(U * 0.012 + A * (1.2 + X * 0.3) + X) * (40 + X * 16) + Math.cos(U * 6e-3 - A) * 20;
          U === 0 ? w.moveTo(U, M) : w.lineTo(U, M);
        }
        w.stroke();
      }
      w.fillStyle = "rgba(255,255,255,0.85)", w.font = "bold 15px Inter, sans-serif", w.fillText(`FileManGL 60FPS Stream Preview — ${a.name}`, 24, 38), w.font = "12px JetBrains Mono, monospace", w.fillStyle = "#2FF58E", w.fillText(
        `TIME: ${A.toFixed(2)}s • CODEC: H.264 / WebGL2 • SIZE: ${re.formatBytes(a.size)}`,
        24,
        62
      ), R = requestAnimationFrame(T);
    };
    return R = requestAnimationFrame(T), () => cancelAnimationFrame(R);
  }, [a]);
  const j = (D) => {
    c(D), s.current && (s.current.playbackRate = D);
  };
  return /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4", children: /* @__PURE__ */ t("div", { className: "bg-[#080d18] border border-slate-700/90 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col", children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 bg-[#0c1220] border-b border-slate-800 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
        /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-[#00C8FF]", children: a.category === "video" ? /* @__PURE__ */ e(El, { className: "w-5 h-5" }) : a.category === "audio" ? /* @__PURE__ */ e(vr, { className: "w-5 h-5" }) : /* @__PURE__ */ e(Il, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ t("div", { className: "min-w-0", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-white truncate", children: a.name }),
            a.blobUrl && /* @__PURE__ */ e("span", { className: "px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-emerald-500/20 text-[#2FF58E] border border-emerald-500/40", children: "GERÇEK DOSYA AKIŞI (BLOB STREAM)" })
          ] }),
          /* @__PURE__ */ t("p", { className: "text-xs text-slate-400 font-mono mt-0.5", children: [
            a.mimeType,
            " • ",
            re.formatBytes(a.size),
            a.category === "video" && ` • ${n.w}×${n.h}px`,
            b > 0 && ` • ${b.toFixed(1)} sn`
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
        a.category === "video" && a.blobUrl && /* @__PURE__ */ e("div", { className: "hidden sm:flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg p-0.5 text-[11px] font-mono", children: [0.5, 1, 1.25, 1.5, 2].map((D) => /* @__PURE__ */ t(
          "button",
          {
            onClick: () => j(D),
            className: `px-2 py-0.5 rounded transition ${i === D ? "bg-blue-600 text-white font-bold" : "text-slate-400 hover:text-white"}`,
            children: [
              D,
              "x"
            ]
          },
          D
        )) }),
        a.blobUrl && /* @__PURE__ */ t(
          "a",
          {
            href: a.blobUrl,
            download: a.name,
            style: { color: "#ffffff" },
            className: "px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white flex items-center gap-1.5 transition",
            children: [
              /* @__PURE__ */ e(Fr, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ e("span", { children: "İndir" })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: l,
            className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800",
            children: /* @__PURE__ */ e(It, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "bg-black flex items-center justify-center relative min-h-[380px] max-h-[72vh] overflow-hidden", children: a.category === "video" && a.blobUrl ? /* @__PURE__ */ e(
      "video",
      {
        ref: s,
        src: a.blobUrl,
        poster: a.thumbnailUrl,
        controls: !0,
        autoPlay: !0,
        playsInline: !0,
        onLoadedMetadata: (D) => {
          const w = D.currentTarget;
          w.videoWidth && w.videoHeight && m({ w: w.videoWidth, h: w.videoHeight }), w.duration && Number.isFinite(w.duration) && v(w.duration);
        },
        className: "w-full max-h-[70vh] object-contain bg-black"
      }
    ) : a.category === "video" ? /* @__PURE__ */ e(
      "canvas",
      {
        ref: d,
        width: 860,
        height: 460,
        className: "w-full max-h-[65vh] object-contain"
      }
    ) : a.category === "audio" && a.blobUrl ? /* @__PURE__ */ t("div", { className: "p-10 w-full flex flex-col items-center gap-5", children: [
      /* @__PURE__ */ e("div", { className: "w-20 h-20 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-[#00C8FF]", children: /* @__PURE__ */ e(vr, { className: "w-10 h-10" }) }),
      /* @__PURE__ */ e("audio", { src: a.blobUrl, controls: !0, autoPlay: !0, className: "w-full max-w-md" })
    ] }) : a.blobUrl ? /* @__PURE__ */ e(
      "iframe",
      {
        src: a.blobUrl,
        title: a.name,
        className: "w-full h-[68vh] bg-white border-0"
      }
    ) : /* @__PURE__ */ t("div", { className: "p-8 text-center text-slate-400 text-xs flex flex-col items-center gap-2", children: [
      /* @__PURE__ */ e(Vl, { className: "w-8 h-8 text-cyan-400" }),
      /* @__PURE__ */ e("span", { children: "Önizleme hazır." })
    ] }) }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3 bg-[#0c1220] border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400", children: [
      /* @__PURE__ */ t("span", { children: [
        "SHA-256: ",
        /* @__PURE__ */ t("strong", { className: "text-slate-200", children: [
          a.checksumSha256.slice(0, 32),
          "..."
        ] })
      ] }),
      /* @__PURE__ */ t("span", { children: [
        "Sahip: ",
        a.security.ownerName,
        " • POSIX: ",
        a.security.posix.octal
      ] })
    ] })
  ] }) });
}, ts = ({
  locale: a,
  onSelectLocale: l,
  compact: s = !1
}) => {
  const [d, i] = F(!1), c = $e(null), n = ca.find((m) => m.code === a) || ca[0];
  return je(() => {
    if (!d) return;
    const m = (b) => {
      c.current && !c.current.contains(b.target) && i(!1);
    };
    return window.addEventListener("mousedown", m), () => window.removeEventListener("mousedown", m);
  }, [d]), /* @__PURE__ */ t("div", { ref: c, className: "relative inline-block text-left shrink-0", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => i((m) => !m),
        "aria-haspopup": "listbox",
        "aria-expanded": d,
        "aria-label": `${n.label} (${n.code.toUpperCase()})`,
        className: `flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition ${s ? "min-w-[68px] h-9 px-2 rounded-[10px] bg-white/[0.05] hover:border-[#38BDF8] border border-white/[0.08] text-[11.5px] font-bold text-slate-100" : "min-w-[84px] h-[34px] sm:h-[38px] px-2.5 rounded-[10px] bg-white/[0.05] hover:border-[#38BDF8] border border-white/[0.08] text-[12px] font-bold text-slate-100"}`,
        title: `${n.label} (${n.code.toUpperCase()})`,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "material-symbols-outlined text-[16px] text-[#00C8FF] leading-none shrink-0",
              "aria-hidden": "true",
              children: "language"
            }
          ),
          /* @__PURE__ */ e("span", { className: "font-bold uppercase tracking-wide tabular-nums", children: n.code }),
          /* @__PURE__ */ e(
            Ua,
            {
              className: `w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${d ? "rotate-180 text-white" : ""}`,
              "aria-hidden": "true"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      "div",
      {
        role: "listbox",
        className: `${d ? "block" : "hidden"} absolute right-0 mt-1.5 w-44 rounded-xl bg-[#0e1525] border border-slate-800 shadow-2xl py-1.5 z-50`,
        children: ca.map((m) => {
          const b = m.code === a;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": b,
              onClick: () => {
                l(m.code), i(!1);
              },
              title: `${m.label} (${m.code}.json)`,
              className: `w-full px-3 py-1.5 text-xs flex items-center justify-between gap-2 whitespace-nowrap transition ${b ? "bg-emerald-500/15 text-[#2FF58E] font-semibold" : "text-slate-300 hover:bg-slate-800/80 hover:text-white"}`,
              children: [
                /* @__PURE__ */ t("span", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ e("span", { className: "inline-flex items-center justify-center w-7 px-1 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[10px] font-mono font-bold uppercase text-slate-200 shrink-0", children: m.code }),
                  /* @__PURE__ */ e("span", { className: "truncate", children: m.label })
                ] }),
                b && /* @__PURE__ */ e(Ga, { className: "w-3.5 h-3.5 text-[#2FF58E] shrink-0", "aria-hidden": "true" })
              ]
            },
            m.code
          );
        })
      }
    )
  ] });
}, as = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap";
let Lr = !1;
function rs() {
  if (Lr || typeof document > "u" || (Lr = !0, document.querySelector('link[href*="Material+Symbols+Outlined"]'))) return;
  const l = document.createElement("link");
  l.rel = "stylesheet", l.href = as, document.head.appendChild(l);
}
const Bs = ({
  config: a,
  onConfigChange: l,
  isFullscreen: s,
  onToggleFullscreen: d
}) => {
  var nr;
  je(() => {
    rs();
  }, []);
  const { dict: i } = Yt(), c = Ve(() => a.driverType === "vfs_memory" ? new wl() : a.driverType === "rest_connector" ? new kl(a.connectorEndpoint, a.connectorAuthToken) : new _r(), [a.driverType, a.connectorEndpoint, a.connectorAuthToken]), [n, m] = F([]), [b, v] = F([]), [j, N] = F([]), [z, D] = F([
    {
      id: "tab_root",
      folderId: null,
      navSection: "volume",
      searchQuery: "",
      history: [{ folderId: null, navSection: "volume" }],
      historyIndex: 0
    },
    {
      id: "tab_eng",
      folderId: "fld_engineering",
      navSection: "volume",
      searchQuery: "",
      history: [
        { folderId: null, navSection: "volume" },
        { folderId: "fld_engineering", navSection: "volume" }
      ],
      historyIndex: 1
    }
  ]), [w, R] = F("tab_root"), A = Ve(
    () => z.find((r) => r.id === w) || z[0],
    [z, w]
  ), T = A.folderId, u = A.navSection, x = A.searchQuery, O = Me(
    (r, o = "volume") => {
      D(
        (p) => p.map((h) => {
          if (h.id !== A.id) return h;
          if (h.folderId === r && h.navSection === o)
            return { ...h, searchQuery: "" };
          const k = [
            ...h.history.slice(0, h.historyIndex + 1),
            { folderId: r, navSection: o }
          ];
          return {
            ...h,
            folderId: r,
            navSection: o,
            searchQuery: "",
            history: k,
            historyIndex: k.length - 1
          };
        })
      ), g(/* @__PURE__ */ new Set());
    },
    [A.id]
  ), X = Me(
    (r) => {
      D(
        (o) => o.map((p) => p.id === A.id ? { ...p, searchQuery: r } : p)
      );
    },
    [A.id]
  ), U = Me(
    (r) => {
      O(r, "volume");
    },
    [O]
  ), M = Me(
    (r) => {
      O(r === "volume" ? T : null, r);
    },
    [O, T]
  ), J = Me(() => {
    D(
      (r) => r.map((o) => {
        if (o.id !== A.id || o.historyIndex <= 0) return o;
        const p = o.historyIndex - 1, h = o.history[p];
        return {
          ...o,
          folderId: h.folderId,
          navSection: h.navSection,
          searchQuery: "",
          historyIndex: p
        };
      })
    ), g(/* @__PURE__ */ new Set());
  }, [A.id]), ee = Me(() => {
    D(
      (r) => r.map((o) => {
        if (o.id !== A.id || o.historyIndex >= o.history.length - 1)
          return o;
        const p = o.historyIndex + 1, h = o.history[p];
        return {
          ...o,
          folderId: h.folderId,
          navSection: h.navSection,
          searchQuery: "",
          historyIndex: p
        };
      })
    ), g(/* @__PURE__ */ new Set());
  }, [A.id]), ue = Me(
    (r = null, o = "volume") => {
      const p = `tab_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, h = {
        id: p,
        folderId: r,
        navSection: o,
        searchQuery: "",
        history: [{ folderId: r, navSection: o }],
        historyIndex: 0
      };
      D((f) => [...f, h]), R(p), g(/* @__PURE__ */ new Set());
    },
    []
  ), ge = Me(
    (r, o) => {
      o == null || o.stopPropagation(), D((p) => {
        if (p.length <= 1) return p;
        const h = p.findIndex((k) => k.id === r), f = p.filter((k) => k.id !== r);
        if (r === A.id) {
          const k = f[Math.max(0, h - 1)] || f[0];
          R(k.id);
        }
        return f;
      });
    },
    [A.id]
  ), Re = Me(
    (r) => {
      if (r.navSection === "trash") return i.explorer.recycleBin;
      if (r.navSection === "starred") return i.explorer.starred;
      if (r.navSection === "shared") return i.explorer.shared;
      if (r.navSection === "locked") return i.explorer.lockedVault;
      if (!r.folderId) return i.explorer.rootVolume;
      const o = n.find((p) => p.id === r.folderId);
      return o ? o.name : i.explorer.rootVolume;
    },
    [n, i]
  ), [xe, ke] = F(240), [S, P] = F(300), [be, q] = F(!1), [y, pe] = F(!1), [L, H] = F(
    typeof window < "u" ? window.innerWidth < 720 : !1
  ), K = $e(null), Q = $e(null), ne = $e(0), V = $e(0), se = (r, o) => {
    o.preventDefault(), Q.current = r, ne.current = o.clientX, V.current = r === "left" ? xe : S, document.body.style.cursor = "col-resize", document.body.style.userSelect = "none";
  };
  je(() => {
    const r = (p) => {
      if (!Q.current) return;
      const h = p.clientX - ne.current;
      if (Q.current === "left") {
        const f = Math.max(170, Math.min(440, V.current + h));
        ke(f);
      } else {
        const f = Math.max(230, Math.min(500, V.current - h));
        P(f);
      }
    }, o = () => {
      Q.current && (Q.current = null, document.body.style.cursor = "", document.body.style.userSelect = "");
    };
    return window.addEventListener("mousemove", r), window.addEventListener("mouseup", o), () => {
      window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", o);
    };
  }, []);
  const [Ce, we] = F("fld_releases"), [ve, Ne] = F(a.defaultViewMode), [Pe, Be] = F(() => {
    try {
      const r = window.localStorage.getItem("filemangl_icon_pack");
      if (r && ["win11", "macos", "material", "neon", "minimal"].includes(r))
        return r;
    } catch {
    }
    return a.iconPack ?? "win11";
  }), Oe = Me((r) => {
    Be(r);
    try {
      window.localStorage.setItem("filemangl_icon_pack", r);
    } catch {
    }
  }, []), [qe, Ae] = F("date"), [le, g] = F(/* @__PURE__ */ new Set()), [ie, B] = F(null), [I, $] = F({
    mode: null,
    nodeIds: [],
    sourceParentId: null,
    timestamp: 0
  }), [ye, C] = F(null), [_, _e] = F(ft[0]), [Ke, lt] = F("all"), [ce, Ge] = F("name"), [Ue, st] = F("asc"), [Lt, yt] = F(null), [Xt, Et] = F(
    /* @__PURE__ */ new Set(["fld_engineering", "fld_webgl", "fld_vault", "fld_releases"])
  ), [Rt, it] = F(null), [pa, qt] = F(null), [Bt, Xa] = F(null), [qa, Zt] = F(null), [ha, Jt] = F(null), [Wr, Za] = F(!1), [ba, fa] = F(null), [Qt, Ot] = F([]), [Vr, xa] = F(!1), [Yr, ya] = F(!1), ea = $e(/* @__PURE__ */ new Set()), [Te, Fe] = F(null), [gt, Ja] = F(null), [Qa, Xr] = F([]), ta = $e(null), aa = $e(null);
  je(() => {
    Ne(a.defaultViewMode);
  }, [a.defaultViewMode]), je(() => {
    c.initialize().then((r) => {
      m(r);
    });
  }, [c]);
  const W = Me(
    (r, o, p, h = "/") => {
      Ja({ type: r, title: o, message: p }), a.enableAuditLog && Xr((f) => [
        {
          id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString("tr-TR"),
          actorName: _.name,
          actorRole: _.role,
          action: o,
          targetPath: h,
          status: r === "error" ? "denied" : r === "info" || r === "warning" ? "warning" : "allowed",
          details: p
        },
        ...f.slice(0, 49)
      ]);
    },
    [a.enableAuditLog, _]
  );
  je(() => {
    if (!gt) return;
    const r = setTimeout(() => Ja(null), 4200);
    return () => clearTimeout(r);
  }, [gt]);
  const Le = Me(
    (r, o = !0) => {
      o && a.enableUndoRedo && (v((p) => [...p.slice(-19), n]), N([])), m(r), c.saveAllNodes(r);
    },
    [n, a.enableUndoRedo, c]
  ), ga = Me(() => {
    if (b.length === 0) return;
    const r = b[b.length - 1];
    v((o) => o.slice(0, -1)), N((o) => [n, ...o]), m(r), c.saveAllNodes(r), W("info", "Geri Al (Undo)", "Önceki dosya sistemi durumuna dönüldü.");
  }, [b, n, c, W]), va = Me(() => {
    if (j.length === 0) return;
    const r = j[0];
    N((o) => o.slice(1)), v((o) => [...o, n]), m(r), c.saveAllNodes(r), W("info", "Yinele (Redo)", "İşlem yeniden uygulandı.");
  }, [j, n, c, W]), Ze = Ve(
    () => T && n.find((r) => r.id === T) || null,
    [n, T]
  ), Je = Ve(() => {
    if (!Ze) {
      const r = _.role !== "guest" && _.role !== "viewer";
      return {
        allowed: {
          read: !0,
          write: r || !a.strictPermissionEnforcement,
          delete: r || !a.strictPermissionEnforcement,
          rename: r || !a.strictPermissionEnforcement,
          upload: r || !a.strictPermissionEnforcement,
          download: !0,
          share: r || !a.strictPermissionEnforcement,
          chmod: _.role === "admin" || !a.strictPermissionEnforcement,
          lock: r || !a.strictPermissionEnforcement
        },
        reasons: {
          read: "Kök dizin okuma izni aktif.",
          write: r ? "Kök dizin yazma izni aktif." : `Rolünüz (${_.role.toUpperCase()}) kök dizine yazma yetkisine sahip değil.`,
          delete: "",
          rename: "",
          upload: r ? "Yükleme izni aktif." : `Rolünüz (${_.role.toUpperCase()}) dosya yükleyemez.`,
          download: "",
          share: "",
          chmod: "",
          lock: ""
        }
      };
    }
    return de.evaluateNodePermissions(
      Ze,
      _,
      n,
      a
    );
  }, [Ze, _, n, a]), er = Ve(() => {
    const r = [], o = new Map(n.map((f) => [f.id, f]));
    let p = T ? o.get(T) : void 0, h = 0;
    for (; p && h < 32; )
      h++, r.unshift(p), p = p.parentId ? o.get(p.parentId) : void 0;
    return r;
  }, [n, T]), { visibleNodes: tt, queryElapsedMs: qr } = Ve(() => {
    const r = performance.now();
    let o = n.filter((f) => {
      if (u === "trash") return f.trashed;
      if (f.trashed) return !1;
      if (u === "starred") return f.starred;
      if (u === "shared") return !!f.shareLink;
      if (u === "locked") return f.security.locked;
      if (x.trim() !== "") {
        const k = x.toLowerCase();
        return f.name.toLowerCase().includes(k) || f.tags.some((Z) => Z.toLowerCase().includes(k)) || f.security.ownerName.toLowerCase().includes(k) || f.security.posix.octal.includes(k);
      }
      return f.parentId === T;
    });
    Ke !== "all" && (o = o.filter((f) => f.category === Ke));
    const p = [...o].sort((f, k) => {
      if (f.type === "folder" && k.type !== "folder") return -1;
      if (f.type !== "folder" && k.type === "folder") return 1;
      if (f.type !== "folder" && k.type !== "folder") {
        if (f.isUserUploaded && !k.isUserUploaded) return -1;
        if (!f.isUserUploaded && k.isUserUploaded) return 1;
      }
      let Z = 0;
      if (ce === "name")
        Z = f.name < k.name ? -1 : f.name > k.name ? 1 : 0;
      else if (ce === "size") {
        const G = f.type === "folder" ? re.computeFolderSize(f.id, n) : f.size, te = k.type === "folder" ? re.computeFolderSize(k.id, n) : k.size;
        Z = G - te;
      } else ce === "updatedAt" ? Z = f.updatedAt < k.updatedAt ? -1 : f.updatedAt > k.updatedAt ? 1 : 0 : ce === "type" && (Z = f.extension < k.extension ? -1 : f.extension > k.extension ? 1 : 0);
      return Ue === "asc" ? Z : -Z;
    }), h = (performance.now() - r).toFixed(2);
    return { visibleNodes: p, queryElapsedMs: h };
  }, [
    n,
    u,
    x,
    T,
    Ke,
    ce,
    Ue
  ]), wa = Me(
    (r, o, p) => {
      if (Fe(null), C(null), p && ie) {
        const h = tt.findIndex((k) => k.id === ie), f = tt.findIndex((k) => k.id === r);
        if (h !== -1 && f !== -1) {
          const k = Math.min(h, f), Z = Math.max(h, f), G = tt.slice(k, Z + 1).map((te) => te.id);
          g(new Set(G));
          return;
        }
      }
      g(o ? (h) => {
        const f = new Set(h);
        return f.has(r) ? f.delete(r) : f.add(r), f;
      } : /* @__PURE__ */ new Set([r])), B(r);
    },
    [ie, tt]
  ), tr = Me((r) => {
    g(new Set(r));
  }, []), he = Ve(
    () => n.filter((r) => le.has(r.id)),
    [n, le]
  ), _t = Me(
    (r) => {
      const o = de.evaluateNodePermissions(
        r,
        _,
        n,
        a
      );
      if (!o.allowed.read) {
        W(
          "error",
          "Erişim Engellendi (EACCES)",
          `"${r.name}" öğesini açma izniniz yok: ${o.reasons.read}`,
          r.name
        );
        return;
      }
      if (r.type === "folder") {
        O(r.id, "volume");
        return;
      }
      if (r.category === "video" || r.category === "audio" || r.extension === ".pdf" && r.blobUrl) {
        Zt(r);
        return;
      }
      if (r.category === "image" && a.enableWebGLImageShaderStudio) {
        qt(r);
        return;
      }
      a.enableBuiltInCodeEditor && Xa(r);
    },
    [n, a, _, O, W]
  ), ar = () => {
    if (!Je.allowed.write) {
      W(
        "error",
        "Klasör Oluşturma Engellendi",
        Je.reasons.write || "Bu dizine yazma yetkiniz bulunmuyor."
      );
      return;
    }
    const r = "Yeni_Klasor";
    let o = 1, p = r;
    const h = n.filter(
      (Z) => !Z.trashed && Z.parentId === T
    );
    for (; h.some((Z) => Z.name.toLowerCase() === p.toLowerCase()); )
      o++, p = `${r}_${o}`;
    const f = (/* @__PURE__ */ new Date()).toISOString(), k = {
      id: `fld_${Date.now()}`,
      parentId: T,
      name: p,
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: f,
      updatedAt: f,
      starred: !1,
      tags: ["Custom"],
      colorTag: "blue",
      trashed: !1,
      checksumSha256: Date.now().toString(16).padStart(64, "0"),
      security: {
        ownerId: _.id,
        ownerName: _.name,
        groupName: _.group,
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0755"),
        acl: ct("open")
      }
    };
    Le([...n, k]), g(/* @__PURE__ */ new Set([k.id])), yt(k.id), W("success", "Yeni Klasör Oluşturuldu", `"${p}" dizine eklendi.`, p);
  }, vt = Me(
    async (r) => {
      const o = r && r.length > 0 ? r : he.length > 0 ? he : Ze ? [Ze] : [];
      if (o.length === 0) return;
      const p = [], h = [];
      for (const f of o) {
        const k = de.evaluateNodePermissions(
          f,
          _,
          n,
          a
        );
        if (!k.allowed.download || !k.allowed.read) {
          h.push(f.name);
          continue;
        }
        p.push(f);
      }
      if (p.length === 0) {
        W(
          "error",
          "ZIP İndirme Engellendi (EACCES)",
          `"${h[0] || "Seçim"}" öğesini indirme yetkiniz bulunmuyor.`
        );
        return;
      }
      try {
        const f = await yr.buildZipArchive(
          p,
          n
        );
        yr.triggerBrowserDownload(f.blob, f.fileName), W(
          h.length > 0 ? "warning" : "success",
          "ZIP Paketi İndiriliyor",
          `"${f.fileName}" (${f.fileCount} dosya, ${f.folderCount} klasör • ${re.formatBytes(
            f.totalBytes
          )}) bilgisayarınıza indiriliyor.`,
          f.fileName
        );
      } catch {
        W("error", "ZIP Paketleme Hatası", "ZIP arşivi oluşturulurken bir hata oluştu.");
      }
    },
    [n, a, Ze, _, W, he]
  ), ka = Me(
    (r) => {
      if (r.type === "folder") {
        vt([r]);
        return;
      }
      const o = de.evaluateNodePermissions(
        r,
        _,
        n,
        a
      );
      if (!o.allowed.download) {
        W(
          "error",
          "İndirme Engellendi (EACCES)",
          o.reasons.download || "Bu dosyayı indirme yetkiniz yok.",
          r.name
        );
        return;
      }
      if (typeof document > "u") return;
      const p = document.createElement("a");
      if (r.blobUrl)
        p.href = r.blobUrl;
      else if (r.thumbnailUrl && r.category === "image")
        p.href = r.thumbnailUrl;
      else {
        const h = r.content || JSON.stringify(
          {
            name: r.name,
            size: r.size,
            sha256: r.checksumSha256,
            exportedAt: (/* @__PURE__ */ new Date()).toISOString()
          },
          null,
          2
        ), f = new Blob([h], { type: r.mimeType || "text/plain" });
        p.href = URL.createObjectURL(f);
      }
      p.download = r.name, p.click(), W(
        "info",
        "Dosya İndiriliyor",
        `"${r.name}" (${re.formatBytes(r.size)}) yerel diskinize aktarılıyor.`,
        r.name
      );
    },
    [n, a, _, vt, W]
  ), ra = (r, o, p, h, f) => {
    if (!Je.allowed.write) {
      W(
        "error",
        "Dosya Oluşturma Engellendi",
        Je.reasons.write || "Bu dizine yazma izniniz bulunmuyor."
      );
      return;
    }
    const k = r || `Yeni_Dokuman_${Date.now().toString().slice(-4)}.md`, Z = o || `# ${k}

Oluşturan: **${_.name}** (${_.role})
Tarih: ${(/* @__PURE__ */ new Date()).toLocaleString(
      "tr-TR"
    )}
`, G = p || Math.max(256 * 1024, Z.length * 1024), te = re.validateWriteOperation(
      T,
      k,
      G,
      n,
      a
    );
    if (!te.allowed) {
      W("error", "Kota / Güvenlik Politikası Engeli", te.reason || "İşlem reddedildi.");
      return;
    }
    const De = k.match(/(\.[a-zA-Z0-9]+)$/), fe = De ? De[1].toLowerCase() : ".txt", at = (/* @__PURE__ */ new Date()).toISOString(), rt = Date.now().toString(16).padStart(64, "0");
    f && bt.putThumbnail({
      cacheKey: rt,
      thumbnailDataUrl: f,
      width: 1280,
      height: 720,
      palette: ["#3b82f6", "#ec4899", "#10b981"],
      thumbByteSize: G,
      generatedAt: at,
      generationMs: 1.2,
      fromCache: !1
    });
    const zt = {
      id: `fil_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      parentId: T,
      name: k,
      type: "file",
      category: h || (fe === ".png" ? "image" : fe === ".ts" ? "code" : "document"),
      extension: fe,
      mimeType: fe === ".png" ? "image/png" : "text/markdown",
      size: G,
      createdAt: at,
      updatedAt: at,
      starred: !1,
      tags: ["Created"],
      trashed: !1,
      content: Z,
      blobUrl: f,
      thumbnailUrl: f,
      isUserUploaded: !!f,
      thumbnailMeta: f ? {
        thumbByteSize: G,
        generationMs: 1.2,
        fromCache: !1,
        format: "image/png"
      } : void 0,
      imageMeta: h === "image" || fe === ".png" ? {
        width: 1920,
        height: 1080,
        palette: ["#3b82f6", "#ec4899", "#10b981"],
        pattern: "nebula"
      } : void 0,
      checksumSha256: rt,
      security: {
        ownerId: _.id,
        ownerName: _.name,
        groupName: _.group,
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: []
      }
    };
    Le([zt, ...n]), g(/* @__PURE__ */ new Set([zt.id])), r || yt(zt.id), W(
      "success",
      "Dosya Diske Yazıldı",
      `"${k}" (${re.formatBytes(G)}) oluşturuldu.`,
      k
    );
  }, Na = async (r, o = T) => {
    var sr, ir;
    const p = Array.from(r || []);
    if (p.length === 0) return;
    const h = o && n.find((oe) => oe.id === o) || null, f = h ? de.evaluateNodePermissions(
      h,
      _,
      n,
      a
    ) : Je;
    if (!f.allowed.upload) {
      W(
        "error",
        "Yükleme İzni Reddedildi (EACCES)",
        f.reasons.upload || "Bu klasöre dosya yükleme yetkiniz yok."
      );
      return;
    }
    const k = !!((ir = (sr = globalThis.process) == null ? void 0 : sr.env) != null && ir.VITEST), Z = (oe) => k ? Promise.resolve() : new Promise((me) => setTimeout(me, oe)), G = (oe) => {
      const me = oe.name.match(/(\.[a-zA-Z0-9]+)$/), Se = me ? me[1].toLowerCase() : "";
      let Y = "document";
      return [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".bmp", ".ico"].includes(Se) ? Y = "image" : [
        ".ts",
        ".tsx",
        ".js",
        ".jsx",
        ".php",
        ".py",
        ".glsl",
        ".css",
        ".html",
        ".c",
        ".cpp",
        ".rs",
        ".go"
      ].includes(Se) ? Y = "code" : [".zip", ".rar", ".tar", ".gz", ".7z"].includes(Se) ? Y = "archive" : [".mp4", ".webm", ".mov", ".mkv", ".avi", ".m4v"].includes(Se) ? Y = "video" : [".mp3", ".wav", ".ogg", ".flac", ".m4a"].includes(Se) ? Y = "audio" : [".json", ".sql", ".csv", ".xml", ".yaml", ".yml"].includes(Se) ? Y = "data" : oe.type.startsWith("video/") ? Y = "video" : oe.type.startsWith("image/") ? Y = "image" : oe.type.startsWith("audio/") && (Y = "audio"), { ext: Se, cat: Y };
    }, te = async (oe) => {
      var me;
      try {
        if (typeof window < "u" && ((me = window.crypto) != null && me.subtle)) {
          const Y = await oe.slice(0, Math.min(oe.size, 16777216)).arrayBuffer(), Ie = await window.crypto.subtle.digest("SHA-256", Y);
          return Array.from(new Uint8Array(Ie)).map((Qe) => Qe.toString(16).padStart(2, "0")).join("");
        }
      } catch {
      }
      return `${oe.size.toString(16)}${Date.now().toString(16)}`.padStart(64, "a");
    }, De = (oe) => new Promise((me) => {
      if (typeof document > "u") {
        me({ width: 1920, height: 1080, durationSec: 0 });
        return;
      }
      let Se = !1;
      const Y = document.createElement("video");
      Y.preload = "metadata", Y.muted = !0, Y.playsInline = !0;
      const Ie = (ze) => {
        Se || (Se = !0, clearTimeout(Qe), Y.removeAttribute("src"), me(ze));
      }, Qe = setTimeout(() => {
        Ie({
          width: Y.videoWidth || 1920,
          height: Y.videoHeight || 1080,
          durationSec: Number.isFinite(Y.duration) ? Y.duration : 0
        });
      }, 450);
      Y.onloadedmetadata = () => {
        const ze = Number.isFinite(Y.duration) ? Y.duration : 0, He = ze > 0.5 ? Math.min(1.2, ze * 0.2) : 0.05;
        try {
          Y.currentTime = He;
        } catch {
          Ie({
            width: Y.videoWidth || 1920,
            height: Y.videoHeight || 1080,
            durationSec: ze
          });
        }
      }, Y.onseeked = () => {
        let ze;
        try {
          const He = Y.videoWidth || 1280, We = Y.videoHeight || 720, Ye = document.createElement("canvas"), pt = 360, ot = Math.max(200, Math.round(We / He * pt));
          Ye.width = pt, Ye.height = ot;
          const Ut = Ye.getContext("2d");
          Ut && (Ut.drawImage(Y, 0, 0, pt, ot), ze = Ye.toDataURL("image/jpeg", 0.85));
        } catch {
          ze = void 0;
        }
        Ie({
          width: Y.videoWidth || 1920,
          height: Y.videoHeight || 1080,
          durationSec: Number.isFinite(Y.duration) ? Y.duration : 0,
          thumbnailUrl: ze
        });
      }, Y.onerror = () => {
        Ie({ width: 1920, height: 1080, durationSec: 0 });
      }, Y.src = oe;
    });
    let fe = [...n];
    const at = /* @__PURE__ */ new Set(), rt = [], zt = (oe, me) => {
      let Se = me, Y = h ? h.name : i.explorer.rootVolume, Ie;
      for (let Qe = 0; Qe < oe.length; Qe++) {
        const ze = oe[Qe].trim();
        if (!ze) continue;
        let He = fe.find(
          (We) => !We.trashed && We.type === "folder" && We.parentId === Se && We.name.toLowerCase() === ze.toLowerCase()
        );
        if (!He) {
          const We = (/* @__PURE__ */ new Date()).toISOString();
          He = {
            id: `fld_up_${Date.now()}_${Qe}_${Math.random().toString(36).slice(2, 6)}`,
            parentId: Se,
            name: ze,
            type: "folder",
            category: "folder",
            extension: "",
            mimeType: "inode/directory",
            size: 0,
            createdAt: We,
            updatedAt: We,
            starred: !1,
            tags: ["UploadedFolder"],
            colorTag: "amber",
            trashed: !1,
            isUserUploaded: !0,
            checksumSha256: Date.now().toString(16).padStart(64, "d"),
            security: {
              ownerId: _.id,
              ownerName: _.name,
              groupName: _.group,
              inheritFromParent: !0,
              locked: !1,
              posix: de.buildPosixFromOctal("0755"),
              acl: ct("open")
            }
          }, fe = [He, ...fe];
        }
        Qe === 0 && (Ie = He.id, at.add(He.id)), rt.push(He.id), Se = He.id, Y = He.name;
      }
      return {
        leafParentId: Se,
        leafFolderLabel: Y,
        rootFolderId: Ie
      };
    }, Ca = p.map((oe, me) => {
      const Se = (oe.relativePath || oe.webkitRelativePath || oe.name).replace(/\\/g, "/"), Y = Se.split("/").filter(Boolean), Ie = Y.length > 1 ? Y.slice(0, -1) : [], Qe = Ie.length > 0 ? Ie[0] : void 0, ze = Ie.length > 0 ? zt(Ie, o) : {
        leafParentId: o,
        leafFolderLabel: h ? h.name : i.explorer.rootVolume,
        rootFolderId: void 0
      }, { ext: He, cat: We } = G(oe), Ye = `uq_${Date.now()}_${me}_${Math.random().toString(36).slice(2, 6)}`, pt = {
        id: Ye,
        fileName: oe.name,
        relativePath: Se,
        rootUploadedFolderName: Qe,
        rootUploadedFolderId: ze.rootFolderId,
        targetFolderId: ze.leafParentId,
        targetFolderLabel: ze.leafFolderLabel,
        category: We,
        totalBytes: oe.size,
        bytesTransferred: 0,
        percent: 0,
        status: "queued",
        stage: "%0 • Kuyrukta bekliyor..."
      };
      return {
        file: oe,
        ext: He,
        cat: We,
        queueId: Ye,
        queueItem: pt,
        leafParentId: ze.leafParentId
      };
    });
    rt.length > 0 && Et((oe) => {
      const me = new Set(oe);
      return rt.forEach((Se) => me.add(Se)), me;
    }), xa(!0), ya(!1), Ot((oe) => [...Ca.map((me) => me.queueItem), ...oe]);
    const wt = (oe, me) => {
      Ot(
        (Se) => Se.map((Y) => Y.id === oe ? { ...Y, ...me } : Y)
      );
    }, ut = [];
    for (let oe = 0; oe < Ca.length; oe++) {
      const { file: me, ext: Se, cat: Y, queueId: Ie, leafParentId: Qe } = Ca[oe], ze = me.size;
      if (ea.current.has(Ie)) {
        wt(Ie, {
          status: "cancelled",
          stage: "İptal edildi"
        });
        continue;
      }
      const He = re.validateWriteOperation(
        Qe,
        me.name,
        ze,
        fe,
        a
      );
      if (!He.allowed) {
        wt(Ie, {
          status: "error",
          stage: He.reason || "Kota veya uzantı engeli",
          errorMessage: He.reason
        }), W("error", "Yükleme Engellendi", He.reason || me.name, me.name);
        continue;
      }
      if (wt(Ie, {
        status: "uploading",
        percent: 20,
        bytesTransferred: Math.round(ze * 0.2),
        stage: "Binary Stream Okunuyor..."
      }), await Z(20), ea.current.has(Ie)) {
        wt(Ie, { status: "cancelled", stage: "İptal edildi" });
        continue;
      }
      const We = await te(me);
      wt(Ie, {
        status: "uploading",
        percent: 45,
        bytesTransferred: Math.round(ze * 0.45),
        stage: "SHA-256 Özeti Doğrulandı..."
      }), await Z(20);
      let Ye;
      try {
        typeof URL < "u" && typeof URL.createObjectURL == "function" ? Ye = URL.createObjectURL(me) : Ye = `blob:local/${encodeURIComponent(me.name)}`;
      } catch {
        Ye = `blob:local/${encodeURIComponent(me.name)}`;
      }
      let pt;
      if ((Y === "code" || Y === "document" || Y === "data") && Se !== ".pdf")
        try {
          ze <= 2 * 1024 * 1024 && (pt = await me.text());
        } catch {
          pt = void 0;
        }
      wt(Ie, {
        status: "uploading",
        percent: 75,
        bytesTransferred: Math.round(ze * 0.75),
        stage: Y === "video" ? "Video Kodek & Poster Karesi Çıkarılıyor..." : Y === "image" ? "WebP Thumbnail & Palet Önbellekleniyor..." : "IndexedDB Bloklarına Yazılıyor..."
      }), await Z(20);
      let ot, Ut, kt, La = ["#06b6d4", "#6366f1", "#f43f5e"], sa;
      if (Y === "video" && Ye) {
        const ht = performance.now();
        await bt.persistBinaryBlob(We, me);
        const jt = await bt.getThumbnail(We), At = await De(Ye);
        ot = (jt == null ? void 0 : jt.thumbnailDataUrl) || At.thumbnailUrl, Ut = At.durationSec, kt = { width: At.width, height: At.height };
        const dr = Number((performance.now() - ht).toFixed(2)), cr = ot ? Math.round(ot.length * 3 / 4) : 16384;
        ot && !jt && await bt.putThumbnail({
          cacheKey: We,
          thumbnailDataUrl: ot,
          width: At.width,
          height: At.height,
          palette: La,
          thumbByteSize: cr,
          generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          generationMs: dr,
          fromCache: !1
        }), sa = {
          thumbByteSize: cr,
          generationMs: dr,
          fromCache: !!jt,
          format: "image/jpeg"
        };
      } else if (Y === "image" && Ye) {
        const ht = await bt.generateAndCacheImageThumbnail(
          me,
          We,
          Ye,
          320
        );
        ot = ht.thumbnailDataUrl || Ye, kt = { width: ht.width, height: ht.height }, La = ht.palette, sa = {
          thumbByteSize: ht.thumbByteSize,
          generationMs: ht.generationMs,
          fromCache: ht.fromCache,
          format: "image/webp"
        };
      } else
        await bt.persistBinaryBlob(We, me);
      wt(Ie, {
        status: "uploading",
        percent: 95,
        bytesTransferred: Math.round(ze * 0.95),
        stage: "VFS Dizin Ağacına Kaydediliyor..."
      }), await Z(15);
      const or = (/* @__PURE__ */ new Date()).toISOString(), Da = {
        id: `up_${Date.now()}_${oe}_${Math.random().toString(36).slice(2, 7)}`,
        parentId: Qe,
        name: me.name,
        type: Y === "archive" ? "archive" : "file",
        category: Y,
        extension: Se,
        mimeType: me.type || (Y === "video" ? "video/mp4" : Y === "audio" ? "audio/mpeg" : Y === "image" ? "image/png" : "application/octet-stream"),
        size: ze,
        createdAt: or,
        updatedAt: or,
        starred: !1,
        tags: ["Uploaded", ...sa ? ["ThumbCached"] : []],
        colorTag: "emerald",
        trashed: !1,
        content: pt,
        blobUrl: Ye,
        thumbnailUrl: ot,
        thumbnailMeta: sa,
        durationSec: Ut,
        isUserUploaded: !0,
        imageMeta: Y === "image" || Y === "video" ? {
          width: (kt == null ? void 0 : kt.width) || 1920,
          height: (kt == null ? void 0 : kt.height) || 1080,
          palette: La,
          pattern: "aurora"
        } : void 0,
        checksumSha256: We,
        security: {
          ownerId: _.id,
          ownerName: _.name,
          groupName: _.group,
          inheritFromParent: !0,
          locked: !1,
          posix: de.buildPosixFromOctal("0644"),
          acl: []
        }
      };
      ut.push(Da), fe = [Da, ...fe], wt(Ie, {
        status: "completed",
        percent: 100,
        bytesTransferred: ze,
        stage: "Tamamlandı (%100)",
        createdNodeId: Da.id
      });
    }
    if (ut.length > 0 || at.size > 0) {
      Le(fe), at.size > 0 ? g(new Set(Array.from(at))) : g(new Set(ut.map((me) => me.id)));
      const oe = ut[0];
      W(
        "success",
        "Gerçek Dosya Yükleme Tamamlandı",
        at.size > 0 ? `Klasör yapısı ve ${ut.length} dosya (${re.formatBytes(
          ut.reduce((me, Se) => me + Se.size, 0)
        )}) başarıyla diske aktarıldı.` : ut.length === 1 && oe ? `"${oe.name}" (${re.formatBytes(oe.size)} • SHA-256: ${oe.checksumSha256.slice(0, 10)}…) başarıyla aktarıldı.` : `${ut.length} dosya (${re.formatBytes(
          ut.reduce((me, Se) => me + Se.size, 0)
        )}) başarıyla diske aktarıldı.`,
        (oe == null ? void 0 : oe.name) || "Klasör"
      );
    }
  }, Zr = async (r) => {
    const o = r.target.files;
    !o || o.length === 0 || (await Na(o, T), r.target.value = "");
  }, Jr = async (r) => {
    const o = r.target.files;
    !o || o.length === 0 || (await Na(o, T), r.target.value = "");
  }, Qr = Me((r) => {
    ea.current.add(r), Ot(
      (o) => o.map(
        (p) => p.id === r ? { ...p, status: "cancelled", stage: "İptal edildi" } : p
      )
    );
  }, []), el = Me(() => {
    Ot(
      (r) => r.map((o) => o.status === "uploading" || o.status === "queued" ? (ea.current.add(o.id), { ...o, status: "cancelled", stage: "İptal edildi" }) : o)
    );
  }, []), tl = (r, o) => {
    yt(null);
    const p = o.trim();
    if (!p) return;
    const h = n.find((Z) => Z.id === r);
    if (!h || h.name === p) return;
    const f = de.evaluateNodePermissions(
      h,
      _,
      n,
      a
    );
    if (!f.allowed.rename) {
      W(
        "error",
        "Yeniden Adlandırma Reddedildi",
        f.reasons.rename,
        h.name
      );
      return;
    }
    if (h.type !== "folder") {
      const Z = re.validateWriteOperation(
        h.parentId,
        p,
        0,
        n,
        a
      );
      if (!Z.allowed) {
        W("error", "Uzantı Politikası Engeli", Z.reason || p);
        return;
      }
    }
    const k = n.map(
      (Z) => Z.id === r ? { ...Z, name: p, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : Z
    );
    Le(k), W("success", "Yeniden Adlandırıldı", `"${h.name}" -> "${p}"`, p);
  }, Dt = Me(
    (r) => {
      if (le.size === 0) return;
      const o = n.filter((f) => le.has(f.id)), p = [], h = [];
      for (const f of o) {
        const k = de.evaluateNodePermissions(
          f,
          _,
          n,
          a
        );
        if (r === "copy" && !k.allowed.read) {
          h.push({ name: f.name, reason: k.reasons.read });
          continue;
        }
        if (r === "cut" && (!k.allowed.write || !k.allowed.delete)) {
          h.push({
            name: f.name,
            reason: k.reasons.delete || k.reasons.write
          });
          continue;
        }
        p.push(f.id);
      }
      if (p.length === 0) {
        const f = h[0];
        W(
          "error",
          r === "copy" ? "Kopyalama Engellendi" : "Kesme (Taşıma) Engellendi",
          f ? `"${f.name}": ${f.reason}` : "İzin yetersiz."
        );
        return;
      }
      $({
        mode: r,
        nodeIds: p,
        sourceParentId: T,
        timestamp: Date.now()
      }), h.length > 0 ? W(
        "warning",
        r === "copy" ? "Kısmi Kopyalama (Ctrl+C)" : "Kısmi Kesme (Ctrl+X)",
        `${p.length} öğe panoya alındı. ${h.length} kilitli/izinsiz öğe atlandı (${h.map((f) => f.name).join(", ")}).`
      ) : W(
        "info",
        r === "copy" ? "Panoya Kopyalandı (Ctrl+C)" : "Panoya Kesildi (Ctrl+X)",
        `${p.length} öğe panoya alındı. Diğer sekmelerde veya klasörlerde Ctrl+V ile yapıştırabilirsiniz.`
      );
    },
    [n, a, T, _, W, le]
  ), $t = Me(
    (r, o) => {
      if (!I.mode || I.nodeIds.length === 0) return;
      if (r) {
        const G = n.find((te) => te.id === r);
        if (G) {
          const te = de.evaluateNodePermissions(
            G,
            _,
            n,
            a
          );
          if (!te.allowed.write) {
            W(
              "error",
              "Yapıştırma Reddedildi",
              `"${G.name}" klasörüne yazma izniniz yok: ${te.reasons.write}`
            );
            return;
          }
        }
      } else if (!Je.allowed.write) {
        W("error", "Yapıştırma Reddedildi", Je.reasons.write);
        return;
      }
      const p = n.filter((G) => I.nodeIds.includes(G.id)), h = n.filter(
        (G) => !G.trashed && G.parentId === r
      ), f = [];
      for (const G of p) {
        const te = h.find(
          (De) => De.name.toLowerCase() === G.name.toLowerCase() && De.id !== G.id
        );
        te && f.push({
          sourceNode: G,
          existingNode: te,
          targetParentId: r
        });
      }
      if (f.length > 0 && !o) {
        fa(f);
        return;
      }
      let k = [...n];
      const Z = (/* @__PURE__ */ new Date()).toISOString();
      for (const G of p) {
        if (G.id === r) continue;
        const te = k.find(
          (De) => !De.trashed && De.parentId === r && De.name.toLowerCase() === G.name.toLowerCase() && De.id !== G.id
        );
        if (!(te && o === "skip")) {
          if (I.mode === "copy") {
            const De = re.validateWriteOperation(
              r,
              G.name,
              G.size,
              k,
              a
            );
            if (!De.allowed) {
              W("error", "Kota Sınırı Aşıldı", De.reason || G.name);
              return;
            }
            te && o === "replace" && (k = k.filter((rt) => rt.id !== te.id));
            let fe = G.name;
            if (te && o === "keep_both" || G.parentId === r) {
              const rt = G.type === "folder" ? "" : G.extension;
              fe = `${rt ? G.name.slice(0, -rt.length) : G.name}_kopya${rt}`;
            }
            const at = {
              ...JSON.parse(JSON.stringify(G)),
              id: `${G.type === "folder" ? "fld" : "fil"}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              parentId: r,
              name: fe,
              createdAt: Z,
              updatedAt: Z
            };
            k.push(at);
          } else if (I.mode === "cut") {
            te && o === "replace" && (k = k.filter((fe) => fe.id !== te.id));
            let De = G.name;
            if (te && o === "keep_both") {
              const fe = G.type === "folder" ? "" : G.extension;
              De = `${fe ? G.name.slice(0, -fe.length) : G.name}_tasinan${fe}`;
            }
            k = k.map(
              (fe) => fe.id === G.id ? { ...fe, parentId: r, name: De, updatedAt: Z } : fe
            );
          }
        }
      }
      I.mode === "cut" && $({ mode: null, nodeIds: [], sourceParentId: null, timestamp: 0 }), fa(null), Le(k), W(
        "success",
        "Yapıştırma Tamamlandı (Ctrl+V)",
        `${p.length} öğe hedef dizine aktarıldı.`
      );
    },
    [n, I, Le, a, Je, _, W]
  ), Mt = (r, o) => {
    const p = r ? n.find((G) => G.id === r) : null;
    if (r && !p) return;
    if (p) {
      const G = de.evaluateNodePermissions(
        p,
        _,
        n,
        a
      );
      if (!G.allowed.write) {
        W(
          "error",
          "Taşıma Engellendi",
          `"${p.name}" klasörüne yazma izniniz yok: ${G.reasons.write}`
        );
        return;
      }
    }
    const h = [], f = [];
    for (const G of o) {
      if (G === r) continue;
      const te = n.find((fe) => fe.id === G);
      if (!te || te.parentId === r) continue;
      const De = de.evaluateNodePermissions(
        te,
        _,
        n,
        a
      );
      if (!De.allowed.delete || !De.allowed.write) {
        f.push({
          id: te.id,
          name: te.name,
          reason: De.reasons.delete || De.reasons.write
        });
        continue;
      }
      h.push(G);
    }
    if (h.length === 0) {
      f.length > 0 && W(
        "error",
        "Taşıma Reddedildi",
        `"${f[0].name}" taşınamaz: ${f[0].reason}`
      );
      return;
    }
    const k = n.map(
      (G) => h.includes(G.id) ? { ...G, parentId: r, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : G
    );
    Le(k), g(new Set(f.map((G) => G.id)));
    const Z = p ? p.name : `${a.volumeName} (D:)`;
    f.length > 0 ? W(
      "warning",
      "Taşınabilir Öğeler Aktarıldı",
      `${h.length} öğe "${Z}" konumuna taşındı. Kilitli/izinsiz ${f.length} öğe (${f.map((G) => G.name).join(", ")}) yerinde bırakıldı.`
    ) : W(
      "success",
      "Sürükle & Bırak Taşıma",
      `${h.length} öğe "${Z}" konumuna taşındı.`
    );
  }, la = Me(
    (r = !1) => {
      if (le.size === 0) return;
      const o = n.filter((f) => le.has(f.id)), p = /* @__PURE__ */ new Set(), h = [];
      for (const f of o) {
        const k = de.evaluateNodePermissions(
          f,
          _,
          n,
          a
        );
        if (!k.allowed.delete) {
          h.push({
            id: f.id,
            name: f.name,
            reason: k.reasons.delete
          });
          continue;
        }
        p.add(f.id);
      }
      if (p.size === 0) {
        const f = h[0];
        W(
          "error",
          "Silme İşlemi Reddedildi (EACCES)",
          f ? `"${f.name}": ${f.reason}` : "Silme yetkiniz yok.",
          f == null ? void 0 : f.name
        );
        return;
      }
      if (!a.enableRecycleBin || r || u === "trash") {
        const f = n.filter((k) => !p.has(k.id));
        Le(f), g(new Set(h.map((k) => k.id))), W(
          h.length > 0 ? "warning" : "info",
          "Kalıcı Olarak Silindi",
          h.length > 0 ? `${p.size} öğe silindi, kilitli/izinsiz ${h.length} öğe atlandı.` : `${p.size} öğe diskten kalıcı olarak kaldırıldı.`
        );
      } else {
        const f = (/* @__PURE__ */ new Date()).toISOString(), k = n.map(
          (Z) => p.has(Z.id) ? { ...Z, trashed: !0, trashedAt: f } : Z
        );
        Le(k), g(new Set(h.map((Z) => Z.id))), W(
          h.length > 0 ? "warning" : "info",
          "Geri Dönüşüm Kutusuna Taşındı",
          h.length > 0 ? `${p.size} öğe çöp kutusuna gönderildi, kilitli/izinsiz ${h.length} öğe atlandı.` : `${p.size} öğe çöp kutusuna gönderildi.`
        );
      }
    },
    [n, Le, a, _, u, W, le]
  ), al = () => {
    if (le.size === 0) return;
    const r = n.map(
      (o) => le.has(o.id) ? { ...o, trashed: !1, trashedAt: void 0 } : o
    );
    Le(r), g(/* @__PURE__ */ new Set()), W("success", "Geri Yüklendi", "Seçili öğeler orijinal konumlarına geri yüklendi.");
  }, rl = () => {
    if (he.length === 0) return;
    if (!Je.allowed.write) {
      W("error", "Arşivleme Engellendi", Je.reasons.write);
      return;
    }
    const r = he.reduce((Z, G) => Z + (G.size || 2 * 1024 * 1024), 0), o = Math.max(512 * 1024, Math.round(r * 0.62)), p = he.length === 1 ? `${he[0].name.replace(/\.[^/.]+$/, "")}_bundle.zip` : `archive_${Date.now().toString().slice(-4)}.zip`, h = re.validateWriteOperation(
      T,
      p,
      o,
      n,
      a
    );
    if (!h.allowed) {
      W("error", "Kota Sınırı Aşıldı", h.reason || p);
      return;
    }
    const f = (/* @__PURE__ */ new Date()).toISOString(), k = {
      id: `zip_${Date.now()}`,
      parentId: T,
      name: p,
      type: "archive",
      category: "archive",
      extension: ".zip",
      mimeType: "application/zip",
      size: o,
      createdAt: f,
      updatedAt: f,
      starred: !1,
      tags: ["Compressed", `${he.length}-items`],
      colorTag: "amber",
      trashed: !1,
      archivedChildrenSnapshot: JSON.parse(JSON.stringify(he)),
      checksumSha256: Date.now().toString(16).padStart(64, "c"),
      security: {
        ownerId: _.id,
        ownerName: _.name,
        groupName: _.group,
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0644"),
        acl: []
      }
    };
    Le([...n, k]), g(/* @__PURE__ */ new Set([k.id])), W(
      "success",
      "ZIP Arşivi Oluşturuldu",
      `"${p}" (${re.formatBytes(o)}) sıkıştırıldı.`
    );
  }, ll = (r) => {
    if (!Je.allowed.write) {
      W("error", "Çıkartma Engellendi", Je.reasons.write);
      return;
    }
    const o = r.name.replace(/\.(zip|tar|gz)$/i, "") + "_extracted", p = (/* @__PURE__ */ new Date()).toISOString(), h = `fld_ext_${Date.now()}`, f = {
      id: h,
      parentId: T,
      name: o,
      type: "folder",
      category: "folder",
      extension: "",
      mimeType: "inode/directory",
      size: 0,
      createdAt: p,
      updatedAt: p,
      starred: !1,
      tags: ["Extracted"],
      colorTag: "emerald",
      trashed: !1,
      checksumSha256: Date.now().toString(16).padStart(64, "e"),
      security: {
        ownerId: _.id,
        ownerName: _.name,
        groupName: _.group,
        inheritFromParent: !0,
        locked: !1,
        posix: de.buildPosixFromOctal("0755"),
        acl: []
      }
    }, Z = (r.archivedChildrenSnapshot || [
      {
        id: `fil_manifest_${Date.now()}`,
        parentId: h,
        name: "PACKAGE_MANIFEST.json",
        type: "file",
        category: "data",
        extension: ".json",
        mimeType: "application/json",
        size: 1.2 * 1024 * 1024,
        createdAt: p,
        updatedAt: p,
        starred: !1,
        tags: ["Extracted"],
        trashed: !1,
        content: JSON.stringify(
          { extractedFrom: r.name, timestamp: p, verified: !0 },
          null,
          2
        ),
        checksumSha256: Date.now().toString(16).padStart(64, "f"),
        security: {
          ownerId: _.id,
          ownerName: _.name,
          groupName: _.group,
          inheritFromParent: !0,
          locked: !1,
          posix: de.buildPosixFromOctal("0644"),
          acl: []
        }
      }
    ]).map((G, te) => ({
      ...G,
      id: `ext_${Date.now()}_${te}`,
      parentId: h,
      updatedAt: p
    }));
    Le([...n, f, ...Z]), W(
      "success",
      "Arşiv Klasöre Çıkartıldı",
      `"${o}" dizinine ${Z.length} öğe çıkartıldı.`
    );
  }, nl = (r, o, p) => {
    const h = /* @__PURE__ */ new Set([r]);
    if (p) {
      let k = !0;
      for (; k; ) {
        k = !1;
        for (const Z of n)
          Z.parentId && h.has(Z.parentId) && !h.has(Z.id) && (h.add(Z.id), k = !0);
      }
    }
    const f = n.map((k) => k.id === r ? { ...k, security: o, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : p && h.has(k.id) ? {
      ...k,
      security: {
        ...k.security,
        ownerId: o.ownerId,
        ownerName: o.ownerName,
        groupName: o.groupName,
        locked: o.locked,
        posix: o.posix,
        acl: o.acl
      }
    } : k);
    Le(f), W(
      "success",
      "İzin & Kota Politikası Güncellendi",
      `POSIX ${o.posix.octal} ve ACL kuralları kaydedildi.`
    );
  }, sl = (r) => {
    const o = n.map((p) => p.id === r.id ? { ...p, starred: !p.starred } : p);
    Le(o, !1);
  }, il = (r) => {
    const o = de.evaluateNodePermissions(
      r,
      _,
      n,
      a
    );
    if (!o.allowed.lock && _.role !== "admin") {
      W("error", "Kilit Yetkisi Yok", o.reasons.lock);
      return;
    }
    const p = !r.security.locked, h = n.map(
      (f) => f.id === r.id ? {
        ...f,
        security: {
          ...f.security,
          locked: p,
          lockedBy: p ? _.name : void 0
        }
      } : f
    );
    Le(h), W(
      "info",
      p ? "Öğe Kilitlendi (Immutable)" : "Öğe Kilidi Açıldı",
      `"${r.name}" ${p ? "yazmaya karşı korundu." : "tekrar düzenlenebilir."}`
    );
  }, ol = (r, o) => {
    const p = n.map((h) => h.id === r ? { ...h, colorTag: o } : h);
    Le(p, !1);
  };
  je(() => {
    if (!a.enableKeyboardShortcuts) return;
    const r = (o) => {
      var h;
      const p = (h = document.activeElement) == null ? void 0 : h.tagName.toLowerCase();
      p === "input" || p === "textarea" || p === "select" || ((o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "c" ? (o.preventDefault(), Dt("copy")) : (o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "x" ? (o.preventDefault(), Dt("cut")) : (o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "v" ? (o.preventDefault(), $t(T)) : (o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "a" ? (o.preventDefault(), g(new Set(tt.map((f) => f.id)))) : (o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "z" ? (o.preventDefault(), ga()) : (o.ctrlKey || o.metaKey) && o.key.toLowerCase() === "y" ? (o.preventDefault(), va()) : o.key === "Delete" ? (o.preventDefault(), la(o.shiftKey)) : o.key === "F2" && le.size === 1 && (o.preventDefault(), yt(Array.from(le)[0])));
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    a.enableKeyboardShortcuts,
    T,
    $t,
    Dt,
    la,
    va,
    ga,
    le,
    tt
  ]);
  const rr = (r, o = 0) => {
    const p = n.filter((h) => !h.trashed && h.type === "folder" && h.parentId === r).sort((h, f) => h.name.localeCompare(f.name, "tr"));
    return p.length === 0 ? null : /* @__PURE__ */ e("div", { className: "space-y-0.5", children: p.map((h) => {
      var G;
      const f = n.some(
        (te) => !te.trashed && te.type === "folder" && te.parentId === h.id
      ), k = Xt.has(h.id), Z = u === "volume" && T === h.id;
      return /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ t(
          "div",
          {
            style: { paddingLeft: `${o * 14 + 8}px` },
            onClick: () => {
              O(h.id, "volume"), q(!1);
            },
            onAuxClick: (te) => {
              te.button === 1 && (te.preventDefault(), ue(h.id, "volume"));
            },
            onContextMenu: (te) => {
              te.preventDefault(), te.stopPropagation(), Fe({ x: te.clientX, y: te.clientY, node: h });
            },
            onDragOver: (te) => {
              a.enableDragAndDrop && (te.preventDefault(), te.dataTransfer.dropEffect = "move");
            },
            onDrop: (te) => {
              if (a.enableDragAndDrop) {
                te.preventDefault(), te.stopPropagation();
                try {
                  const De = te.dataTransfer.getData("application/filemangl-nodes") || te.dataTransfer.getData("text/plain");
                  if (!De) return;
                  const fe = JSON.parse(De);
                  Array.isArray(fe) && fe.length > 0 && Mt(h.id, fe);
                } catch {
                }
              }
            },
            className: `group flex items-center justify-between pr-2 py-1.5 rounded-md cursor-pointer text-xs transition ${Z ? "bg-blue-600/20 text-blue-300 font-semibold" : "text-slate-300 hover:bg-slate-800/70"}`,
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                f ? /* @__PURE__ */ e(
                  "button",
                  {
                    onClick: (te) => {
                      te.stopPropagation(), Et((De) => {
                        const fe = new Set(De);
                        return fe.has(h.id) ? fe.delete(h.id) : fe.add(h.id), fe;
                      });
                    },
                    className: "p-0.5 text-slate-400 hover:text-white",
                    children: k ? /* @__PURE__ */ e(Ua, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e(Ar, { className: "w-3.5 h-3.5" })
                  }
                ) : /* @__PURE__ */ e("span", { className: "w-4" }),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "material-symbols-outlined ms-filled text-amber-400 shrink-0",
                    style: { fontSize: "17px" },
                    children: "folder"
                  }
                ),
                /* @__PURE__ */ e("span", { className: "truncate", children: h.name })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
                h.security.locked && /* @__PURE__ */ e(xt, { className: "w-3 h-3 text-rose-400 shrink-0" }),
                ((G = h.security.quota) == null ? void 0 : G.maxBytes) && /* @__PURE__ */ t("span", { className: "text-[9px] font-mono px-1 rounded bg-slate-900 text-amber-300 border border-amber-500/30", children: [
                  Math.round(h.security.quota.maxBytes / (1024 * 1024)),
                  "M"
                ] })
              ] })
            ]
          }
        ),
        f && k && rr(h.id, o + 1)
      ] }, h.id);
    }) });
  }, Sa = re.computeTotalVolumeUsed(n), na = Math.min(
    100,
    Sa / Math.max(1, a.totalDiskQuotaBytes) * 100
  ), E = he.length === 1 ? he[0] : Ze, Gt = Ve(() => E ? de.evaluateNodePermissions(
    E,
    _,
    n,
    a
  ) : null, [E, _, n, a]), lr = Me(
    (r) => {
      const o = new Map(n.map((k) => [k.id, k])), p = [];
      let h = r.parentId ? o.get(r.parentId) : void 0, f = 0;
      for (; h && f < 20; )
        f++, p.unshift(h.name), h = h.parentId ? o.get(h.parentId) : void 0;
      return p.length > 0 ? `D:\\${p.join("\\")}` : "D:\\";
    },
    [n]
  ), dl = Ve(() => {
    const r = {};
    if (typeof a.fontScale == "number" && a.fontScale > 0 && (r["--fm-font-scale"] = String(a.fontScale / 100)), a.borderRadius !== void 0)
      if (a.borderRadius === "sharp")
        r["--fm-radius-xs"] = "2px", r["--fm-radius-sm"] = "3px", r["--fm-radius-md"] = "4px", r["--fm-radius-lg"] = "6px", r["--fm-radius-xl"] = "8px";
      else if (a.borderRadius === "pill")
        r["--fm-radius-xs"] = "10px", r["--fm-radius-sm"] = "14px", r["--fm-radius-md"] = "18px", r["--fm-radius-lg"] = "24px", r["--fm-radius-xl"] = "30px";
      else if (typeof a.borderRadius == "number") {
        const o = Math.max(0, a.borderRadius);
        r["--fm-radius-xs"] = `${Math.round(o * 0.45)}px`, r["--fm-radius-sm"] = `${Math.round(o * 0.7)}px`, r["--fm-radius-md"] = `${o}px`, r["--fm-radius-lg"] = `${Math.round(o * 1.35)}px`, r["--fm-radius-xl"] = `${Math.round(o * 1.7)}px`;
      } else
        r["--fm-radius-xs"] = "var(--uxu-radius-xs, 6px)", r["--fm-radius-sm"] = "var(--uxu-radius-sm, 8px)", r["--fm-radius-md"] = "var(--uxu-radius-md, 12px)", r["--fm-radius-lg"] = "var(--uxu-radius-lg, 16px)", r["--fm-radius-xl"] = "var(--uxu-radius-xl, 20px)";
    return a.accentColor && (r["--fm-primary"] = a.accentColor, r["--fm-primary-hover"] = `color-mix(in srgb, ${a.accentColor} 84%, white)`, r["--fm-primary-soft"] = `color-mix(in srgb, ${a.accentColor} 16%, transparent)`, r["--fm-primary-border"] = `color-mix(in srgb, ${a.accentColor} 42%, transparent)`), r;
  }, [a.fontScale, a.borderRadius, a.accentColor]);
  return je(() => {
    const r = K.current;
    if (!r || typeof ResizeObserver > "u") return;
    const o = new ResizeObserver((p) => {
      for (const h of p)
        h.contentRect.width > 0 && H(h.contentRect.width < 720);
    });
    return o.observe(r), () => o.disconnect();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: K,
      style: dl,
      "data-border-radius": String(a.borderRadius ?? "squircle"),
      "data-inherit-theme": a.inheritHostTheme !== !1 ? "true" : "false",
      onClick: () => {
        Fe(null), C(null);
      },
      className: `filemangl-root flex flex-col bg-[#0b101b] text-slate-100 border border-slate-800/90 shadow-2xl overflow-hidden ${a.theme === "light" ? "theme-light" : ""} ${s ? "fixed inset-0 z-50 rounded-none" : "rounded-2xl h-[680px] sm:h-[780px]"}`,
      children: [
        /* @__PURE__ */ e(
          "input",
          {
            ref: ta,
            type: "file",
            multiple: !0,
            onChange: Zr,
            className: "hidden",
            "data-testid": "file-upload-input"
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            ref: aa,
            type: "file",
            multiple: !0,
            webkitdirectory: "",
            directory: "",
            onChange: Jr,
            className: "hidden",
            "data-testid": "folder-upload-input"
          }
        ),
        /* @__PURE__ */ t("div", { className: "px-1.5 sm:px-2 pt-1.5 bg-[#080c14] border-b border-slate-800/90 flex items-end justify-between gap-1.5 sm:gap-2 select-none", children: [
          /* @__PURE__ */ t("div", { className: "flex items-end gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1", children: [
            z.map((r) => {
              const o = r.id === A.id, p = Re(r), h = r.navSection === "trash" ? "delete" : r.navSection === "starred" ? "star" : r.navSection === "shared" ? "share" : r.navSection === "locked" ? "lock" : r.folderId ? "folder" : "hard_drive", f = r.navSection === "trash" ? "text-rose-400" : r.navSection === "starred" ? "text-amber-400" : r.navSection === "shared" ? "text-emerald-400" : r.navSection === "locked" ? "text-rose-400" : r.folderId ? "text-amber-400" : "text-blue-400";
              return /* @__PURE__ */ t(
                "div",
                {
                  onClick: () => {
                    R(r.id), g(/* @__PURE__ */ new Set());
                  },
                  onAuxClick: (k) => {
                    k.button === 1 && ge(r.id, k);
                  },
                  className: `group relative flex items-center gap-1.5 sm:gap-2 pl-2 sm:pl-3 pr-1.5 sm:pr-2 py-1 sm:py-1.5 rounded-t-lg text-[11px] sm:text-xs cursor-pointer transition min-w-[105px] sm:min-w-[140px] max-w-[160px] sm:max-w-[220px] border-t border-x ${o ? "bg-[#101726] text-white font-semibold border-slate-700/90 shadow-sm" : "bg-slate-900/40 text-slate-400 hover:bg-slate-900/80 hover:text-slate-200 border-transparent"}`,
                  children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: `material-symbols-outlined ms-filled shrink-0 ${f}`,
                        style: { fontSize: "16px" },
                        children: h
                      }
                    ),
                    /* @__PURE__ */ e("span", { className: "truncate flex-1", children: p }),
                    z.length > 1 && /* @__PURE__ */ e(
                      "button",
                      {
                        onClick: (k) => ge(r.id, k),
                        className: "w-5 h-5 rounded hover:bg-slate-700/80 flex items-center justify-center text-slate-400 hover:text-white shrink-0",
                        title: "Sekmeyi Kapat (Orta Tık)",
                        children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "close" })
                      }
                    )
                  ]
                },
                r.id
              );
            }),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => ue(T, u),
                className: "mb-1 w-7 h-7 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition",
                title: "Yeni Sekme Aç (+)",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "add" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-1 sm:gap-1.5 pb-1.5 shrink-0", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-md px-1.5 sm:px-2 py-0.5", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "material-symbols-outlined text-emerald-400 shrink-0",
                  style: { fontSize: "15px" },
                  children: "verified_user"
                }
              ),
              /* @__PURE__ */ e(
                "select",
                {
                  value: _.id,
                  onChange: (r) => {
                    const o = ft.find((p) => p.id === r.target.value);
                    o && (_e(o), W(
                      "info",
                      "Oturum Kimliği Değiştirildi",
                      `Aktif kullanıcı: ${o.name} [Rol: ${o.role.toUpperCase()}]`
                    ));
                  },
                  className: "bg-transparent text-[11px] font-semibold text-white focus:outline-none cursor-pointer max-w-[92px] sm:max-w-none truncate",
                  children: ft.map((r) => /* @__PURE__ */ t("option", { value: r.id, className: "bg-slate-900 text-white", children: [
                    r.name.split(" (")[0],
                    " [",
                    r.role.toUpperCase(),
                    "]"
                  ] }, r.id))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              ts,
              {
                compact: !0,
                locale: a.locale,
                onSelectLocale: (r) => l == null ? void 0 : l({ locale: r })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => l == null ? void 0 : l({
                  theme: a.theme === "light" ? "dark" : "light"
                }),
                className: "w-7 h-7 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center justify-center transition",
                title: "Dark / Light Tema",
                children: /* @__PURE__ */ e(
                  "span",
                  {
                    className: `material-symbols-outlined ${a.theme === "light" ? "text-indigo-500" : "text-amber-400"}`,
                    style: { fontSize: "16px" },
                    children: a.theme === "light" ? "dark_mode" : "light_mode"
                  }
                )
              }
            ),
            d && /* @__PURE__ */ e(
              "button",
              {
                onClick: d,
                className: "w-7 h-7 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center justify-center transition",
                title: s ? i.explorer.fullscreenExit : "Tam Ekran",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: s ? "close_fullscreen" : "open_in_full" })
              }
            )
          ] })
        ] }),
        a.enableBreadcrumbs && /* @__PURE__ */ t("div", { className: "px-2 sm:px-2.5 py-1.5 bg-[#101726] border-b border-slate-800/90 flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 select-none", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-0.5 shrink-0", children: [
            a.enableFolderTree && L && /* @__PURE__ */ e(
              "button",
              {
                onClick: () => q((r) => !r),
                className: `w-7 h-7 rounded-md flex items-center justify-center transition mr-0.5 ${be ? "bg-blue-600/30 text-blue-300 border border-blue-500/50" : "hover:bg-slate-800 text-slate-200"}`,
                title: "Klasör Ağacını Aç/Kapat",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "left_panel_open" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                disabled: A.historyIndex <= 0,
                onClick: J,
                className: "w-7 h-7 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                title: "Geri (Alt+Sol)",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "17px" }, children: "arrow_back" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                disabled: A.historyIndex >= A.history.length - 1,
                onClick: ee,
                className: "w-7 h-7 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                title: "İleri (Alt+Sağ)",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "17px" }, children: "arrow_forward" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                disabled: !T && u === "volume",
                onClick: () => {
                  if (u !== "volume") {
                    M("volume");
                    return;
                  }
                  Ze && U(Ze.parentId);
                },
                className: "w-7 h-7 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                title: "Üst Klasöre Çık (Alt+Yukarı)",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "17px" }, children: "arrow_upward" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                onClick: () => {
                  X(""), lt("all"), W("info", "Görünüm Yenilendi", "Dizin ağacı ve önbellek tazelendi.");
                },
                className: "w-7 h-7 rounded-md hover:bg-slate-800 text-slate-200 flex items-center justify-center transition",
                title: "Yenile (F5)",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "17px" }, children: "refresh" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "flex-1 min-w-[140px] flex items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-md px-2 sm:px-2.5 py-1 text-xs overflow-x-auto no-scrollbar", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1 min-w-0", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => O(null, "volume"),
                  className: "flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-800 text-slate-200 font-medium shrink-0 transition",
                  title: i.explorer.rootVolume,
                  children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: "material-symbols-outlined text-blue-400",
                        style: { fontSize: "16px" },
                        children: "home"
                      }
                    ),
                    /* @__PURE__ */ e("span", { className: "hidden xs:inline sm:inline", children: i.explorer.rootVolume })
                  ]
                }
              ),
              /* @__PURE__ */ e(
                "span",
                {
                  className: "material-symbols-outlined text-slate-500 shrink-0",
                  style: { fontSize: "15px" },
                  children: "chevron_right"
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => O(null, "volume"),
                  onDragOver: (r) => {
                    a.enableDragAndDrop && (r.preventDefault(), r.dataTransfer.dropEffect = "move");
                  },
                  onDrop: (r) => {
                    if (a.enableDragAndDrop) {
                      r.preventDefault(), r.stopPropagation();
                      try {
                        const o = r.dataTransfer.getData("application/filemangl-nodes") || r.dataTransfer.getData("text/plain");
                        if (!o) return;
                        const p = JSON.parse(o);
                        Array.isArray(p) && p.length > 0 && Mt(null, p);
                      } catch {
                      }
                    }
                  },
                  className: `px-1.5 py-0.5 rounded hover:bg-slate-800 shrink-0 transition ${u === "volume" && !T ? "text-white font-semibold" : "text-slate-300"}`,
                  children: [
                    a.volumeName,
                    " (D:)"
                  ]
                }
              ),
              u !== "volume" ? /* @__PURE__ */ t(et, { children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "material-symbols-outlined text-slate-500 shrink-0",
                    style: { fontSize: "15px" },
                    children: "chevron_right"
                  }
                ),
                /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 text-amber-400 font-semibold shrink-0", children: u === "trash" ? i.explorer.recycleBin : u === "starred" ? i.explorer.starred : u === "shared" ? i.explorer.shared : i.explorer.lockedVault })
              ] }) : er.map((r, o) => /* @__PURE__ */ t(Fa.Fragment, { children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "material-symbols-outlined text-slate-500 shrink-0",
                    style: { fontSize: "15px" },
                    children: "chevron_right"
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    onClick: () => O(r.id, "volume"),
                    onDragOver: (p) => {
                      a.enableDragAndDrop && (p.preventDefault(), p.dataTransfer.dropEffect = "move");
                    },
                    onDrop: (p) => {
                      if (a.enableDragAndDrop) {
                        p.preventDefault(), p.stopPropagation();
                        try {
                          const h = p.dataTransfer.getData("application/filemangl-nodes") || p.dataTransfer.getData("text/plain");
                          if (!h) return;
                          const f = JSON.parse(h);
                          Array.isArray(f) && f.length > 0 && Mt(r.id, f);
                        } catch {
                        }
                      }
                    },
                    className: `px-1.5 py-0.5 rounded hover:bg-slate-800 truncate max-w-[140px] sm:max-w-[180px] transition ${o === er.length - 1 ? "text-white font-semibold" : "text-slate-300"}`,
                    children: r.name
                  }
                )
              ] }, r.id))
            ] }),
            !L && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0 pl-2 border-l border-slate-800 text-[11px] font-mono text-emerald-400", children: [
              /* @__PURE__ */ t("span", { children: [
                tt.length.toLocaleString(a.locale),
                " öğe"
              ] }),
              /* @__PURE__ */ e("span", { className: "text-slate-600", children: "•" }),
              /* @__PURE__ */ t("span", { children: [
                qr,
                "ms"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "relative w-full sm:w-52 md:w-64 shrink-0", children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                placeholder: Ze ? `${Ze.name} klasöründe ara` : i.explorer.searchPlaceholder,
                value: x,
                onChange: (r) => X(r.target.value),
                className: "w-full bg-slate-950/90 border border-slate-800 focus:border-blue-500 rounded-md pl-3 pr-8 py-1 text-xs text-white focus:outline-none transition"
              }
            ),
            x ? /* @__PURE__ */ e(
              "button",
              {
                onClick: () => X(""),
                className: "absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white flex items-center",
                children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "15px" }, children: "close" })
              }
            ) : /* @__PURE__ */ e(
              "span",
              {
                className: "material-symbols-outlined text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none",
                style: { fontSize: "16px" },
                children: "search"
              }
            )
          ] })
        ] }),
        a.enableRibbonToolbar && /* @__PURE__ */ t(
          "div",
          {
            onClick: (r) => r.stopPropagation(),
            className: "relative px-2 sm:px-3 py-1 lg:py-0 min-h-[44px] lg:h-11 bg-[#0d1320] border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-y-1 gap-x-1.5 select-none whitespace-nowrap",
            children: [
              /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-0.5 sm:gap-1 min-w-0", children: [
                /* @__PURE__ */ t("div", { className: "relative", children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      onClick: () => C((r) => r === "new" ? null : "new"),
                      className: "px-2.5 py-1.5 rounded-md hover:bg-slate-800 text-slate-100 text-xs font-medium flex items-center gap-1.5 transition",
                      children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-blue-400",
                            style: { fontSize: "19px" },
                            children: "add_circle"
                          }
                        ),
                        /* @__PURE__ */ e("span", { children: "Yeni" }),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-slate-400",
                            style: { fontSize: "15px" },
                            children: "expand_more"
                          }
                        )
                      ]
                    }
                  ),
                  ye === "new" && /* @__PURE__ */ t("div", { className: "absolute left-0 top-full mt-1 z-50 w-56 rounded-xl bg-[#111827] border border-slate-700 shadow-2xl py-1.5 text-xs text-slate-200", children: [
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          ar(), C(null);
                        },
                        className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2.5",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined ms-filled text-amber-400",
                              style: { fontSize: "18px" },
                              children: "create_new_folder"
                            }
                          ),
                          /* @__PURE__ */ e("span", { children: i.explorer.newFolder })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          ra(), C(null);
                        },
                        className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2.5",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400",
                              style: { fontSize: "18px" },
                              children: "description"
                            }
                          ),
                          /* @__PURE__ */ t("span", { children: [
                            i.explorer.newFile,
                            " (.md)"
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          ra(
                            `Module_${Date.now().toString().slice(-4)}.ts`,
                            `export const version = '2.4.0';
`,
                            64 * 1024,
                            "code"
                          ), C(null);
                        },
                        className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2.5",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-emerald-400",
                              style: { fontSize: "18px" },
                              children: "code"
                            }
                          ),
                          /* @__PURE__ */ e("span", { children: "TypeScript Modülü (.ts)" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          var r;
                          (r = ta.current) == null || r.click(), C(null);
                        },
                        className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2.5 text-cyan-300",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined",
                              style: { fontSize: "18px" },
                              children: "upload_file"
                            }
                          ),
                          /* @__PURE__ */ e("span", { children: "Bilgisayardan Dosya Yükle..." })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          var r;
                          (r = aa.current) == null || r.click(), C(null);
                        },
                        className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2.5 text-amber-300",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined",
                              style: { fontSize: "18px" },
                              children: "drive_folder_upload"
                            }
                          ),
                          /* @__PURE__ */ e("span", { children: "Bilgisayardan Klasör Yükle..." })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => {
                      var r;
                      return (r = ta.current) == null ? void 0 : r.click();
                    },
                    className: "px-2 py-1.5 rounded-md hover:bg-slate-800 text-cyan-300 text-xs font-medium flex items-center gap-1 transition",
                    title: "Bilgisayardan Dosya Yükle (0-100% Akış)",
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "upload_file" }),
                      /* @__PURE__ */ e("span", { className: "hidden md:inline", children: "Dosya Yükle" })
                    ]
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => {
                      var r;
                      return (r = aa.current) == null ? void 0 : r.click();
                    },
                    className: "px-2 py-1.5 rounded-md hover:bg-slate-800 text-amber-300 text-xs font-medium flex items-center gap-1 transition",
                    title: "Bilgisayardan Klasör Yükle (Tüm Alt Dizinlerle)",
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "drive_folder_upload" }),
                      /* @__PURE__ */ e("span", { className: "hidden md:inline", children: "Klasör Yükle" })
                    ]
                  }
                ),
                /* @__PURE__ */ e("div", { className: "h-5 w-px bg-slate-800 mx-1" }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: () => Dt("cut"),
                    className: "w-8 h-8 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                    title: `${i.explorer.cut} (Ctrl+X)`,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "content_cut" })
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: () => Dt("copy"),
                    className: "w-8 h-8 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                    title: `${i.explorer.copy} (Ctrl+C)`,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "content_copy" })
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    disabled: !I.mode,
                    onClick: () => $t(T),
                    className: `relative px-2 h-8 rounded-md flex items-center justify-center gap-1 transition ${I.mode ? "bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30" : "opacity-30 text-slate-300"}`,
                    title: `${i.explorer.paste} (Ctrl+V)`,
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "content_paste" }),
                      I.nodeIds.length > 0 && /* @__PURE__ */ e("span", { className: "text-[10px] font-mono font-bold", children: I.nodeIds.length })
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: () => {
                      le.size === 1 ? yt(Array.from(le)[0]) : a.enableBatchRename && Za(!0);
                    },
                    className: "w-8 h-8 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                    title: `${i.explorer.rename} (F2)`,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "drive_file_rename_outline" })
                  }
                ),
                a.enableShareLinks && /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: he.length !== 1,
                    onClick: () => he[0] && Jt(he[0]),
                    className: "w-8 h-8 rounded-md hover:bg-slate-800 disabled:opacity-30 text-slate-200 flex items-center justify-center transition",
                    title: i.explorer.ctxShare,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "share" })
                  }
                ),
                u === "trash" && /* @__PURE__ */ t(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: al,
                    className: "px-2.5 h-8 rounded-md bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-1",
                    title: i.explorer.restore,
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "17px" }, children: "restore_from_trash" }),
                      /* @__PURE__ */ e("span", { className: "hidden lg:inline", children: i.explorer.restore })
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: () => la(!1),
                    className: "w-8 h-8 rounded-md hover:bg-rose-500/20 disabled:opacity-30 text-slate-200 hover:text-rose-300 flex items-center justify-center transition",
                    title: `${i.explorer.ctxDelete} (Del)`,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "delete" })
                  }
                ),
                a.enableArchiveCompression && /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: rl,
                    className: "w-8 h-8 rounded-md hover:bg-slate-800 disabled:opacity-30 text-amber-400 flex items-center justify-center transition",
                    title: i.explorer.zipCompress,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "folder_zip" })
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    disabled: le.size === 0 && !Ze,
                    onClick: () => void vt(),
                    className: "px-2 h-8 rounded-md hover:bg-emerald-500/20 disabled:opacity-30 text-emerald-300 flex items-center justify-center gap-1 transition",
                    title: "Seçili Klasörü veya Seçim Dörtgenini ZIP Olarak İndir (.zip)",
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "archive" }),
                      /* @__PURE__ */ e("span", { className: "hidden xl:inline text-[11px] font-semibold", children: "ZIP İndir" }),
                      le.size > 0 && /* @__PURE__ */ e("span", { className: "text-[10px] font-mono font-bold px-1 rounded bg-emerald-500/20 text-emerald-300", children: le.size })
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: !E,
                    onClick: () => E && it(E),
                    className: "w-8 h-8 rounded-md hover:bg-indigo-600/25 disabled:opacity-30 text-indigo-400 flex items-center justify-center transition",
                    title: i.explorer.permissionsAcl,
                    children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "18px" }, children: "shield_lock" })
                  }
                ),
                /* @__PURE__ */ e("div", { className: "h-5 w-px bg-slate-800 mx-1" }),
                /* @__PURE__ */ t("div", { className: "relative", children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      onClick: () => C((r) => r === "sort" ? null : "sort"),
                      className: "px-2.5 py-1.5 rounded-md hover:bg-slate-800 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition",
                      children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-slate-300",
                            style: { fontSize: "18px" },
                            children: "swap_vert"
                          }
                        ),
                        /* @__PURE__ */ e("span", { children: "Sırala" }),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-slate-400",
                            style: { fontSize: "15px" },
                            children: "expand_more"
                          }
                        )
                      ]
                    }
                  ),
                  ye === "sort" && /* @__PURE__ */ t("div", { className: "absolute left-0 sm:left-0 top-full mt-1 z-50 w-64 max-w-[calc(100vw-24px)] rounded-xl bg-[#111827] border border-slate-700 shadow-2xl py-1.5 text-xs text-slate-200 whitespace-normal", children: [
                    /* @__PURE__ */ e("div", { className: "px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Sıralama Ölçütü" }),
                    [
                      ["name", i.explorer.colName],
                      ["updatedAt", i.explorer.colModified],
                      ["type", i.explorer.colType],
                      ["size", i.explorer.colSize]
                    ].map(([r, o]) => /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          Ge(r), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ e("span", { children: o }),
                          ce === r && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      },
                      r
                    )),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ e("div", { className: "px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Yön" }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          st("asc"), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ e("span", { children: "Artan (A-Z / Küçükten Büyüğe)" }),
                          Ue === "asc" && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400 shrink-0",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          st("desc"), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ e("span", { children: "Azalan (Z-A / Büyükten Küçüğe)" }),
                          Ue === "desc" && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400 shrink-0",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ e("div", { className: "px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Gruplandırma (Windows 11)" }),
                    [
                      ["date", "Tarihe Göre Grupla (Bugün / Dün)"],
                      ["category", "Dosya Türüne Göre Grupla"],
                      ["none", "Gruplama Yok"]
                    ].map(([r, o]) => /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          Ae(r), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ e("span", { children: o }),
                          qe === r && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      },
                      r
                    ))
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { className: "relative", children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      onClick: () => C((r) => r === "view" ? null : "view"),
                      className: "px-2.5 py-1.5 rounded-md hover:bg-slate-800 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition",
                      children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-slate-300",
                            style: { fontSize: "18px" },
                            children: "desktop_windows"
                          }
                        ),
                        /* @__PURE__ */ e("span", { children: "Görünüm" }),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-slate-400",
                            style: { fontSize: "15px" },
                            children: "expand_more"
                          }
                        )
                      ]
                    }
                  ),
                  ye === "view" && /* @__PURE__ */ t("div", { className: "absolute left-0 top-full mt-1 z-50 w-72 max-w-[calc(100vw-24px)] rounded-xl bg-[#111827] border border-slate-700 shadow-2xl py-1.5 text-xs text-slate-200 whitespace-normal", children: [
                    [
                      ["extra_large_icons", "grid_view", i.explorer.viewExtraLarge],
                      ["large_icons", "Apps", i.explorer.viewLarge],
                      ["medium_icons", "window", i.explorer.viewMedium],
                      ["small_icons", "view_compact", i.explorer.viewSmall],
                      ["list", "format_list_bulleted", i.explorer.viewList],
                      ["details", "table_rows", i.explorer.viewDetails],
                      ["tiles", "view_module", i.explorer.viewTiles],
                      ["content", "view_agenda", i.explorer.viewContent]
                    ].map(([r, o, p]) => /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          Ne(r), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined text-slate-400 shrink-0",
                                style: { fontSize: "17px" },
                                children: o
                              }
                            ),
                            /* @__PURE__ */ e("span", { className: "truncate", children: p })
                          ] }),
                          ve === r && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400 shrink-0",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      },
                      r
                    )),
                    a.enableWebGLAcceleration && /* @__PURE__ */ t(et, { children: [
                      /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            Ne("webgl_spatial"), C(null);
                          },
                          className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left text-blue-300",
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "17px" },
                                  children: "memory"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: i.explorer.webglScene })
                            ] }),
                            ve === "webgl_spatial" && /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined text-blue-400",
                                style: { fontSize: "16px" },
                                children: "check"
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            Ne("webgl_diskmap"), C(null);
                          },
                          className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between text-emerald-300",
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "17px" },
                                  children: "donut_large"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: i.explorer.webglDiskMap })
                            ] }),
                            ve === "webgl_diskmap" && /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined text-emerald-400",
                                style: { fontSize: "16px" },
                                children: "check"
                              }
                            )
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ e("div", { className: "px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "İkon Paketi (SVG)" }),
                    [
                      ["win11", "#f59e0b", "Windows 11 (Altın)"],
                      ["macos", "#38bdf8", "macOS Blue (Sequoia)"],
                      ["material", "#818cf8", "Material You (Pastel)"],
                      ["neon", "#22d3ee", "Neon Cyber Glass"],
                      ["minimal", "#94a3b8", "Minimal Monokrom"]
                    ].map(([r, o, p]) => /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          Oe(r), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between gap-2 text-left",
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 min-w-0", children: [
                            /* @__PURE__ */ e(
                              "span",
                              {
                                className: "w-3 h-3 rounded-sm shrink-0 border border-white/20",
                                style: { backgroundColor: o }
                              }
                            ),
                            /* @__PURE__ */ e("span", { className: "truncate", children: p })
                          ] }),
                          Pe === r && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400 shrink-0",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      },
                      r
                    )),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          l == null || l({ enableDualPane: !a.enableDualPane }), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between",
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5", children: [
                            /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined text-cyan-400",
                                style: { fontSize: "17px" },
                                children: "vertical_split"
                              }
                            ),
                            /* @__PURE__ */ e("span", { children: "Çift Panel (Dual-Pane)" })
                          ] }),
                          a.enableDualPane && /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400",
                              style: { fontSize: "16px" },
                              children: "check"
                            }
                          )
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ t("div", { className: "relative", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => C((r) => r === "more" ? null : "more"),
                      className: "w-8 h-8 rounded-md hover:bg-slate-800 text-slate-300 flex items-center justify-center transition",
                      title: "Diğer İşlemler & Performans Stres Testi (⋯)",
                      children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "20px" }, children: "more_horiz" })
                    }
                  ),
                  ye === "more" && /* @__PURE__ */ t("div", { className: "absolute right-0 sm:left-0 top-full mt-1 z-50 w-64 max-w-[calc(100vw-24px)] rounded-xl bg-[#111827] border border-slate-700 shadow-2xl py-1.5 text-xs text-slate-200 whitespace-normal", children: [
                    /* @__PURE__ */ t("div", { className: "px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5", children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "bolt" }),
                      /* @__PURE__ */ e("span", { children: "Performans Stres Testi (Fake Dosya)" })
                    ] }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          const r = performance.now(), o = mt(2500, T);
                          Le([...n, ...o], !1);
                          const p = (performance.now() - r).toFixed(1);
                          C(null), W(
                            "success",
                            "+2.500 Fake Dosya Üretildi",
                            `Bu klasöre ${p} ms içinde 2.500 yeni dosya eklendi.`
                          );
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between text-blue-300",
                        children: [
                          /* @__PURE__ */ e("span", { children: "+2.500 Fake Dosya Üret" }),
                          /* @__PURE__ */ e("span", { className: "font-mono text-[10px]", children: "+2.5K" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          const r = performance.now(), o = mt(1e4, T);
                          Le([...n, ...o], !1);
                          const p = (performance.now() - r).toFixed(1);
                          C(null), W(
                            "success",
                            "+10.000 Fake Dosya Üretildi",
                            `Bu klasöre ${p} ms içinde 10.000 yeni dosya eklendi.`
                          );
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between text-indigo-300",
                        children: [
                          /* @__PURE__ */ e("span", { children: "+10.000 Fake Dosya Üret" }),
                          /* @__PURE__ */ e("span", { className: "font-mono text-[10px]", children: "+10K" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          const r = performance.now(), o = mt(25e3, T);
                          Le([...n, ...o], !1);
                          const p = (performance.now() - r).toFixed(1);
                          C(null), W(
                            "success",
                            "+25.000 Fake Dosya Üretildi",
                            `Bu klasöre ${p} ms içinde 25.000 yeni dosya eklendi.`
                          );
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between text-purple-300",
                        children: [
                          /* @__PURE__ */ e("span", { children: "+25.000 Fake Dosya Üret" }),
                          /* @__PURE__ */ e("span", { className: "font-mono text-[10px]", children: "+25K" })
                        ]
                      }
                    ),
                    n.some((r) => r.isSyntheticStressNode) && /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => {
                          const r = n.filter((o) => !o.isSyntheticStressNode);
                          Le(r, !1), g(/* @__PURE__ */ new Set()), C(null), W(
                            "info",
                            "Fake Dosyalar Temizlendi",
                            "Tüm sentetik test dosyaları kaldırıldı."
                          );
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-rose-500/20 text-rose-400 flex items-center justify-between",
                        children: [
                          /* @__PURE__ */ e("span", { children: i.explorer.clearFake }),
                          /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "15px" }, children: "delete_sweep" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        disabled: b.length === 0,
                        onClick: () => {
                          ga(), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 disabled:opacity-35 flex items-center justify-between",
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "undo" }),
                            /* @__PURE__ */ e("span", { children: "Geri Al (Undo)" })
                          ] }),
                          /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-slate-400", children: "Ctrl+Z" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        disabled: j.length === 0,
                        onClick: () => {
                          va(), C(null);
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 disabled:opacity-35 flex items-center justify-between",
                        children: [
                          /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "redo" }),
                            /* @__PURE__ */ e("span", { children: "Yinele (Redo)" })
                          ] }),
                          /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-slate-400", children: "Ctrl+Y" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: async () => {
                          const r = await c.resetToFactoryDefaults();
                          m(r), O(null, "volume"), g(/* @__PURE__ */ new Set()), C(null), W(
                            "info",
                            "Fabrika Ayarlarına Dönüldü",
                            "Sanal disk varsayılan yapısına sıfırlandı."
                          );
                        },
                        className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center gap-2 text-amber-300",
                        children: [
                          /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "restart_alt" }),
                          /* @__PURE__ */ e("span", { children: i.explorer.resetBtn })
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                Qt.length > 0 && /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => {
                      xa((r) => !r), ya(!1);
                    },
                    className: "px-2 py-1 rounded-md bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-[11px] font-semibold flex items-center gap-1.5 transition",
                    title: "Yükleme Kuyruğunu Göster/Gizle (Google Drive Transfer Paneli)",
                    children: [
                      /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "15px" }, children: "cloud_upload" }),
                      /* @__PURE__ */ t("span", { children: [
                        "Kuyruk (",
                        Qt.length,
                        ")"
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ t("div", { className: "hidden xl:flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-md px-1.5 py-0.5 text-[11px]", children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => {
                        const r = performance.now(), o = mt(2500, T);
                        Le([...n, ...o], !1);
                        const p = (performance.now() - r).toFixed(1);
                        W(
                          "success",
                          "+2.500 Fake Dosya Üretildi",
                          `Bu klasöre ${p} ms içinde 2.500 yeni dosya eklendi.`
                        );
                      },
                      className: "px-1.5 py-0.5 rounded hover:bg-blue-600/25 text-blue-300 font-mono font-semibold transition",
                      title: i.explorer.files25k,
                      children: "+2.5K"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => {
                        const r = performance.now(), o = mt(1e4, T);
                        Le([...n, ...o], !1);
                        const p = (performance.now() - r).toFixed(1);
                        W(
                          "success",
                          "+10.000 Fake Dosya Üretildi",
                          `Bu klasöre ${p} ms içinde 10.000 yeni dosya eklendi.`
                        );
                      },
                      className: "px-1.5 py-0.5 rounded hover:bg-indigo-600/25 text-indigo-300 font-mono font-semibold transition",
                      title: i.explorer.files10k,
                      children: "+10K"
                    }
                  ),
                  n.some((r) => r.isSyntheticStressNode) && /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: () => {
                        const r = n.filter((o) => !o.isSyntheticStressNode);
                        Le(r, !1), g(/* @__PURE__ */ new Set());
                      },
                      className: "px-1.5 py-0.5 rounded bg-rose-500/15 hover:bg-rose-500/30 text-rose-400 font-medium transition",
                      children: i.explorer.clearFake
                    }
                  )
                ] }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => {
                      if (typeof window < "u" && window.innerWidth < 1024) {
                        const r = !y;
                        pe(r), r && !a.enableDetailsInspector && (l == null || l({ enableDetailsInspector: !0 }));
                      } else
                        l == null || l({
                          enableDetailsInspector: !a.enableDetailsInspector
                        });
                    },
                    className: `px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 border transition ${a.enableDetailsInspector ? "bg-slate-800 border-slate-700 text-white shadow-sm" : "border-transparent text-slate-300 hover:bg-slate-800/70"}`,
                    title: "Ayrıntılar Bölmesini Aç/Kapat",
                    children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          className: "material-symbols-outlined text-blue-400",
                          style: { fontSize: "18px" },
                          children: "dock_to_left"
                        }
                      ),
                      /* @__PURE__ */ e("span", { children: "Ayrıntılar" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "relative flex-1 flex overflow-hidden", children: [
          a.enableFolderTree && /* @__PURE__ */ t(et, { children: [
            be && L && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => q(!1),
                className: "absolute inset-0 bg-black/60 backdrop-blur-[1px] z-30"
              }
            ),
            /* @__PURE__ */ t(
              "div",
              {
                style: { width: `${xe}px` },
                className: `bg-[#0d131f] border-r border-slate-800/90 flex-col justify-between shrink-0 select-none ${L ? be ? "absolute inset-y-0 left-0 z-40 flex max-w-[85vw] shadow-2xl" : "hidden" : "flex"}`,
                children: [
                  /* @__PURE__ */ t("div", { className: "p-2 space-y-3 overflow-y-auto flex-1", children: [
                    L && /* @__PURE__ */ t("div", { className: "flex items-center justify-between px-2 py-1 border-b border-slate-800/80 mb-1", children: [
                      /* @__PURE__ */ t("span", { className: "text-[11px] font-bold text-slate-200 flex items-center gap-1.5", children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-blue-400",
                            style: { fontSize: "16px" },
                            children: "folder_open"
                          }
                        ),
                        /* @__PURE__ */ e("span", { children: "Gezinti Bölmesi" })
                      ] }),
                      /* @__PURE__ */ e(
                        "button",
                        {
                          onClick: () => q(!1),
                          className: "w-6 h-6 rounded hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white",
                          children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "close" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ t("div", { className: "space-y-0.5 text-xs", children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            O(null, "volume"), q(!1);
                          },
                          className: `w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition ${u === "volume" && T === null ? "bg-blue-600/20 text-blue-300 font-semibold" : "text-slate-300 hover:bg-slate-800/60"}`,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined text-blue-400 shrink-0",
                                  style: { fontSize: "18px" },
                                  children: "home"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.rootVolume })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: n.filter((r) => !r.trashed).length })
                          ]
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            M("starred"), q(!1);
                          },
                          className: `w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition ${u === "starred" ? "bg-amber-500/20 text-amber-300 font-semibold" : "text-slate-300 hover:bg-slate-800/60"}`,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined ms-filled text-amber-400 shrink-0",
                                  style: { fontSize: "18px" },
                                  children: "star"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.starred })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: n.filter((r) => !r.trashed && r.starred).length })
                          ]
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            M("shared"), q(!1);
                          },
                          className: `w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition ${u === "shared" ? "bg-emerald-500/20 text-emerald-300 font-semibold" : "text-slate-300 hover:bg-slate-800/60"}`,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined text-emerald-400 shrink-0",
                                  style: { fontSize: "18px" },
                                  children: "folder_shared"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.shared })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: n.filter((r) => !r.trashed && r.shareLink).length })
                          ]
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            M("locked"), q(!1);
                          },
                          className: `w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition ${u === "locked" ? "bg-rose-500/20 text-rose-300 font-semibold" : "text-slate-300 hover:bg-slate-800/60"}`,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined text-rose-400 shrink-0",
                                  style: { fontSize: "18px" },
                                  children: "lock"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.lockedVault })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: n.filter((r) => !r.trashed && r.security.locked).length })
                          ]
                        }
                      ),
                      a.enableRecycleBin && /* @__PURE__ */ t(
                        "button",
                        {
                          onClick: () => {
                            M("trash"), q(!1);
                          },
                          className: `w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition ${u === "trash" ? "bg-rose-500/20 text-rose-300 font-semibold" : "text-slate-300 hover:bg-slate-800/60"}`,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-2 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined text-slate-400 shrink-0",
                                  style: { fontSize: "18px" },
                                  children: "delete"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.recycleBin })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-rose-400", children: n.filter((r) => r.trashed).length })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e("div", { className: "border-t border-slate-800/80 my-1" }),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            O(null, "volume"), q(!1);
                          },
                          onAuxClick: (r) => {
                            r.button === 1 && (r.preventDefault(), ue(null, "volume"));
                          },
                          onDragOver: (r) => {
                            a.enableDragAndDrop && (r.preventDefault(), r.dataTransfer.dropEffect = "move");
                          },
                          onDrop: (r) => {
                            if (a.enableDragAndDrop) {
                              r.preventDefault(), r.stopPropagation();
                              try {
                                const o = r.dataTransfer.getData("application/filemangl-nodes") || r.dataTransfer.getData("text/plain");
                                if (!o) return;
                                const p = JSON.parse(o);
                                Array.isArray(p) && p.length > 0 && Mt(null, p);
                              } catch {
                              }
                            }
                          },
                          className: `w-full px-2.5 py-1.5 mb-0.5 rounded-md flex items-center justify-between gap-1.5 text-xs font-semibold transition cursor-pointer ${u === "volume" && T === null ? "bg-blue-600/20 text-blue-300" : "text-slate-200 hover:bg-slate-800/70"}`,
                          title: i.explorer.rootVolume,
                          children: [
                            /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5 truncate", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined text-blue-400 shrink-0",
                                  style: { fontSize: "17px" },
                                  children: "hard_drive"
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: i.explorer.rootVolume })
                            ] }),
                            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400 shrink-0", children: "/" })
                          ]
                        }
                      ),
                      rr(null, 0)
                    ] })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "p-2.5 m-2 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5", children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
                      /* @__PURE__ */ t("span", { className: "font-semibold text-slate-200 flex items-center gap-1.5 truncate", children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: "material-symbols-outlined text-blue-400",
                            style: { fontSize: "16px" },
                            children: "hard_drive"
                          }
                        ),
                        /* @__PURE__ */ e("span", { className: "truncate", children: "Yerel Disk (D:)" })
                      ] }),
                      /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-blue-400", children: [
                        na.toFixed(1),
                        "%"
                      ] })
                    ] }),
                    /* @__PURE__ */ e("div", { className: "w-full h-1.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800", children: /* @__PURE__ */ e(
                      "div",
                      {
                        style: { width: `${na}%` },
                        className: `h-full transition-all duration-300 ${na > 85 ? "bg-rose-500" : na > 65 ? "bg-amber-500" : "bg-gradient-to-r from-blue-500 to-cyan-400"}`
                      }
                    ) }),
                    /* @__PURE__ */ t("div", { className: "flex justify-between text-[10px] font-mono text-slate-400", children: [
                      /* @__PURE__ */ e("span", { children: re.formatBytes(Sa) }),
                      /* @__PURE__ */ e("span", { children: re.formatBytes(a.totalDiskQuotaBytes) })
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e(
              "div",
              {
                onMouseDown: (r) => se("left", r),
                className: "w-1 hover:w-1.5 bg-transparent hover:bg-blue-500/60 cursor-col-resize transition-all shrink-0 hidden md:block z-20",
                title: "Sol Bölmeyi Yeniden Boyutlandır (Sürükle)"
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "flex-1 flex flex-col md:flex-row overflow-hidden bg-[#0b101b] relative min-w-0", children: [
            /* @__PURE__ */ t("div", { className: "flex-1 h-full overflow-hidden relative flex flex-col min-w-0 min-h-0", children: [
              ve === "webgl_spatial" && a.enableWebGLAcceleration ? /* @__PURE__ */ e(
                En,
                {
                  nodes: tt,
                  allNodes: n,
                  selectedIds: le,
                  clipboard: I,
                  currentUser: _,
                  config: a,
                  onSelectNode: wa,
                  onSelectMany: tr,
                  onOpenNode: _t,
                  onContextMenuNode: (r, o) => Fe({ x: r.clientX, y: r.clientY, node: o }),
                  onDropNodesIntoFolder: Mt,
                  onInjectStressNodes: (r) => {
                    const o = mt(r, T);
                    Le([...n, ...o]), W(
                      "success",
                      "WebGL Stres Testi Başlatıldı",
                      `${r} sentetik düğüm GPU sahnesine eklendi.`
                    );
                  },
                  onClearStressNodes: () => {
                    const r = n.filter((o) => !o.isSyntheticStressNode);
                    Le(r), W("info", "Stres Düğümleri Temizlendi", "Sentetik düğümler kaldırıldı.");
                  }
                }
              ) : ve === "webgl_diskmap" && a.enableWebGLDiskMap ? /* @__PURE__ */ e(
                Gn,
                {
                  allNodes: n,
                  currentFolderId: T,
                  selectedIds: le,
                  currentUser: _,
                  config: a,
                  onSelectNode: wa,
                  onOpenNode: _t
                }
              ) : /* @__PURE__ */ e(
                Tn,
                {
                  nodes: tt,
                  allNodes: n,
                  viewMode: ve,
                  iconPack: Pe,
                  selectedIds: le,
                  clipboard: I,
                  renamingId: Lt,
                  sortField: ce,
                  sortDirection: Ue,
                  groupBy: qe,
                  currentUser: _,
                  config: a,
                  onSelectNode: wa,
                  onSelectMany: tr,
                  onOpenNode: _t,
                  onContextMenuNode: (r, o) => Fe({ x: r.clientX, y: r.clientY, node: o }),
                  onCommitRename: tl,
                  onCancelRename: () => yt(null),
                  onSortChange: (r) => {
                    ce === r ? st((o) => o === "asc" ? "desc" : "asc") : (Ge(r), st("asc"));
                  },
                  onDropNodesIntoFolder: Mt,
                  onExternalFilesDropped: (r, o) => Na(r, o ?? T)
                }
              ),
              (he.length > 1 || he.length === 1 && he[0].type === "folder") && /* @__PURE__ */ t(
                "div",
                {
                  "data-testid": "selection-zip-bar",
                  onClick: (r) => r.stopPropagation(),
                  className: "absolute bottom-3 left-1/2 -translate-x-1/2 z-30 max-w-[calc(100%-24px)] px-3.5 py-2 rounded-full bg-slate-950/95 border border-emerald-500/50 shadow-2xl backdrop-blur-md flex items-center gap-2.5 text-xs select-none",
                  children: [
                    /* @__PURE__ */ e("span", { className: "font-semibold text-white truncate", children: he.length === 1 ? `📁 ${he[0].name}` : `${he.length} öğe seçildi` }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => void vt(he),
                        className: "px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 shrink-0 transition shadow",
                        children: [
                          /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "15px" }, children: "folder_zip" }),
                          /* @__PURE__ */ e("span", { children: he.length === 1 ? "Klasörü ZIP İndir (.zip)" : "Seçimi ZIP İndir (.zip)" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        onClick: () => g(/* @__PURE__ */ new Set()),
                        className: "w-6 h-6 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center shrink-0 transition",
                        title: "Seçimi Temizle",
                        children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "close" })
                      }
                    )
                  ]
                }
              )
            ] }),
            a.enableDualPane && /* @__PURE__ */ t("div", { className: "w-full md:w-1/2 h-1/2 md:h-full border-t md:border-t-0 md:border-l border-slate-800 bg-[#0d1320] flex flex-col min-h-0", children: [
              /* @__PURE__ */ t("div", { className: "px-2.5 sm:px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ e(Al, { className: "w-3.5 h-3.5 text-cyan-400 shrink-0" }),
                  /* @__PURE__ */ e("span", { className: "font-semibold text-white truncate", children: i.explorer.secondaryPane }),
                  /* @__PURE__ */ t(
                    "select",
                    {
                      value: Ce || "",
                      onChange: (r) => we(r.target.value || null),
                      className: "bg-slate-950 border border-slate-700 rounded px-2 py-0.5 text-xs text-cyan-300 max-w-[140px] sm:max-w-none truncate",
                      children: [
                        /* @__PURE__ */ t("option", { value: "", children: [
                          "/ (",
                          i.explorer.rootVolume,
                          ")"
                        ] }),
                        n.filter((r) => !r.trashed && r.type === "folder").map((r) => /* @__PURE__ */ t("option", { value: r.id, children: [
                          "/",
                          r.name
                        ] }, r.id))
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    disabled: le.size === 0,
                    onClick: () => {
                      le.size !== 0 && Mt(
                        Ce || "",
                        Array.from(le)
                      );
                    },
                    className: "px-2.5 py-1 rounded bg-cyan-600/25 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-600/35 disabled:opacity-35 text-[11px] font-medium shrink-0",
                    children: i.explorer.transferHere
                  }
                )
              ] }),
              /* @__PURE__ */ e("div", { className: "flex-1 overflow-auto p-3 space-y-1.5", children: n.filter((r) => !r.trashed && r.parentId === Ce).map((r) => /* @__PURE__ */ t(
                "div",
                {
                  onDoubleClick: () => {
                    r.type === "folder" ? we(r.id) : _t(r);
                  },
                  className: "px-3 py-2 rounded-lg bg-slate-900/70 hover:bg-slate-800 border border-slate-800/80 flex items-center justify-between text-xs cursor-pointer",
                  children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 truncate", children: [
                      Tt(r, "w-5 h-5", Pe),
                      /* @__PURE__ */ e("span", { className: "text-slate-200 truncate", children: r.name })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-slate-400", children: r.security.posix.octal })
                  ]
                },
                r.id
              )) })
            ] })
          ] }),
          a.enableDetailsInspector && /* @__PURE__ */ t(et, { children: [
            y && /* @__PURE__ */ e(
              "div",
              {
                onClick: () => pe(!1),
                className: "absolute inset-0 bg-black/60 backdrop-blur-[1px] z-30 lg:hidden"
              }
            ),
            /* @__PURE__ */ e(
              "div",
              {
                onMouseDown: (r) => se("right", r),
                className: "w-1 hover:w-1.5 bg-transparent hover:bg-blue-500/60 cursor-col-resize transition-all shrink-0 hidden lg:block z-20",
                title: "Ayrıntılar Bölmesini Yeniden Boyutlandır (Sürükle)"
              }
            ),
            /* @__PURE__ */ t(
              "div",
              {
                style: { width: `${S}px` },
                className: `bg-[#0d131f] border-l border-slate-800/90 flex-col justify-between shrink-0 overflow-y-auto select-none ${y ? "absolute inset-y-0 right-0 z-40 flex max-w-[90vw] shadow-2xl lg:static" : "hidden lg:flex"}`,
                children: [
                  /* @__PURE__ */ t("div", { className: "px-4 pt-3.5 pb-2.5 border-b border-slate-800/80 flex items-start justify-between", children: [
                    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5", children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          className: "material-symbols-outlined text-blue-400 mt-0.5",
                          style: { fontSize: "20px" },
                          children: "info"
                        }
                      ),
                      /* @__PURE__ */ t("div", { children: [
                        /* @__PURE__ */ e("div", { className: "text-sm font-bold text-white leading-tight", children: "Ayrıntılar" }),
                        /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 mt-0.5", children: le.size > 1 ? `${le.size} öğe seçildi` : E ? E.type === "folder" ? i.explorer.fileFolder : `${E.extension ? E.extension.slice(1).toUpperCase() : "SYSTEM"} ${i.explorer.fileSuffix}` : "Dizin Özeti" })
                      ] })
                    ] }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        onClick: () => {
                          pe(!1), (typeof window > "u" || window.innerWidth >= 1024) && (l == null || l({ enableDetailsInspector: !1 }));
                        },
                        className: "w-6 h-6 rounded hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white",
                        title: "Kapat",
                        children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "close" })
                      }
                    )
                  ] }),
                  he.length > 1 && /* @__PURE__ */ t("div", { className: "mx-4 mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2", children: [
                    /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
                      /* @__PURE__ */ t("span", { className: "font-bold text-emerald-200", children: [
                        "Çoklu Seçim (",
                        he.length,
                        " öğe)"
                      ] }),
                      /* @__PURE__ */ t("span", { className: "font-mono text-[10px] text-emerald-300", children: [
                        he.filter((r) => r.type === "folder").length,
                        " klasör •",
                        " ",
                        he.filter((r) => r.type !== "folder").length,
                        " dosya"
                      ] })
                    ] }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => void vt(he),
                        className: "w-full px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow",
                        children: [
                          /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "folder_zip" }),
                          /* @__PURE__ */ e("span", { children: "Seçilenleri ZIP İndir (.zip)" })
                        ]
                      }
                    )
                  ] }),
                  E && Gt ? /* @__PURE__ */ t("div", { className: "p-4 space-y-4 flex-1", children: [
                    E.category === "video" && E.blobUrl ? /* @__PURE__ */ t("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ e("div", { className: "w-full rounded-xl overflow-hidden bg-black border border-slate-800/90 shadow-inner relative", children: /* @__PURE__ */ e(
                        "video",
                        {
                          src: E.blobUrl,
                          poster: E.thumbnailUrl,
                          controls: !0,
                          playsInline: !0,
                          preload: "metadata",
                          className: "w-full h-44 object-contain bg-black"
                        },
                        E.id
                      ) }),
                      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            onClick: () => Zt(E),
                            className: "flex-1 px-2.5 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-200 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition",
                            children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "15px" },
                                  children: "play_circle"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: "Medya Oynatıcıda Aç" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ e(
                          "a",
                          {
                            href: E.blobUrl,
                            download: E.name,
                            className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-medium flex items-center gap-1 transition",
                            title: "Dosyayı İndir",
                            children: /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined",
                                style: { fontSize: "14px" },
                                children: "download"
                              }
                            )
                          }
                        )
                      ] })
                    ] }) : E.category === "image" && (E.blobUrl || E.thumbnailUrl) ? /* @__PURE__ */ t("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ t(
                        "div",
                        {
                          onClick: () => _t(E),
                          className: "w-full h-44 rounded-xl bg-slate-950/90 border border-slate-800/90 flex items-center justify-center overflow-hidden shadow-inner cursor-pointer group relative",
                          title: "WebGL Shader Stüdyosunda açmak için tıklayın",
                          children: [
                            /* @__PURE__ */ e(
                              "img",
                              {
                                src: E.thumbnailUrl || E.blobUrl,
                                alt: E.name,
                                className: "w-full h-full object-contain group-hover:scale-[1.03] transition-transform"
                              }
                            ),
                            E.thumbnailMeta && /* @__PURE__ */ e(
                              "span",
                              {
                                style: { color: "#2FF58E" },
                                className: "absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/80 border border-emerald-500/40 text-[9px] font-mono font-bold text-[#2FF58E]",
                                children: E.thumbnailMeta.fromCache ? "L1/IDB CACHE HIT" : "THUMB CACHED"
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            onClick: () => qt(E),
                            className: "flex-1 px-2.5 py-1.5 rounded-lg bg-pink-600/20 hover:bg-pink-600/30 border border-pink-500/40 text-pink-200 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition",
                            children: [
                              /* @__PURE__ */ e(Vt, { className: "w-3.5 h-3.5 text-pink-400" }),
                              /* @__PURE__ */ e("span", { children: "WebGL Stüdyoda Düzenle" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            onClick: () => ka(E),
                            className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-medium flex items-center gap-1 transition",
                            title: "Görseli İndir",
                            children: /* @__PURE__ */ e(
                              "span",
                              {
                                className: "material-symbols-outlined",
                                style: { fontSize: "14px" },
                                children: "download"
                              }
                            )
                          }
                        )
                      ] })
                    ] }) : E.category === "audio" && E.blobUrl ? /* @__PURE__ */ t("div", { className: "w-full rounded-xl bg-slate-950/80 border border-slate-800/90 p-3 space-y-2.5 shadow-inner", children: [
                      /* @__PURE__ */ e("div", { className: "flex items-center justify-center py-2", children: Tt(E, "w-14 h-14", Pe) }),
                      /* @__PURE__ */ e(
                        "audio",
                        {
                          src: E.blobUrl,
                          controls: !0,
                          className: "w-full h-8"
                        },
                        E.id
                      )
                    ] }) : /* @__PURE__ */ e(
                      "div",
                      {
                        onClick: () => E.category === "video" || E.category === "audio" ? Zt(E) : void 0,
                        className: `w-full h-36 rounded-xl bg-slate-950/80 border border-slate-800/90 flex items-center justify-center p-4 shadow-inner ${E.category === "video" || E.category === "audio" ? "cursor-pointer hover:border-purple-500/50" : ""}`,
                        children: Tt(E, "w-20 h-20", Pe)
                      }
                    ),
                    /* @__PURE__ */ t("div", { children: [
                      /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-white break-words leading-snug", children: E.name }),
                      /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-400 mt-0.5", children: [
                        E.type === "folder" ? i.explorer.fileFolder : E.mimeType,
                        " ",
                        "• ",
                        lr(E)
                      ] }),
                      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 mt-3", children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            onClick: () => Jt(E),
                            className: "px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-medium flex items-center gap-1.5 transition",
                            children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "15px" },
                                  children: "share"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: "Paylaş" })
                            ]
                          }
                        ),
                        E.type === "folder" ? /* @__PURE__ */ t(
                          "button",
                          {
                            onClick: () => void vt([E]),
                            className: "px-2.5 py-1.5 rounded-md bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center gap-1 transition",
                            title: "Klasörü ve tüm alt dizinlerini ZIP olarak indir",
                            children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "15px" },
                                  children: "folder_zip"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: "ZIP İndir" })
                            ]
                          }
                        ) : /* @__PURE__ */ t(
                          "button",
                          {
                            onClick: () => ka(E),
                            className: "px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium flex items-center gap-1 transition",
                            title: "Bilgisayara İndir",
                            children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: "material-symbols-outlined",
                                  style: { fontSize: "15px" },
                                  children: "download"
                                }
                              ),
                              /* @__PURE__ */ e("span", { children: "İndir" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            onClick: () => il(E),
                            className: "px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition",
                            children: E.security.locked ? /* @__PURE__ */ t(et, { children: [
                              /* @__PURE__ */ e(Er, { className: "w-3.5 h-3.5 text-emerald-400" }),
                              /* @__PURE__ */ e("span", { children: i.explorer.unlockBtn })
                            ] }) : /* @__PURE__ */ t(et, { children: [
                              /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5 text-rose-400" }),
                              /* @__PURE__ */ e("span", { children: i.explorer.lockBtn })
                            ] })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e("div", { className: "flex items-center gap-1.5 mt-3", children: ["blue", "emerald", "amber", "rose", "purple", "cyan"].map(
                        (r) => /* @__PURE__ */ e(
                          "button",
                          {
                            onClick: () => ol(
                              E.id,
                              E.colorTag === r ? null : r
                            ),
                            className: `w-4 h-4 rounded-full border transition ${E.colorTag === r ? "scale-125 border-white" : "border-transparent opacity-60 hover:opacity-100"} ${r === "blue" ? "bg-blue-500" : r === "emerald" ? "bg-emerald-500" : r === "amber" ? "bg-amber-500" : r === "rose" ? "bg-rose-500" : r === "purple" ? "bg-purple-500" : "bg-cyan-500"}`,
                            title: r
                          },
                          r
                        )
                      ) })
                    ] }),
                    /* @__PURE__ */ t("div", { className: "pt-3 border-t border-slate-800/90 space-y-2.5 text-xs", children: [
                      /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: "Ayrıntılar" }),
                      /* @__PURE__ */ t("div", { className: "space-y-2 text-[11px]", children: [
                        /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Tür" }),
                          /* @__PURE__ */ e("div", { className: "text-slate-100 font-medium", children: E.type === "folder" ? i.explorer.fileFolder : `${E.extension ? E.extension.slice(1).toUpperCase() : "SYSTEM"} ${i.explorer.fileSuffix}` })
                        ] }),
                        /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Boyut" }),
                          /* @__PURE__ */ e("div", { className: "text-slate-100 font-mono font-medium", children: E.type === "folder" ? re.formatBytes(
                            re.computeFolderSize(
                              E.id,
                              n
                            )
                          ) : `${re.formatBytes(
                            E.size
                          )} (${E.size.toLocaleString("tr-TR")} bayt)` })
                        ] }),
                        E.imageMeta && /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Çözünürlük & Renk Paleti" }),
                          /* @__PURE__ */ t("div", { className: "text-slate-100 font-mono flex items-center gap-2 flex-wrap", children: [
                            /* @__PURE__ */ t("span", { children: [
                              E.imageMeta.width,
                              " ×",
                              " ",
                              E.imageMeta.height,
                              " px"
                            ] }),
                            E.durationSec && E.durationSec > 0 ? /* @__PURE__ */ t("span", { className: "text-purple-400", children: [
                              "• ",
                              Math.floor(E.durationSec / 60),
                              ":",
                              Math.floor(E.durationSec % 60).toString().padStart(2, "0"),
                              " ",
                              "sn"
                            ] }) : null,
                            /* @__PURE__ */ e("span", { className: "inline-flex items-center gap-1 ml-1", children: E.imageMeta.palette.map((r, o) => /* @__PURE__ */ e(
                              "span",
                              {
                                style: { backgroundColor: r },
                                className: "w-3 h-3 rounded-sm border border-white/25 inline-block",
                                title: `Dominant RGB #${o + 1}: ${r}`
                              },
                              o
                            )) })
                          ] })
                        ] }),
                        E.thumbnailMeta && /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Thumbnail Önbellek (L1 + IndexedDB)" }),
                          /* @__PURE__ */ t("div", { className: "text-cyan-300 font-mono text-[10px]", children: [
                            re.formatBytes(
                              E.thumbnailMeta.thumbByteSize
                            ),
                            " ",
                            "(",
                            E.thumbnailMeta.format,
                            ") •",
                            " ",
                            E.thumbnailMeta.generationMs,
                            " ms •",
                            " ",
                            /* @__PURE__ */ e("span", { className: "text-emerald-400 font-semibold", children: E.thumbnailMeta.fromCache ? "CACHE HIT" : "ÖNBELLEĞE YAZILDI" })
                          ] })
                        ] }),
                        E.type !== "folder" && E.checksumSha256 && /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "SHA-256 Özeti" }),
                          /* @__PURE__ */ e(
                            "div",
                            {
                              className: "text-emerald-400/90 font-mono text-[10px] truncate",
                              title: E.checksumSha256,
                              children: E.checksumSha256
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Dosya konumu" }),
                          /* @__PURE__ */ e("div", { className: "text-slate-100 font-mono break-all", children: lr(E) })
                        ] }),
                        /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Değiştirme tarihi" }),
                          /* @__PURE__ */ e("div", { className: "text-slate-100", children: new Date(E.updatedAt).toLocaleString(
                            a.locale === "en" ? "en-US" : a.locale === "de" ? "de-DE" : "tr-TR"
                          ) })
                        ] }),
                        /* @__PURE__ */ t("div", { children: [
                          /* @__PURE__ */ e("div", { className: "text-slate-400", children: "Sahip & POSIX" }),
                          /* @__PURE__ */ t("div", { className: "text-slate-100 font-mono", children: [
                            E.security.ownerName,
                            " •",
                            " ",
                            /* @__PURE__ */ t("span", { className: "text-blue-400", children: [
                              Gt.effectiveOctal,
                              " (",
                              Gt.effectiveSymbolic,
                              ")"
                            ] })
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ t("div", { className: "pt-3 border-t border-slate-800/90 space-y-2", children: [
                      /* @__PURE__ */ e("div", { className: "flex items-center justify-between text-[11px]", children: /* @__PURE__ */ t("span", { className: "font-semibold text-white", children: [
                        i.explorer.effectivePerms,
                        " (",
                        _.role.toUpperCase(),
                        ")"
                      ] }) }),
                      /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 text-[10px] font-mono", children: [
                        "read",
                        "write",
                        "delete",
                        "rename",
                        "upload",
                        "download",
                        "share",
                        "chmod",
                        "lock"
                      ].map((r) => {
                        const o = Gt.allowed[r];
                        return /* @__PURE__ */ t(
                          "div",
                          {
                            title: Gt.reasons[r],
                            className: `px-1.5 py-1 rounded border flex items-center justify-between ${o ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300" : "bg-rose-500/10 border-rose-500/30 text-rose-300"}`,
                            children: [
                              /* @__PURE__ */ e("span", { children: r }),
                              o ? /* @__PURE__ */ e(Wt, { className: "w-3 h-3 shrink-0" }) : /* @__PURE__ */ e(ja, { className: "w-3 h-3 shrink-0" })
                            ]
                          },
                          r
                        );
                      }) })
                    ] }),
                    ((nr = E.security.quota) == null ? void 0 : nr.maxBytes) && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-1", children: [
                      /* @__PURE__ */ e("div", { className: "text-[11px] font-semibold text-amber-300", children: i.explorer.customFolderQuota }),
                      /* @__PURE__ */ t("div", { className: "text-xs font-mono text-white", children: [
                        "Limit:",
                        " ",
                        re.formatBytes(E.security.quota.maxBytes)
                      ] })
                    ] }),
                    /* @__PURE__ */ e("div", { className: "pt-2", children: /* @__PURE__ */ t(
                      "button",
                      {
                        onClick: () => it(E),
                        className: "w-full px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-medium flex items-center justify-center gap-2 transition",
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              className: "material-symbols-outlined text-blue-400",
                              style: { fontSize: "16px" },
                              children: "tune"
                            }
                          ),
                          /* @__PURE__ */ t("span", { children: [
                            "Özellikler (",
                            i.explorer.aclChmodBtn,
                            ")"
                          ] })
                        ]
                      }
                    ) }),
                    a.enableAuditLog && Qa.length > 0 && /* @__PURE__ */ t("div", { className: "space-y-1.5 pt-2 border-t border-slate-800", children: [
                      /* @__PURE__ */ t("div", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5", children: [
                        /* @__PURE__ */ e($r, { className: "w-3 h-3 text-blue-400" }),
                        " ",
                        i.explorer.auditTrail
                      ] }),
                      /* @__PURE__ */ e("div", { className: "space-y-1 max-h-36 overflow-y-auto pr-1", children: Qa.slice(0, 5).map((r) => /* @__PURE__ */ t(
                        "div",
                        {
                          className: "p-1.5 rounded bg-slate-900/90 border border-slate-800/80 text-[10px]",
                          children: [
                            /* @__PURE__ */ t("div", { className: "flex items-center justify-between font-mono", children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: r.status === "denied" ? "text-rose-400 font-semibold" : "text-emerald-400 font-semibold",
                                  children: r.action
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "text-slate-500", children: r.timestamp })
                            ] }),
                            /* @__PURE__ */ e("p", { className: "text-slate-400 mt-0.5 line-clamp-1", children: r.details })
                          ]
                        },
                        r.id
                      )) })
                    ] })
                  ] }) : /* @__PURE__ */ e("div", { className: "p-6 text-center text-xs text-slate-500 my-auto", children: i.explorer.emptyInspector })
                ]
              }
            )
          ] })
        ] }),
        a.enableStatusBar && /* @__PURE__ */ t("div", { className: "px-2.5 sm:px-3.5 py-1 bg-[#080c14] border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 select-none", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 sm:gap-3 min-w-0", children: [
            /* @__PURE__ */ t("span", { className: "truncate", children: [
              /* @__PURE__ */ e("strong", { className: "text-slate-200", children: tt.length }),
              " ",
              i.explorer.statusListed
            ] }),
            le.size > 0 && /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ e("span", { children: "|" }),
              /* @__PURE__ */ t("span", { className: "text-blue-400 font-medium truncate", children: [
                le.size,
                " ",
                i.explorer.statusSelected,
                " (",
                re.formatBytes(
                  he.reduce((r, o) => r + o.size, 0)
                ),
                ")"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 sm:gap-3 shrink-0", children: [
            (() => {
              const r = bt.getStats();
              return r.l1Entries > 0 ? /* @__PURE__ */ t(
                "span",
                {
                  className: "hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-300",
                  title: "2 Katmanlı Thumbnail Önbelleği (L1 Bellek LRU + L2 IndexedDB)",
                  children: [
                    /* @__PURE__ */ t("span", { children: [
                      "Thumb Cache: ",
                      r.l1Entries,
                      " öğe"
                    ] }),
                    /* @__PURE__ */ e("span", { children: "•" }),
                    /* @__PURE__ */ e("span", { children: re.formatBytes(r.totalThumbBytes) })
                  ]
                }
              ) : null;
            })(),
            /* @__PURE__ */ t("span", { className: "hidden sm:inline font-mono text-slate-400", children: [
              i.explorer.statusFreeSpace,
              " ",
              re.formatBytes(
                Math.max(0, a.totalDiskQuotaBytes - Sa)
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-0.5 bg-slate-900 p-0.5 rounded border border-slate-800", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => Ne("details"),
                  className: `p-1 rounded transition ${ve === "details" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`,
                  title: i.explorer.viewDetails,
                  children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "table_rows" })
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => Ne("large_icons"),
                  className: `p-1 rounded transition ${ve === "large_icons" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`,
                  title: i.explorer.viewLarge,
                  children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "grid_view" })
                }
              ),
              a.enableWebGLAcceleration && /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => Ne("webgl_spatial"),
                  className: `p-1 rounded transition ${ve === "webgl_spatial" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`,
                  title: i.explorer.webglScene,
                  children: /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "14px" }, children: "memory" })
                }
              )
            ] })
          ] })
        ] }),
        a.enableContextMenu && Te && /* @__PURE__ */ e(
          "div",
          {
            style: {
              left: Math.max(8, Math.min(Te.x, window.innerWidth - 250)),
              top: Math.max(8, Math.min(Te.y, window.innerHeight - 360))
            },
            onClick: (r) => r.stopPropagation(),
            className: "fixed z-50 w-60 max-w-[calc(100vw-16px)] bg-[#111827]/95 backdrop-blur-md border border-slate-700 rounded-xl shadow-2xl py-1.5 text-xs text-slate-200",
            children: Te.node ? /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    _t(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-blue-600/30 flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2 font-medium", children: [
                      /* @__PURE__ */ e(Ir, { className: "w-3.5 h-3.5 text-blue-400" }),
                      " ",
                      i.explorer.ctxOpen
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: "Enter" })
                  ]
                }
              ),
              Te.node.type !== "folder" && /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => {
                    ka(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-cyan-600/20 flex items-center justify-between text-cyan-300",
                  children: /* @__PURE__ */ t("span", { className: "flex items-center gap-2 font-medium", children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: "material-symbols-outlined",
                        style: { fontSize: "16px" },
                        children: "download"
                      }
                    ),
                    /* @__PURE__ */ e("span", { children: "Bilgisayara İndir" })
                  ] })
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  onClick: () => {
                    const r = he.length > 1 && le.has(Te.node.id) ? he : [Te.node];
                    vt(r), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-emerald-600/20 flex items-center justify-between text-emerald-300",
                  children: /* @__PURE__ */ t("span", { className: "flex items-center gap-2 font-medium", children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: "material-symbols-outlined",
                        style: { fontSize: "16px" },
                        children: "folder_zip"
                      }
                    ),
                    /* @__PURE__ */ e("span", { children: he.length > 1 && le.has(Te.node.id) ? `Seçimi ZIP Olarak İndir (${he.length})` : Te.node.type === "folder" ? "Klasörü ZIP Olarak İndir (.zip)" : "ZIP Olarak İndir (.zip)" })
                  ] })
                }
              ),
              Te.node.type === "folder" && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    ue(Te.node.id, "volume"), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-blue-600/20 flex items-center justify-between text-blue-300",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2 font-medium", children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          className: "material-symbols-outlined",
                          style: { fontSize: "16px" },
                          children: "tab"
                        }
                      ),
                      /* @__PURE__ */ e("span", { children: "Yeni Sekmede Aç" })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: "Orta Tık" })
                  ]
                }
              ),
              Te.node.category === "image" && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    qt(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-pink-600/25 flex items-center gap-2 text-pink-300",
                  children: [
                    /* @__PURE__ */ e(Vt, { className: "w-3.5 h-3.5" }),
                    " ",
                    i.explorer.ctxShader
                  ]
                }
              ),
              Te.node.type === "archive" && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    ll(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-emerald-600/25 flex items-center gap-2 text-emerald-300",
                  children: [
                    /* @__PURE__ */ e(Tl, { className: "w-3.5 h-3.5" }),
                    " ",
                    i.explorer.ctxExtract
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    g(/* @__PURE__ */ new Set([Te.node.id])), Dt("cut"), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(ql, { className: "w-3.5 h-3.5 text-amber-400" }),
                      " ",
                      i.explorer.cut
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: "Ctrl+X" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    g(/* @__PURE__ */ new Set([Te.node.id])), Dt("copy"), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Ka, { className: "w-3.5 h-3.5 text-blue-400" }),
                      " ",
                      i.explorer.copy
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: "Ctrl+C" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    yt(Te.node.id), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Wl, { className: "w-3.5 h-3.5 text-purple-400" }),
                      " ",
                      i.explorer.rename
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400", children: "F2" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    sl(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ e(Ya, { className: "w-3.5 h-3.5 text-amber-400" }),
                    /* @__PURE__ */ e("span", { children: Te.node.starred ? i.explorer.ctxStarRemove : i.explorer.ctxStarAdd })
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    it(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-indigo-600/25 flex items-center justify-between text-indigo-300 font-medium",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Ea, { className: "w-3.5 h-3.5" }),
                      " ",
                      i.explorer.permissionsAcl
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono", children: Te.node.security.posix.octal })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    Jt(Te.node), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ e(ua, { className: "w-3.5 h-3.5 text-emerald-400" }),
                    " ",
                    i.explorer.ctxShare
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-800" }),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    g(/* @__PURE__ */ new Set([Te.node.id])), la(!1), Fe(null);
                  },
                  className: "w-full px-3.5 py-1.5 hover:bg-rose-500/20 text-rose-300 flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Gr, { className: "w-3.5 h-3.5" }),
                      " ",
                      i.explorer.ctxDelete
                    ] }),
                    /* @__PURE__ */ e("span", { className: "text-[10px] font-mono", children: "Del" })
                  ]
                }
              )
            ] }) : /* @__PURE__ */ t(et, { children: [
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    ar(), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ e(Rl, { className: "w-3.5 h-3.5 text-blue-400" }),
                    " ",
                    i.explorer.newFolder
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    ra(), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ e(Fl, { className: "w-3.5 h-3.5 text-emerald-400" }),
                    " ",
                    i.explorer.newFile
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    var r;
                    (r = ta.current) == null || r.click(), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2 text-cyan-300",
                  children: [
                    /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "upload_file" }),
                    /* @__PURE__ */ e("span", { children: "Bilgisayardan Dosya Yükle..." })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    var r;
                    (r = aa.current) == null || r.click(), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2 text-amber-300",
                  children: [
                    /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "drive_folder_upload" }),
                    /* @__PURE__ */ e("span", { children: "Bilgisayardan Klasör Yükle..." })
                  ]
                }
              ),
              tt.length > 0 && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    vt(
                      he.length > 0 ? he : tt
                    ), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-emerald-600/20 flex items-center gap-2 text-emerald-300",
                  children: [
                    /* @__PURE__ */ e("span", { className: "material-symbols-outlined", style: { fontSize: "16px" }, children: "folder_zip" }),
                    /* @__PURE__ */ e("span", { children: he.length > 0 ? `Seçimi ZIP İndir (${he.length} öğe)` : "Bu Klasörü ZIP Olarak İndir (.zip)" })
                  ]
                }
              ),
              I.mode && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    $t(T), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-emerald-600/20 text-emerald-300 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ e(zl, { className: "w-3.5 h-3.5" }),
                    " ",
                    i.explorer.paste,
                    " (Ctrl+V)"
                  ]
                }
              ),
              Ze && /* @__PURE__ */ t(
                "button",
                {
                  onClick: () => {
                    it(Ze), Fe(null);
                  },
                  className: "w-full px-3.5 py-2 hover:bg-slate-800 flex items-center gap-2 text-indigo-300",
                  children: [
                    /* @__PURE__ */ e(Ea, { className: "w-3.5 h-3.5" }),
                    " ",
                    i.explorer.ctxFolderPerm
                  ]
                }
              )
            ] })
          }
        ),
        gt && /* @__PURE__ */ t(
          "div",
          {
            className: `fixed bottom-4 sm:bottom-6 left-3 right-3 sm:left-auto sm:right-6 z-50 sm:max-w-md rounded-xl p-3.5 sm:p-4 border shadow-2xl backdrop-blur-md flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 ${gt.type === "error" ? "bg-rose-950/95 border-rose-500/60 text-rose-100" : gt.type === "info" ? "bg-slate-900/95 border-blue-500/50 text-slate-100" : "bg-emerald-950/95 border-emerald-500/60 text-emerald-100"}`,
            children: [
              gt.type === "error" ? /* @__PURE__ */ e(Tr, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }) : /* @__PURE__ */ e(Wt, { className: "w-5 h-5 text-emerald-400 shrink-0 mt-0.5" }),
              /* @__PURE__ */ t("div", { className: "text-xs", children: [
                /* @__PURE__ */ e("div", { className: "font-bold", children: gt.title }),
                /* @__PURE__ */ e("div", { className: "text-slate-300 mt-0.5 leading-relaxed", children: gt.message })
              ] })
            ]
          }
        ),
        Rt && /* @__PURE__ */ e(
          Wn,
          {
            node: Rt,
            allNodes: n,
            currentUser: _,
            config: a,
            onClose: () => it(null),
            onSaveSecurity: nl
          }
        ),
        pa && /* @__PURE__ */ e(
          Kn,
          {
            node: pa,
            canWrite: Je.allowed.write,
            writeDenialReason: Je.reasons.write,
            onClose: () => qt(null),
            onSaveAsNewFile: (r, o, p, h) => ra(r, o, p, "image", h)
          }
        ),
        Bt && /* @__PURE__ */ e(
          qn,
          {
            node: Bt,
            canWrite: de.evaluateNodePermissions(
              Bt,
              _,
              n,
              a
            ).allowed.write,
            denialReason: de.evaluateNodePermissions(
              Bt,
              _,
              n,
              a
            ).reasons.write,
            onClose: () => Xa(null),
            onSaveContent: (r, o) => {
              const p = n.map(
                (h) => h.id === r ? {
                  ...h,
                  content: o,
                  updatedAt: (/* @__PURE__ */ new Date()).toISOString()
                } : h
              );
              Le(p), W("success", "Dosya İçeriği Kaydedildi", `"${Bt.name}" güncellendi.`);
            }
          }
        ),
        ha && /* @__PURE__ */ e(
          Jn,
          {
            node: ha,
            onClose: () => Jt(null),
            onSaveShareConfig: (r, o) => {
              const p = n.map(
                (h) => h.id === r ? { ...h, shareLink: o } : h
              );
              Le(p), W(
                "success",
                o ? "Paylaşım Bağlantısı Aktif" : "Paylaşım Kaldırıldı",
                `"${ha.name}" paylaşım ayarları güncellendi.`
              );
            }
          }
        ),
        Wr && he.length > 0 && /* @__PURE__ */ e(
          Zn,
          {
            nodes: he,
            onClose: () => Za(!1),
            onApplyBatchRename: (r) => {
              const o = new Map(r.map((h) => [h.id, h.newName])), p = n.map(
                (h) => o.has(h.id) ? { ...h, name: o.get(h.id) } : h
              );
              Le(p), W(
                "success",
                "Toplu Adlandırma Tamamlandı",
                `${r.length} öğe yeniden adlandırıldı.`
              );
            }
          }
        ),
        ba && /* @__PURE__ */ e(
          Qn,
          {
            conflicts: ba,
            onClose: () => fa(null),
            onResolve: (r) => {
              var o;
              return $t(((o = ba[0]) == null ? void 0 : o.targetParentId) ?? T, r);
            }
          }
        ),
        qa && /* @__PURE__ */ e(
          es,
          {
            node: qa,
            onClose: () => Zt(null)
          }
        ),
        Vr && Qt.length > 0 && /* @__PURE__ */ e(
          an,
          {
            queue: Qt,
            isMinimized: Yr,
            onToggleMinimize: () => ya((r) => !r),
            onCloseTray: () => xa(!1),
            onClearCompleted: () => Ot(
              (r) => r.filter((o) => o.status === "uploading" || o.status === "queued")
            ),
            onCancelItem: Qr,
            onCancelAll: el,
            onLocateNode: (r, o) => {
              O(r, "volume"), o && g(/* @__PURE__ */ new Set([o]));
            }
          }
        )
      ]
    }
  );
}, Os = ({
  size: a = 40,
  className: l = ""
}) => {
  const s = hl().replace(/:/g, "");
  return /* @__PURE__ */ e(
    "div",
    {
      style: { width: a, height: a },
      className: `relative inline-flex items-center justify-center select-none shrink-0 ${l}`,
      children: /* @__PURE__ */ t(
        "svg",
        {
          width: a,
          height: a,
          viewBox: "0 0 120 120",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          className: "relative z-10",
          children: [
            /* @__PURE__ */ t("defs", { children: [
              /* @__PURE__ */ e("clipPath", { id: `hyp_clip_${s}`, children: /* @__PURE__ */ e("path", { d: "M28 12H58C65.5 12 71.2 16.5 74.2 22H90C101.046 22 110 30.9543 110 42V86C110 98.1503 100.15 108 88 108H32C19.8497 108 10 98.1503 10 86V30C10 20.0589 18.0589 12 28 12Z" }) }),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_back_${s}`,
                  x1: "14",
                  y1: "12",
                  x2: "76",
                  y2: "82",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0088FF" }),
                    /* @__PURE__ */ e("stop", { offset: "50%", stopColor: "#0052C8" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#002266" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_facet_${s}`,
                  x1: "16",
                  y1: "14",
                  x2: "58",
                  y2: "58",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#38C8FF", stopOpacity: "0.42" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#002266", stopOpacity: "0.05" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_mid_${s}`,
                  x1: "88",
                  y1: "20",
                  x2: "18",
                  y2: "98",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#14EEEC" }),
                    /* @__PURE__ */ e("stop", { offset: "38%", stopColor: "#00B8FF" }),
                    /* @__PURE__ */ e("stop", { offset: "76%", stopColor: "#006BE6" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#00389E" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_front_${s}`,
                  x1: "104",
                  y1: "32",
                  x2: "16",
                  y2: "108",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#2FF58E" }),
                    /* @__PURE__ */ e("stop", { offset: "36%", stopColor: "#10DC9E" }),
                    /* @__PURE__ */ e("stop", { offset: "70%", stopColor: "#00B2E8" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#006AE0" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_fold_${s}`,
                  x1: "12",
                  y1: "62",
                  x2: "82",
                  y2: "108",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#2FF58E", stopOpacity: "0.88" }),
                    /* @__PURE__ */ e("stop", { offset: "55%", stopColor: "#00C4F0", stopOpacity: "0.45" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#004EC2", stopOpacity: "0.15" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_rim_front_${s}`,
                  x1: "106",
                  y1: "36",
                  x2: "16",
                  y2: "88",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#B0FFD4", stopOpacity: "0.95" }),
                    /* @__PURE__ */ e("stop", { offset: "50%", stopColor: "#5CEEFF", stopOpacity: "0.55" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0077FF", stopOpacity: "0.1" })
                  ]
                }
              ),
              /* @__PURE__ */ t(
                "linearGradient",
                {
                  id: `hyp_rim_mid_${s}`,
                  x1: "96",
                  y1: "22",
                  x2: "14",
                  y2: "72",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#9EFFFF", stopOpacity: "0.9" }),
                    /* @__PURE__ */ e("stop", { offset: "55%", stopColor: "#38C8FF", stopOpacity: "0.5" }),
                    /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#0044AA", stopOpacity: "0.1" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ t("g", { clipPath: `url(#hyp_clip_${s})`, children: [
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M28 12H58C65.5 12 71.2 16.5 74.2 22H90C101.046 22 110 30.9543 110 42V86C110 98.1503 100.15 108 88 108H32C19.8497 108 10 98.1503 10 86V30C10 20.0589 18.0589 12 28 12Z",
                  fill: `url(#hyp_back_${s})`
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M28 12H54L34 62H10V30C10 20.0589 18.0589 12 28 12Z",
                  fill: `url(#hyp_facet_${s})`
                }
              ),
              /* @__PURE__ */ e(
                "rect",
                {
                  x: "22",
                  y: "22",
                  width: "24",
                  height: "5",
                  rx: "2.5",
                  fill: "#67E8F9",
                  fillOpacity: "0.55"
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M10 66C18 69 27 66 35 55L55 29C60.5 22 68 19.5 77 19.5H110V45H10V66Z",
                  fill: "#001238",
                  fillOpacity: "0.38"
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M10 68.5C18.5 71.5 27.5 68 35.8 57.2L56.2 30.8C61.4 24.2 68.6 22 77.5 22H90C101.046 22 110 30.9543 110 42V86C110 98.1503 100.15 108 88 108H32C19.8497 108 10 98.1503 10 86V68.5Z",
                  fill: `url(#hyp_mid_${s})`
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M11 69.2C18.8 71.8 27.6 68.2 35.8 57.5L56.2 31.2C61.4 24.6 68.6 22.75 77.5 22.75H90",
                  stroke: `url(#hyp_rim_mid_${s})`,
                  strokeWidth: "1.5",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M10 86C22 89 35 83 45 69L63 44C69 35.8 77.5 32 88 32H110V60H10V86Z",
                  fill: "#001845",
                  fillOpacity: "0.36"
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M10 88C22.5 90.8 35.4 84.8 45.6 70.6L63.8 45.4C69.6 37.4 77.8 34 88.2 34H110V86C110 98.1503 100.15 108 88 108H32C19.8497 108 10 98.1503 10 86V88Z",
                  fill: `url(#hyp_front_${s})`
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M11 88.5C22.8 91.2 35.5 85.2 45.6 71L63.8 45.8C69.6 37.8 77.8 34.75 88.2 34.75H109",
                  stroke: `url(#hyp_rim_front_${s})`,
                  strokeWidth: "1.5",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ e(
                "path",
                {
                  d: "M10 54H26C33.5 54 39.8 57.8 44.2 64.2L58.5 85.2C64.2 93.6 73.2 98 84.5 98H106.5C102.8 104 95.9 108 88 108H32C19.8497 108 10 98.1503 10 86V54Z",
                  fill: `url(#hyp_fold_${s})`
                }
              )
            ] })
          ]
        }
      )
    }
  );
}, ls = {
  SRP: {
    label: "S • Single Responsibility",
    colorClass: "bg-blue-500/15 text-blue-300 border-blue-500/35"
  },
  OCP: {
    label: "O • Open/Closed Principle",
    colorClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
  },
  LSP: {
    label: "L • Liskov Substitution",
    colorClass: "bg-amber-500/15 text-amber-300 border-amber-500/35"
  },
  ISP: {
    label: "I • Interface Segregation",
    colorClass: "bg-purple-500/15 text-purple-300 border-purple-500/35"
  },
  DIP: {
    label: "D • Dependency Inversion",
    colorClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/35"
  }
}, Xe = ({
  id: a,
  title: l,
  language: s,
  code: d,
  solidPrinciple: i,
  description: c,
  showLineNumbers: n = !0
}) => {
  const [m, b] = F(!1), v = Ve(
    () => Ft.tokenizeCode(d.trimEnd(), s),
    [d, s]
  ), j = () => {
    navigator.clipboard.writeText(d), b(!0), setTimeout(() => b(!1), 2e3);
  }, N = i ? ls[i] : null;
  return /* @__PURE__ */ t(
    "div",
    {
      id: a,
      "data-codeblock-id": a,
      className: "code-surface-dark rounded-xl overflow-hidden border border-slate-800/90 bg-[#060911] my-4 shadow-xl scroll-mt-20",
      children: [
        /* @__PURE__ */ t("div", { className: "px-3 sm:px-4 py-2 sm:py-2.5 bg-[#0c1220] border-b border-slate-800/90 flex items-center justify-between gap-2 sm:gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden", children: [
            /* @__PURE__ */ t("div", { className: "hidden xs:flex sm:flex items-center gap-1.5 mr-1 shrink-0", children: [
              /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500/80" }),
              /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400/80" }),
              /* @__PURE__ */ e("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500/80" })
            ] }),
            /* @__PURE__ */ e(
              "span",
              {
                className: "material-symbols-outlined text-blue-400 shrink-0",
                style: { fontSize: "16px" },
                children: "code_blocks"
              }
            ),
            /* @__PURE__ */ e(
              "span",
              {
                className: "text-[11px] sm:text-xs font-mono font-semibold text-slate-100 truncate",
                title: l,
                children: l
              }
            ),
            /* @__PURE__ */ e("span", { className: "px-1.5 sm:px-2 py-0.5 text-[10px] font-mono uppercase rounded bg-slate-800 text-cyan-300 border border-slate-700 shrink-0", children: s }),
            /* @__PURE__ */ t("span", { className: "hidden sm:inline text-[10px] font-mono text-slate-400 shrink-0", children: [
              v.length,
              " satır"
            ] }),
            N && /* @__PURE__ */ e(
              "span",
              {
                className: `hidden md:inline-flex px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full border shrink-0 ${N.colorClass}`,
                children: N.label
              }
            )
          ] }),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: j,
              className: "px-2 sm:px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] sm:text-xs text-slate-200 flex items-center gap-1 sm:gap-1.5 transition shrink-0",
              children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: `material-symbols-outlined ${m ? "text-emerald-400" : "text-slate-300"}`,
                    style: { fontSize: "15px" },
                    children: m ? "check_circle" : "content_copy"
                  }
                ),
                /* @__PURE__ */ e("span", { className: "hidden xs:inline sm:inline", children: m ? "Kopyalandı" : "Kodu Kopyala" })
              ]
            }
          )
        ] }),
        c && /* @__PURE__ */ t("div", { className: "px-3 sm:px-4 py-2 bg-[#090e1a] border-b border-slate-800/70 text-[11px] text-slate-300 flex items-start sm:items-center gap-2", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "material-symbols-outlined text-amber-400 shrink-0 mt-0.5 sm:mt-0",
              style: { fontSize: "15px" },
              children: "lightbulb"
            }
          ),
          /* @__PURE__ */ e("span", { children: c })
        ] }),
        /* @__PURE__ */ e("div", { className: "p-2.5 sm:p-3.5 overflow-x-auto font-mono text-[11px] sm:text-xs leading-relaxed select-text", children: /* @__PURE__ */ e("table", { className: "w-full border-collapse", children: /* @__PURE__ */ e("tbody", { children: v.map((z, D) => /* @__PURE__ */ t(
          "tr",
          {
            className: "hover:bg-slate-900/60 transition-colors",
            children: [
              n && /* @__PURE__ */ e("td", { className: "select-none pr-4 text-right text-[11px] text-slate-600 w-9 align-top", children: D + 1 }),
              /* @__PURE__ */ e("td", { className: "whitespace-pre text-slate-200", children: z.map((w, R) => /* @__PURE__ */ e(
                "span",
                {
                  "data-token-type": w.type,
                  className: Ft.getTokenClassName(
                    w.type
                  ),
                  children: w.value
                },
                R
              )) })
            ]
          },
          D
        )) }) }) })
      ]
    }
  );
}, ns = [
  { id: "blue", label: "Apple / Win11 Blue", hex: "#2997ff" },
  { id: "emerald", label: "Emerald Mint", hex: "#10b981" },
  { id: "violet", label: "Royal Violet", hex: "#8b5cf6" },
  { id: "amber", label: "Solar Amber", hex: "#f59e0b" },
  { id: "rose", label: "Crimson Rose", hex: "#f43f5e" },
  { id: "cyan", label: "Cyber Cyan", hex: "#06b6d4" }
], $s = ({
  config: a,
  onUpdateConfig: l
}) => {
  const { dict: s } = Yt(), [d, i] = F(!1), c = `import { FileManGL } from 'filemangl';
import 'filemangl/style.css';
// i18n JSON dictionaries: src/core/i18n/locales/tr.json | en.json | de.json | ru.json

const fileManagerConfig = ${JSON.stringify(a, null, 2)};

export default function App() {
  return (
    <FileManGL
      config={fileManagerConfig}
      onConfigChange={(patch) => console.log('Config updated:', patch)}
    />
  );
}`, n = [
    { key: "enableRibbonToolbar", label: "Windows 11 Ribbon Toolbar", group: "ui" },
    { key: "enableDualPane", label: "Dual-Pane (Total Commander Mode)", group: "ui" },
    { key: "enableFolderTree", label: "Directory Tree Sidebar", group: "ui" },
    { key: "enableDetailsInspector", label: "Security & Metadata Inspector", group: "ui" },
    { key: "enableBreadcrumbs", label: "Address Bar & Breadcrumbs", group: "ui" },
    { key: "enableStatusBar", label: "Status Bar", group: "ui" },
    { key: "enableContextMenu", label: "Right-Click Context Menu", group: "ui" },
    { key: "enableRubberBandSelection", label: "Rubber-Band Marquee Multi-Select", group: "ui" },
    { key: "showFileExtensions", label: "Show File Extensions (.ts, .png)", group: "ui" },
    { key: "showPosixBadgesOnItems", label: "Show POSIX (0755) Badges", group: "security" },
    {
      key: "strictPermissionEnforcement",
      label: "Strict Permission Engine (ACL + POSIX)",
      group: "security"
    },
    {
      key: "respectFolderLocks",
      label: "Immutable Folder/File Lock Protection",
      group: "security"
    },
    { key: "enableAuditLog", label: "Live Security Audit Trail", group: "security" },
    { key: "enableWebGLAcceleration", label: "WebGL 60FPS Spatial Grid Engine", group: "webgl" },
    { key: "enableWebGLImageShaderStudio", label: "WebGL GLSL Image Shader Studio", group: "webgl" },
    { key: "enableWebGLDiskMap", label: "WebGL 3D Cushion Disk Map", group: "webgl" },
    { key: "enableArchiveCompression", label: "ZIP Archive & Extract Engine", group: "webgl" },
    { key: "enableBatchRename", label: "Batch Rename Engine", group: "webgl" }
  ];
  return /* @__PURE__ */ t("div", { className: "bg-[#0d1320] border border-slate-800/90 rounded-2xl p-5 shadow-xl space-y-5", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("div", { className: "p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400", children: /* @__PURE__ */ e(Or, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-white", children: s.configurator.title }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-400", children: s.configurator.subtitle })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2", children: [
        Object.entries(bl).map(([m, b]) => /* @__PURE__ */ t(
          "button",
          {
            onClick: () => l(b.patch),
            className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/50 text-xs font-medium text-slate-200 transition flex items-center gap-1.5",
            title: b.description,
            children: [
              /* @__PURE__ */ e(Vt, { className: "w-3.5 h-3.5 text-blue-400" }),
              b.label
            ]
          },
          m
        )),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: () => i(!d),
            className: "px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white flex items-center gap-1.5 shadow-lg shadow-emerald-600/20",
            children: [
              /* @__PURE__ */ e(Pr, { className: "w-4 h-4" }),
              " ",
              s.configurator.exportJsxBtn
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-5 gap-4", children: [
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ t("label", { className: "block text-[11px] font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5", children: [
          /* @__PURE__ */ e(Ol, { className: "w-3.5 h-3.5 text-blue-400" }),
          " ",
          s.configurator.languageLabel
        ] }),
        /* @__PURE__ */ e(
          "select",
          {
            value: a.locale,
            onChange: (m) => l({ locale: m.target.value }),
            className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono",
            children: ca.map((m) => /* @__PURE__ */ t("option", { value: m.code, children: [
              m.flag,
              " ",
              m.label,
              " (",
              m.code,
              ".json)"
            ] }, m.code))
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ t("label", { className: "block text-[11px] font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5", children: [
          /* @__PURE__ */ e(Wa, { className: "w-3.5 h-3.5 text-blue-400" }),
          " ",
          s.configurator.quotaLabel
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "range",
              min: 150,
              max: 2048,
              step: 50,
              value: Math.round(a.totalDiskQuotaBytes / (1024 * 1024)),
              onChange: (m) => l({
                totalDiskQuotaBytes: parseInt(m.target.value, 10) * 1024 * 1024
              }),
              className: "flex-1 accent-blue-500"
            }
          ),
          /* @__PURE__ */ t("span", { className: "font-mono text-xs font-bold text-blue-400 w-16 text-right", children: [
            Math.round(a.totalDiskQuotaBytes / (1024 * 1024)),
            " MB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ e("label", { className: "block text-[11px] font-semibold text-slate-400 mb-1.5", children: s.configurator.driverLabel }),
        /* @__PURE__ */ t(
          "select",
          {
            value: a.driverType,
            onChange: (m) => l({
              driverType: m.target.value
            }),
            className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono",
            children: [
              /* @__PURE__ */ e("option", { value: "vfs_localstorage", children: "VfsLocalStorageDriver (VFS)" }),
              /* @__PURE__ */ e("option", { value: "vfs_memory", children: "VfsMemoryDriver (RAM Disk)" }),
              /* @__PURE__ */ e("option", { value: "rest_connector", children: "RestConnectorDriver (Laravel / Node.js)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ e("label", { className: "block text-[11px] font-semibold text-slate-400 mb-1.5", children: s.configurator.mountLabel }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: a.mountPath,
            onChange: (m) => l({ mountPath: m.target.value }),
            className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-emerald-400"
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ e("label", { className: "block text-[11px] font-semibold text-slate-400 mb-1.5", children: s.configurator.blockedExtLabel }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: a.globalBlockedExtensions.join(", "),
            onChange: (m) => l({
              globalBlockedExtensions: m.target.value.split(",").map((b) => b.trim()).filter(Boolean)
            }),
            className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-rose-300"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ t("label", { className: "block text-[11px] font-semibold text-slate-400 mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(Jl, { className: "w-3.5 h-3.5 text-blue-400" }),
            "Köşe Geometrisi (borderRadius)"
          ] }),
          /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-blue-400", children: String(a.borderRadius ?? "squircle") })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5", children: [
          { id: "sharp", label: "Sharp (4px)" },
          { id: "squircle", label: "Squircle (12px)" },
          { id: "pill", label: "Pill (18px)" }
        ].map((m) => {
          const b = (a.borderRadius ?? "squircle") === m.id;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => l({ borderRadius: m.id }),
              className: `px-2.5 py-1.5 rounded-lg border text-xs font-medium transition ${b ? "bg-blue-600/20 border-blue-500 text-blue-300 font-semibold" : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,
              children: m.label
            },
            m.id
          );
        }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ t("label", { className: "block text-[11px] font-semibold text-slate-400 mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(en, { className: "w-3.5 h-3.5 text-blue-400" }),
            "Yazı Ölçeği (fontScale — SheetGL Standart)"
          ] }),
          /* @__PURE__ */ t("span", { className: "font-mono text-xs font-bold text-blue-400", children: [
            "%",
            a.fontScale ?? 100
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "range",
              min: 85,
              max: 125,
              step: 5,
              value: a.fontScale ?? 100,
              onChange: (m) => l({ fontScale: parseInt(m.target.value, 10) }),
              className: "flex-1 accent-blue-500"
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => l({ fontScale: 100 }),
              className: "px-2 py-1 rounded bg-slate-950 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white",
              children: "%100"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/70 border border-slate-800", children: [
        /* @__PURE__ */ t("label", { className: "block text-[11px] font-semibold text-slate-400 mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ t("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ e(Kl, { className: "w-3.5 h-3.5 text-blue-400" }),
            "Tema Vurgu Rengi & Kalıtsallık"
          ] }),
          /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-slate-400", children: a.accentColor || "Host (--uxu-primary)" })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
            ns.map((m) => {
              const b = (a.accentColor || "").toLowerCase() === m.hex.toLowerCase();
              return /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: m.label,
                  onClick: () => l({ accentColor: m.hex }),
                  style: { backgroundColor: m.hex },
                  className: `w-6 h-6 rounded-full border transition transform ${b ? "scale-110 border-white ring-2 ring-white/40" : "border-white/20 opacity-80 hover:opacity-100"}`
                },
                m.id
              );
            }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "color",
                value: a.accentColor || "#2997ff",
                onChange: (m) => l({ accentColor: m.target.value }),
                title: "Özel Vurgu Rengi Seç",
                className: "w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0"
              }
            )
          ] }),
          a.accentColor && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => l({ accentColor: void 0 }),
              className: "px-2 py-1 rounded bg-slate-950 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white",
              children: "Host Miras"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5", children: n.map((m) => {
      const b = !!a[m.key];
      return /* @__PURE__ */ t(
        "label",
        {
          className: `px-3 py-2 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition ${b ? "bg-slate-900/90 border-slate-700 text-slate-100" : "bg-slate-950/50 border-slate-800/60 text-slate-500"}`,
          children: [
            /* @__PURE__ */ t("span", { className: "flex items-center gap-2", children: [
              m.group === "webgl" ? /* @__PURE__ */ e(Ha, { className: "w-3.5 h-3.5 text-purple-400 shrink-0" }) : m.group === "security" ? /* @__PURE__ */ e(Zl, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }) : /* @__PURE__ */ e(Hl, { className: "w-3.5 h-3.5 text-blue-400 shrink-0" }),
              /* @__PURE__ */ e("span", { children: m.label })
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: b,
                onChange: (v) => l({ [m.key]: v.target.checked }),
                className: "accent-blue-500 rounded"
              }
            )
          ]
        },
        m.key
      );
    }) }),
    d && /* @__PURE__ */ e(
      Xe,
      {
        id: "config_jsx_export",
        title: "App.tsx — Canlı SOLID Konfigürasyon JSX Çıktısı",
        language: "tsx",
        solidPrinciple: "DIP",
        description: "Aşağıdaki kod seçtiğiniz tüm özellik bayraklarını, kota limitlerini ve sürücü ayarlarını içerir.",
        code: c
      }
    )
  ] });
}, Pa = [
  // 1. Depolama, Sürücü & Kota Ayarları
  {
    prop: "volumeName",
    category: "storage",
    type: "string",
    defaultVal: "'KURUMSAL_BULUT_VFS'",
    description: "Sol klasör ağacında, sekme başlığında ve durum çubuğunda görünen kök disk / sürücü adı."
  },
  {
    prop: "mountPath",
    category: "storage",
    type: "string",
    defaultVal: "'/var/www/storage/workspace'",
    description: "REST sunucu sürücüsünün (Laravel / Node.js) bağlandığı fiziksel veya sanal kök dizin yolu."
  },
  {
    prop: "driverType",
    category: "storage",
    type: "'vfs_localstorage' | 'vfs_memory' | 'rest_connector'",
    defaultVal: "'vfs_localstorage'",
    description: "Depolama motoru: Tarayıcı kalıcı VFS (vfs_localstorage), RAM disk (vfs_memory) veya gerçek sunucu API (rest_connector)."
  },
  {
    prop: "connectorEndpoint",
    category: "storage",
    type: "string",
    defaultVal: "'https://api.sirketiniz.com/api/v1/filemanager/connector'",
    description: "driverType: 'rest_connector' seçildiğinde tüm dosya işlemlerinin (list, upload, zip, chmod_acl vb.) gönderileceği HTTP uç noktası."
  },
  {
    prop: "totalDiskQuotaBytes",
    category: "storage",
    type: "number",
    defaultVal: "524288000 (500 MB)",
    description: "Diskin maksimum toplam kapasitesi (Byte). Yükleme veya kopyalama sırasında aşılırsa ENOSPC hatası döner."
  },
  {
    prop: "globalBlockedExtensions",
    category: "storage",
    type: "string[]",
    defaultVal: "['exe', 'bat', 'cmd', 'sh', 'php', 'phtml', 'dll']",
    description: "Tüm klasörlerde yüklenmesi ve oluşturulması güvenlik nedeniyle engellenen dosya uzantıları listesi."
  },
  // 2. Tema, Border Radius, Font Ölçeği & Görünüm Modları
  {
    prop: "theme",
    category: "theme",
    type: "'dark' | 'light'",
    defaultVal: "'dark'",
    description: "Aktif renk teması. Karanlık (Dark Slate) veya Windows 11 Aydınlık (Clean Light) modunu belirler."
  },
  {
    prop: "defaultViewMode",
    category: "theme",
    type: "'extra_large_icons' | 'large_icons' | 'medium_icons' | 'small_icons' | 'list' | 'details' | 'tiles' | 'content' | 'webgl_spatial' | 'webgl_diskmap'",
    defaultVal: "'large_icons'",
    description: "Gezginin açılış görünüm modu (8 standart Windows 11 görünümü + 2 donanım hızlandırmalı WebGL2 3D/Treemap görünümü)."
  },
  {
    prop: "borderRadius",
    category: "theme",
    type: "'sharp' | 'squircle' | 'pill' | number",
    defaultVal: "'squircle'",
    description: "Köşe yuvarlaklığı: 'sharp' (2-8px keskin), 'squircle' (6-20px dengeli), 'pill' (10-30px tam yuvarlak) veya özel piksel sayısı (ör. 14). SheetGL ve UXI ile birebir aynı yarıçap skalasını paylaşır."
  },
  {
    prop: "fontScale",
    category: "theme",
    type: "number",
    defaultVal: "100",
    description: "Genel yazı ölçeği yüzdesi (%85 ile %125 arası). SheetGL 13.5px standart taban fontu ile senkronize ölçeklenir (--fm-font-scale / --uxu-font-scale)."
  },
  {
    prop: "accentColor",
    category: "theme",
    type: "string | undefined",
    defaultVal: "undefined (var(--uxu-primary))",
    description: "Özel vurgu rengi (ör. '#2997ff', '#10b981', '#8b5cf6'). Belirtilmezse üst tasarım sisteminin (--uxu-primary) rengini otomatik miras alır."
  },
  {
    prop: "inheritHostTheme",
    category: "theme",
    type: "boolean",
    defaultVal: "true",
    description: "Üst uygulamada (UXI / SheetGL) tanımlı --uxu-primary, --uxu-radius-*, --uxu-bg-elevated ve --uxu-font-scale CSS değişkenlerini otomatik miras alır."
  },
  {
    prop: "locale",
    category: "theme",
    type: "'tr' | 'en' | 'de' | 'ru'",
    defaultVal: "'tr'",
    description: "Aktif arayüz dili. Modüler JSON sözlüklerinden (tr.json, en.json, de.json, ru.json) anlık çeviri sağlar."
  },
  // 3. Arayüz Panelleri & Gezgin UX Özellikleri
  {
    prop: "enableRibbonToolbar",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Windows 11 tarzı üst komut şeridini (Yeni, Yükle, Klasör Yükle, Kes, Kopyala, Yapıştır, ZIP İndir, Görünüm, Sırala) gösterir/gizler."
  },
  {
    prop: "enableDualPane",
    category: "ui",
    type: "boolean",
    defaultVal: "false",
    description: "Total Commander tarzı yan yana Çift Panel (Dual-Pane) görünümünü ve paneller arası tek tıkla dosya aktarımını etkinleştirir."
  },
  {
    prop: "enableFolderTree",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Sol kenar çubuğundaki Hızlı Erişim, Sık Kullanılanlar, Kök Sürücü (Root) ve hiyerarşik klasör ağacını gösterir/gizler."
  },
  {
    prop: "enableDetailsInspector",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Sağ kenardaki Güvenlik, SHA-256 Özet, Küçük Resim (Thumbnail), Kota ve Denetim İzi (Inspector) panelini gösterir/gizler."
  },
  {
    prop: "enableBreadcrumbs",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "İleri/Geri/Yukarı okları, tıklanabilir Breadcrumb dizin yolu, tam yol düzenleyici (D:\\...) ve arama çubuğunu gösterir/gizler."
  },
  {
    prop: "enableStatusBar",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Alt durum çubuğunda toplam öğe sayısı, seçili öğelerin toplam boyutu, disk kota çubuğu ve hızlı görünüm değiştiriciyi gösterir."
  },
  {
    prop: "enableContextMenu",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Dosya/klasör üzerinde ve boş alanda sağ tık bağlam menüsünü (Önizle, Kod Düzenle, ZIP Arşivle, ACL İzinleri, Paylaş vb.) açar."
  },
  {
    prop: "enableDragAndDrop",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Öğeleri alt klasörlere, sol klasör ağacına veya breadcrumb adımlarına sürükleyip bırakarak taşımayı ve masaüstünden dosya bırakmayı sağlar."
  },
  {
    prop: "enableRubberBandSelection",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Gezgin boş alanında fareyle basılı tutup sürükleyerek dikdörtgen seçim alanı (Marquee / Rubber-Band) ile çoklu seçim yapmayı sağlar."
  },
  {
    prop: "showHiddenFiles",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Nokta ile başlayan (.env, .gitignore) veya isHidden: true olarak işaretlenmiş gizli sistem dosyalarını listeler."
  },
  {
    prop: "showFileExtensions",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Dosya adlarının sonunda (.ts, .png, .pdf, .zip) uzantılarının görünürlüğünü kontrol eder."
  },
  {
    prop: "showPosixBadgesOnItems",
    category: "ui",
    type: "boolean",
    defaultVal: "true",
    description: "Kartların ve liste satırlarının üzerinde POSIX sekizlik izin rozetlerini (0755, 0644, 0700) ve kilit ikonlarını gösterir."
  },
  // 4. WebGL2 GPU, Görüntü Stüdyosu, ZIP Arşiv & Üretkenlik
  {
    prop: "enableWebGLAcceleration",
    category: "webgl",
    type: "boolean",
    defaultVal: "true",
    description: "WebGL2 60 FPS 3D Uzamsal Sahne (webgl_spatial) motorunu ve binlerce düğümlü donanım hızlandırmalı çizimi etkinleştirir."
  },
  {
    prop: "enableWebGLImageShaderStudio",
    category: "webgl",
    type: "boolean",
    defaultVal: "true",
    description: "Görsel dosyalar için gerçek zamanlı GLSL Fragment Shader (Pozlama, Kontrast, Doygunluk, Keskinlik, Siberpunk, Termal) stüdyosunu açar."
  },
  {
    prop: "enableWebGLDiskMap",
    category: "webgl",
    type: "boolean",
    defaultVal: "true",
    description: "Klasör ve dosya boyutlarını 3D yastık gölgeli (Cushion Treemap) ısı haritası olarak görselleştiren WebGL Disk Map modunu etkinleştirir."
  },
  {
    prop: "enableArchiveCompression",
    category: "webgl",
    type: "boolean",
    defaultVal: "true",
    description: "Seçili birden fazla dosyayı veya tüm bir klasörü alt dizinleriyle birlikte gerçek .zip arşivi olarak paketleme ve indirme motorunu açar."
  },
  {
    prop: "enableBatchRename",
    category: "webgl",
    type: "boolean",
    defaultVal: "true",
    description: "Çoklu seçilen öğeler için Önek/Sonek, Bul/Değiştir, Numaralandırma ({n}) ve Büyük/Küçük Harf dönüşümlü Toplu Yeniden Adlandırma penceresini açar."
  },
  // 5. Güvenlik, NTFS ACL, POSIX (0755) & Denetim İzi
  {
    prop: "strictPermissionEnforcement",
    category: "security",
    type: "boolean",
    defaultVal: "true",
    description: "5 katmanlı Zero-Trust izin motorunu (Kilit -> Uzantı -> Kota -> NTFS ACL Deny/Allow -> POSIX rwx) tüm işlemlerde zorunlu kılar."
  },
  {
    prop: "respectFolderLocks",
    category: "security",
    type: "boolean",
    defaultVal: "true",
    description: "isLocked: true ile kilitlenmiş dosya ve klasörlerin silinmesini, taşınmasını veya yeniden adlandırılmasını engeller (ELOCKED)."
  },
  {
    prop: "enableAuditLog",
    category: "security",
    type: "boolean",
    defaultVal: "true",
    description: "Gerçekleştirilen veya engellenen her dosya işlemini zaman damgası, kullanıcı kimliği ve izin sonucuyla canlı Denetim İzi (Audit Trail) listesine kaydeder."
  },
  {
    prop: "activeUserId",
    category: "security",
    type: "string",
    defaultVal: "'usr_admin'",
    description: "İzin değerlendirmesinde kullanılacak aktif oturum kullanıcısının kimliği ('usr_admin' | 'usr_editor' | 'usr_auditor' | 'usr_guest')."
  }
], ss = () => {
  const [a, l] = F("all"), [s, d] = F(""), i = Pa.filter((c) => {
    const n = a === "all" || c.category === a, m = s.trim().toLowerCase(), b = !m || c.prop.toLowerCase().includes(m) || c.type.toLowerCase().includes(m) || c.description.toLowerCase().includes(m);
    return n && b;
  });
  return /* @__PURE__ */ t("div", { className: "space-y-8", children: [
    /* @__PURE__ */ t("div", { id: "doc-sec-install", className: "scroll-mt-20", children: [
      /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 01 • Kurulum, Bileşen Props & IFileManagerConfig Tam Referansı" }) }),
      /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "1. Kurulum, <FileManGL /> Props & IFileManagerConfig Özellikleri Rehberi" }),
      /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2 leading-relaxed", children: [
        /* @__PURE__ */ e("strong", { children: "FileManGL v1.0.5" }),
        ", tek bir ",
        /* @__PURE__ */ e("code", { children: "<FileManGL />" }),
        " bileşeni ve",
        " ",
        /* @__PURE__ */ e("code", { children: "IFileManagerConfig" }),
        " yapılandırma nesnesi üzerinden tüm görünüm modlarını, köşe yuvarlaklığını (",
        /* @__PURE__ */ e("code", { children: "borderRadius" }),
        "), yazı ölçeğini (",
        /* @__PURE__ */ e("code", { children: "fontScale" }),
        "), üst tema renk kalıtsallığını (",
        /* @__PURE__ */ e("code", { children: "accentColor" }),
        " / ",
        /* @__PURE__ */ e("code", { children: "inheritHostTheme" }),
        "), dosya/klasör yükleme kuyruğunu, ZIP arşivlemeyi ve 5 katmanlı izin motorunu yönetmenizi sağlar."
      ] })
    ] }),
    /* @__PURE__ */ e(
      Xe,
      {
        id: "qs_install",
        title: "1.1 Terminal — NPM / NPX / PNPM / YARN / BUN Paket Kurulumu & CLI",
        language: "bash",
        solidPrinciple: "SRP",
        description: "Paketi tercih ettiğiniz paket yöneticisiyle kurun veya npx filemangl CLI ile hazır bileşen/proje oluşturun.",
        code: `# 1. Mevcut React 18 / 19 projenize FileManGL paketini kurun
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
npx filemangl demo`
      }
    ),
    /* @__PURE__ */ t("div", { id: "doc-sec-component-props", className: "space-y-3 scroll-mt-20", children: [
      /* @__PURE__ */ t("h3", { className: "text-base sm:text-lg font-bold text-white flex items-center gap-2", children: [
        /* @__PURE__ */ e("span", { className: "material-symbols-outlined text-cyan-400", style: { fontSize: "20px" }, children: "widgets" }),
        /* @__PURE__ */ e("span", { children: "1.2 <FileManGL /> Ana Bileşen Props (FileManGLProps)" })
      ] }),
      /* @__PURE__ */ t("p", { className: "text-xs sm:text-sm text-slate-300", children: [
        /* @__PURE__ */ e("code", { children: "<FileManGL />" }),
        " bileşenine doğrudan geçilebilen üst seviye React prop'ları:"
      ] }),
      /* @__PURE__ */ e("div", { className: "border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "bg-slate-900/90 border-b border-slate-800 text-slate-300", children: [
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Prop Adı" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "TypeScript Tipi" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Zorunlu" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Açıklama & Kullanım Amacı" })
        ] }) }),
        /* @__PURE__ */ t("tbody", { className: "divide-y divide-slate-800/60 font-mono", children: [
          /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-semibold", children: "config" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300", children: "IFileManagerConfig" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-emerald-400", children: "Evet" }),
            /* @__PURE__ */ t("td", { className: "py-2.5 px-3.5 text-slate-300 font-sans", children: [
              "Görünüm, tema, border-radius, font ölçeği, sürücü, kota ve yetki bayraklarını tutan ana konfigürasyon nesnesi (",
              /* @__PURE__ */ e("code", { children: "DEFAULT_FILE_MANAGER_CONFIG" }),
              " ile genişletilebilir)."
            ] })
          ] }),
          /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-semibold", children: "onConfigChange" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300", children: "(patch: Partial<IFileManagerConfig>) => void" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-400", children: "Opsiyonel" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-300 font-sans", children: "Kullanıcı gezgin içinden tema, dil, çift panel (dual-pane) veya görünüm modunu değiştirdiğinde tetiklenir; üst state'i senkronize tutar." })
          ] }),
          /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-semibold", children: "customDriver" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300", children: "IFileSystemDriver" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-400", children: "Opsiyonel" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-300 font-sans", children: "Kendi yazdığınız özel depolama sürücüsünü (ör. AWS S3, Supabase, IndexedDB, GraphQL) doğrudan enjekte etmenizi sağlar." })
          ] }),
          /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-semibold", children: "isFullscreen" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300", children: "boolean" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-400", children: "Opsiyonel" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-300 font-sans", children: "Gezginin tam ekran (fixed inset-0 z-50) modunda çalışıp çalışmadığını belirler." })
          ] }),
          /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/40", children: [
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-semibold", children: "onToggleFullscreen" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300", children: "() => void" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-400", children: "Opsiyonel" }),
            /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-300 font-sans", children: "Sağ üst tam ekran butonuna tıklandığında çağrılan geri çağırma fonksiyonu." })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ t("div", { id: "doc-sec-config-all", className: "space-y-3 scroll-mt-20", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("h3", { className: "text-base sm:text-lg font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "material-symbols-outlined text-emerald-400",
                style: { fontSize: "20px" },
                children: "tune"
              }
            ),
            /* @__PURE__ */ t("span", { children: [
              "1.3 IFileManagerConfig — Tüm Özellikler ve Ayarlar Referansı (",
              Pa.length,
              " Özellik)"
            ] })
          ] }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-400 mt-0.5", children: "Aşağıdaki kategori butonlarıyla veya arama kutusuyla istediğiniz özelliği anında filtreleyebilirsiniz." })
        ] }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: s,
            onChange: (c) => d(c.target.value),
            placeholder: "Özellik ara (ör. borderRadius, fontScale, quota)...",
            className: "w-full sm:w-72 bg-slate-950 border border-slate-700 focus:border-blue-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        { id: "all", label: `Tümü (${Pa.length})` },
        { id: "theme", label: "🎨 Tema, Radius & Font (7)" },
        { id: "storage", label: "💾 Depolama & Kota (6)" },
        { id: "ui", label: "🖥️ Paneller & Gezgin UX (12)" },
        { id: "webgl", label: "🚀 WebGL2, ZIP & Üretkenlik (5)" },
        { id: "security", label: "🛡️ ACL, POSIX & Güvenlik (4)" }
      ].map((c) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => l(c.id),
          className: `px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${a === c.id ? "bg-blue-600 text-white border-blue-500" : "bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800"}`,
          children: c.label
        },
        c.id
      )) }),
      /* @__PURE__ */ e("div", { className: "border border-slate-800 rounded-xl overflow-x-auto bg-[#080d18]", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "bg-slate-900/95 border-b border-slate-800 text-slate-300", children: [
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Özellik (config.*)" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Kategori" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Kabul Edilen Değerler / Tip" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Varsayılan" }),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3.5", children: "Detaylı Açıklama" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-800/60 font-mono", children: i.map((c) => /* @__PURE__ */ t("tr", { className: "hover:bg-slate-900/50", children: [
          /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-cyan-300 font-bold whitespace-nowrap", children: c.prop }),
          /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 whitespace-nowrap", children: /* @__PURE__ */ e("span", { className: "px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 uppercase", children: c.category }) }),
          /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-amber-300 max-w-xs break-words", children: c.type }),
          /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-emerald-300 whitespace-nowrap", children: c.defaultVal }),
          /* @__PURE__ */ e("td", { className: "py-2.5 px-3.5 text-slate-200 font-sans leading-relaxed", children: c.description })
        ] }, c.prop)) })
      ] }) })
    ] }),
    /* @__PURE__ */ t("div", { id: "doc-sec-theme-inheritance", className: "space-y-3 scroll-mt-20", children: [
      /* @__PURE__ */ t("h3", { className: "text-base sm:text-lg font-bold text-white flex items-center gap-2", children: [
        /* @__PURE__ */ e("span", { className: "material-symbols-outlined text-purple-400", style: { fontSize: "20px" }, children: "palette" }),
        /* @__PURE__ */ e("span", { children: "1.4 Tema Kalıtsallığı (SheetGL × FileManGL), Border Radius ve Font Ölçeği Ayarlama" })
      ] }),
      /* @__PURE__ */ t("p", { className: "text-xs sm:text-sm text-slate-300 leading-relaxed", children: [
        /* @__PURE__ */ e("strong", { children: "FileManGL" }),
        " ve ",
        /* @__PURE__ */ e("strong", { children: "SheetGL" }),
        " aynı tasarım sisteminde (ör.",
        " ",
        /* @__PURE__ */ e("strong", { children: "UXI" }),
        ") kullanıldığında ",
        /* @__PURE__ */ e("code", { children: "inheritHostTheme: true" }),
        " sayesinde üst temanın ",
        /* @__PURE__ */ e("code", { children: "--uxu-primary" }),
        " rengini, ",
        /* @__PURE__ */ e("code", { children: "--uxu-radius-*" }),
        " köşe yuvarlaklığını ve ",
        /* @__PURE__ */ e("code", { children: "--uxu-font-scale" }),
        " yazı ölçeğini otomatik olarak miras alır. Ayrıca doğrudan ",
        /* @__PURE__ */ e("code", { children: "config" }),
        " üzerinden veya CSS değişkenleriyle de özelleştirilebilir:"
      ] }),
      /* @__PURE__ */ e(
        Xe,
        {
          id: "qs_theme_radius",
          title: "1.4 Tema, Border Radius ('sharp' | 'squircle' | 'pill' | px) ve Font Ölçeği Konfigürasyonu",
          language: "tsx",
          solidPrinciple: "OCP",
          description: "SheetGL ile birebir aynı font boyutu (13.5px), köşe yarıçapı ve vurgu rengini paylaşan kurulum örneği.",
          code: `import React, { useState } from 'react';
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
}`
        }
      )
    ] }),
    /* @__PURE__ */ t("div", { id: "doc-sec-upload-zip", className: "space-y-3 scroll-mt-20", children: [
      /* @__PURE__ */ t("h3", { className: "text-base sm:text-lg font-bold text-white flex items-center gap-2", children: [
        /* @__PURE__ */ e("span", { className: "material-symbols-outlined text-amber-400", style: { fontSize: "20px" }, children: "cloud_upload" }),
        /* @__PURE__ */ e("span", { children: "1.5 Yükleme Kuyruğu (%0–100), Klasör Yükleme, Thumbnail Cache & ZIP İndirme" })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex flex-col gap-3 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-cyan-300", children: "1. Google Drive Tarzı Yükleme Kuyruğu & Klasör Yükleme" }),
          /* @__PURE__ */ t("p", { className: "text-slate-400 leading-relaxed", children: [
            "Çoklu dosya ve tüm alt dizinleriyle ",
            /* @__PURE__ */ e("strong", { children: "Klasör Yükle" }),
            " (",
            /* @__PURE__ */ e("code", { children: "webkitdirectory" }),
            ") desteği sunar. Sağ altta açılan kuyruk tepsisinde her dosya için ",
            /* @__PURE__ */ e("code", { children: "0% → 100%" }),
            " gerçek zamanlı ilerleme, hız ve SHA-256 doğrulaması gösterilir."
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-emerald-300", children: "2. İki Katmanlı Thumbnail Cache (L1 LRU + IndexedDB)" }),
          /* @__PURE__ */ t("p", { className: "text-slate-400 leading-relaxed", children: [
            "Yüklenen görseller ",
            /* @__PURE__ */ e("code", { children: "ThumbnailCacheService" }),
            " tarafından 256px WebP/PNG küçük resme dönüştürülür; L1 bellek içi LRU ve L2 tarayıcı ",
            /* @__PURE__ */ e("code", { children: "IndexedDB" }),
            " önbelleğine kaydedilerek klasör geçişlerinde anında yüklenir."
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5", children: [
          /* @__PURE__ */ e("div", { className: "font-bold text-amber-300", children: "3. Seçim Dörtgeni (Marquee) & Klasör ZIP İndirme" }),
          /* @__PURE__ */ t("p", { className: "text-slate-400 leading-relaxed", children: [
            /* @__PURE__ */ e("code", { children: "enableRubberBandSelection: true" }),
            " ve",
            " ",
            /* @__PURE__ */ e("code", { children: "enableArchiveCompression: true" }),
            " ile fareyle seçtiğiniz birden fazla öğeyi veya bir klasörü tüm alt klasör hiyerarşisiyle birlikte tek tıkla ",
            /* @__PURE__ */ e("code", { children: ".zip" }),
            " ",
            "olarak indirebilirsiniz."
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { id: "doc-sec-presets", className: "space-y-3 scroll-mt-20", children: [
      /* @__PURE__ */ t("h3", { className: "text-base sm:text-lg font-bold text-white flex items-center gap-2", children: [
        /* @__PURE__ */ e("span", { className: "material-symbols-outlined text-blue-400", style: { fontSize: "20px" }, children: "bolt" }),
        /* @__PURE__ */ e("span", { children: "1.6 Hazır Konfigürasyon Profilleri (CONFIG_PRESETS)" })
      ] }),
      /* @__PURE__ */ e(
        Xe,
        {
          id: "qs_presets",
          title: "Hazır Profillerle Tek Satırda Mod Değiştirme",
          language: "tsx",
          solidPrinciple: "DIP",
          description: "CONFIG_PRESETS içindeki 4 kurumsal profili doğrudan config state'inize uygulayabilirsiniz.",
          code: `import { DEFAULT_FILE_MANAGER_CONFIG, CONFIG_PRESETS } from 'filemangl';

// 1. Windows 11 Standart Gezgin
const win11Config = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.win11_default.patch };

// 2. Total Commander Çift Panel (Dual-Pane) Modu
const dualPaneConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.total_commander.patch };

// 3. WebGL2 3D Uzamsal İş İstasyonu
const webglConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.webgl_workstation.patch };

// 4. Zero-Trust Kilitli Kasa (Misafir / Salt-Okunur Denetim Modu)
const vaultConfig = { ...DEFAULT_FILE_MANAGER_CONFIG, ...CONFIG_PRESETS.zero_trust_vault.patch };`
        }
      )
    ] })
  ] });
}, is = {
  id: "quickstart",
  stepNumber: 1,
  titleKey: "docs.quickstart.title",
  subtitleKey: "docs.quickstart.subtitle",
  badgeKey: "docs.quickstart.badge",
  routeSlug: "/documentation/quickstart",
  solidFocus: ["SRP", "DIP"],
  searchKeywords: [
    "quickstart",
    "props",
    "config",
    "ifilemanagerconfig",
    "borderradius",
    "fontscale",
    "accentcolor",
    "theme",
    "vfs",
    "kurulum",
    "npm",
    "npx"
  ],
  iconName: "tune",
  iconColorClass: "text-blue-400",
  subItems: [
    { id: "doc-sec-install", label: "1.1 NPM / NPX / CLI Kurulumu", badge: "CLI" },
    { id: "doc-sec-component-props", label: "1.2 <FileManGL /> Bileşen Props", badge: "5 Prop" },
    {
      id: "doc-sec-config-all",
      label: "1.3 IFileManagerConfig Tüm Özellikler",
      badge: "34 Ayar"
    },
    {
      id: "doc-sec-theme-inheritance",
      label: "1.4 Tema Kalıtsallığı, Radius & Font",
      badge: "SheetGL/UXI"
    },
    {
      id: "doc-sec-upload-zip",
      label: "1.5 Yükleme Kuyruğu, Cache & ZIP",
      badge: "0-100%"
    },
    { id: "doc-sec-presets", label: "1.6 Hazır Profiller (CONFIG_PRESETS)", badge: "4 Preset" }
  ],
  Component: ss
}, os = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 02 • ISP & Liskov Substitution Standart Protokol" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "2. Universal Backend Connector Protokolü (elFinder Üstü JSON Spec)" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "elFinder'ın klasik ",
      /* @__PURE__ */ e("code", { children: "cmd" }),
      " mimarisini modernleştiren",
      " ",
      /* @__PURE__ */ e("strong", { children: "FileManGL Connector Protocol v1.0.4" }),
      ", tek bir HTTP uç noktası (endpoint) üzerinden JSON ve ",
      /* @__PURE__ */ e("code", { children: "multipart/form-data" }),
      " komutlarıyla herhangi bir programlama dilindeki (PHP/Laravel, Node.js, Go, .NET, Python) sunucuyla haberleşir."
    ] })
  ] }),
  /* @__PURE__ */ t("div", { className: "flex flex-col gap-3 text-xs", children: [
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-blue-400 mb-1", children: 'cmd: "open" | "ls" | "tree"' }),
      /* @__PURE__ */ e("p", { className: "text-slate-400", children: "Belirlenen disk alanındaki (mount path) dizin ağacını, dosya boyutlarını, SHA-256 özetlerini ve her düğümün POSIX + ACL izin matrisini döner." })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-emerald-400 mb-1", children: 'cmd: "mkdir" | "mkfile" | "upload"' }),
      /* @__PURE__ */ t("p", { className: "text-slate-400", children: [
        "Hedef klasörün yazma/yükleme (",
        /* @__PURE__ */ e("code", { children: "write" }),
        " / ",
        /* @__PURE__ */ e("code", { children: "upload" }),
        ") iznini ve disk kotasını kontrol ederek yeni klasör veya dosya oluşturur."
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-amber-400 mb-1", children: 'cmd: "paste" (mode: "copy" | "cut" | "move")' }),
      /* @__PURE__ */ t("p", { className: "text-slate-400", children: [
        "Kaynak ve hedef dizinler arasında çakışma stratejisiyle (",
        /* @__PURE__ */ e("code", { children: "replace" }),
        ",",
        " ",
        /* @__PURE__ */ e("code", { children: "keep_both" }),
        ", ",
        /* @__PURE__ */ e("code", { children: "skip" }),
        ") kopyalama, kes-yapıştır veya sürükle-bırak taşıma yapar."
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-purple-400 mb-1", children: 'cmd: "chmod" (ACL + POSIX + Quota)' }),
      /* @__PURE__ */ t("p", { className: "text-slate-400", children: [
        "Klasör veya dosyanın Octal (",
        /* @__PURE__ */ e("code", { children: "0755" }),
        "), ACL Allow/Deny kurallarını, kilidini (",
        /* @__PURE__ */ e("code", { children: "locked" }),
        ") ve klasör bazlı MB kotasını günceller."
      ] })
    ] })
  ] }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "spec_json_req",
      title: "POST /api/v1/filemanager/connector — İzin & Kota Güncelleme İsteği (Request)",
      language: "json",
      solidPrinciple: "ISP",
      description: "Tek bir atomik JSON payload ile hem POSIX octal (0775), hem klasör kotası (200 MB), hem de rol bazlı ACL kuralları iletilir.",
      code: `{
  "cmd": "chmod",
  "targetId": "fld_engineering",
  "recursive": true,
  "security": {
    "ownerId": "usr_dev",
    "ownerName": "Selin Kaya (Lead Dev)",
    "groupName": "engineering",
    "inheritFromParent": false,
    "locked": false,
    "posix": {
      "octal": "0775",
      "symbolic": "rwxrwxr-x"
    },
    "quota": {
      "maxBytes": 209715200,
      "maxFileSizeBytes": 52428800,
      "allowedExtensions": [".ts", ".tsx", ".php", ".md", ".json"],
      "blockedExtensions": [".exe", ".bat", ".cmd"]
    },
    "acl": [
      {
        "id": "ace_dev_allow",
        "subjectType": "role",
        "subjectId": "developer",
        "subjectLabel": "Yazılım Geliştirici (DEVELOPER)",
        "effect": "allow",
        "permissions": {
          "read": true,
          "write": true,
          "delete": true,
          "rename": true,
          "upload": true
        }
      }
    ]
  }
}`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "spec_ts_interface",
      title: "src/core/drivers/RestConnectorDriver.ts — İstemci Sürücü Sözleşmesi",
      language: "typescript",
      solidPrinciple: "LSP",
      description: "RestConnectorDriver, IFileSystemDriver arayüzünü birebir uygular ve sunucu çevrimdışı olduğunda VFS önbelleğine yumuşak geçiş (graceful fallback) yapar.",
      code: `import { FileNode, IFileManagerConfig, IFileSystemDriver } from '../contracts/types';

export class RestConnectorDriver implements IFileSystemDriver {
  public readonly driverId = 'rest_connector';
  public readonly driverName = 'Universal HTTP/REST Disk Connector';
  public readonly supportsRealtimeStream = true;

  constructor(private readonly config: IFileManagerConfig) {}

  public async initialize(): Promise<FileNode[]> {
    const response = await fetch(this.config.connectorEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cmd: 'open',
        mountPath: this.config.mountPath,
      }),
    });

    if (!response.ok) {
      throw new Error(\`Connector HTTP Error: \${response.status}\`);
    }

    const payload = await response.json();
    return payload.nodes as FileNode[];
  }

  public async getAllNodes(): Promise<FileNode[]> {
    return this.initialize();
  }

  public async saveAllNodes(nodes: FileNode[]): Promise<void> {
    await fetch(this.config.connectorEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cmd: 'sync',
        mountPath: this.config.mountPath,
        nodes,
      }),
    });
  }

  public async resetToFactoryDefaults(): Promise<FileNode[]> {
    return this.initialize();
  }
}`
    }
  )
] }), ds = {
  id: "connector_spec",
  stepNumber: 2,
  titleKey: "docs.connector_spec.title",
  subtitleKey: "docs.connector_spec.subtitle",
  badgeKey: "docs.connector_spec.badge",
  routeSlug: "/documentation/connector",
  solidFocus: ["ISP", "LSP"],
  searchKeywords: ["connector", "json", "protocol", "elfinder", "cmd", "chmod", "rest"],
  iconName: "hub",
  iconColorClass: "text-cyan-400",
  subItems: [
    { id: "spec_json_req", label: "2.1 JSON Komut & ACL Payload Şeması", badge: "JSON" },
    { id: "spec_driver_ts", label: "2.2 RestConnectorDriver TypeScript Sınıfı", badge: "Driver" }
  ],
  Component: os
}, cs = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 03 • Laravel 10 / 11 & PHP 8.3 SOLID Backend" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "3. Laravel Disk Alanı, Kota ve ACL İzin Yönetimi Entegrasyonu" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "Aşağıdaki ",
      /* @__PURE__ */ e("strong", { children: "Controller" }),
      " ve ",
      /* @__PURE__ */ e("strong", { children: "Service" }),
      " sınıflarını Laravel projenize ekleyerek belirlediğiniz bir disk klasörünü (ör.",
      " ",
      /* @__PURE__ */ e("code", { children: "storage/app/filemangl_volume" }),
      ") Path Traversal korumalı, klasör/dosya bazlı ACL izinli ve kota sınırlandırmalı olarak hemen yönetebilirsiniz:"
    ] })
  ] }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "laravel_routes",
      title: "routes/api.php — Sanctum Korumalı FileManGL Rotaları",
      language: "php",
      solidPrinciple: "SRP",
      description: "Tüm dosya gezgini işlemleri tekil v1/filemanager grubu altında toplanır.",
      code: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\Api\\FileManGLConnectorController;

Route::middleware(['auth:sanctum'])->prefix('v1/filemanager')->group(function () {
    Route::post('/connector', [FileManGLConnectorController::class, 'handle']);
    Route::post('/upload', [FileManGLConnectorController::class, 'upload']);
    Route::get('/download/{nodeId}', [FileManGLConnectorController::class, 'download']);
});`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "laravel_service",
      title: "app/Services/FileManGLDiskGovernanceService.php — Sandbox, Kota & ACL Servisi",
      language: "php",
      solidPrinciple: "OCP",
      description: "Single Responsibility & Open/Closed prensibine uygun olarak fiziksel disk işlemleri, kota doğrulaması ve Path Traversal güvenlik duvarı ayrı bir servis katmanında izole edilmiştir.",
      code: `<?php

namespace App\\Services;

use Illuminate\\Support\\Facades\\Storage;
use RuntimeException;

class FileManGLDiskGovernanceService
{
    private string $rootPath;
    private int $maxVolumeQuotaBytes;

    public function __construct()
    {
        // Yönetilecek izole disk alanı ve maksimum kota (Örn: 500 MB)
        $this->rootPath = storage_path('app/filemangl_volume');
        $this->maxVolumeQuotaBytes = config('filemangl.max_quota_bytes', 500 * 1024 * 1024);

        if (!is_dir($this->rootPath)) {
            mkdir($this->rootPath, 0775, true);
        }
    }

    /**
     * Güvenlik Duvarı: Belirlenen disk alanı dışına çıkılmasını (Path Traversal) kesin olarak engeller.
     */
    public function resolveSafePath(string $relativePath): string
    {
        $clean = ltrim(str_replace(['..\\', '../'], '', $relativePath), '/\\');
        $fullPath = $this->rootPath . DIRECTORY_SEPARATOR . $clean;
        $realRoot = realpath($this->rootPath);
        $realTarget = realpath(dirname($fullPath));

        if ($realTarget === false || !str_starts_with($realTarget, $realRoot)) {
            throw new RuntimeException('EACCES: Sandbox dışına erişim engellendi.');
        }
        return $fullPath;
    }

    /**
     * Disk kotası kontrolü (Belirlenen disk alanının doluluk oranını hesaplar)
     */
    public function assertQuotaAvailable(int $incomingBytes): void
    {
        $used = $this->calculateDirectorySize($this->rootPath);
        if (($used + $incomingBytes) > $this->maxVolumeQuotaBytes) {
            throw new RuntimeException('ENOSPC: Tahsis edilen disk kotası aşıldı!');
        }
    }

    public function calculateDirectorySize(string $dir): int
    {
        $size = 0;
        foreach (
            new \\RecursiveIteratorIterator(
                new \\RecursiveDirectoryIterator($dir, \\FilesystemIterator::SKIP_DOTS)
            ) as $file
        ) {
            $size += $file->getSize();
        }
        return $size;
    }
}`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "laravel_controller",
      title: "app/Http/Controllers/Api/FileManGLConnectorController.php — Komut Yönlendiricisi",
      language: "php",
      solidPrinciple: "DIP",
      description: "Controller, Constructor Injection ile FileManGLDiskGovernanceService soyutlamasını alır ve JSON komutlarını işler.",
      code: `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Services\\FileManGLDiskGovernanceService;
use Illuminate\\Http\\Request;
use Illuminate\\Http\\JsonResponse;

class FileManGLConnectorController extends Controller
{
    public function __construct(
        private readonly FileManGLDiskGovernanceService $diskGovernance
    ) {}

    public function handle(Request $request): JsonResponse
    {
        $cmd = $request->input('cmd', 'open');
        $targetPath = $request->input('targetPath', '');

        return match ($cmd) {
            'mkdir' => $this->createDirectory($targetPath, $request->input('newName')),
            'chmod' => $this->updatePermissions($targetPath, $request->input('security', [])),
            default => response()->json([
                'status' => 'ok',
                'cmd' => $cmd,
                'usedBytes' => $this->diskGovernance->calculateDirectorySize(storage_path('app/filemangl_volume')),
            ]),
        };
    }

    private function createDirectory(string $parent, string $name): JsonResponse
    {
        $safePath = $this->diskGovernance->resolveSafePath($parent . '/' . $name);
        mkdir($safePath, 0775, true);
        return response()->json(['status' => 'ok', 'created' => $name]);
    }

    private function updatePermissions(string $target, array $security): JsonResponse
    {
        $safePath = $this->diskGovernance->resolveSafePath($target);
        $octal = octdec($security['posix']['octal'] ?? '0755');
        chmod($safePath, $octal);
        file_put_contents($safePath . '.filemangl.acl.json', json_encode($security, JSON_PRETTY_PRINT));
        return response()->json(['status' => 'ok', 'updated' => $target]);
    }
}`
    }
  )
] }), ms = {
  id: "laravel_backend",
  stepNumber: 3,
  titleKey: "docs.laravel_backend.title",
  subtitleKey: "docs.laravel_backend.subtitle",
  badgeKey: "docs.laravel_backend.badge",
  routeSlug: "/documentation/laravel",
  solidFocus: ["SRP", "OCP", "DIP"],
  searchKeywords: ["laravel", "php", "sanctum", "storage", "controller", "chmod", "quota"],
  iconName: "dns",
  iconColorClass: "text-rose-400",
  subItems: [
    { id: "laravel_routes", label: "3.1 routes/api.php (Sanctum Rotaları)", badge: "Route" },
    {
      id: "laravel_service",
      label: "3.2 FileManGLDiskGovernanceService.php",
      badge: "Service"
    },
    {
      id: "laravel_controller",
      label: "3.3 FileManGLConnectorController.php",
      badge: "Controller"
    }
  ],
  Component: cs
}, us = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 04 • Node.js 20+ / Express / Fastify SOLID Connector" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "4. Node.js TypeScript Backend Connector Kurulumu" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "Node.js tabanlı sunucularda belirlediğiniz bir disk klasörünü (ör.",
      " ",
      /* @__PURE__ */ e("code", { children: "D:/ManagedStorage" }),
      " veya ",
      /* @__PURE__ */ e("code", { children: "/mnt/nvme0n1/workspace" }),
      ") Path Traversal korumalı, POSIX ",
      /* @__PURE__ */ e("code", { children: "chmod" }),
      " destekli ve ACL sidecar (",
      /* @__PURE__ */ e("code", { children: ".filemangl.acl.json" }),
      ") kayıtlı olarak yönetmek için modüler Express middleware yapısı:"
    ] })
  ] }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "node_server",
      title: "server/fileManGLConnector.ts — Express Disk & ACL Connector Middleware",
      language: "typescript",
      solidPrinciple: "SRP",
      description: "Sandbox yol çözümlemesi, POSIX mod bitleri (0o755) ve JSON sidecar izin kayıtlarını tek bir modüler router içinde yönetir.",
      code: `import express, { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

export interface FileManGLMountOptions {
  mountDir: string;          // Örn: 'D:/ManagedDiskVolume'
  maxQuotaBytes: number;     // Örn: 500 * 1024 * 1024 (500 MB)
  blockedExtensions: string[];
}

export function createFileManGLConnector(options: FileManGLMountOptions) {
  const router = express.Router();
  const rootResolved = path.resolve(options.mountDir);

  function resolveSandboxPath(relPath = ''): string {
    const target = path.resolve(rootResolved, '.' + path.sep + relPath);
    if (!target.startsWith(rootResolved)) {
      throw new Error('EACCES: Path traversal attempt blocked by Sandbox Guard.');
    }
    return target;
  }

  router.post('/connector', async (req: Request, res: Response) => {
    try {
      const { cmd, targetPath, newName, security } = req.body;

      switch (cmd) {
        case 'mkdir': {
          const dirPath = resolveSandboxPath(path.join(targetPath || '', newName));
          await fs.mkdir(dirPath, { recursive: true, mode: 0o755 });
          return res.json({ status: 'ok', created: dirPath });
        }
        case 'rename': {
          const oldP = resolveSandboxPath(targetPath);
          const newP = resolveSandboxPath(path.join(path.dirname(targetPath), newName));
          await fs.rename(oldP, newP);
          return res.json({ status: 'ok' });
        }
        case 'chmod': {
          const itemPath = resolveSandboxPath(targetPath);
          const modeOctal = parseInt(security?.posix?.octal || '0755', 8);
          await fs.chmod(itemPath, modeOctal);
          // ACL & Quota metadata sidecar (.filemangl.acl.json) kaydı
          await fs.writeFile(
            itemPath + '.filemangl.acl.json',
            JSON.stringify(security, null, 2)
          );
          return res.json({ status: 'ok', octal: security?.posix?.octal });
        }
        default:
          return res.json({ status: 'ok', mountDir: rootResolved });
      }
    } catch (err: any) {
      return res.status(403).json({ status: 'error', message: err.message });
    }
  });

  return router;
}`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "node_mount_app",
      title: "server/index.ts — Express Sunucusuna Bağlama (Mount)",
      language: "typescript",
      solidPrinciple: "OCP",
      description: "Farklı departman veya kiracılar (multi-tenant) için birden fazla izole disk bağlama noktası oluşturulabilir.",
      code: `import express from 'express';
import { createFileManGLConnector } from './fileManGLConnector';

const app = express();
app.use(express.json({ limit: '50mb' }));

app.use(
  '/api/v1/filemanager',
  createFileManGLConnector({
    mountDir: 'D:/FileManGLManagedVolume',
    maxQuotaBytes: 500 * 1024 * 1024,
    blockedExtensions: ['.exe', '.bat', '.cmd', '.msi', '.vbs'],
  })
);

app.listen(8080, () => {
  console.log('FileManGL Connector listening on http://localhost:8080');
});`
    }
  )
] }), ps = {
  id: "nodejs_backend",
  stepNumber: 4,
  titleKey: "docs.nodejs_backend.title",
  subtitleKey: "docs.nodejs_backend.subtitle",
  badgeKey: "docs.nodejs_backend.badge",
  routeSlug: "/documentation/nodejs",
  solidFocus: ["SRP", "OCP"],
  searchKeywords: ["nodejs", "express", "fastify", "typescript", "sandbox", "fs", "chmod"],
  iconName: "terminal",
  iconColorClass: "text-emerald-400",
  subItems: [
    { id: "node_server", label: "4.1 fileManGLConnector.ts Middleware", badge: "Router" },
    { id: "node_mount_app", label: "4.2 Express Sunucusuna Mount Etme", badge: "Express" }
  ],
  Component: us
}, hs = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 05 • Zero-Trust 5 Katmanlı İzin & Kota Motoru" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "5. Hibrit İzin (NTFS ACL + POSIX) ve Klasör Kotası Motoru" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "Klasik dosya yöneticilerinde yalnızca basit ",
      /* @__PURE__ */ e("code", { children: "read/write" }),
      " bayrağı bulunurken,",
      " ",
      /* @__PURE__ */ e("strong", { children: "FileManGL PermissionEngine" }),
      " ve ",
      /* @__PURE__ */ e("strong", { children: "QuotaEngine" }),
      " Single Responsibility Principle (SRP) çerçevesinde ayrıştırılmış iki saf servis olarak 5 katmanlı işletim sistemi denetimi uygular:"
    ] })
  ] }),
  /* @__PURE__ */ e("div", { className: "space-y-2.5", children: [
    {
      step: "Katman 1: Değiştirilemez Kilit (Immutable Lock)",
      desc: "Klasör veya üst klasörlerinden biri kilitliyse (locked: true), Admin dahi olsa kilit açılana kadar yazma/silme/adlandırma işlemleri engellenir."
    },
    {
      step: "Katman 2: Açık Engelleme (Explicit ACL Deny)",
      desc: 'Kullanıcı veya rol için tanımlanmış bir "DENY" kuralı varsa, diğer tüm izinleri ezer (NTFS Güvenlik Standardı).'
    },
    {
      step: "Katman 3: Açık İzin (Explicit ACL Allow) & Miras (Inheritance)",
      desc: "inheritFromParent: true olduğu sürece üst klasörlerden gelen rol/kullanıcı bazlı 9 granüler yetki (read, write, delete, rename, upload, download, share, chmod, lock) miras alınır."
    },
    {
      step: "Katman 4: POSIX (Owner / Group / Others — rwx / 0755)",
      desc: "Özel bir ACL kuralı eşleşmediğinde düğümün sahibi (Owner), grubu (Group) ve genel (Others) bitlerine göre izin hesaplanır."
    },
    {
      step: "Katman 5: Disk ve Klasör Kotası + Uzantı Politikası",
      desc: "Yazma/Yükleme/Kopyalama anında hem toplam disk kotası hem de hedef klasörün özel MB kotası ve izin verilen/yasaklanan uzantıları denetlenir."
    }
  ].map((a, l) => /* @__PURE__ */ t(
    "div",
    {
      className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3",
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            className: "material-symbols-outlined text-emerald-400 shrink-0 mt-0.5",
            style: { fontSize: "18px" },
            children: "verified_user"
          }
        ),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-white", children: a.step }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-400 mt-0.5", children: a.desc })
        ] })
      ]
    },
    l
  )) }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "perm_engine_code",
      title: "src/core/services/PermissionEngine.ts & QuotaEngine.ts — İzin ve Kota Doğrulama",
      language: "typescript",
      solidPrinciple: "SRP",
      description: "İzin hesaplaması (PermissionEngine) ve disk/klasör kota doğrulaması (QuotaEngine) tamamen bağımsız ve deterministik iki sınıf olarak çalışır.",
      code: `import { PermissionEngine } from './core/services/PermissionEngine';
import { QuotaEngine } from './core/services/QuotaEngine';
import { FileNode, IFileManagerConfig, UserIdentity } from './core/contracts/types';

export function authorizeFileWrite(
  targetFolder: FileNode,
  incomingFileName: string,
  incomingBytes: number,
  currentUser: UserIdentity,
  allNodes: FileNode[],
  config: IFileManagerConfig
): { ok: boolean; reason?: string } {
  // 1. 5-Katmanlı ACL + POSIX + Kilit Denetimi
  const perm = PermissionEngine.evaluateNodePermissions(
    targetFolder,
    currentUser,
    allNodes,
    config
  );

  if (!perm.allowed.write || !perm.allowed.upload) {
    return {
      ok: false,
      reason: perm.reasons.write || 'EACCES: Hedef klasöre yazma izniniz yok.',
    };
  }

  // 2. Toplam Disk Kotası + Klasör Özel MB Kotası + Uzantı Politikası Denetimi
  const quotaCheck = QuotaEngine.validateWriteOperation(
    targetFolder.id,
    incomingFileName,
    incomingBytes,
    allNodes,
    config
  );

  if (!quotaCheck.allowed) {
    return {
      ok: false,
      reason: quotaCheck.reason,
    };
  }

  return { ok: true };
}`
    }
  )
] }), bs = {
  id: "permission_engine",
  stepNumber: 5,
  titleKey: "docs.permission_engine.title",
  subtitleKey: "docs.permission_engine.subtitle",
  badgeKey: "docs.permission_engine.badge",
  routeSlug: "/documentation/permissions",
  solidFocus: ["SRP", "OCP"],
  searchKeywords: ["acl", "posix", "0755", "permission", "quota", "lock", "eacces", "enospc"],
  iconName: "shield_lock",
  iconColorClass: "text-amber-400",
  subItems: [
    { id: "perm_engine_code", label: "5.1 PermissionEngine & QuotaEngine API", badge: "5 Katman" }
  ],
  Component: hs
}, fs = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 06 • S.O.L.I.D. Mimari & WebGL2 GPU Hızlandırma" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "6. SOLID Prensipleri & Modüler Mimari Rehberi" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      /* @__PURE__ */ e("strong", { children: "FileManGL v1.0.4" }),
      " kod tabanı, kurumsal ölçekte genişletilebilirlik ve birim test edilebilirlik için beş ",
      /* @__PURE__ */ e("strong", { children: "SOLID" }),
      " prensibinin tamamını katı sözleşmelerle (",
      /* @__PURE__ */ e("code", { children: "src/core/contracts/types.ts" }),
      ") uygular:"
    ] })
  ] }),
  /* @__PURE__ */ e("div", { className: "flex flex-col gap-3 text-xs", children: [
    {
      code: "S",
      name: "Single Responsibility",
      color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
      desc: "PermissionEngine, QuotaEngine, SyntaxHighlighterEngine ve VFS sürücüleri yalnızca tek bir sorumluluğa sahiptir."
    },
    {
      code: "O",
      name: "Open / Closed",
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      desc: "Mevcut kodu değiştirmeden yeni depolama sürücüleri (S3, WebDAV), yeni diller (.json) ve yeni doküman modülleri eklenir."
    },
    {
      code: "L",
      name: "Liskov Substitution",
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
      desc: "VfsMemoryDriver, VfsLocalStorageDriver ve RestConnectorDriver birbirinin yerine sorunsuzca geçebilir."
    },
    {
      code: "I",
      name: "Interface Segregation",
      color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
      desc: "IFileSystemDriver, ISyntaxGrammarStrategy ve IDocModuleDefinition gibi odaklı, şişirilmemiş arayüzler kullanılır."
    },
    {
      code: "D",
      name: "Dependency Inversion",
      color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      desc: "UI bileşenleri somut sürücülere değil, soyut IFileSystemDriver ve I18nContext kontratlarına bağımlıdır."
    }
  ].map((a) => /* @__PURE__ */ t(
    "div",
    {
      className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1.5",
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: `w-6 h-6 rounded-lg border font-mono font-extrabold flex items-center justify-center shrink-0 ${a.color}`,
              children: a.code
            }
          ),
          /* @__PURE__ */ e("span", { className: "font-bold text-white", children: a.name })
        ] }),
        /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-400 leading-relaxed", children: a.desc })
      ]
    },
    a.code
  )) }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "solid_driver",
      title: "src/core/drivers/CustomS3Driver.ts — Open/Closed & Liskov Substitution Örneği",
      language: "typescript",
      solidPrinciple: "OCP",
      description: "Kendi özel depolama sürücünüzü (AWS S3, Cloudflare R2, IndexedDB veya WebDAV) sadece IFileSystemDriver arayüzünü uygulayarak sisteme enjekte edebilirsiniz.",
      code: `import { IFileSystemDriver, FileNode } from '../contracts/types';

export class CustomS3Driver implements IFileSystemDriver {
  public readonly driverId = 'aws_s3_driver';
  public readonly driverName = 'Amazon S3 Bucket Driver';
  public readonly supportsRealtimeStream = false;

  public async initialize(): Promise<FileNode[]> {
    // S3 ListObjectsV2 çağrısı ve FileNode dönüşümü
    return [];
  }

  public async getAllNodes(): Promise<FileNode[]> {
    return this.initialize();
  }

  public async saveAllNodes(nodes: FileNode[]): Promise<void> {
    // S3 PutObject / Metadata senkronizasyonu
  }

  public async resetToFactoryDefaults(): Promise<FileNode[]> {
    return [];
  }
}`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "solid_webgl_glsl",
      title: "src/core/webgl/WebGLDiskMapViewport.tsx — GLSL Cushion Treemap Fragment Shader",
      language: "glsl",
      solidPrinciple: "SRP",
      description: "WebGL2 GPU hattı, 25.000+ dosya düğümünü ve 3B yastık (Cushion Treemap) disk yoğunluk haritasını 60 FPS hızında doğrudan ekran kartında işler.",
      code: `precision mediump float;
varying vec4 v_color;
varying vec2 v_uv;

void main() {
  // Windows 11 SequoiaView / WinDirStat tarzı 3B Parabolik Yastık (Cushion) Işıklandırması
  float nx = (v_uv.x - 0.5) * 2.0;
  float ny = (v_uv.y - 0.5) * 2.0;
  float ridge = max(0.0, 1.0 - (nx * nx * 0.55 + ny * ny * 0.55));
  float specular = pow(max(0.0, 1.0 - length(v_uv - vec2(0.28, 0.24))), 3.0) * 0.28;

  vec3 litColor = v_color.rgb * (0.68 + 0.38 * ridge) + vec3(specular);
  gl_FragColor = vec4(litColor, v_color.a);
}`
    }
  )
] }), xs = {
  id: "solid_architecture",
  stepNumber: 6,
  titleKey: "docs.solid_architecture.title",
  subtitleKey: "docs.solid_architecture.subtitle",
  badgeKey: "docs.solid_architecture.badge",
  routeSlug: "/documentation/solid",
  solidFocus: ["SRP", "OCP", "LSP", "ISP", "DIP"],
  searchKeywords: ["solid", "srp", "ocp", "lsp", "isp", "dip", "webgl", "glsl", "s3", "driver"],
  iconName: "architecture",
  iconColorClass: "text-purple-400",
  subItems: [
    { id: "solid_driver", label: "6.1 Özel Sürücü (CustomS3Driver) Yazımı", badge: "IFileSystemDriver" },
    { id: "solid_webgl_glsl", label: "6.2 WebGL2 Cushion Treemap GLSL Shader", badge: "WebGL2" }
  ],
  Component: fs
}, ys = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 07 • Modüler JSON Çoklu Dil (i18n: TR / EN / DE / RU)" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "7. Modüler JSON Çoklu Dil (i18n) Sistemi (tr.json, en.json, de.json, ru.json)" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "FileManGL'deki tüm menüler, Windows 11 Dosya Gezgini görünümleri, bağlam menüleri, WebGL HUD panelleri ve durum çubuğu metinleri ",
      /* @__PURE__ */ e("code", { children: "src/core/i18n/locales/" }),
      " dizini altındaki saf ",
      /* @__PURE__ */ e("code", { children: ".json" }),
      " sözlük dosyalarından okunur:"
    ] })
  ] }),
  /* @__PURE__ */ t("ul", { className: "list-disc pl-5 space-y-1 text-xs text-slate-300 font-mono", children: [
    /* @__PURE__ */ e("li", { children: "src/core/i18n/locales/tr.json (Türkçe — 🇹🇷)" }),
    /* @__PURE__ */ e("li", { children: "src/core/i18n/locales/en.json (English — 🇬🇧)" }),
    /* @__PURE__ */ e("li", { children: "src/core/i18n/locales/de.json (Deutsch — 🇩🇪)" }),
    /* @__PURE__ */ e("li", { children: "src/core/i18n/locales/ru.json (Русский — 🇷🇺)" }),
    /* @__PURE__ */ e("li", { children: "src/core/i18n/I18nProvider.tsx (React Context, useI18n Hook & Fallback Engine)" })
  ] }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "i18n_json_sample",
      title: "src/core/i18n/locales/tr.json — Modüler JSON Çeviri Sözlüğü Yapısı",
      language: "json",
      solidPrinciple: "OCP",
      description: "Open/Closed Principle: Yeni bir dil eklemek için mevcut bileşen kodlarına dokunmadan yeni bir .json dosyası (ör. fr.json) kaydetmek yeterlidir.",
      code: `{
  "nav": {
    "landing": "Ana Sayfa",
    "liveDemo": "Canlı Gezgin",
    "documentation": "Dokümantasyon",
    "configurator": "SOLID Yapılandırıcı"
  },
  "explorer": {
    "newFolder": "Yeni Klasör",
    "newFile": "Yeni Dosya",
    "copy": "Kopyala",
    "cut": "Kes",
    "paste": "Yapıştır",
    "rename": "Adlandır",
    "permissionsAcl": "İzinler & ACL",
    "viewLarge": "Büyük Simgeler (Large Icons)",
    "viewDetails": "Detaylar (Details Table)"
  }
}`
    }
  ),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "i18n_usage",
      title: "src/LocalizedExplorer.tsx — Yeni Dil Ekleme veya Konfigürasyonla Dil Set Etme",
      language: "tsx",
      solidPrinciple: "DIP",
      description: "Bileşenler metinleri doğrudan sabit (hardcoded) yazmak yerine useI18n() kancası üzerinden soyut sözlükten alır.",
      code: `import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from './core';
import { useI18n } from './core/i18n/I18nProvider';

// 1. Config üzerinden başlangıç dilini belirleme ('tr' | 'en' | 'de' | 'ru')
// Ayrıca URL üzerinden /demo?lang=de, /demo?lang=en veya /demo?lang=ru ile de tetiklenebilir.
export function LocalizedExplorer() {
  return (
    <FileManGL
      config={{
        ...DEFAULT_FILE_MANAGER_CONFIG,
        locale: 'de', // 'tr' | 'en' | 'de' | 'ru'
      }}
    />
  );
}

// 2. Özel bileşen içinde JSON çeviri anahtarlarına erişim:
export function CustomToolbarButton() {
  const { dict, t, locale, setLocale } = useI18n();
  return (
    <button onClick={() => setLocale(locale === 'tr' ? 'en' : 'tr')}>
      {dict.explorer.newFolder} ({t('explorer.permissionsAcl')})
    </button>
  );
}`
    }
  )
] }), gs = {
  id: "i18n_localization",
  stepNumber: 7,
  titleKey: "docs.i18n_localization.title",
  subtitleKey: "docs.i18n_localization.subtitle",
  badgeKey: "docs.i18n_localization.badge",
  routeSlug: "/documentation/i18n",
  solidFocus: ["OCP", "DIP"],
  searchKeywords: ["i18n", "json", "tr", "en", "de", "ru", "localization", "ceviri", "dil"],
  iconName: "translate",
  iconColorClass: "text-cyan-400",
  subItems: [
    { id: "i18n_json_sample", label: "7.1 JSON Çeviri Sözlüğü Şeması", badge: "4 Dil" },
    { id: "i18n_usage", label: "7.2 useI18n() Hook & Özel Çeviri Kullanımı", badge: "Hook" }
  ],
  Component: ys
}, vs = () => /* @__PURE__ */ t("div", { className: "space-y-6", children: [
  /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono mb-2", children: /* @__PURE__ */ e("span", { children: "Bölüm 08 • Vitest + React Testing Library Otomasyon Mimarisi" }) }),
    /* @__PURE__ */ e("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "8. Tam Teşekküllü UX / UI ve Çekirdek Motor Test Otomasyonu" }),
    /* @__PURE__ */ t("p", { className: "text-slate-300 mt-2", children: [
      "SOLID prensiplerine uygun olarak soyutlanan çekirdek motorlar (",
      /* @__PURE__ */ e("code", { children: "PermissionEngine" }),
      ", ",
      /* @__PURE__ */ e("code", { children: "QuotaEngine" }),
      ", ",
      /* @__PURE__ */ e("code", { children: "VfsMemoryDriver" }),
      ") ve Windows 11 UX bileşenleri (Sekmeli işlem, Boyutlandırılabilir yan paneller, Sürükle-Bırak, Seçim Penceresi, Kes/Kopyala/Yapıştır, WebGL2 görünümler) ",
      /* @__PURE__ */ e("code", { children: "src/tests/" }),
      " altında otomatik olarak test edilir."
    ] })
  ] }),
  /* @__PURE__ */ t("div", { className: "flex flex-col gap-3 text-xs", children: [
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-emerald-400 mb-1", children: "src/tests/coreEngines.test.ts" }),
      /* @__PURE__ */ t("p", { className: "text-slate-400", children: [
        "POSIX octal (",
        /* @__PURE__ */ e("code", { children: "0755" }),
        " ↔ ",
        /* @__PURE__ */ e("code", { children: "rwxr-xr-x" }),
        "), 5 katmanlı ACL Allow/Deny önceliği, klasör kilidi, MB kota aşımı ve yasaklı uzantı testleri."
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-blue-400 mb-1", children: "src/tests/windows11ExplorerUx.test.tsx" }),
      /* @__PURE__ */ e("p", { className: "text-slate-400", children: "Çoklu sekme (Multi-Tab), boyutlandırılabilir yan paneller, tek satır Google Material Symbols araç çubuğu, Sürükle-Bırak ve Marquee seçim penceresi testleri." })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-purple-400 mb-1", children: "src/tests/modalsAndWebGL.test.tsx" }),
      /* @__PURE__ */ e("p", { className: "text-slate-400", children: "WebGL2 60FPS Spatial Grid, 3B Cushion Disk Haritası, Çift Panel (Dual-Pane), Toplu Adlandırma, Paylaşım Linki, GLSL Stüdyosu ve Kod Editörü testleri." })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-3.5 rounded-xl bg-slate-900/80 border border-slate-800", children: [
      /* @__PURE__ */ e("div", { className: "font-mono font-bold text-cyan-400 mb-1", children: "src/tests/i18nAndRouting.test.tsx" }),
      /* @__PURE__ */ t("p", { className: "text-slate-400", children: [
        /* @__PURE__ */ e("code", { children: "tr.json" }),
        ", ",
        /* @__PURE__ */ e("code", { children: "en.json" }),
        " ve ",
        /* @__PURE__ */ e("code", { children: "de.json" }),
        " şema eşitliği,",
        " ",
        /* @__PURE__ */ e("code", { children: "/demo" }),
        ", ",
        /* @__PURE__ */ e("code", { children: "/documentation" }),
        " ve ",
        /* @__PURE__ */ e("code", { children: "/configurator" }),
        " URL rota testleri."
      ] })
    ] })
  ] }),
  /* @__PURE__ */ e(
    Xe,
    {
      id: "test_example_dnd",
      title: "src/tests/windows11ExplorerUx.test.tsx — Sürükle & Bırak ve Seçim Penceresi Otomasyon Testi",
      language: "tsx",
      solidPrinciple: "LSP",
      description: "VfsMemoryDriver kullanılarak gerçek DOM etkileşimleri (dragStart, dragOver, drop ve mouseDown/mouseMove) deterministik olarak doğrulanır.",
      code: `import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from '../core';

describe('Windows 11 Drag & Drop + Marquee Selection Isolation', () => {
  it('moves files into target folders via Drag & Drop without triggering the marquee box', async () => {
    const { container } = render(
      <FileManGL
        config={{
          ...DEFAULT_FILE_MANAGER_CONFIG,
          driverType: 'vfs_memory',
        }}
      />
    );

    const docText = (await screen.findAllByText(/Architecture_Guide/i))[0];
    const docCard = docText.closest('[data-node-id]') as HTMLElement;
    expect(docCard.getAttribute('draggable')).toBe('true');

    // Kart üzerinde fare hareketi seçim penceresini (marquee) başlatmamalıdır
    fireEvent.mouseDown(docCard, { button: 0, clientX: 120, clientY: 120 });
    fireEvent.mouseMove(window, { clientX: 300, clientY: 300 });
    expect(container.querySelector('.pointer-events-none.z-40')).toBeNull();
    fireEvent.mouseUp(window);
  });
});`
    }
  )
] }), ws = {
  id: "testing_automation",
  stepNumber: 8,
  titleKey: "docs.testing_automation.title",
  subtitleKey: "docs.testing_automation.subtitle",
  badgeKey: "docs.testing_automation.badge",
  routeSlug: "/documentation/testing",
  solidFocus: ["SRP", "LSP", "DIP"],
  searchKeywords: ["test", "vitest", "automation", "otomasyon", "drag", "drop", "marquee"],
  iconName: "fact_check",
  iconColorClass: "text-emerald-400",
  subItems: [
    { id: "test_example_dnd", label: "8.1 Vitest & RTL Sürükle-Bırak Otomasyonu", badge: "Vitest" }
  ],
  Component: vs
}, ks = [
  "guide",
  "backend",
  "architecture"
], da = {
  guide: { tr: "Başlangıç", en: "Guide", de: "Einstieg", ru: "Старт" },
  backend: { tr: "Backend", en: "Backend", de: "Backend", ru: "Backend" },
  architecture: {
    tr: "Mimari",
    en: "Architecture",
    de: "Architektur",
    ru: "Архитектура"
  }
}, Ct = [
  {
    ...is,
    category: "guide",
    icon: "rocket_launch",
    shortLabels: { tr: "Kurulum", en: "Install", de: "Setup", ru: "Установка" }
  },
  {
    ...ds,
    category: "backend",
    icon: "api",
    shortLabels: {
      tr: "Connector",
      en: "Connector",
      de: "Connector",
      ru: "Connector"
    }
  },
  {
    ...ms,
    category: "backend",
    icon: "php",
    shortLabels: { tr: "Laravel", en: "Laravel", de: "Laravel", ru: "Laravel" }
  },
  {
    ...ps,
    category: "backend",
    icon: "dns",
    shortLabels: { tr: "Node.js", en: "Node.js", de: "Node.js", ru: "Node.js" }
  },
  {
    ...bs,
    category: "architecture",
    icon: "shield",
    shortLabels: {
      tr: "ACL & Kota",
      en: "ACL & Quota",
      de: "ACL & Quota",
      ru: "ACL и квоты"
    }
  },
  {
    ...xs,
    category: "architecture",
    icon: "architecture",
    shortLabels: {
      tr: "SOLID & WebGL",
      en: "SOLID & WebGL",
      de: "SOLID & WebGL",
      ru: "SOLID & WebGL"
    }
  },
  {
    ...gs,
    category: "architecture",
    icon: "translate",
    shortLabels: { tr: "i18n", en: "i18n", de: "i18n", ru: "i18n" }
  },
  {
    ...ws,
    category: "guide",
    icon: "verified",
    shortLabels: { tr: "Testler", en: "Tests", de: "Tests", ru: "Тесты" }
  }
];
function Ns(a) {
  return Ct.find((l) => l.id === a) || Ct[0];
}
function Ss(a, l, s) {
  const d = a.trim().toLowerCase();
  return d ? Ct.filter((i) => (s ? i.shortLabels[s].toLowerCase().includes(d) || i.shortLabels.en.toLowerCase().includes(d) : Object.values(i.shortLabels).some(
    (n) => n.toLowerCase().includes(d)
  )) || l(i.titleKey).toLowerCase().includes(d) || l(i.subtitleKey).toLowerCase().includes(d) || l(i.badgeKey).toLowerCase().includes(d) || i.solidFocus.some((n) => n.toLowerCase().includes(d)) || i.searchKeywords.some((n) => n.toLowerCase().includes(d))) : Ct;
}
const Cs = "max-w-[1160px] mx-auto w-full flex flex-col lg:flex-row gap-8 px-4 sm:px-6 py-6", Ls = "flex-1 min-w-0 max-w-[760px] flex flex-col gap-6 text-sm text-slate-300 leading-relaxed", Ds = "w-full lg:sticky lg:top-20 self-start shrink-0 rounded-2xl bg-[#0c121e] border border-slate-800/80 p-3.5 flex flex-col gap-3 min-w-0", Ms = (a) => `w-full flex-1 bg-[#070b12] border-b border-slate-800/80 min-h-[calc(100vh-125px)] ${a ? "select-none cursor-col-resize" : ""}`, _s = (a) => `hidden lg:flex w-2 -mx-3 shrink-0 cursor-col-resize items-center justify-center rounded-full transition-colors group ${a ? "bg-blue-500/20" : "hover:bg-blue-500/15"}`, zs = (a) => `w-0.5 h-10 rounded-full transition-colors ${a ? "bg-blue-400" : "bg-slate-700 group-hover:bg-blue-400"}`, As = (a) => `w-full px-3 py-2 rounded-xl text-left text-xs flex items-center gap-2.5 border transition-colors ${a ? "bg-blue-600/20 border-blue-500/40 text-blue-300 font-semibold" : "bg-transparent border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white"}`, Kr = 240, Hr = 560, Kt = 340, $a = "filemangl_docs_sidebar_width", Ts = () => {
  try {
    const a = Number(localStorage.getItem($a));
    if (!Number.isNaN(a) && a >= Kr && a <= Hr)
      return a;
  } catch {
  }
  return Kt;
}, Ps = () => {
  const [a, l] = F(Ts), [s, d] = F(!1), i = $e({
    startX: 0,
    startWidth: Kt
  }), c = Me(
    (b) => {
      b.preventDefault(), i.current = { startX: b.clientX, startWidth: a }, d(!0);
    },
    [a]
  ), n = Me(() => l(Kt), []), m = Me(() => {
    l(Kt);
    try {
      localStorage.setItem($a, String(Kt));
    } catch {
    }
  }, []);
  return je(() => {
    if (!s) return;
    const b = (j) => {
      const N = j.clientX - i.current.startX, z = Math.min(
        Hr,
        Math.max(Kr, i.current.startWidth + N)
      );
      l(z);
      try {
        localStorage.setItem($a, String(z));
      } catch {
      }
    }, v = () => d(!1);
    return window.addEventListener("mousemove", b), window.addEventListener("mouseup", v), () => {
      window.removeEventListener("mousemove", b), window.removeEventListener("mouseup", v);
    };
  }, [s]), { sidebarWidth: a, isResizing: s, handleStartResize: c, resetWidth: n, resetWidthAndSave: m };
}, Dr = {
  tr: {
    sidebarTitle: "Dokümantasyon",
    hideSidebar: "Kenar çubuğunu gizle",
    showSidebar: "Menüyü Göster",
    searchPlaceholder: "Konu ara...",
    clearSearch: "Aramayı temizle",
    noResults: "Eşleşen bölüm bulunamadı.",
    prevChapter: "Önceki Bölüm",
    nextChapter: "Sonraki Bölüm",
    resizeHint: "Genişliği ayarlamak için sürükleyin (Çift tık: Sıfırla)"
  },
  en: {
    sidebarTitle: "Documentation",
    hideSidebar: "Hide sidebar",
    showSidebar: "Show Menu",
    searchPlaceholder: "Search docs...",
    clearSearch: "Clear search",
    noResults: "No matching sections found.",
    prevChapter: "Previous Chapter",
    nextChapter: "Next Chapter",
    resizeHint: "Drag to resize sidebar (Double-click: Reset)"
  },
  de: {
    sidebarTitle: "Dokumentation",
    hideSidebar: "Seitenleiste ausblenden",
    showSidebar: "Menü anzeigen",
    searchPlaceholder: "Thema suchen...",
    clearSearch: "Suche löschen",
    noResults: "Keine passenden Abschnitte gefunden.",
    prevChapter: "Vorheriges Kapitel",
    nextChapter: "Nächstes Kapitel",
    resizeHint: "Ziehen zum Anpassen (Doppelklick: Zurücksetzen)"
  },
  ru: {
    sidebarTitle: "Документация",
    hideSidebar: "Скрыть боковую панель",
    showSidebar: "Показать меню",
    searchPlaceholder: "Поиск по разделам...",
    clearSearch: "Очистить поиск",
    noResults: "Подходящие разделы не найдены.",
    prevChapter: "Предыдущий раздел",
    nextChapter: "Следующий раздел",
    resizeHint: "Потяните для изменения ширины (Двойной клик: сброс)"
  }
}, Gs = ({
  initialSection: a = "quickstart"
}) => {
  const [l, s] = F(a), [d, i] = F(""), [c, n] = F(!1), { locale: m, t: b } = Yt(), v = Dr[m] || Dr.en, { sidebarWidth: j, isResizing: N, handleStartResize: z, resetWidthAndSave: D } = Ps();
  je(() => {
    a && s(a);
  }, [a]);
  const w = Ve(
    () => Ss(d, b, m),
    [d, b, m]
  ), R = Ve(() => ks.map((M) => ({
    category: M,
    label: da[M][m] || da[M].en,
    items: w.filter((J) => J.category === M)
  })).filter((M) => M.items.length > 0), [w, m]), A = Ve(() => Ns(l), [l]), T = A.Component, u = Ct.findIndex((M) => M.id === l), x = u > 0 ? Ct[u - 1] : null, O = u >= 0 && u < Ct.length - 1 ? Ct[u + 1] : null, X = (M) => {
    s(M);
  }, U = typeof window < "u" && window.innerWidth >= 1024;
  return /* @__PURE__ */ e("div", { className: Ms(N), children: /* @__PURE__ */ t("div", { className: Cs, children: [
    !c && /* @__PURE__ */ t(
      "aside",
      {
        style: { width: U ? j : void 0 },
        className: Ds,
        "aria-label": v.sidebarTitle,
        children: [
          /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2 px-1", children: [
            /* @__PURE__ */ t("h2", { className: "text-xs font-semibold text-white flex items-center gap-2 tracking-tight", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "material-symbols-outlined text-blue-400 text-[18px]",
                  "aria-hidden": "true",
                  children: "menu_book"
                }
              ),
              /* @__PURE__ */ e("span", { children: v.sidebarTitle })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => n(!0),
                title: v.hideSidebar,
                "aria-label": v.hideSidebar,
                className: "hidden lg:inline-flex p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors",
                children: /* @__PURE__ */ e(
                  "span",
                  {
                    className: "material-symbols-outlined text-[16px]",
                    "aria-hidden": "true",
                    children: "left_panel_close"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "relative", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "material-symbols-outlined text-slate-500 text-[16px] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none",
                "aria-hidden": "true",
                children: "search"
              }
            ),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                value: d,
                onChange: (M) => i(M.target.value),
                placeholder: v.searchPlaceholder,
                "aria-label": v.searchPlaceholder,
                className: "w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-8 pr-8 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none transition-colors"
              }
            ),
            d && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => i(""),
                "aria-label": v.clearSearch,
                className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white",
                children: /* @__PURE__ */ e(
                  "span",
                  {
                    className: "material-symbols-outlined text-[15px]",
                    "aria-hidden": "true",
                    children: "close"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ e("nav", { className: "flex flex-col gap-4 pt-1", "aria-label": v.sidebarTitle, children: R.length === 0 ? /* @__PURE__ */ e("p", { className: "px-2 py-4 text-xs text-slate-400 text-center", children: v.noResults }) : R.map((M) => /* @__PURE__ */ t("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ e("div", { className: "px-3 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400", children: M.label }),
            M.items.map((J) => {
              const ee = l === J.id, ue = J.shortLabels[m] || J.shortLabels.en;
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => X(J.id),
                  "aria-current": ee ? "page" : void 0,
                  className: As(ee),
                  children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: `material-symbols-outlined text-[18px] shrink-0 ${ee ? "text-blue-400" : "text-slate-400"}`,
                        "aria-hidden": "true",
                        children: J.icon
                      }
                    ),
                    /* @__PURE__ */ e("span", { className: "truncate", children: ue })
                  ]
                },
                J.id
              );
            })
          ] }, M.category)) })
        ]
      }
    ),
    !c && /* @__PURE__ */ e(
      "div",
      {
        onMouseDown: z,
        onDoubleClick: D,
        title: v.resizeHint,
        "aria-hidden": "true",
        className: _s(N),
        children: /* @__PURE__ */ e("div", { className: zs(N) })
      }
    ),
    /* @__PURE__ */ t("main", { className: Ls, children: [
      c && /* @__PURE__ */ e("div", { children: /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => n(!1),
          className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors",
          children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "material-symbols-outlined text-[16px]",
                "aria-hidden": "true",
                children: "left_panel_open"
              }
            ),
            /* @__PURE__ */ e("span", { children: v.showSidebar })
          ]
        }
      ) }),
      /* @__PURE__ */ t("header", { className: "flex flex-col gap-2 pb-5 border-b border-slate-800/80", children: [
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-semibold uppercase tracking-wider", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "material-symbols-outlined text-[13px]",
              "aria-hidden": "true",
              children: A.icon
            }
          ),
          /* @__PURE__ */ e("span", { children: da[A.category][m] || da[A.category].en })
        ] }) }),
        /* @__PURE__ */ e("h1", { className: "text-2xl sm:text-3xl font-bold tracking-tight text-white", children: b(A.titleKey) }),
        /* @__PURE__ */ e("p", { className: "text-sm text-slate-300 leading-relaxed", children: b(A.subtitleKey) })
      ] }),
      /* @__PURE__ */ e("div", { className: "min-w-0", children: /* @__PURE__ */ e(T, {}) }),
      /* @__PURE__ */ t("footer", { className: "pt-6 mt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3", children: [
        x ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => X(x.id),
            className: "px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center gap-2.5 transition-colors",
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "material-symbols-outlined text-[16px] shrink-0",
                  "aria-hidden": "true",
                  children: "arrow_back"
                }
              ),
              /* @__PURE__ */ t("div", { className: "text-left min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-400", children: v.prevChapter }),
                /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: x.shortLabels[m] || x.shortLabels.en })
              ] })
            ]
          }
        ) : /* @__PURE__ */ e("div", { className: "hidden sm:block" }),
        O && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => X(O.id),
            className: "px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 flex items-center justify-between sm:justify-end gap-2.5 transition-colors sm:ml-auto",
            children: [
              /* @__PURE__ */ t("div", { className: "text-left sm:text-right min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-[10px] text-slate-400", children: v.nextChapter }),
                /* @__PURE__ */ e("div", { className: "font-semibold text-white", children: O.shortLabels[m] || O.shortLabels.en })
              ] }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: "material-symbols-outlined text-[16px] shrink-0",
                  "aria-hidden": "true",
                  children: "arrow_forward"
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] }) });
};
export {
  St as ALL_PERMISSION_ACTIONS,
  Zn as BatchRenameModal,
  bl as CONFIG_PRESETS,
  qn as CodeEditorModal,
  $s as ConfigPlaygroundPanel,
  Qn as ConflictResolutionModal,
  ia as DEFAULT_FILE_MANAGER_CONFIG,
  ft as DEMO_USERS,
  kr as DICTIONARIES,
  Gs as DocumentationPortal,
  Bs as FileManGL,
  Os as FileManGLLogo,
  Rs as I18nProvider,
  ca as LOCALE_LIST,
  ts as LanguageDropdown,
  es as MediaPlayerModal,
  de as PermissionEngine,
  re as QuotaEngine,
  kl as RestConnectorDriver,
  Wn as SecurityPermissionsModal,
  Jn as ShareLinkModal,
  bt as ThumbnailCacheService,
  an as UploadQueueTray,
  _r as VfsLocalStorageDriver,
  wl as VfsMemoryDriver,
  Gn as WebGLDiskMapViewport,
  Kn as WebGLImageShaderModal,
  En as WebGLSpatialViewport,
  Tn as WindowsExplorerViews,
  yr as ZipArchiveService,
  ct as createDefaultAcl,
  rs as ensureMaterialSymbolsLoaded,
  mt as generateStressTestNodes,
  ma as getInitialSeedNodes,
  Tt as renderCategoryIcon,
  Yt as useI18n
};
//# sourceMappingURL=filemangl.js.map

;(function(){try{if(typeof document!=='undefined'&&!document.getElementById('filemangl-core-styles')){var s=document.createElement('style');s.id='filemangl-core-styles';s.textContent="*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: \"\"}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:JetBrains Mono,SF Mono,Cascadia Code,Consolas,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}html{font-size:calc(16px * var(--fm-font-scale, var(--uxu-font-scale, 1)))}body{background-color:#070b12;color:#f1f5f9;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:calc(14px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.5;transition:background-color .2s ease,color .2s ease}::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#64748b59;border-radius:9999px}::-webkit-scrollbar-thumb:hover{background:#64748b8c}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{left:0;right:0}.inset-y-0{top:0;bottom:0}.-bottom-0\\.5{bottom:-.125rem}.-right-0\\.5{right:-.125rem}.-top-6{top:-1.5rem}.bottom-0\\.5{bottom:.125rem}.bottom-3{bottom:.75rem}.bottom-4{bottom:1rem}.left-0{left:0}.left-1{left:.25rem}.left-1\\.5{left:.375rem}.left-1\\/2{left:50%}.left-2\\.5{left:.625rem}.left-3{left:.75rem}.left-6{left:1.5rem}.right-0{right:0}.right-0\\.5{right:.125rem}.right-1\\.5{right:.375rem}.right-2{right:.5rem}.right-2\\.5{right:.625rem}.right-3{right:.75rem}.right-4{right:1rem}.top-0{top:0}.top-1{top:.25rem}.top-1\\.5{top:.375rem}.top-1\\/2{top:50%}.top-2{top:.5rem}.top-6{top:1.5rem}.top-full{top:100%}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-span-2{grid-column:span 2 / span 2}.m-0{margin:0}.m-2{margin:.5rem}.-mx-3{margin-left:-.75rem;margin-right:-.75rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-4{margin-left:1rem;margin-right:1rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-4{margin-top:1rem;margin-bottom:1rem}.my-auto{margin-top:auto;margin-bottom:auto}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-4{margin-bottom:1rem}.ml-0\\.5{margin-left:.125rem}.ml-1{margin-left:.25rem}.mr-0\\.5{margin-right:.125rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-3{margin-top:.75rem}.mt-5{margin-top:1.25rem}.mt-6{margin-top:1.5rem}.mt-7{margin-top:1.75rem}.mt-auto{margin-top:auto}.line-clamp-1{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.h-1\\.5{height:.375rem}.h-1\\/2{height:50%}.h-10{height:2.5rem}.h-11{height:2.75rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2\\.5{height:.625rem}.h-20{height:5rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-36{height:9rem}.h-4{height:1rem}.h-44{height:11rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[34px\\]{height:34px}.h-\\[420px\\]{height:420px}.h-\\[60px\\]{height:60px}.h-\\[680px\\]{height:680px}.h-\\[68vh\\]{height:68vh}.h-\\[82vh\\]{height:82vh}.h-full{height:100%}.max-h-36{max-height:9rem}.max-h-52{max-height:13rem}.max-h-72{max-height:18rem}.max-h-\\[460px\\]{max-height:460px}.max-h-\\[65vh\\]{max-height:65vh}.max-h-\\[70vh\\]{max-height:70vh}.max-h-\\[72vh\\]{max-height:72vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-\\[24px\\]{min-height:24px}.min-h-\\[360px\\]{min-height:360px}.min-h-\\[380px\\]{min-height:380px}.min-h-\\[44px\\]{min-height:44px}.min-h-\\[calc\\(100vh-125px\\)\\]{min-height:calc(100vh - 125px)}.min-h-screen{min-height:100vh}.w-0\\.5{width:.125rem}.w-1{width:.25rem}.w-10{width:2.5rem}.w-11{width:2.75rem}.w-12{width:3rem}.w-14{width:3.5rem}.w-16{width:4rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-44{width:11rem}.w-5{width:1.25rem}.w-56{width:14rem}.w-6{width:1.5rem}.w-60{width:15rem}.w-64{width:16rem}.w-7{width:1.75rem}.w-72{width:18rem}.w-8{width:2rem}.w-80{width:20rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[105px\\]{min-width:105px}.min-w-\\[140px\\]{min-width:140px}.min-w-\\[600px\\]{min-width:600px}.min-w-\\[68px\\]{min-width:68px}.min-w-\\[84px\\]{min-width:84px}.min-w-\\[92px\\]{min-width:92px}.max-w-2xl{max-width:42rem}.max-w-3xl{max-width:48rem}.max-w-4xl{max-width:56rem}.max-w-5xl{max-width:64rem}.max-w-\\[110px\\]{max-width:110px}.max-w-\\[1160px\\]{max-width:1160px}.max-w-\\[140px\\]{max-width:140px}.max-w-\\[1440px\\]{max-width:1440px}.max-w-\\[160px\\]{max-width:160px}.max-w-\\[220px\\]{max-width:220px}.max-w-\\[760px\\]{max-width:760px}.max-w-\\[85vw\\]{max-width:85vw}.max-w-\\[90vw\\]{max-width:90vw}.max-w-\\[92px\\]{max-width:92px}.max-w-\\[calc\\(100\\%-24px\\)\\]{max-width:calc(100% - 24px)}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-\\[calc\\(100vw-24px\\)\\]{max-width:calc(100vw - 24px)}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.flex-none{flex:none}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.origin-center{transform-origin:center}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-110{--tw-scale-x: 1.1;--tw-scale-y: 1.1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-125{--tw-scale-x: 1.25;--tw-scale-y: 1.25;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-75{--tw-scale-x: .75;--tw-scale-y: .75;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-\\[0\\.97\\]{--tw-scale-x: .97;--tw-scale-y: .97;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-col-resize{cursor:col-resize}.cursor-default{cursor:default}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.resize-none{resize:none}.resize{resize:both}.scroll-mt-20{scroll-margin-top:5rem}.list-disc{list-style-type:disc}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-row{flex-direction:row}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.gap-8{gap:2rem}.gap-x-1\\.5{-moz-column-gap:.375rem;column-gap:.375rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-y-1{row-gap:.25rem}.gap-y-1\\.5{row-gap:.375rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.space-y-8>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(2rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(2rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-slate-800\\/60>:not([hidden])~:not([hidden]){border-color:#1e293b99}.divide-slate-800\\/70>:not([hidden])~:not([hidden]){border-color:#1e293bb3}.self-start{align-self:flex-start}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overflow-x-hidden{overflow-x:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-\\[5px\\]{border-radius:5px}.rounded-\\[6px\\]{border-radius:6px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.125rem}.rounded-xl{border-radius:.75rem}.rounded-t-lg{border-top-left-radius:.5rem;border-top-right-radius:.5rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-x{border-left-width:1px;border-right-width:1px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-l{border-left-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-\\[\\#0078d4\\]{--tw-border-opacity: 1;border-color:rgb(0 120 212 / var(--tw-border-opacity, 1))}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/35{border-color:#f59e0b59}.border-amber-500\\/40{border-color:#f59e0b66}.border-blue-200{--tw-border-opacity: 1;border-color:rgb(191 219 254 / var(--tw-border-opacity, 1))}.border-blue-500{--tw-border-opacity: 1;border-color:rgb(59 130 246 / var(--tw-border-opacity, 1))}.border-blue-500\\/30{border-color:#3b82f64d}.border-blue-500\\/35{border-color:#3b82f659}.border-blue-500\\/40{border-color:#3b82f666}.border-blue-500\\/50{border-color:#3b82f680}.border-cyan-500\\/30{border-color:#06b6d44d}.border-cyan-500\\/35{border-color:#06b6d459}.border-cyan-500\\/40{border-color:#06b6d466}.border-emerald-300{--tw-border-opacity: 1;border-color:rgb(110 231 183 / var(--tw-border-opacity, 1))}.border-emerald-500{--tw-border-opacity: 1;border-color:rgb(16 185 129 / var(--tw-border-opacity, 1))}.border-emerald-500\\/25{border-color:#10b98140}.border-emerald-500\\/30{border-color:#10b9814d}.border-emerald-500\\/35{border-color:#10b98159}.border-emerald-500\\/40{border-color:#10b98166}.border-emerald-500\\/50{border-color:#10b98180}.border-emerald-500\\/60{border-color:#10b98199}.border-neutral-700{--tw-border-opacity: 1;border-color:rgb(64 64 64 / var(--tw-border-opacity, 1))}.border-orange-500\\/35{border-color:#f9731659}.border-pink-500\\/30{border-color:#ec48994d}.border-pink-500\\/40{border-color:#ec489966}.border-purple-500\\/30{border-color:#a855f74d}.border-purple-500\\/35{border-color:#a855f759}.border-purple-500\\/40{border-color:#a855f766}.border-rose-500\\/25{border-color:#f43f5e40}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-500\\/35{border-color:#f43f5e59}.border-rose-500\\/60{border-color:#f43f5e99}.border-rose-800\\/50{border-color:#9f123980}.border-slate-200{--tw-border-opacity: 1;border-color:rgb(226 232 240 / var(--tw-border-opacity, 1))}.border-slate-300{--tw-border-opacity: 1;border-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/80{border-color:#334155cc}.border-slate-700\\/90{border-color:#334155e6}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/70{border-color:#1e293bb3}.border-slate-800\\/80{border-color:#1e293bcc}.border-slate-800\\/90{border-color:#1e293be6}.border-transparent{border-color:transparent}.border-white{--tw-border-opacity: 1;border-color:rgb(255 255 255 / var(--tw-border-opacity, 1))}.border-white\\/10{border-color:#ffffff1a}.border-white\\/20{border-color:#fff3}.border-white\\/25{border-color:#ffffff40}.border-white\\/50{border-color:#ffffff80}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}.bg-\\[\\#0078d4\\]{--tw-bg-opacity: 1;background-color:rgb(0 120 212 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0078d4\\]\\/25{background-color:#0078d440}.bg-\\[\\#05080e\\]{--tw-bg-opacity: 1;background-color:rgb(5 8 14 / var(--tw-bg-opacity, 1))}.bg-\\[\\#060911\\]{--tw-bg-opacity: 1;background-color:rgb(6 9 17 / var(--tw-bg-opacity, 1))}.bg-\\[\\#060a12\\]{--tw-bg-opacity: 1;background-color:rgb(6 10 18 / var(--tw-bg-opacity, 1))}.bg-\\[\\#070b12\\]{--tw-bg-opacity: 1;background-color:rgb(7 11 18 / var(--tw-bg-opacity, 1))}.bg-\\[\\#070b12\\]\\/85{background-color:#070b12d9}.bg-\\[\\#070b14\\]{--tw-bg-opacity: 1;background-color:rgb(7 11 20 / var(--tw-bg-opacity, 1))}.bg-\\[\\#080c14\\]{--tw-bg-opacity: 1;background-color:rgb(8 12 20 / var(--tw-bg-opacity, 1))}.bg-\\[\\#080c15\\]{--tw-bg-opacity: 1;background-color:rgb(8 12 21 / var(--tw-bg-opacity, 1))}.bg-\\[\\#080d18\\]{--tw-bg-opacity: 1;background-color:rgb(8 13 24 / var(--tw-bg-opacity, 1))}.bg-\\[\\#090d14\\]{--tw-bg-opacity: 1;background-color:rgb(9 13 20 / var(--tw-bg-opacity, 1))}.bg-\\[\\#090d16\\]{--tw-bg-opacity: 1;background-color:rgb(9 13 22 / var(--tw-bg-opacity, 1))}.bg-\\[\\#090e1a\\]{--tw-bg-opacity: 1;background-color:rgb(9 14 26 / var(--tw-bg-opacity, 1))}.bg-\\[\\#090e1a\\]\\/95{background-color:#090e1af2}.bg-\\[\\#0D111A\\]{--tw-bg-opacity: 1;background-color:rgb(13 17 26 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0b101b\\]{--tw-bg-opacity: 1;background-color:rgb(11 16 27 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0b111e\\]{--tw-bg-opacity: 1;background-color:rgb(11 17 30 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0c121e\\]{--tw-bg-opacity: 1;background-color:rgb(12 18 30 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0c1220\\]{--tw-bg-opacity: 1;background-color:rgb(12 18 32 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0d131f\\]{--tw-bg-opacity: 1;background-color:rgb(13 19 31 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0d1320\\]{--tw-bg-opacity: 1;background-color:rgb(13 19 32 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0d1424\\]\\/95{background-color:#0d1424f2}.bg-\\[\\#0e1420\\]{--tw-bg-opacity: 1;background-color:rgb(14 20 32 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0e1525\\]{--tw-bg-opacity: 1;background-color:rgb(14 21 37 / var(--tw-bg-opacity, 1))}.bg-\\[\\#0f1623\\]{--tw-bg-opacity: 1;background-color:rgb(15 22 35 / var(--tw-bg-opacity, 1))}.bg-\\[\\#101726\\]{--tw-bg-opacity: 1;background-color:rgb(16 23 38 / var(--tw-bg-opacity, 1))}.bg-\\[\\#111827\\]{--tw-bg-opacity: 1;background-color:rgb(17 24 39 / var(--tw-bg-opacity, 1))}.bg-\\[\\#111827\\]\\/95{background-color:#111827f2}.bg-\\[\\#111a2e\\]{--tw-bg-opacity: 1;background-color:rgb(17 26 46 / var(--tw-bg-opacity, 1))}.bg-\\[\\#191919\\]{--tw-bg-opacity: 1;background-color:rgb(25 25 25 / var(--tw-bg-opacity, 1))}.bg-\\[\\#1f1f1f\\]{--tw-bg-opacity: 1;background-color:rgb(31 31 31 / var(--tw-bg-opacity, 1))}.bg-\\[\\#cce8ff\\]\\/75{background-color:#cce8ffbf}.bg-amber-400\\/80{background-color:#fbbf24cc}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-black{--tw-bg-opacity: 1;background-color:rgb(0 0 0 / var(--tw-bg-opacity, 1))}.bg-black\\/25{background-color:#00000040}.bg-black\\/30{background-color:#0000004d}.bg-black\\/35{background-color:#00000059}.bg-black\\/60{background-color:#0009}.bg-black\\/70{background-color:#000000b3}.bg-black\\/75{background-color:#000000bf}.bg-black\\/80{background-color:#000c}.bg-blue-400{--tw-bg-opacity: 1;background-color:rgb(96 165 250 / var(--tw-bg-opacity, 1))}.bg-blue-50{--tw-bg-opacity: 1;background-color:rgb(239 246 255 / var(--tw-bg-opacity, 1))}.bg-blue-500{--tw-bg-opacity: 1;background-color:rgb(59 130 246 / var(--tw-bg-opacity, 1))}.bg-blue-500\\/10{background-color:#3b82f61a}.bg-blue-500\\/15{background-color:#3b82f626}.bg-blue-500\\/20{background-color:#3b82f633}.bg-blue-600{--tw-bg-opacity: 1;background-color:rgb(37 99 235 / var(--tw-bg-opacity, 1))}.bg-blue-600\\/20{background-color:#2563eb33}.bg-blue-600\\/30{background-color:#2563eb4d}.bg-cyan-500{--tw-bg-opacity: 1;background-color:rgb(6 182 212 / var(--tw-bg-opacity, 1))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-cyan-500\\/15{background-color:#06b6d426}.bg-cyan-600\\/25{background-color:#0891b240}.bg-emerald-50{--tw-bg-opacity: 1;background-color:rgb(236 253 245 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-500\\/20{background-color:#10b98133}.bg-emerald-500\\/25{background-color:#10b98140}.bg-emerald-500\\/80{background-color:#10b981cc}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-emerald-600\\/20{background-color:#05966933}.bg-emerald-950\\/95{background-color:#022c22f2}.bg-neutral-900{--tw-bg-opacity: 1;background-color:rgb(23 23 23 / var(--tw-bg-opacity, 1))}.bg-pink-500\\/15{background-color:#ec489926}.bg-pink-600\\/20{background-color:#db277733}.bg-purple-500{--tw-bg-opacity: 1;background-color:rgb(168 85 247 / var(--tw-bg-opacity, 1))}.bg-purple-500\\/10{background-color:#a855f71a}.bg-purple-500\\/15{background-color:#a855f726}.bg-purple-600\\/20{background-color:#9333ea33}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-500\\/80{background-color:#f43f5ecc}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-950\\/60{background-color:#4c051999}.bg-rose-950\\/95{background-color:#4c0519f2}.bg-slate-100{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.bg-slate-100\\/95{background-color:#f1f5f9f2}.bg-slate-700{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.bg-slate-700\\/50{background-color:#33415580}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/70{background-color:#1e293bb3}.bg-slate-800\\/90{background-color:#1e293be6}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/55{background-color:#0f172a8c}.bg-slate-900\\/60{background-color:#0f172a99}.bg-slate-900\\/70{background-color:#0f172ab3}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/50{background-color:#02061780}.bg-slate-950\\/80{background-color:#020617cc}.bg-slate-950\\/85{background-color:#020617d9}.bg-slate-950\\/90{background-color:#020617e6}.bg-slate-950\\/95{background-color:#020617f2}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/95{background-color:#fffffff2}.bg-white\\/\\[0\\.05\\]{background-color:#ffffff0d}.bg-white\\/\\[0\\.06\\]{background-color:#ffffff0f}.bg-white\\/\\[0\\.12\\]{background-color:#ffffff1f}.bg-\\[radial-gradient\\(circle_at_50\\%_18\\%\\,rgba\\(16\\,220\\,158\\,0\\.16\\)\\,rgba\\(0\\,184\\,255\\,0\\.10\\)_36\\%\\,transparent_70\\%\\)\\]{background-image:radial-gradient(circle at 50% 18%,rgba(16,220,158,.16),rgba(0,184,255,.1) 36%,transparent 70%)}.bg-gradient-to-b{background-image:linear-gradient(to bottom,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-\\[\\#18E092\\]{--tw-gradient-from: #18E092 var(--tw-gradient-from-position);--tw-gradient-to: rgb(24 224 146 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-\\[\\#2FF58E\\]{--tw-gradient-from: #2FF58E var(--tw-gradient-from-position);--tw-gradient-to: rgb(47 245 142 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-amber-500\\/15{--tw-gradient-from: rgb(245 158 11 / .15) var(--tw-gradient-from-position);--tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-blue-500{--tw-gradient-from: #3b82f6 var(--tw-gradient-from-position);--tw-gradient-to: rgb(59 130 246 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-emerald-400\\/25{--tw-gradient-from: rgb(52 211 153 / .25) var(--tw-gradient-from-position);--tw-gradient-to: rgb(52 211 153 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-\\[\\#00B4F5\\]{--tw-gradient-to: rgb(0 180 245 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #00B4F5 var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-\\[\\#00C8FF\\]{--tw-gradient-to: rgb(0 200 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #00C8FF var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-cyan-400{--tw-gradient-to: rgb(34 211 238 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #22d3ee var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-cyan-500\\/20{--tw-gradient-to: rgb(6 182 212 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(6 182 212 / .2) var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-orange-500\\/15{--tw-gradient-to: rgb(249 115 22 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(249 115 22 / .15) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-\\[\\#0062D6\\]{--tw-gradient-to: #0062D6 var(--tw-gradient-to-position)}.to-\\[\\#0066E6\\]{--tw-gradient-to: #0066E6 var(--tw-gradient-to-position)}.to-\\[\\#0077FF\\]{--tw-gradient-to: #0077FF var(--tw-gradient-to-position)}.to-cyan-400{--tw-gradient-to: #22d3ee var(--tw-gradient-to-position)}.to-emerald-400{--tw-gradient-to: #34d399 var(--tw-gradient-to-position)}.to-rose-500\\/15{--tw-gradient-to: rgb(244 63 94 / .15) var(--tw-gradient-to-position)}.to-slate-800\\/40{--tw-gradient-to: rgb(30 41 59 / .4) var(--tw-gradient-to-position)}.bg-clip-text{-webkit-background-clip:text;background-clip:text}.fill-amber-400{fill:#fbbf24}.fill-white{fill:#fff}.object-contain{-o-object-fit:contain;object-fit:contain}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-10{padding:2.5rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.p-\\[1px\\]{padding:1px}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-5{padding-top:1.25rem;padding-bottom:1.25rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-7{padding-top:1.75rem;padding-bottom:1.75rem}.pb-0\\.5{padding-bottom:.125rem}.pb-1{padding-bottom:.25rem}.pb-1\\.5{padding-bottom:.375rem}.pb-2\\.5{padding-bottom:.625rem}.pb-4{padding-bottom:1rem}.pb-5{padding-bottom:1.25rem}.pb-8{padding-bottom:2rem}.pl-2{padding-left:.5rem}.pl-3{padding-left:.75rem}.pl-5{padding-left:1.25rem}.pl-8{padding-left:2rem}.pr-1{padding-right:.25rem}.pr-1\\.5{padding-right:.375rem}.pr-2{padding-right:.5rem}.pr-4{padding-right:1rem}.pr-8{padding-right:2rem}.pt-1{padding-top:.25rem}.pt-1\\.5{padding-top:.375rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-3\\.5{padding-top:.875rem}.pt-4{padding-top:1rem}.pt-6{padding-top:1.5rem}.pt-7{padding-top:1.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.align-top{vertical-align:top}.font-mono{font-family:JetBrains Mono,SF Mono,Cascadia Code,Consolas,monospace}.font-sans{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}.text-2xl{font-size:calc(24px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.35}.text-\\[10px\\]{font-size:10px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12px\\]{font-size:12px}.text-\\[13\\.5px\\]{font-size:13.5px}.text-\\[13px\\]{font-size:13px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[18px\\]{font-size:18px}.text-\\[7px\\]{font-size:7px}.text-\\[8px\\]{font-size:8px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:calc(16px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.55}.text-sm{font-size:calc(14.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.5}.text-xl{font-size:calc(20px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.4}.text-xs{font-size:calc(13.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.45}.font-black{font-weight:900}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-6{line-height:1.5rem}.leading-\\[1\\.15\\]{line-height:1.15}.leading-\\[1\\.35\\]{line-height:1.35}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.leading-tight{line-height:1.25}.tracking-\\[-0\\.035em\\]{letter-spacing:-.035em}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.text-\\[\\#00C8FF\\]{--tw-text-opacity: 1;color:rgb(0 200 255 / var(--tw-text-opacity, 1))}.text-\\[\\#18E092\\]{--tw-text-opacity: 1;color:rgb(24 224 146 / var(--tw-text-opacity, 1))}.text-\\[\\#2FF58E\\]{--tw-text-opacity: 1;color:rgb(47 245 142 / var(--tw-text-opacity, 1))}.text-\\[\\#f3f3f3\\]{--tw-text-opacity: 1;color:rgb(243 243 243 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-300\\/80{color:#fcd34dcc}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-blue-300{--tw-text-opacity: 1;color:rgb(147 197 253 / var(--tw-text-opacity, 1))}.text-blue-400{--tw-text-opacity: 1;color:rgb(96 165 250 / var(--tw-text-opacity, 1))}.text-blue-600{--tw-text-opacity: 1;color:rgb(37 99 235 / var(--tw-text-opacity, 1))}.text-blue-700{--tw-text-opacity: 1;color:rgb(29 78 216 / var(--tw-text-opacity, 1))}.text-cyan-200{--tw-text-opacity: 1;color:rgb(165 243 252 / var(--tw-text-opacity, 1))}.text-cyan-300{--tw-text-opacity: 1;color:rgb(103 232 249 / var(--tw-text-opacity, 1))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-emerald-100{--tw-text-opacity: 1;color:rgb(209 250 229 / var(--tw-text-opacity, 1))}.text-emerald-200{--tw-text-opacity: 1;color:rgb(167 243 208 / var(--tw-text-opacity, 1))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-400\\/90{color:#34d399e6}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-emerald-700{--tw-text-opacity: 1;color:rgb(4 120 87 / var(--tw-text-opacity, 1))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-indigo-400{--tw-text-opacity: 1;color:rgb(129 140 248 / var(--tw-text-opacity, 1))}.text-indigo-500{--tw-text-opacity: 1;color:rgb(99 102 241 / var(--tw-text-opacity, 1))}.text-neutral-300{--tw-text-opacity: 1;color:rgb(212 212 212 / var(--tw-text-opacity, 1))}.text-neutral-400{--tw-text-opacity: 1;color:rgb(163 163 163 / var(--tw-text-opacity, 1))}.text-orange-300{--tw-text-opacity: 1;color:rgb(253 186 116 / var(--tw-text-opacity, 1))}.text-pink-200{--tw-text-opacity: 1;color:rgb(251 207 232 / var(--tw-text-opacity, 1))}.text-pink-300{--tw-text-opacity: 1;color:rgb(249 168 212 / var(--tw-text-opacity, 1))}.text-pink-400{--tw-text-opacity: 1;color:rgb(244 114 182 / var(--tw-text-opacity, 1))}.text-purple-200{--tw-text-opacity: 1;color:rgb(233 213 255 / var(--tw-text-opacity, 1))}.text-purple-300{--tw-text-opacity: 1;color:rgb(216 180 254 / var(--tw-text-opacity, 1))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-100{--tw-text-opacity: 1;color:rgb(255 228 230 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-300\\/90{color:#cbd5e1e6}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-slate-700{--tw-text-opacity: 1;color:rgb(51 65 85 / var(--tw-text-opacity, 1))}.text-slate-800{--tw-text-opacity: 1;color:rgb(30 41 59 / var(--tw-text-opacity, 1))}.text-slate-900{--tw-text-opacity: 1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.text-transparent{color:transparent}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-yellow-300{--tw-text-opacity: 1;color:rgb(253 224 71 / var(--tw-text-opacity, 1))}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.caret-\\[\\#2FF58E\\]{caret-color:#2ff58e}.accent-blue-500{accent-color:#3b82f6}.accent-emerald-500{accent-color:#10b981}.accent-pink-500{accent-color:#ec4899}.accent-rose-500{accent-color:#f43f5e}.opacity-20{opacity:.2}.opacity-25{opacity:.25}.opacity-30{opacity:.3}.opacity-60{opacity:.6}.opacity-65{opacity:.65}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-blue-600\\/25{--tw-shadow-color: rgb(37 99 235 / .25);--tw-shadow: var(--tw-shadow-colored)}.shadow-cyan-500\\/25{--tw-shadow-color: rgb(6 182 212 / .25);--tw-shadow: var(--tw-shadow-colored)}.shadow-emerald-600\\/20{--tw-shadow-color: rgb(5 150 105 / .2);--tw-shadow: var(--tw-shadow-colored)}.outline-dashed{outline-style:dashed}.outline-1{outline-width:1px}.outline-amber-400\\/50{outline-color:#fbbf2480}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-inset{--tw-ring-inset: inset}.ring-emerald-400{--tw-ring-opacity: 1;--tw-ring-color: rgb(52 211 153 / var(--tw-ring-opacity, 1))}.ring-white\\/40{--tw-ring-color: rgb(255 255 255 / .4)}.drop-shadow{--tw-drop-shadow: drop-shadow(0 1px 2px rgb(0 0 0 / .1)) drop-shadow(0 1px 1px rgb(0 0 0 / .06));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-sm{--tw-drop-shadow: drop-shadow(0 1px 1px rgb(0 0 0 / .05));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.saturate-\\[0\\.3\\]{--tw-saturate: saturate(.3);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur{--tw-backdrop-blur: blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-\\[1px\\]{--tw-backdrop-blur: blur(1px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur: blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-sm{--tw-backdrop-blur: blur(4px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-xl{--tw-backdrop-blur: blur(24px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-150{transition-duration:.15s}.duration-300{transition-duration:.3s}.duration-75{transition-duration:75ms}.\\[overflow-wrap\\:anywhere\\]{overflow-wrap:anywhere}:root{--fm-font-scale: var(--uxu-font-scale, 1);--fm-primary: var(--uxu-primary, #2563eb);--fm-primary-hover: var(--uxu-primary-hover, #3b82f6);--fm-primary-soft: color-mix(in srgb, var(--fm-primary) 16%, transparent);--fm-primary-border: color-mix(in srgb, var(--fm-primary) 42%, transparent);--fm-radius-xs: calc(var(--uxu-radius-sm, 8px) * .65);--fm-radius-sm: var(--uxu-radius-sm, 8px);--fm-radius-md: var(--uxu-radius-md, 12px);--fm-radius-lg: var(--uxu-radius-lg, 16px);--fm-radius-xl: var(--uxu-radius-xl, 20px)}.material-symbols-outlined{font-family:Material Symbols Outlined;font-weight:400;font-style:normal;font-size:18px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-smoothing:antialiased;-webkit-user-select:none;-moz-user-select:none;user-select:none}.ms-filled{font-variation-settings:\"FILL\" 1,\"wght\" 400,\"GRAD\" 0,\"opsz\" 24}.filemangl-root{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:calc(13.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.45}.text-\\[7px\\],.text-\\[8px\\],.text-\\[9px\\],.text-\\[10px\\]{font-size:calc(12px * var(--fm-font-scale, var(--uxu-font-scale, 1)))!important;line-height:1.4!important}.text-\\[11px\\]{font-size:calc(13px * var(--fm-font-scale, var(--uxu-font-scale, 1)))!important;line-height:1.45!important}.text-\\[12px\\],.text-xs{font-size:calc(13.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)))!important;line-height:1.45!important}.text-\\[13px\\],.text-\\[13\\.5px\\],.text-\\[14px\\],.text-sm{font-size:calc(14.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)))!important;line-height:1.5!important}.text-\\[15px\\],.text-base{font-size:calc(16px * var(--fm-font-scale, var(--uxu-font-scale, 1)))!important;line-height:1.55!important}.filemangl-root.rounded-2xl{border-radius:var(--fm-radius-xl, var(--uxu-radius-xl, 20px))!important}.filemangl-root.rounded-none{border-radius:0!important}.filemangl-root .rounded-2xl{border-radius:var(--fm-radius-xl, var(--uxu-radius-xl, 20px))!important}.filemangl-root .rounded-xl{border-radius:var(--fm-radius-lg, var(--uxu-radius-lg, 14px))!important}.filemangl-root .rounded-lg{border-radius:var(--fm-radius-md, var(--uxu-radius-md, 10px))!important}.filemangl-root .rounded-t-lg{border-top-left-radius:var(--fm-radius-md, var(--uxu-radius-md, 10px))!important;border-top-right-radius:var(--fm-radius-md, var(--uxu-radius-md, 10px))!important}.filemangl-root .rounded-md,.filemangl-root .rounded-\\[6px\\]{border-radius:var(--fm-radius-sm, var(--uxu-radius-sm, 7px))!important}.filemangl-root .rounded{border-radius:var(--fm-radius-xs, 5px)!important}.filemangl-root .bg-blue-600,.filemangl-root .bg-blue-500,.filemangl-root .bg-\\[\\#0078d4\\]{background-color:var(--fm-primary, var(--uxu-primary, #2563eb))!important}.filemangl-root .hover\\:bg-blue-500:hover,.filemangl-root .hover\\:bg-blue-600:hover{background-color:var(--fm-primary-hover, var(--uxu-primary-hover, #3b82f6))!important}.filemangl-root .bg-blue-600\\/20,.filemangl-root .bg-blue-500\\/20,.filemangl-root .bg-blue-500\\/15,.filemangl-root .bg-blue-500\\/10,.filemangl-root .bg-\\[\\#cce8ff\\]\\/75,.theme-light.filemangl-root .bg-blue-600\\/20,.theme-light.filemangl-root .bg-blue-500\\/20,.theme-light.filemangl-root .bg-blue-500\\/15,.theme-light.filemangl-root .bg-\\[\\#cce8ff\\]\\/75{background-color:var( --fm-primary-soft, color-mix(in srgb, var(--fm-primary, var(--uxu-primary, #2563eb)) 16%, transparent) )!important}.filemangl-root .text-blue-400,.filemangl-root .text-blue-300,.filemangl-root .text-blue-200,.filemangl-root .text-\\[\\#0078d4\\],.theme-light.filemangl-root .text-blue-400,.theme-light.filemangl-root .text-blue-300,.theme-light.filemangl-root .text-blue-200{color:var(--fm-primary, var(--uxu-primary, #2563eb))!important}.filemangl-root .border-blue-500,.filemangl-root .border-blue-500\\/50,.filemangl-root .border-blue-500\\/40,.filemangl-root .border-blue-500\\/30,.filemangl-root .border-\\[\\#0078d4\\],.theme-light.filemangl-root .border-blue-500\\/40,.theme-light.filemangl-root .border-blue-500\\/30{border-color:var( --fm-primary-border, color-mix(in srgb, var(--fm-primary, var(--uxu-primary, #2563eb)) 45%, transparent) )!important}.filemangl-root[data-inherit-theme=true]{background-color:var(--uxu-bg-elevated, #0b101b);border-color:var(--uxu-border-subtle, rgba(30, 41, 59, .9))}.theme-light.filemangl-root[data-inherit-theme=true]{background-color:var(--uxu-bg-elevated, #f8fafc)!important;border-color:var(--uxu-border-subtle, #cbd5e1)!important}.theme-light{background-color:#f8fafc!important;color:#0f172a!important}.theme-light .bg-\\[\\#070b12\\],.theme-light .bg-\\[\\#05080e\\]{background-color:#f8fafc!important}.theme-light .bg-\\[\\#070b12\\]\\/85,.theme-light .bg-\\[\\#070b12\\]\\/80{background-color:#fffffff0!important}.theme-light .bg-\\[\\#0D111A\\],.theme-light .bg-white\\/\\[0\\.05\\],.theme-light .bg-white\\/\\[0\\.12\\]{background-color:#f1f5f9!important}.theme-light .border-white\\/\\[0\\.08\\],.theme-light .border-white\\/10,.theme-light .border-white\\/20,.theme-light .border-white\\/25{border-color:#cbd5e1!important}.theme-light .bg-\\[\\#0b101b\\],.theme-light .bg-\\[\\#090d16\\],.theme-light .bg-\\[\\#0c121e\\],.theme-light .bg-\\[\\#080d18\\],.theme-light .bg-\\[\\#0e1420\\],.theme-light .bg-\\[\\#0e1525\\],.theme-light .bg-\\[\\#101726\\]{background-color:#fff!important}.theme-light .bg-\\[\\#080c14\\]{background-color:#e2e8f0!important}.theme-light .bg-\\[\\#080c15\\],.theme-light .bg-\\[\\#080d16\\],.theme-light .bg-\\[\\#090e1a\\],.theme-light .bg-\\[\\#0d131f\\],.theme-light .bg-\\[\\#0d1320\\],.theme-light .bg-\\[\\#0f1623\\],.theme-light .bg-\\[\\#0c111d\\],.theme-light .bg-\\[\\#0c1220\\],.theme-light .bg-\\[\\#191919\\],.theme-light .bg-\\[\\#1f1f1f\\]{background-color:#f8fafc!important}.theme-light .bg-\\[\\#111827\\],.theme-light .bg-\\[\\#111827\\]\\/95{background-color:#fffffffa!important}.theme-light .bg-slate-950,.theme-light .bg-slate-950\\/95,.theme-light .bg-slate-950\\/90,.theme-light .bg-slate-950\\/85,.theme-light .bg-slate-950\\/80,.theme-light .bg-slate-950\\/50,.theme-light .bg-slate-900,.theme-light .bg-slate-900\\/95,.theme-light .bg-slate-900\\/90,.theme-light .bg-slate-900\\/80,.theme-light .bg-slate-900\\/70,.theme-light .bg-slate-900\\/60,.theme-light .bg-slate-900\\/55,.theme-light .bg-slate-900\\/50{background-color:#fff!important}.theme-light .bg-slate-900\\/40,.theme-light .bg-slate-800,.theme-light .bg-slate-800\\/90,.theme-light .bg-slate-800\\/80,.theme-light .bg-slate-800\\/70,.theme-light .bg-slate-800\\/60,.theme-light .bg-slate-700,.theme-light .bg-slate-700\\/80,.theme-light .bg-slate-700\\/50,.theme-light .bg-neutral-900{background-color:#f1f5f9!important}.theme-light .hover\\:bg-slate-900\\/90:hover,.theme-light .hover\\:bg-slate-900\\/80:hover,.theme-light .hover\\:bg-slate-900\\/60:hover,.theme-light .hover\\:bg-slate-900\\/40:hover,.theme-light .hover\\:bg-slate-800:hover,.theme-light .hover\\:bg-slate-800\\/80:hover,.theme-light .hover\\:bg-slate-800\\/70:hover,.theme-light .hover\\:bg-slate-800\\/60:hover,.theme-light .hover\\:bg-slate-700:hover,.theme-light .hover\\:bg-slate-700\\/80:hover,.theme-light .hover\\:bg-white\\/\\[0\\.05\\]:hover,.theme-light .hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#e2e8f0!important}.theme-light .border-slate-800,.theme-light .border-slate-800\\/90,.theme-light .border-slate-800\\/80,.theme-light .border-slate-800\\/70,.theme-light .border-slate-800\\/60,.theme-light .border-slate-700,.theme-light .border-slate-700\\/90,.theme-light .border-slate-700\\/80,.theme-light .border-slate-700\\/70,.theme-light .border-neutral-700{border-color:#cbd5e1!important}.theme-light .divide-slate-800\\/70>:not([hidden])~:not([hidden]),.theme-light .divide-slate-800\\/60>:not([hidden])~:not([hidden]),.theme-light .divide-slate-800\\/50>:not([hidden])~:not([hidden]){border-color:#e2e8f0!important}.theme-light .text-white,.theme-light .text-\\[\\#f3f3f3\\],.theme-light .text-slate-100,.theme-light .text-slate-200,.theme-light .text-neutral-300,.theme-light .hover\\:text-white:hover,.theme-light .hover\\:text-slate-200:hover{color:#0f172a!important}.theme-light .text-slate-300,.theme-light .text-slate-300\\/90{color:#334155!important}.theme-light .text-slate-400,.theme-light .text-slate-500,.theme-light .text-neutral-400{color:#475569!important}.theme-light .text-blue-200,.theme-light .text-blue-300,.theme-light .text-blue-400,.theme-light .text-sky-400{color:var(--fm-primary, var(--uxu-primary, #1d4ed8))!important}.theme-light .text-indigo-200,.theme-light .text-indigo-300,.theme-light .text-indigo-400{color:#4338ca!important}.theme-light .text-\\[\\#2FF58E\\],.theme-light .text-\\[\\#18E092\\],.theme-light .text-emerald-100,.theme-light .text-emerald-200,.theme-light .text-emerald-300,.theme-light .text-emerald-400,.theme-light .text-emerald-400\\/90{color:#047857!important}.theme-light .text-amber-200,.theme-light .text-amber-300,.theme-light .text-amber-400{color:#b45309!important}.theme-light .text-rose-100,.theme-light .text-rose-200,.theme-light .text-rose-300,.theme-light .text-rose-400,.theme-light .hover\\:text-rose-300:hover,.theme-light .hover\\:text-rose-400:hover{color:#be123c!important}.theme-light .text-pink-200,.theme-light .text-pink-300,.theme-light .text-pink-400{color:#be185d!important}.theme-light .text-purple-200,.theme-light .text-purple-300,.theme-light .text-purple-400{color:#6d28d9!important}.theme-light .text-\\[\\#00C8FF\\],.theme-light .text-\\[\\#38BDF8\\],.theme-light .text-cyan-200,.theme-light .text-cyan-300,.theme-light .text-cyan-400,.theme-light .hover\\:text-\\[\\#38BDF8\\]:hover,.theme-light .hover\\:text-cyan-400:hover,.theme-light .group:hover .group-hover\\:text-cyan-300{color:#0369a1!important}.theme-light .bg-blue-600\\/30,.theme-light .bg-blue-600\\/25,.theme-light .bg-blue-600\\/20,.theme-light .bg-blue-500\\/60,.theme-light .bg-blue-500\\/30,.theme-light .bg-blue-500\\/20,.theme-light .bg-blue-500\\/15,.theme-light .bg-blue-500\\/10,.theme-light .hover\\:bg-blue-600\\/30:hover,.theme-light .hover\\:bg-blue-600\\/25:hover,.theme-light .hover\\:bg-blue-600\\/20:hover{background-color:var( --fm-primary-soft, color-mix(in srgb, var(--fm-primary, var(--uxu-primary, #2563eb)) 14%, #ffffff) )!important;border-color:var( --fm-primary-border, color-mix(in srgb, var(--fm-primary, var(--uxu-primary, #2563eb)) 42%, #ffffff) )!important}.theme-light .bg-indigo-600\\/25,.theme-light .bg-indigo-600\\/20,.theme-light .bg-indigo-500\\/15,.theme-light .hover\\:bg-indigo-600\\/25:hover{background-color:#eef2ff!important;border-color:#a5b4fc!important}.theme-light .bg-emerald-950\\/95,.theme-light .bg-emerald-600\\/30,.theme-light .bg-emerald-600\\/25,.theme-light .bg-emerald-600\\/20,.theme-light .bg-emerald-500\\/25,.theme-light .bg-emerald-500\\/20,.theme-light .bg-emerald-500\\/15,.theme-light .bg-emerald-500\\/10,.theme-light .hover\\:bg-emerald-600\\/30:hover,.theme-light .hover\\:bg-emerald-600\\/25:hover,.theme-light .hover\\:bg-emerald-600\\/20:hover,.theme-light .hover\\:bg-emerald-500\\/25:hover{background-color:#ecfdf5!important;border-color:#6ee7b7!important}.theme-light .bg-cyan-600\\/35,.theme-light .bg-cyan-600\\/25,.theme-light .bg-cyan-600\\/20,.theme-light .bg-cyan-500\\/30,.theme-light .bg-cyan-500\\/20,.theme-light .bg-cyan-500\\/15,.theme-light .bg-cyan-500\\/10,.theme-light .hover\\:bg-cyan-600\\/35:hover,.theme-light .hover\\:bg-cyan-600\\/20:hover{background-color:#ecfeff!important;border-color:#67e8f9!important}.theme-light .bg-rose-950\\/95,.theme-light .bg-rose-950\\/60,.theme-light .bg-rose-500\\/30,.theme-light .bg-rose-500\\/25,.theme-light .bg-rose-500\\/20,.theme-light .bg-rose-500\\/15,.theme-light .bg-rose-500\\/10,.theme-light .hover\\:bg-rose-500\\/30:hover,.theme-light .hover\\:bg-rose-500\\/25:hover,.theme-light .hover\\:bg-rose-500\\/20:hover{background-color:#fff1f2!important;border-color:#fda4af!important}.theme-light .bg-pink-600\\/30,.theme-light .bg-pink-600\\/25,.theme-light .bg-pink-600\\/20,.theme-light .bg-pink-500\\/15,.theme-light .hover\\:bg-pink-600\\/30:hover,.theme-light .hover\\:bg-pink-600\\/25:hover{background-color:#fdf2f8!important;border-color:#f9a8d4!important}.theme-light .bg-amber-500\\/20,.theme-light .bg-amber-500\\/15,.theme-light .bg-amber-500\\/10{background-color:#fffbeb!important;border-color:#fcd34d!important}.theme-light .bg-purple-600\\/30,.theme-light .bg-purple-600\\/20,.theme-light .bg-purple-500\\/15,.theme-light .bg-purple-500\\/10,.theme-light .hover\\:bg-purple-600\\/30:hover{background-color:#f5f3ff!important;border-color:#c4b5fd!important}p code,li code{padding:.1rem .35rem;border-radius:.375rem;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:.92em;background-color:#0f172aa6;border:1px solid rgba(51,65,85,.65);color:#67e8f9}.theme-light p code,.theme-light li code{background-color:#f1f5f9!important;border-color:#cbd5e1!important;color:#0369a1!important}.theme-light .bg-blue-600,.theme-light .bg-blue-600 *,.theme-light .bg-blue-500,.theme-light .bg-blue-500 *,.theme-light .bg-\\[\\#0078d4\\],.theme-light .bg-\\[\\#0078d4\\] *,.theme-light .bg-emerald-600,.theme-light .bg-emerald-600 *,.theme-light .bg-rose-600,.theme-light .bg-rose-600 *,.theme-light .from-blue-600,.theme-light .from-blue-600 *,.theme-light .from-emerald-600,.theme-light .from-emerald-600 *,.theme-light .from-\\[\\#18E092\\],.theme-light .from-\\[\\#18E092\\] *{color:#fff!important}.theme-light option{background-color:#fff!important;color:#0f172a!important}.theme-light .bg-\\[\\#070a12\\],.theme-light .bg-\\[\\#070a10\\],.theme-light .bg-\\[\\#060911\\],.theme-light .code-surface-dark{background-color:#060911!important;border-color:#1e293b!important;color:#e2e8f0!important}.theme-light .code-surface-dark .bg-\\[\\#0c1220\\]{background-color:#0c1220!important;border-color:#1e293b!important}.theme-light .code-surface-dark .bg-\\[\\#090e1a\\]{background-color:#090e1a!important;border-color:#1e293b!important}.theme-light .code-surface-dark .bg-\\[\\#080c15\\]{background-color:#080c15!important;border-color:#1e293b!important}.theme-light .code-surface-dark .bg-slate-800,.theme-light .code-surface-dark .bg-slate-800\\/90{background-color:#1e293b!important;border-color:#334155!important}.theme-light .code-surface-dark .hover\\:bg-slate-700:hover{background-color:#334155!important}.theme-light .code-surface-dark .hover\\:bg-slate-900\\/60:hover{background-color:#0f172abf!important}.theme-light .code-surface-dark .border-slate-800\\/90,.theme-light .code-surface-dark .border-slate-800\\/80,.theme-light .code-surface-dark .border-slate-800\\/70,.theme-light .code-surface-dark .border-slate-700{border-color:#1e293b!important}.theme-light .code-surface-dark .bg-blue-500\\/15{background-color:#3b82f62e!important;border-color:#3b82f666!important}.theme-light .code-surface-dark .bg-emerald-500\\/15{background-color:#10b9812e!important;border-color:#10b98166!important}.theme-light .code-surface-dark .bg-amber-500\\/15{background-color:#f59e0b2e!important;border-color:#f59e0b66!important}.theme-light .code-surface-dark .bg-purple-500\\/15{background-color:#a855f72e!important;border-color:#a855f766!important}.theme-light .code-surface-dark .bg-cyan-500\\/15{background-color:#06b6d42e!important;border-color:#06b6d466!important}.theme-light .code-surface-dark .text-white,.theme-light .code-surface-dark .text-slate-100,.theme-light .code-surface-dark .hover\\:text-white:hover{color:#f8fafc!important}.theme-light .code-surface-dark .text-slate-200{color:#e2e8f0!important}.theme-light .code-surface-dark .text-slate-300{color:#cbd5e1!important}.theme-light .code-surface-dark .text-slate-400{color:#94a3b8!important}.theme-light .code-surface-dark .text-slate-500,.theme-light .code-surface-dark .text-slate-600{color:#64748b!important}.theme-light .code-surface-dark .text-purple-300,.theme-light .code-surface-dark .text-purple-400{color:#d8b4fe!important}.theme-light .code-surface-dark .text-cyan-300,.theme-light .code-surface-dark .text-cyan-400{color:#67e8f9!important}.theme-light .code-surface-dark .text-emerald-300,.theme-light .code-surface-dark .text-emerald-400{color:#6ee7b7!important}.theme-light .code-surface-dark .text-amber-300,.theme-light .code-surface-dark .text-amber-400{color:#fcd34d!important}.theme-light .code-surface-dark .text-blue-300,.theme-light .code-surface-dark .text-blue-400{color:#93c5fd!important}.theme-light .code-surface-dark .text-rose-300,.theme-light .code-surface-dark .text-rose-400{color:#fda4af!important}.theme-light .bg-\\[\\#070a12\\] pre,.theme-light .bg-\\[\\#070a10\\] pre,.theme-light .bg-\\[\\#060911\\] pre{color:#e2e8f0!important}.theme-light textarea.text-transparent{color:transparent!important}.selection\\:bg-blue-500\\/30 *::-moz-selection{background-color:#3b82f64d}.selection\\:bg-blue-500\\/30 *::selection{background-color:#3b82f64d}.selection\\:bg-cyan-500\\/30 *::-moz-selection{background-color:#06b6d44d}.selection\\:bg-cyan-500\\/30 *::selection{background-color:#06b6d44d}.selection\\:text-blue-200 *::-moz-selection{--tw-text-opacity: 1;color:rgb(191 219 254 / var(--tw-text-opacity, 1))}.selection\\:text-blue-200 *::selection{--tw-text-opacity: 1;color:rgb(191 219 254 / var(--tw-text-opacity, 1))}.selection\\:bg-blue-500\\/30::-moz-selection{background-color:#3b82f64d}.selection\\:bg-blue-500\\/30::selection{background-color:#3b82f64d}.selection\\:bg-cyan-500\\/30::-moz-selection{background-color:#06b6d44d}.selection\\:bg-cyan-500\\/30::selection{background-color:#06b6d44d}.selection\\:text-blue-200::-moz-selection{--tw-text-opacity: 1;color:rgb(191 219 254 / var(--tw-text-opacity, 1))}.selection\\:text-blue-200::selection{--tw-text-opacity: 1;color:rgb(191 219 254 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-500::-moz-placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-500::placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.hover\\:w-1\\.5:hover{width:.375rem}.hover\\:border-\\[\\#38BDF8\\]:hover{--tw-border-opacity: 1;border-color:rgb(56 189 248 / var(--tw-border-opacity, 1))}.hover\\:border-amber-400:hover{--tw-border-opacity: 1;border-color:rgb(251 191 36 / var(--tw-border-opacity, 1))}.hover\\:border-blue-500\\/50:hover{border-color:#3b82f680}.hover\\:border-cyan-400\\/50:hover{border-color:#22d3ee80}.hover\\:border-cyan-500\\/40:hover{border-color:#06b6d466}.hover\\:border-emerald-400:hover{--tw-border-opacity: 1;border-color:rgb(52 211 153 / var(--tw-border-opacity, 1))}.hover\\:border-emerald-400\\/50:hover{border-color:#34d39980}.hover\\:border-emerald-500\\/50:hover{border-color:#10b98180}.hover\\:border-orange-400:hover{--tw-border-opacity: 1;border-color:rgb(251 146 60 / var(--tw-border-opacity, 1))}.hover\\:border-purple-500\\/50:hover{border-color:#a855f780}.hover\\:bg-amber-500\\/30:hover{background-color:#f59e0b4d}.hover\\:bg-blue-500:hover{--tw-bg-opacity: 1;background-color:rgb(59 130 246 / var(--tw-bg-opacity, 1))}.hover\\:bg-blue-500\\/15:hover{background-color:#3b82f626}.hover\\:bg-blue-500\\/20:hover{background-color:#3b82f633}.hover\\:bg-blue-500\\/60:hover{background-color:#3b82f699}.hover\\:bg-blue-600\\/20:hover{background-color:#2563eb33}.hover\\:bg-blue-600\\/25:hover{background-color:#2563eb40}.hover\\:bg-blue-600\\/30:hover{background-color:#2563eb4d}.hover\\:bg-cyan-500\\/25:hover{background-color:#06b6d440}.hover\\:bg-cyan-600\\/20:hover{background-color:#0891b233}.hover\\:bg-cyan-600\\/35:hover{background-color:#0891b259}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-emerald-500\\/20:hover{background-color:#10b98133}.hover\\:bg-emerald-600\\/20:hover{background-color:#05966933}.hover\\:bg-emerald-600\\/25:hover{background-color:#05966940}.hover\\:bg-emerald-600\\/30:hover{background-color:#0596694d}.hover\\:bg-indigo-600\\/25:hover{background-color:#4f46e540}.hover\\:bg-pink-600\\/25:hover{background-color:#db277740}.hover\\:bg-pink-600\\/30:hover{background-color:#db27774d}.hover\\:bg-purple-600\\/30:hover{background-color:#9333ea4d}.hover\\:bg-rose-500\\/20:hover{background-color:#f43f5e33}.hover\\:bg-rose-500\\/25:hover{background-color:#f43f5e40}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-slate-100:hover{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-200\\/60:hover{background-color:#e2e8f099}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700\\/80:hover{background-color:#334155cc}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/60:hover{background-color:#1e293b99}.hover\\:bg-slate-800\\/70:hover{background-color:#1e293bb3}.hover\\:bg-slate-800\\/80:hover{background-color:#1e293bcc}.hover\\:bg-slate-900\\/40:hover{background-color:#0f172a66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:bg-slate-900\\/60:hover{background-color:#0f172a99}.hover\\:bg-slate-900\\/80:hover{background-color:#0f172acc}.hover\\:bg-slate-900\\/90:hover{background-color:#0f172ae6}.hover\\:bg-white\\/\\[0\\.05\\]:hover{background-color:#ffffff0d}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}.hover\\:text-\\[\\#38BDF8\\]:hover{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.hover\\:text-cyan-400:hover{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.hover\\:text-emerald-300:hover{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.hover\\:text-rose-300:hover{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.hover\\:text-rose-400:hover{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.hover\\:text-sky-300:hover{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.hover\\:text-slate-200:hover{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.hover\\:text-slate-900:hover{--tw-text-opacity: 1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.hover\\:text-slate-950:hover{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.hover\\:brightness-110:hover{--tw-brightness: brightness(1.1);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.focus\\:border-blue-500:focus{--tw-border-opacity: 1;border-color:rgb(59 130 246 / var(--tw-border-opacity, 1))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-35:disabled{opacity:.35}.disabled\\:opacity-40:disabled{opacity:.4}.group:hover .group-hover\\:scale-\\[1\\.03\\]{--tw-scale-x: 1.03;--tw-scale-y: 1.03;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\\:bg-blue-400{--tw-bg-opacity: 1;background-color:rgb(96 165 250 / var(--tw-bg-opacity, 1))}.group:hover .group-hover\\:text-cyan-300{--tw-text-opacity: 1;color:rgb(103 232 249 / var(--tw-text-opacity, 1))}@media(min-width:640px){.sm\\:bottom-6{bottom:1.5rem}.sm\\:left-0{left:0}.sm\\:left-auto{left:auto}.sm\\:right-6{right:1.5rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:mb-7{margin-bottom:1.75rem}.sm\\:ml-auto{margin-left:auto}.sm\\:mt-0{margin-top:0}.sm\\:mt-10{margin-top:2.5rem}.sm\\:mt-4{margin-top:1rem}.sm\\:mt-7{margin-top:1.75rem}.sm\\:mt-8{margin-top:2rem}.sm\\:block{display:block}.sm\\:inline-block{display:inline-block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:h-\\[38px\\]{height:38px}.sm\\:h-\\[780px\\]{height:780px}.sm\\:w-52{width:13rem}.sm\\:w-72{width:18rem}.sm\\:w-\\[390px\\]{width:390px}.sm\\:w-auto{width:auto}.sm\\:min-w-\\[140px\\]{min-width:140px}.sm\\:max-w-\\[180px\\]{max-width:180px}.sm\\:max-w-\\[220px\\]{max-width:220px}.sm\\:max-w-md{max-width:28rem}.sm\\:max-w-none{max-width:none}.sm\\:scale-90{--tw-scale-x: .9;--tw-scale-y: .9;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-col{flex-direction:column}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:flex-nowrap{flex-wrap:nowrap}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:justify-center{justify-content:center}.sm\\:gap-1{gap:.25rem}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-2{gap:.5rem}.sm\\:gap-3{gap:.75rem}.sm\\:p-3\\.5{padding:.875rem}.sm\\:p-4{padding:1rem}.sm\\:px-2{padding-left:.5rem;padding-right:.5rem}.sm\\:px-2\\.5{padding-left:.625rem;padding-right:.625rem}.sm\\:px-3{padding-left:.75rem;padding-right:.75rem}.sm\\:px-3\\.5{padding-left:.875rem;padding-right:.875rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-5{padding-left:1.25rem;padding-right:1.25rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.sm\\:py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.sm\\:py-5{padding-top:1.25rem;padding-bottom:1.25rem}.sm\\:py-8{padding-top:2rem;padding-bottom:2rem}.sm\\:pb-12{padding-bottom:3rem}.sm\\:pl-3{padding-left:.75rem}.sm\\:pr-2{padding-right:.5rem}.sm\\:pt-12{padding-top:3rem}.sm\\:text-left{text-align:left}.sm\\:text-center{text-align:center}.sm\\:text-right{text-align:right}.sm\\:text-2xl{font-size:calc(24px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.35}.sm\\:text-3xl{font-size:calc(30px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.25}.sm\\:text-5xl{font-size:3rem;line-height:1}.sm\\:text-\\[20px\\]{font-size:20px}.sm\\:text-base{font-size:calc(16px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.55}.sm\\:text-lg{font-size:calc(18px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.5}.sm\\:text-sm{font-size:calc(14.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.5}.sm\\:text-xs{font-size:calc(13.5px * var(--fm-font-scale, var(--uxu-font-scale, 1)));line-height:1.45}.sm\\:leading-\\[1\\.1\\]{line-height:1.1}}@media(min-width:768px){.md\\:block{display:block}.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:inline-flex{display:inline-flex}.md\\:h-full{height:100%}.md\\:w-1\\/2{width:50%}.md\\:w-64{width:16rem}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:border-l{border-left-width:1px}.md\\:border-t-0{border-top-width:0px}}@media(min-width:1024px){.lg\\:static{position:static}.lg\\:sticky{position:sticky}.lg\\:top-20{top:5rem}.lg\\:col-span-2{grid-column:span 2 / span 2}.lg\\:block{display:block}.lg\\:inline{display:inline}.lg\\:flex{display:flex}.lg\\:inline-flex{display:inline-flex}.lg\\:hidden{display:none}.lg\\:h-11{height:2.75rem}.lg\\:scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:justify-start{justify-content:flex-start}.lg\\:py-0{padding-top:0;padding-bottom:0}.lg\\:text-6xl{font-size:3.75rem;line-height:1}}@media(min-width:1280px){.xl\\:inline{display:inline}.xl\\:flex{display:flex}}\n";document.head.appendChild(s);}}catch(e){}})();
