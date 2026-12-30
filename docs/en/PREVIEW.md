# Previewing Files

**Languages:** [Türkçe](../tr/PREVIEW.md) · English

This page shows how files open in FileManGL and how to change the preview settings.

## Quick example

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  enableDetailsInspector: true, // shows the details panel on the right
  enableBuiltInCodeEditor: false, // text files do not open in the editor
};

export function MyPreview() {
  return <FileManGL config={config} />;
}
```

## Quick look

Click a file once. The **Ayrıntılar** (Details) panel on the right shows a small preview of images, videos and audio files. Other files only show an icon.

## Open a file

Double-click the file. You need read permission to open it.

| File type | How it opens |
|---|---|
| Image | In the image studio |
| Video, audio | In the player |
| PDF | In the preview window |
| Text, code, JSON | In the built-in editor |

To keep your changes in the editor, click **Kaydet** (Save). This needs write permission.

## What cannot be previewed?

The contents of ZIP and Word files, and text files larger than 2 MB, cannot be previewed. Download these files and open them on your computer.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `enableDetailsInspector` | `true` | Shows the details panel on the right |
| `enableBuiltInCodeEditor` | `true` | Opens text and code files in the editor |
| `enableWebGLImageShaderStudio` | `true` | Opens images in the image studio |
