# Status

[![The Status page with the load of the PC, the Overview and the table of the services](../assets/screenshots/luxos-status-page.png)](../assets/screenshots/luxos-status-page.png)

## CPU, Memory, System data

With an archive **Memory** stays high even at rest: ZFS uses the free memory as a cache.

If **System data** is nearly full, move the music of the system disk, in the folder `system-disk` of the [home share](music.md#copy-the-music), to another disk.

## Overview

| Music | Meaning | What to do |
|---|---|---|
| **Protected** | Every disk of the archive works | |
| **Online** | An archive of one disk works | |
| **Not protected** | A disk is missing or faulty; the music still plays | [Replace the disk](archives.md#replace-a-disk) |
| **Restoring protection**, **Adding a disk** | A disk is being filled | Keep the PC on |
| **Unavailable** | Too many disks are missing | [Archive unavailable](archives.md#archive-unavailable) |
| **—** in place of the space | The disk or the NAS was missing at the start | Connect it and restart the PC |

Click a disk to open its [details](archives.md#details-of-a-disk).

## Services

| State | What to do |
|---|---|
| **Stopped** | Normal during a backup; otherwise restart the PC |
| **Not installed** | [Install it](services.md#install) if you need it |
| **Unknown** | [Restart Docker](console.md#recovery-menu) |
| **Not managed** | A container with that name was created by hand |

**Update** shows a newer version: see [Update a service](services.md#update) and [Updates of Lux OS](updates.md).
