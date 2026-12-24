# Music

The **Music** page holds the places the music is read from, the sources, and the home share to copy music from your computer. An appliance can have several sources: the media server sees them all together.

[![The Music page with an archive, an attached disk and the home share](../assets/screenshots/luxos-music-page.png)](../assets/screenshots/luxos-music-page.png)

| Source | When to choose it |
|---|---|
| **New storage** | Empty disks to turn into an archive, with or without protection from a failed disk |
| **Attached storage** | A disk that already has music on it, internal or USB, or an existing archive |
| **Network share** | Music that stays on a NAS or on another computer |

**Add** opens the choice. **Manage** on a source shows its details.

## New storage

**New storage** creates an archive and **erases the disks you select**. Choose the mode and follow the steps in [Archives](archives.md#create-an-archive).

## Attached storage

The disk is used as it is, with its files. Accepted file systems: ext2, ext3, ext4, XFS, Btrfs, NTFS, exFAT and FAT32.

1. Connect the disk to the PC.
2. In **Music**, choose **Add**, then **Attached storage**.
3. Pick the disk in **Volume**: the list shows label, model, file system and size.
4. Choose **Add**.

![Add music with an attached ext4 disk selected](../assets/screenshots/luxos-music-add-attached.png)

*Source added* appears, and the list shows the disk with its space. *Storage not changed* comes with the reason. A disk that is not in the list has another file system, or none at all: with nothing to keep on it, use it as [New storage](#new-storage).

Lux OS recognises the disk by its identity, so you can connect it to another port.

**If the disk is missing** when the PC starts, the appliance starts all the same, and the source shows **—** in place of its space. Connect the disk and restart the PC.

**To take it away**, choose **Manage**, **Remove** and confirm with **Remove**, then unplug it. The files stay on the disk.

## Network share

The appliance reads a folder shared by a NAS or by a computer. It only reads: the files there cannot be changed from the appliance.

On the NAS, first:

=== "SMB"

    1. Turn on SMB, version 2 or later.
    2. Share the folder with the music.
    3. Create a user, with a password, that can read it.

=== "NFS"

    1. Turn on NFS.
    2. Export the folder with the music, with read permission for the address of the appliance. NFS has no user or password: the address is the permission.
    3. Note the exported path, such as `/volume1/music`.

Give the NAS a fixed address, or reserve one on the router.

Then, on the appliance:

1. In **Music**, choose **Add**, then **Network share**.
2. Choose the **Protocol**, **SMB** or **NFS**.
3. Fill in **Server**, the name or address of the NAS, with **Share**, **User** and **Password** for SMB, or **Exported path** for NFS. For an SMB share open to guests, leave **User** empty.
4. Choose **Add**. The share is tried first, which can take up to about 20 seconds.

![Add music with an SMB share](../assets/screenshots/luxos-music-add-share.png)

*Source added* appears, and the list shows the share. If the test fails, the reason is under the fields:

| Message | What to do |
|---|---|
| **The server does not answer** | Check that the NAS is on. Use its IP address in place of the name |
| **Wrong user or password** | Try the same user from a computer. For NFS, check the permission for the address of the appliance |
| **The share is not on the server** | Check the name of the share or the whole exported path, capital letters included |

**When the password changes** on the NAS, choose **Manage**, type the new one and choose **Save**. **Password** left empty keeps the one stored.

**If the NAS is off** when the appliance starts, the source stays empty. Turn the NAS on, then restart the PC.

## Home share

The home share opens the music of the appliance to the computers of your home, to copy new albums. It is reachable from the home network only.

### Turn it on

1. In **Music**, under **Home share**, choose **Turn on**.
2. Choose a **User**, in lowercase letters and digits, and a **Password**.
3. Choose **Save**.

![User and password of the home share](../assets/screenshots/luxos-music-home-share.png)

*Music shared* appears, and the card shows the address, such as `\\lux-living-room.local\Music`. **Manage** changes user and password, **Turn off** closes the share at once.

### Open it

=== "Windows"

    1. Open File Explorer.
    2. Type `\\lux-living-room.local\Music` in the address bar and press Enter.
    3. Type the user and the password of the home share.

    The appliance does not appear by itself under **Network**: use the address.

=== "macOS"

    1. In the Finder, choose **Go → Connect to Server**, or press ⌘K.
    2. Type `smb://lux-living-room.local/Music` and choose **Connect**.
    3. Choose **Registered User** and type the user and the password of the home share.

=== "Linux"

    1. In the file manager, open the field for the address, often with Ctrl+L.
    2. Type `smb://lux-living-room.local/Music`.
    3. Type the user and the password of the home share.

=== "Phone"

    **iPhone and iPad**: in the **Files** app, tap **Browse**, the **More** button and **Connect to Server**. Type `smb://lux-living-room.local/Music`, choose **Registered User** and type user and password.

    **Android**: use a file manager that opens SMB shares, with the IP address of the appliance, the share `Music`, the user and the password.

If the name does not open, use the IP address, such as `\\192.168.1.50\Music` or `smb://192.168.1.50/Music`: it is on the [screen of the PC](console.md).

### Copy the music

The share holds one folder for each source, such as `music` for the archive of that name `Music` for the disk with that label, and `system-disk` for the music folder of the system disk.

1. Open the folder of the source you want.
2. Copy the albums **inside it**.

The share takes nothing beside those folders, and the folder of a disk that is not connected takes nothing either.

The folders of a network share can only be read here: copy that music on the NAS.

On **Music**, the space used by the source grows. The media server then has to find the new files.

## New music in the media server

A new source appears in the media server without a restart, under the music folder it already uses.

- **LMS** finds new music when it scans. In LMS open **Settings → Basic Settings**, choose **Look for new and changed media files** next to **Rescan Music Library**, and then **Rescan**. A [daily scan](https://lyrion.org/faq/scanning/) can be set in LMS.
- **Roon** [watches its folders](https://help.roonlabs.com/portal/en/kb/articles/faq-what-s-a-watched-folder) and adds new music by itself. If something is missing, as can happen with music on a network share, open **Settings → Storage** in Roon, the menu next to the folder, and **Force Rescan**.

The media server only reads the music: it cannot change or delete the files.
