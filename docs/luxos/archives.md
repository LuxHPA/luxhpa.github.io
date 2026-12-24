# Archives

An archive joins one or more disks with ZFS. With two or more it goes on playing when a disk fails.

!!! warning "Keep a second copy of the music"
    An archive protects from a failed disk. Deleted files, theft and fire take the music with them.

## Modes

| Mode | Disks | Space, with 4 TB disks | Disks that can fail | Suited to |
|---|---|---|---|---|
| **Single disk** | 1 | 4 TB | 0 | One disk |
| **Mirror** | 2 or more | 4 TB | All but one | Two disks |
| **Single parity** | 3 or more | 8 TB with 3, 12 TB with 4 | 1 | Three disks |
| **Double parity** | 4 or more | 8 TB with 4 | 2 | Four disks or more, or from 8 TB each |

The mode stays for the life of the archive. The smallest disk sets how much each of the others gives.

## Create an archive

1. Connect the disks. **Everything on them will be erased.**
2. In **Music**, choose **Add**, then **New storage**.
3. Select the disks, type an **Archive name** and choose the **Mode**.
4. Choose **Add**, check the list, then choose **Erase and create**.

![Add music with New storage, one disk selected, the name and the mode](../assets/screenshots/luxos-archives-new.png)

![Erase these disks, with model, size and serial number of the disk](../assets/screenshots/luxos-archives-erase.png)

Then [copy the music](music.md#copy-the-music).

## Use an existing archive

An archive of another Lux OS, or a ZFS pool of another system, keeps its music.

1. Export the pool on the old system.
2. Connect all its disks.
3. In **Music**, choose **Add**, then **Attached storage**.
4. In **Volume** pick **Archive** with its name, and choose **Add**.

## The page of an archive

In **Music**, choose **Manage** on the archive.

[![The page of an archive with mode, space, last check and disks](../assets/screenshots/luxos-archives-page.png)](../assets/screenshots/luxos-archives-page.png)

| Disk | What to do |
|---|---|
| **Rebuilding** | Keep the PC on |
| **Degraded**, **Faulted** | [Replace it](#replace-a-disk) |
| **Removed**, **Missing**, **Offline** | Check its cables, then [replace it](#replace-a-disk) |

## Check

| What | When |
|---|---|
| Check of every archive | The 1st of the month, from 3:00 AM |
| Short self-test of every disk | Every Sunday, from 4:00 AM |
| Extended self-test of every disk | The 15th of the month, from 2:00 AM |

**Check now** starts a check at once. In [Alerts](settings.md#alerts):

- *Check of music: … repaired*: the files are whole again. If it comes back, look at the [disks](#details-of-a-disk).
- *Check of music: … errors*: copy the music again from your second copy, and look at the disks.

## Details of a disk

Click a disk, here or in **Status**.

![Details of a failing disk, with the failed self-test and the reallocated sectors](../assets/screenshots/luxos-archives-disk-fault.png)

| Row | What to look at |
|---|---|
| **Health** | **Failing**: replace it. **Too hot**: give it more air. **Unknown**: the disk does not say |
| **Wear** | For an SSD, how much of its life is used |
| **Reallocated sectors** | For a hard disk, a number that grows announces a failure |

## Replace a disk

[![An archive not protected, with a disk removed and Replace next to it](../assets/screenshots/luxos-archives-degraded.png)](../assets/screenshots/luxos-archives-degraded.png)

The new disk must be as large as the failed one or larger, and **is erased**.

1. On the page of the archive note the serial number of the failed disk.
2. Shut down the PC, take out the disk with that serial number and fit the new one.
3. Start the PC and choose **Replace** next to the failed disk.
4. In **New disk** pick the new one, check it and choose **Erase and replace**.

![Replace a disk, with the failed one and the new one](../assets/screenshots/luxos-archives-replace.png)

Keep the PC on until the archive reads **Protected**. The music goes on playing.

[![Restoring protection, with the percentage and the time left](../assets/screenshots/luxos-archives-rebuild.png)](../assets/screenshots/luxos-archives-rebuild.png)

| Problem | What to do |
|---|---|
| **No free disk as large as this one** | The new disk is smaller, or its cables are loose |
| The disk is **Failing** and **Replace** is missing | Start from step 2: **Replace** appears once the disk is out |
| A different disk is missing after step 3 | Shut down, put it back and take out the right one |

## Add a disk

With parity the space grows; with a **Mirror** one more disk can fail. The disk must be as large as the largest of the archive or larger, **is erased**, and stays in the archive for good.

1. Shut down the PC, connect the disk and start the PC.
2. On the page of the archive choose **Add disk**.
3. In **New disk** pick the new one, check it and choose **Erase and add**.

![Add a disk to the archive](../assets/screenshots/luxos-archives-add-disk.png)

## Archive unavailable

More disks are missing than the mode allows.

1. Shut down the PC.
2. Check the power and data cables of every disk, and their controller.
3. Start the PC.

If the disks are broken, create a new archive and copy the music from your second copy.
