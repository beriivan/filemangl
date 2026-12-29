# Dosya Önizleme

**Diller:** Türkçe · [English](../en/PREVIEW.md)

Bu sayfa, FileManGL'de dosyaların nasıl açıldığını ve önizleme ayarlarını anlatır.

## Hızlı örnek

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  enableDetailsInspector: true, // sağda Ayrıntılar panelini gösterir
  enableBuiltInCodeEditor: false, // metin dosyaları düzenleyicide açılmaz
};

export function MyPreview() {
  return <FileManGL config={config} />;
}
```

## Hızlı bakış

Dosyaya bir kez tıklayın. Sağdaki **Ayrıntılar** panelinde resim, video ve ses dosyalarının küçük önizlemesi çıkar. Diğer dosyalarda yalnızca simge görünür.

## Dosyayı açma

Dosyaya çift tıklayın. Açmak için okuma izniniz olmalıdır.

| Dosya türü | Nasıl açılır? |
|---|---|
| Resim | Görsel stüdyosunda |
| Video, ses | Oynatıcıda |
| PDF | Önizleme penceresinde |
| Metin, kod, JSON | Yerleşik düzenleyicide |

Düzenleyicide yaptığınız değişikliği **Kaydet** düğmesiyle kaydedin. Bunun için yazma izni gerekir.

## Neler önizlenemez?

ZIP ve Word dosyalarının içeriği ile 2 MB'tan büyük metin dosyaları önizlenemez. Bu dosyaları indirip bilgisayarınızda açın.

## Ayarlar

| Ayar | Varsayılan | Ne yapar? |
|---|---|---|
| `enableDetailsInspector` | `true` | Sağdaki Ayrıntılar panelini gösterir |
| `enableBuiltInCodeEditor` | `true` | Metin ve kod dosyalarını düzenleyicide açar |
| `enableWebGLImageShaderStudio` | `true` | Resimleri görsel stüdyosunda açar |
