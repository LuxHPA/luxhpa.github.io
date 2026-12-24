# Status

The first page of Admin tells in one look whether the appliance is well: load, music, disks, backup, remote access and services. Faults of archives and disks, and failed backups and updates, are also in [Alerts](settings.md#alerts).

[![The Status page with the load of the PC, the Overview and the table of the services](../assets/screenshots/luxos-status-page.png)](../assets/screenshots/luxos-status-page.png)

## CPU, Memory, System data

The three cards refresh every second.

- **CPU**: the load of the processor, with its temperature when the PC reports it.
- **Memory**: the memory in use. With an archive it stays high even at rest: see [An archive and its cache](requirements.md#an-archive-and-its-cache).
- **System data**: the space used on the system disk by the services and their data. When it is nearly full, updates and the library of the media server have no room to grow. The usual causes are a very large library and music kept on the system disk, in the folder `system-disk` of the [home share](music.md#copy-the-music).

## Overview

**Music** shows the state of the archives, the worst one first, and the space of each source. A source without its space, **—**, is not connected: see [Attached storage](music.md#attached-storage) and [Network share](music.md#network-share).

| State | Meaning | What to do |
|---|---|---|
| **Protected** | Every disk of the archive works | Nothing |
| **Online** | An archive of one disk works; it has no protection | Keep a copy of the music elsewhere |
| **Not protected** | A disk is missing or faulty; the music still plays | [Replace the disk](archives.md#replace-a-disk) soon |
| **Restoring protection** | The new disk is being filled | Leave the PC on |
| **Adding a disk** | The archive is growing | Leave the PC on |
| **Unavailable** | Too many disks are missing | [Archive unavailable](archives.md#archive-unavailable) |

**Disks** lists each disk with its temperature and, for an SSD, its wear. It reads **Ok**, or the number of disks **to check**. Click a disk to open [its details](archives.md#details-of-a-disk). A disk missing from an archive is listed with its state and counted among those to check. When an archive is **Unavailable**, **Music** says so.

**Backup** shows the outcome of the last one, **Never run**, **Running**, **Completed** or **Failed**, and when the next one starts. After **Failed**, the reason is on the [Backup](backup.md) page.

**Remote access** shows whether LuxDSP is reachable from [outside](remote-access.md), until when the certificate is valid, and whether [SSH](settings.md#ssh) is on.

## Services

| State | Meaning | What to do |
|---|---|---|
| **Running** | It works | Nothing |
| **Starting** | It is starting | Wait a minute |
| **Stopped** | It is installed and does not run. During a backup this is normal | Outside a backup, restart the PC |
| **Not installed** | It is absent | [Install it](services.md#install) if you need it |
| **Unknown** | Docker, which runs the services, does not answer | [Docker unreachable](troubleshooting.md#admin-and-the-services) |
| **Not managed** | A container with that name was created by hand | Nothing: Admin leaves it alone |

**Update** shows the new version, such as **0.5.0 available**, when there is a newer one: see [Update a service](services.md#update) and, for Lux OS, [Updates of Lux OS](updates.md).
