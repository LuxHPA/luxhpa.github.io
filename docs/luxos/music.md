# Music

[![The Music page with an archive, an attached disk and the home share](../assets/screenshots/luxos-music-page.png)](../assets/screenshots/luxos-music-page.png)

## New storage

Creates an archive on empty disks: see [Create an archive](archives.md#create-an-archive).

## Attached storage

A disk with music already on it. File systems: ext2, ext3, ext4, XFS, Btrfs, NTFS, exFAT, FAT32.

1. Connect the disk to the PC.
2. In **Music**, choose **Add**, then **Attached storage**.
3. Pick the disk in **Volume** and choose **Add**.

![Add music with an attached ext4 disk selected](../assets/screenshots/luxos-music-add-attached.png)

To take it away, choose **Manage**, **Remove** and confirm, then unplug it. The files stay on the disk.

## Network share

On the NAS, share the folder with the music, readable by a user (SMB, version 2 or later) or by the address of the appliance (NFS). Then:

1. In **Music**, choose **Add**, then **Network share**.
2. Choose **SMB** or **NFS**.
3. Fill in **Server**, with **Share**, **User** and **Password** for SMB, or **Exported path** for NFS. For a share open to guests, leave **User** empty.
4. Choose **Add**.

![Add music with an SMB share](../assets/screenshots/luxos-music-add-share.png)

| Message | What to do |
|---|---|
| **The server does not answer** | Check that the NAS is on, and use its IP address |
| **Wrong user or password** | Check the user on the NAS. For NFS, check the permission for the address of the appliance |
| **The share is not on the server** | Check the name of the share or the whole exported path, capital letters included |

If the NAS was off when the PC started, turn it on and restart the PC.

## Home share

To copy music to the appliance from your computer.

### Turn it on

1. In **Music**, under **Home share**, choose **Turn on**.
2. Choose a **User**, in lowercase letters and digits, and a **Password**.
3. Choose **Save**.

![User and password of the home share](../assets/screenshots/luxos-music-home-share.png)

### Open it

| From | How |
|---|---|
| Windows | In the address bar of File Explorer, `\\lux-living-room.local\Music` |
| macOS | In the Finder, **Go → Connect to Server**, `smb://lux-living-room.local/Music` |
| Linux | In the file manager, `smb://lux-living-room.local/Music` |
| iPhone, iPad | In **Files**, **Browse**, **More**, **Connect to Server**, `smb://lux-living-room.local/Music` |

If the name does not open, use the IP address on the [screen of the PC](console.md), such as `\\192.168.1.50\Music`.

### Copy the music

Copy the albums **inside the folder of a source**: `music` for the archive of that name, the label for an attached disk, `system-disk` for the system disk. The folders of a NAS are read-only here.

## New music in the media server

- **LMS**: in **Settings → Basic Settings** choose **Look for new and changed media files**, then **Rescan**.
- **Roon** adds it from its watched folders. If something is missing, in **Settings → Storage** choose **Force Rescan** in the menu of the folder.
