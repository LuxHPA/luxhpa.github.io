# Backup and restore

## What a backup contains

| Included | Not included |
|---|---|
| Name, music sources, home share, schedule, alerts | **Your music** |
| LuxDSP: settings, profiles, FIR impulses, players | Network settings, graphics card, SSH |
| LMS: settings, playlists, plugins | LMS: library and artwork, which are scanned again |
| Roon Server: the whole database | |
| Remote access: settings and certificate | |

!!! warning "Keep your backups in a safe place"
    A backup is not encrypted and contains the passwords of your network shares and your dynamic DNS provider.

## Destination

| Destination | Protects you if |
|---|---|
| **Network share** with write access | The PC fails or is lost |
| **USB disk** | The PC fails |
| **Archive** on the appliance | The system disk fails |

1. In **Backup**, under **Destination**, click **Add**.
2. Choose a destination and fill in the fields.
3. Set **Schedule**, **Day**, **Time** and **Backups kept**.
4. Click **Save**, then [make a backup](#make-a-backup) to test it.

![Backup destination on a USB disk, every Sunday at 3 AM, with 4 backups kept](../assets/screenshots/luxos-backup-destination.png)

With Roon Server, each backup takes 7 to 11 GB per 100,000 tracks.

## Make a backup

Click **Back up now**. The services stop during the backup, and so does the music.

[![The Backup page after a completed backup, with the destination and the list of the backups](../assets/screenshots/luxos-backup-page.png)](../assets/screenshots/luxos-backup-page.png)

## Move a backup

On the other disk or share, create a folder named `lux-backups` at the top level. Copy the backup file into it without renaming it.

## Restore

!!! warning
    The installation erases the disk you choose. Check its serial number, so that you do not erase your music or your backup.

1. Connect the disks that contain your music and, if you use one, the USB disk with the backup.
2. [Install](install.md) the latest version of Lux OS.
3. In the [first setup](first-setup.md), complete **Name** and **Network**. The name you enter is then replaced by the one in the backup.
4. In **Configuration**, select **Restore from backup**.
5. Under **Destination**, choose where the backup is, fill in the fields and click **Search**.
6. In **Backup**, choose the backup to restore and click **Next**.
7. If the **Music** step appears, some music sources were not found. Connect them or choose new ones.
8. In **Graphics card**, choose a card or **Processor**.
9. In **Summary**, click **Install**.

[![Restore from backup, with the backup found on the USB disk](../assets/screenshots/luxos-backup-restore.png)](../assets/screenshots/luxos-backup-restore.png)

![The progress of a restore, up to Setup complete](../assets/screenshots/luxos-backup-restore-progress.png)

If you use remote access and the PC is new, [forward port 443](remote-access.md#router) to its IP address.

### If something goes wrong

| Message | What to do |
|---|---|
| **No backups found** | Make sure the file is in the `lux-backups` folder and still has its original name |
| **This backup comes from Lux OS …, newer than this one** | Install the latest version of Lux OS |
| *… is not on this appliance* | Connect the disk that contains that source and click **Try again** |
