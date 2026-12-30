# Dosya Yükleme

**Diller:** Türkçe · [English](../en/UPLOAD.md)

Bu sayfa, FileManGL'de dosya yüklemeyi ve yükleme sınırlarını ayarlamayı anlatır.

## Hızlı örnek

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  defaultMaxUploadFileSizeBytes: 10 * 1024 * 1024, // 10 MB
  globalBlockedExtensions: ['.exe', '.bat'],
};

export function MyFiles() {
  return <FileManGL config={config} />;
}
```

## Nasıl yüklenir?

1. Dosyanın gideceği klasörü açın.
2. Araç çubuğunda **Dosya Yükle** ya da **Klasör Yükle** düğmesine basın.
3. İlerlemeyi yükleme kuyruğundan izleyin.

Klasör yüklerken alt klasörler de korunur.

## Ayarlar

| Ayar | Varsayılan | Ne yapar? |
|---|---|---|
| `defaultMaxUploadFileSizeBytes` | 250 MB | Tek bir dosyanın en büyük boyutu |
| `globalBlockedExtensions` | `.bat`, `.cmd`, `.scr`, `.vbs` | Yüklenemeyen dosya türleri |
| `totalDiskQuotaBytes` | 2 GB | Toplam disk alanı |

## Yükleme neden engellenir?

- Klasörde yükleme izniniz yoktur.
- Dosya türü engellenmiştir.
- Dosya çok büyüktür ya da disk alanı dolmuştur.

## Dosyalar nereye kaydedilir?

Yüklenen dosyalar bu sürümde kullanıcının tarayıcısında saklanır, sunucuya gönderilmez.
