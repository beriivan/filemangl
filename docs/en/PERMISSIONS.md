# Permissions

**Languages:** [Türkçe](../tr/PERMISSIONS.md) · English

This page shows how to use file permissions and locks in FileManGL.

## Quick example

```tsx
import { FileManGL, DEFAULT_FILE_MANAGER_CONFIG } from 'filemangl';
import 'filemangl/style.css';

const config = {
  ...DEFAULT_FILE_MANAGER_CONFIG,
  strictPermissionEnforcement: true, // checks permissions
  respectFolderLocks: true, // protects locked items
};

export function MySecureFiles() {
  return <FileManGL config={config} />;
}
```

## Allow or block a role

1. Select a file or folder.
2. In the **Ayrıntılar** (Details) panel, click **Özellikler** (Properties).
3. Choose a role, then choose **ALLOW** to give access or **EXPLICIT DENY** to block it.
4. Click **Kural Ekle** (Add Rule) and tick the actions in the table.
5. Click **İzin ve Kota Politikalarını Uygula** (Apply Permission and Quota Policies) to save.

If two rules cover the same action, the blocking rule wins.

## Lock an item

Select the item and click **Kilitle** (Lock). Even an admin cannot delete or change a locked item. Click **Kilidi Aç** (Unlock) first.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `strictPermissionEnforcement` | `true` | When off, permissions and locks are not checked |
| `respectFolderLocks` | `true` | Prevents changes to locked items |
| `showPosixBadgesOnItems` | `false` | Shows the permission code in the details view |

## Good to know

In this version, the users are examples and you pick one from the list at the top right. The component opens as an admin, and you cannot pass in your own user. For real security, check permissions on your server too.
