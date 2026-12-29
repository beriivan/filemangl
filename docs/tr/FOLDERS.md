# Klasörlerle Çalışma

**Diller:** Türkçe · [English](../en/FOLDERS.md)

Bu sayfa, FileManGL'de klasör oluşturmayı, taşımayı, silmeyi ve geri almayı anlatır.

## Hızlı örnek

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  enableRecycleBin: true, // silinenler önce çöp kutusuna gider
  enableDualPane: true, // iki klasörü yan yana gösterir
};

export function MyFolders() {
  return <FileManGL config={config} />;
}
```

## Klasör oluşturma

1. Araç çubuğunda **Yeni** düğmesine, ardından **Yeni Klasör** seçeneğine basın.
2. Klasörün adını yazıp Enter'a basın.

## Taşıma

Öğeyi sürükleyip hedef klasörün üzerine bırakın. Klavyeyle taşımak için `Ctrl+X` ile kesin, hedef klasörü açıp `Ctrl+V` ile yapıştırın.

## Silme ve geri yükleme

Silinen öğeler **Geri Dönüşüm Kutusu**'na gider. Geri almak için kutuyu açın, öğeyi seçin ve **Geri Yükle** düğmesine basın.

`Shift+Delete` öğeyi çöp kutusuna göndermeden siler.

## Kısayollar

| Kısayol | Ne yapar? |
|---|---|
| `F2` | Yeniden adlandırır |
| `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Kopyalar, keser, yapıştırır |
| `Delete` | Çöp kutusuna gönderir |
| `Ctrl+Z`, `Ctrl+Y` | Geri alır, yineler |

## Ayarlar

| Ayar | Varsayılan | Ne yapar? |
|---|---|---|
| `enableRecycleBin` | `true` | Kapalıysa silinen öğeler çöp kutusuna gitmez |
| `enableDragAndDrop` | `true` | Sürükleyerek taşımayı açar |
| `enableKeyboardShortcuts` | `true` | Klavye kısayollarını açar |
| `enableUndoRedo` | `true` | Son 20 işlemi geri almayı sağlar |
| `enableDualPane` | `false` | İki klasörü yan yana gösterir |
