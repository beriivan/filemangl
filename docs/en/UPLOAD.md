# Uploading Files

**Languages:** [Türkçe](../tr/UPLOAD.md) · English

This page shows how to upload files in FileManGL and how to set upload limits.

## Quick example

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

## How to upload

1. Open the folder you want to upload to.
2. Click **Dosya Yükle** (upload files) or **Klasör Yükle** (upload folder) in the toolbar.
3. Follow the progress in the upload queue.

Subfolders are kept when you upload a folder.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `defaultMaxUploadFileSizeBytes` | 250 MB | Maximum size of a single file |
| `globalBlockedExtensions` | `.bat`, `.cmd`, `.scr`, `.vbs` | File types that cannot be uploaded |
| `totalDiskQuotaBytes` | 2 GB | Total disk space |

## Why was my upload blocked?

- You do not have upload permission for the folder.
- The file type is blocked.
- The file is too large or the disk is full.

## Where are the files stored?

In this version, uploaded files are stored in the user's browser. They are not sent to a server.
