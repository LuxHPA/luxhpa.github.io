# Backup and restore

A backup holds the settings and the data of the services. Restored on a reinstalled or new PC, it brings the appliance back.

## What is in it

| In the backup | Left out |
|---|---|
| Name, music sources, home share, schedule, alerts | **The music** |
| LuxDSP: settings, profiles, FIR impulses, players | Network settings, graphics card, SSH |
| LMS: settings, playlists, plugins | LMS: library and artwork, scanned again |
| Roon Server: the whole database | |
| Remote access: settings and certificate | |

!!! warning "Keep it in a safe place"
    The backup holds, unencrypted, the passwords of your network shares and of your dynamic DNS provider.

## Destination

| Destination | Protects from |
|---|---|
| **Network share**, writable | Failure and loss of the PC |
| **USB disk**, already formatted; its files stay | Failure of the PC |
| **Archive** of the appliance | Failure of the system disk |

1. Open **Backup**, and under **Destination** choose **Add**.
2. Choose the destination and fill in its fields.
3. Choose **Schedule**, **Day**, **Time** and **Backups kept**.
4. Choose **Save**, then [make a backup](#make-a-backup) to try it.

![Backup destination on a USB disk, every Sunday at 3 AM, with 4 backups kept](../assets/screenshots/luxos-backup-destination.png)

With Roon Server a backup takes 7 to 11 GB for each 100,000 tracks.

## Make a backup

Choose **Back up now**. The services, and the music, stop during the copy.

[![The Backup page after a completed backup, with the destination and the list of the backups](../assets/screenshots/luxos-backup-page.png)](../assets/screenshots/luxos-backup-page.png)

If it reads **Destination not reachable**, check the share or connect the USB disk, then choose **Back up now**.

## Move a backup

Copy the file, with the same name, into the folder `lux-backups` in the root of the other disk or share.

## Restore

!!! warning
    The installation erases the disk you choose for the system: check its serial number, to keep the disks of the music and of the backup.

1. Connect the disks with the music and the USB disk with the backup.
2. [Install Lux OS](install.md), latest version.
3. In the [first setup](first-setup.md) do **Name** and **Network**. The name in the backup replaces the one you write.
4. In **Configuration** choose **Restore from backup**.
5. In **Destination** fill in the fields and choose **Search**.
6. In **Backup** choose the one to use.
7. If **Music** opens, connect the sources it lists.
8. Choose the **Graphics card**, then **Install** in **Summary**.

[![Restore from backup, with the backup found on the USB disk](../assets/screenshots/luxos-backup-restore.png)](../assets/screenshots/luxos-backup-restore.png)

![The progress of a restore, up to Setup complete](../assets/screenshots/luxos-backup-restore-progress.png)

Afterwards, on a new PC with remote access, [forward port 443](remote-access.md#router) to its address.

### If something goes wrong

| Message | What to do |
|---|---|
| **No backups found** | Check that the file has its original name, in the `lux-backups` folder |
| **This backup comes from Lux OS …, newer than this one** | Install the latest version of Lux OS |
| *… is not on this appliance* | Connect the disk of that source and choose **Try again** |
