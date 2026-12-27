# Backup and restore

## What a backup contains

| Included | Not included |
|---|---|
| Name, music sources, home share, schedule, alerts | **Your music** |
| LuxDSP: settings, profiles, FIR impulses, players | Network settings, graphics card, sound card, SSH |
| LuxController: settings | |
| LMS: settings, playlists, plugins | LMS: library and artwork, which are scanned again |
| Roon Server: the whole database | |
| Remote access: settings and certificate | |

!!! warning "Keep your backups in a safe place"
    A backup is not encrypted and contains the passwords of your network shares and your dynamic DNS provider.

## Destination

| Destination | Protects you if |
|---|---|
| **Network share** with write access | The appliance fails or is lost |
| **USB disk** | The appliance fails |
| **Archive** on the appliance (PC only) | The system disk fails |

1. In **Backup**, under **Destination**, click **Add**.
2. Choose a destination and fill in the fields.
3. Set **Schedule**, **Day**, **Time** and **Backups kept**.
4. Click **Save**, then [make a backup](#make-a-backup) to test it.

![Backup destination on a USB disk, every Sunday at 3 AM, with 4 backups kept](../assets/screenshots/luxos-backup-destination.png)

With Roon Server, each backup takes 7 to 11 GB per 100,000 tracks.

## Make a backup

Click **Back up now**. The services stop during the backup, and so does the music.

[![The Backup page after a completed backup, with the destination and the list of backups](../assets/screenshots/luxos-backup-page.png)](../assets/screenshots/luxos-backup-page.png)

## Move a backup

On the other disk or share, create a folder named `lux-backups` at the top level. Copy the backup file into it and keep its original name.

## Restore

!!! warning
    The installation erases the disk you choose. Check its serial number, so that you do not erase your music or your backup.

1. Connect the disks that contain your music and, if you use one, the USB disk with the backup.
2. Install the latest version of Lux OS on the [PC](install.md) or on the [Raspberry Pi](raspberry-pi.md).
3. In the [first setup](first-setup.md), complete **Name** and **Network**. The name in the backup later replaces the one you enter.
4. In **Configuration**, select **Restore from backup**.
5. Under **Destination**, choose where the backup is, fill in the fields and click **Search**.
6. In **Backup**, choose the backup to restore and click **Next**.
7. If the **Music** step appears, some music sources were not found. Connect them or choose new ones.
8. If the [**Graphics card**](first-setup.md#6-graphics-card) or [**Sound card**](first-setup.md#7-sound-card) step appears, make your choice.
9. In **Summary**, click **Install**.

[![Restore from backup, with the backup found on the USB disk](../assets/screenshots/luxos-backup-restore.png)](../assets/screenshots/luxos-backup-restore.png)

![The progress of a restore, up to Setup complete](../assets/screenshots/luxos-backup-restore-progress.png)

If you use remote access and the appliance is new, [forward port 443](remote-access.md#router) to its IP address.

### Between a PC and a Raspberry Pi

You can restore a backup made on a PC on a Raspberry Pi, and vice versa. On a Raspberry Pi:

- **Archives** cannot be used. Before you start, copy the music to a NAS or to a disk with a [supported file system](music.md#attached-storage). If your backups were saved to an archive, choose a new [destination](#destination) after the setup.
- **Roon Server** is not restored. After the setup, [install LMS](services.md#install) and choose it as the [source](../luxdsp/settings.md#source) in LuxDSP. To keep the Roon database, copy the PC backup to another folder: the backups of the Raspberry Pi do not contain it and replace the older ones.

### If something goes wrong

| Message | What to do |
|---|---|
| **No backups found** | Make sure the file is in the `lux-backups` folder and still has its original name |
| **This backup was made with Lux OS …, which is newer than this version** | Install the latest version of Lux OS |
| *… is not on this appliance* | Connect the disk that contains that source and click **Try again** |
