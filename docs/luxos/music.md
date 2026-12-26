# Music

[![The Music page with an archive, an attached disk and the home share](../assets/screenshots/luxos-music-page.png)](../assets/screenshots/luxos-music-page.png)

## New storage

For new or empty disks:

- On a PC, [create an archive](archives.md#create-an-archive).
- On a Raspberry Pi, format the disk on your computer, for example as exFAT, then add it as [attached storage](#attached-storage).

## Attached storage

Use this for a disk that already contains music. Supported file systems: ext2, ext3, ext4, XFS, Btrfs, NTFS, exFAT, FAT32.

1. Connect the disk to the appliance.
2. In **Music**, click **Add** and select **Attached storage**.
3. Select the disk in **Volume** and click **Add**.

![Add music with an attached ext4 disk selected](../assets/screenshots/luxos-music-add-attached.png)

To remove the disk, click **Manage**, then **Remove**, and confirm. You can then unplug it. The files on it are not deleted.

## Network share

First, share the music folder on the NAS. For SMB, use version 2 or later and give a user read access. For NFS, give read access to the IP address of the appliance.

1. In **Music**, click **Add** and select **Network share**.
2. Select **SMB** or **NFS**.
3. Enter the **Server**. For SMB, also enter the **Share**, **User** and **Password**. If the share allows guests, leave **User** empty. For NFS, enter the **Exported path**.
4. Click **Add**.

![Add music with an SMB share](../assets/screenshots/luxos-music-add-share.png)

| Message | What to do |
|---|---|
| **The server does not answer** | Use the IP address of the NAS |
| **Wrong user or password** with NFS | On the NAS, allow access from the IP address of the appliance |
| **The share is not on the server** | Check the share name or the full exported path, including uppercase and lowercase letters |

If the NAS was turned off when the appliance started, turn it on and restart the appliance.

## Home share

The home share lets you copy music to the appliance from your computer.

### Turn it on

1. In **Music**, under **Home share**, click **Turn on**.
2. Choose a **User** name, using only lowercase letters and numbers, and a **Password**.
3. Click **Save**.

![User and password of the home share](../assets/screenshots/luxos-music-home-share.png)

### Open it

| From | Where | Address |
|---|---|---|
| Windows | Address bar of File Explorer | `\\lux-living-room.local\Music` |
| macOS | Finder, **Go → Connect to Server** | `smb://lux-living-room.local/Music` |
| Linux | Address bar of the file manager | `smb://lux-living-room.local/Music` |
| iPhone, iPad | **Files** app, **Browse → More → Connect to Server** | `smb://lux-living-room.local/Music` |

If the name does not work, use the IP address shown on the [screen of the appliance](console.md), such as `\\192.168.1.50\Music`.

### Copy the music

The home share contains one folder for each music source. Copy your albums **into one of these folders**, not next to them:

| Folder | Source |
|---|---|
| The name of the archive, such as `music` | Archive |
| The label of the disk | Attached disk |
| `system-disk` | System disk |

Folders from a NAS are read-only here. Copy music to them directly on the NAS.

## Update the library after adding music

- **LMS**: in **Settings → Basic Settings**, choose **Look for new and changed media files**, then click **Rescan**.
- **Roon** finds new music automatically. If something is missing, go to **Settings → Storage**, open the menu of the folder and choose **Force Rescan**.
