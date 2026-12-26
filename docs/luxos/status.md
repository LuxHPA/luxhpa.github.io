# Status

[![The Status page with the load of the appliance, the Overview and the table of the services](../assets/screenshots/luxos-status-page.png)](../assets/screenshots/luxos-status-page.png)

## CPU, Memory, System data

If you have an archive, high **Memory** usage is normal: ZFS uses free memory as a cache.

If **System data** is almost full and you keep music on the system disk, move some of it to another disk. You can find it in the `system-disk` folder of the [home share](music.md#copy-the-music).

## Overview

| Music | Meaning | What to do |
|---|---|---|
| **Not protected** | A disk is missing or has failed. The music still plays | [Replace the disk](archives.md#replace-a-disk) |
| **Restoring protection**, **Adding a disk** | Data is being copied to a new disk | Keep the PC on |
| **Unavailable** | Too many disks are missing | [Archive unavailable](archives.md#archive-unavailable) |
| **—** instead of the space | The disk or NAS was not available when the appliance started | Connect it and restart the appliance |

Click a disk to see its [details](archives.md#disk-details).

## Services

| State | What to do |
|---|---|
| **Stopped** | This is normal during a backup. Otherwise, [restart the service](services.md#restart) |
| **Unknown** | [Restart Docker](console.md#recovery-menu) |

The **Update** column shows when a [new version](services.md#update) is available.

## Restart or shut down

At the bottom of the menu, click **Power**, then **Restart** or **Shut down**. On a phone or in a narrow window, both are under **⋮**.
