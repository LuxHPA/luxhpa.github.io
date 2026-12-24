# Backup and restore

A backup is a copy of the settings of the appliance and of the data of its services. With it, a PC reinstalled from the stick, the same one or a new one, comes back as it was.

## What is in it

| In the backup | Left out |
|---|---|
| Name, music sources, home share, backup schedule, alerts | **The music** |
| LuxDSP: settings, profiles, FIR impulses, players, remote sign-in | Lux OS itself |
| LMS: settings, playlists and plugins | LMS: library and artwork, rebuilt by a scan after the restore |
| Roon Server: the whole database, with edits, playlists and history | Roon Server: the program, its cache and its logs |
| LuxPlayer, with its identity | The network settings and the graphics card, chosen again during the setup |
| Remote access: settings and certificate | SSH access, which starts off |

!!! warning "Keep it in a safe place"
    The backup is not encrypted, and holds the passwords of your network shares and the credentials of your dynamic DNS provider.

## Destination

| Destination | What to prepare | Protects from |
|---|---|---|
| **Network share** | A shared folder on a NAS, SMB version 2 or later or NFS, where the user, or the address of the appliance for NFS, can **write** | Failure and loss of the PC |
| **USB disk** | A disk already formatted, with one of the [accepted file systems](music.md#attached-storage). Its files stay | Failure of the PC. Loss of the PC too, if you keep the disk elsewhere |
| **Archive** | An archive of the appliance | Failure of the system disk only |

The space needed is in the [requirements](requirements.md#backup).

1. For a USB disk, connect it.
2. Open **Backup**, and under **Destination** choose **Add**.
3. Choose **Network share**, **USB disk** or **Archive** and fill in its fields. Those of a network share are the same as for [music](music.md#network-share).
4. Under **Schedule** choose **Every week** or **Every day**, with **Day** and **Time**. It starts from Sunday at 3:00 AM.
5. In **Backups kept** choose how many to keep, up to 12. After each new backup the oldest ones above this number are deleted.
6. Choose **Save**.

![Backup destination on a USB disk, every Sunday at 3 AM, with 4 backups kept](../assets/screenshots/luxos-backup-destination.png)

*Settings saved* appears. The destination is tried at the first backup: make one now, as below.

## Make a backup

A backup starts by itself at the time you set. **Back up now** starts one at once.

!!! note "The music stops"
    Roon Server, LMS, LuxDSP and LuxPlayer stop during the copy and start again at the end. Choose a time when nobody is listening.

*Backup completed* appears, **Last backup** reads **Completed**, and **Backups made** lists the new one.

[![The Backup page after a completed backup, with the destination and the list of the backups](../assets/screenshots/luxos-backup-page.png)](../assets/screenshots/luxos-backup-page.png)

If it reads **Failed**, the reason follows, and an alert reports it. The services start again all the same. **Destination not reachable** means that the share does not answer or the USB disk is not connected: solve it, then choose **Back up now**. Otherwise the next attempt is at the next time of the schedule.

If the PC was off at the time of a backup, it runs shortly after the next start.

The destination is in use only during a backup: between one and the next you can unplug the USB disk.

**To change** destination or schedule, choose **Manage**. **Delete**, there, stops the backups; those already made stay at the destination.

## Move a backup

On a share and on a USB disk the backups are in the `lux-backups` folder, with names such as `lux-backup-lux-living-room-20261224T172900Z.tar.zst`.

To use one from another disk or share, copy the file with **the same name** into a folder called `lux-backups`, in the root of the disk or of the share. A file with another name or in another folder is not found.

## Restore

A restore is part of the first setup, so it starts from a new installation of Lux OS.

!!! warning "The system disk is erased"
    The installation erases the disk you choose for the system, and nothing else. A backup on that disk would be lost. In [Choose the disk](install.md#choose-the-disk) check the serial number, so as to leave alone the disks of the music and the one with the backup.

1. Connect to the PC the disks with the music, all those of an archive, and the USB disk with the backup. On a new PC, move them there.
2. [Install Lux OS](install.md) from a stick with the latest version.
3. Open the [first setup](first-setup.md) and do **Name** and **Network**. Any name will do: the one in the backup replaces it.
4. In **Configuration** choose **Restore from backup**.
5. In **Destination** choose where the backup is, fill in its fields and choose **Search**.
6. In **Backup** choose the one to use: each shows name, date and size. Choose **Next**.
7. If the **Music** step opens, some sources of the backup are not connected. Connect them if you can. What is missing at the end of the setup has to be added again in [Music](music.md).
8. In **Graphics card** do as in the [first setup](first-setup.md#7-graphics-card).
9. In **Summary** check the list, then choose **Install**. The appliance needs the internet: it downloads the services again.
10. At **Setup complete** choose **Open Lux OS**.

[![Restore from backup, with the backup found on the USB disk](../assets/screenshots/luxos-backup-restore.png)](../assets/screenshots/luxos-backup-restore.png)

![The progress of a restore, up to Setup complete](../assets/screenshots/luxos-backup-restore-progress.png)

### What comes back

The appliance has the name it had, with its archives, disks and shares, the home share, the services with their settings, and the players already activated in LuxDSP. The library of LMS is scanned again: a large one takes a while to be complete.

### What to do afterwards

- **Remote access**: it turns on again by itself. On a new PC, change the [router](remote-access.md#router), which has to send port 443 to its address.
- **Time zone**: it is the one of the browser you used. Check it in [Settings](settings.md#time-zone).
- **SSH**: it is off. [Turn it on](settings.md#ssh) if you use it.
- **The music**, if its disks were lost or if it was on the system disk: copy it from your second copy.

### If something goes wrong

| Message | What to do |
|---|---|
| **No backups found** | Check the destination, and that the file has its original name in the `lux-backups` folder |
| **This backup comes from Lux OS …, newer than this one** | Install the latest version of Lux OS and start again |
| *… is not on this appliance*, with the name of a source | Its disk was disconnected, or its archive lacks disks: connect them and choose **Try again** |
| A step of **Progress** stops, with the reason | Solve it, often the internet connection, and choose **Try again**: it goes on from that step |
