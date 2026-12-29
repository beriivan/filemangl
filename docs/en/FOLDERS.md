# Working with Folders

**Languages:** [Türkçe](../tr/FOLDERS.md) · English

This page shows how to create, move, delete and restore folders in FileManGL.

## Quick example

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  enableRecycleBin: true, // deleted items go to the recycle bin first
  enableDualPane: true, // shows two folders side by side
};

export function MyFolders() {
  return <FileManGL config={config} />;
}
```

## Create a folder

1. Click **Yeni** (New) in the toolbar, then **Yeni Klasör** (New Folder).
2. Type a name and press Enter.

## Move items

Drag an item and drop it on the target folder. To use the keyboard, cut with `Ctrl+X`, open the target folder and paste with `Ctrl+V`.

## Delete and restore

Deleted items go to **Geri Dönüşüm Kutusu** (Recycle Bin). To restore one, open the bin, select the item and click **Geri Yükle** (Restore).

`Shift+Delete` deletes an item without sending it to the recycle bin.

## Shortcuts

| Shortcut | What it does |
|---|---|
| `F2` | Renames the item |
| `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Copies, cuts, pastes |
| `Delete` | Sends the item to the recycle bin |
| `Ctrl+Z`, `Ctrl+Y` | Undoes, redoes |

## Settings

| Setting | Default | What it does |
|---|---|---|
| `enableRecycleBin` | `true` | When off, deleted items skip the recycle bin |
| `enableDragAndDrop` | `true` | Lets users move items by dragging |
| `enableKeyboardShortcuts` | `true` | Turns on keyboard shortcuts |
| `enableUndoRedo` | `true` | Lets users undo the last 20 actions |
| `enableDualPane` | `false` | Shows two folders side by side |
