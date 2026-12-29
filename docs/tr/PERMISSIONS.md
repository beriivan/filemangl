# Yetkilendirme

**Diller:** Türkçe · [English](../en/PERMISSIONS.md)

Bu sayfa, FileManGL'de dosya izinlerini ve kilitleri kullanmayı anlatır.

## Hızlı örnek

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  strictPermissionEnforcement: true, // izinleri denetler
  respectFolderLocks: true, // kilitli öğeleri korur
};

export function MySecureFiles() {
  return <FileManGL config={config} />;
}
```

## Bir role izin verme ya da engelleme

1. Dosyayı ya da klasörü seçin.
2. **Ayrıntılar** panelinde **Özellikler** düğmesine basın.
3. Rolü seçin, izin vermek için **ALLOW**, engellemek için **EXPLICIT DENY** seçeneğini kullanın.
4. **Kural Ekle** düğmesine basın ve tablodan işlemleri işaretleyin.
5. **İzin ve Kota Politikalarını Uygula** düğmesiyle kaydedin.

Aynı işlem için iki kural varsa engelleyen kural geçerli olur.

## Kilitleme

Öğeyi seçip **Kilitle** düğmesine basın. Kilitli öğeyi yönetici de silemez ya da değiştiremez. Önce **Kilidi Aç** düğmesine basmak gerekir.

## Ayarlar

| Ayar | Varsayılan | Ne yapar? |
|---|---|---|
| `strictPermissionEnforcement` | `true` | Kapalıysa izinler ve kilitler denetlenmez |
| `respectFolderLocks` | `true` | Kilitli öğelerin değiştirilmesini engeller |
| `showPosixBadgesOnItems` | `false` | Ayrıntılı listede izin kodunu gösterir |

## Bilmeniz gerekenler

Bu sürümde kullanıcılar örnektir ve sağ üstteki listeden seçilir. Bileşen yönetici olarak açılır, kendi kullanıcınızı veremezsiniz. Gerçek güvenlik için izinleri sunucunuzda da denetleyin.
