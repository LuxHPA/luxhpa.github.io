# Archives

An archive combines one or more disks using ZFS. With two or more disks, the music keeps playing even if one of them fails. Archives are available only on a PC.

!!! warning "Keep a second copy of your music"
    An archive protects you from a failed disk, but not from deleted files, theft or fire.

## Modes

| Mode | Disks | Space with 4 TB disks | Disks that can fail |
|---|---|---|---|
| **Single disk** | 1 | 4 TB | 0 |
| **Mirror** | 2 or more | 4 TB | All but one |
| **Single parity** | 3 or more | 8 TB with 3, 12 TB with 4 | 1 |
| **Double parity** | 4 or more | 8 TB with 4 | 2 |

With four or more disks, choose **Double parity**. You cannot change the mode later. If the disks have different sizes, only the capacity of the smallest one is used on each disk.

## Create an archive

1. Connect the disks. **Everything on them will be erased.**
2. In **Music**, click **Add** and select **New storage**.
3. Select the disks, enter an **Archive name** and choose the **Mode**.
4. Click **Add**, check the list of disks, then click **Erase and create**.

![Add music with New storage, one disk selected, the name and the mode](../assets/screenshots/luxos-archives-new.png)

![Erase these disks, with model, size and serial number of the disk](../assets/screenshots/luxos-archives-erase.png)

Then [copy the music](music.md#copy-the-music).

## Use an existing archive

You can use an archive from another Lux OS installation, or a ZFS pool from another system, without losing the music on it.

1. If the pool comes from another system, export it there first.
2. Connect all its disks to the PC.
3. In **Music**, click **Add** and select **Attached storage**.
4. In **Volume**, select **Archive** followed by its name, then click **Add**.

## Manage an archive

In **Music**, click **Manage** next to the archive.

[![The page of an archive with mode, space, last check and disks](../assets/screenshots/luxos-archives-page.png)](../assets/screenshots/luxos-archives-page.png)

| Disk status | What to do |
|---|---|
| **Degraded**, **Faulted** | [Replace it](#replace-a-disk) |
| **Removed**, **Missing**, **Offline** | Check its cables. If the status does not change, [replace it](#replace-a-disk) |

## Check

Every archive is checked on the 1st of each month. To start a check yourself, click **Check now**. The result may appear in [Alerts](settings.md#alerts):

- *Check of music: … repaired*: the damaged files have been repaired. If this happens again, look at the [disk details](#disk-details).
- *Check of music: … errors*: some files could not be repaired. Copy them again from your second copy and look at the [disk details](#disk-details).

## Disk details

Click a disk here or in **Status**.

![Details of a failing disk, with the failed self-test and the reallocated sectors](../assets/screenshots/luxos-archives-disk-fault.png)

If **Health** is **Failing** or the number of **Reallocated sectors** keeps growing, [replace the disk](#replace-a-disk).

## Replace a disk

[![An archive not protected, with a disk removed and Replace next to it](../assets/screenshots/luxos-archives-degraded.png)](../assets/screenshots/luxos-archives-degraded.png)

The new disk must be at least as large as the failed one.

1. In **Music**, click **Manage** next to the archive and note the serial number of the failed disk.
2. Shut down the PC, remove the disk with that serial number and install the new one.
3. Start the PC and click **Replace** next to the failed disk.
4. In **New disk**, select the new disk, then click **Erase and replace**.

![Replace a disk, with the failed one and the new one](../assets/screenshots/luxos-archives-replace.png)

Keep the PC on until the archive shows **Protected**. You can keep listening in the meantime.

[![Restoring protection, with the percentage and the time left](../assets/screenshots/luxos-archives-rebuild.png)](../assets/screenshots/luxos-archives-rebuild.png)

| Problem | What to do |
|---|---|
| **No free disk as large as this one** | The new disk is too small or not connected properly |
| The disk is **Failing**, but there is no **Replace** button | Continue from step 2. **Replace** appears after you remove the disk |
| You removed the wrong disk | Shut down the PC, put the disk back and remove the right one |

## Add a disk

With **Single parity** or **Double parity**, a new disk adds space. With **Mirror**, it adds protection: one more disk can fail. The new disk must be at least as large as the largest one in the archive. You cannot remove it later.

1. Shut down the PC, connect the disk and start the PC.
2. In **Music**, click **Manage** next to the archive, then **Add disk**.
3. In **New disk**, select the new disk, then click **Erase and add**.

![Add a disk to the archive](../assets/screenshots/luxos-archives-add-disk.png)

## Archive unavailable

Too many disks are missing or have failed.

1. Shut down the PC.
2. Check the power and data cables of every disk, and the disk controller.
3. Start the PC.

If the disks have failed, create a new archive and restore the music from your second copy.
