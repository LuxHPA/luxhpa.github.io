# Archives

An archive joins one or more disks into one space for the music. With two disks or more it can lose a disk and go on playing. It uses ZFS, which also checks that every file reads back as it was written.

!!! warning "An archive is not a copy"
    An archive protects from a failed disk. Deleted or overwritten files, theft, fire, and more failed disks than its mode allows take the music with them. Keep a second copy on a disk that stays elsewhere. The [backup](backup.md) of Lux OS leaves the music out.

## Modes

| Mode | Disks | Space, with 4 TB disks | Survives |
|---|---|---|---|
| **Single disk** | 1 | 4 TB | No failure |
| **Mirror** | 2 or more | 4 TB, whatever the number | All disks but one |
| **Single parity** | 3 or more | 8 TB with 3, 12 TB with 4 | 1 failed disk |
| **Double parity** | 4 or more | 8 TB with 4 | 2 failed disks |

Which one to choose:

- **One disk**: **Single disk**, with a copy of the music elsewhere.
- **Two disks**: **Mirror**.
- **Three disks**: **Single parity**.
- **Four disks or more, or disks of 8 TB and above**: **Double parity**.

The mode stays for the life of the archive: another mode means a new archive. The smallest disk sets how much each of the others gives. The [requirements](requirements.md#music-disks) help with sizes and with the disks to buy.

## Create an archive

During the [first setup](first-setup.md#5-music) it is one of the choices of the **Music** step. Later:

1. Connect the disks. **Everything on them will be erased.**
2. In **Music**, choose **Add**, then **New storage**.
3. Select the disks. Serial number and size are there to tell them apart.
4. Type an **Archive name**: it starts with a letter and has letters, digits, `_`, `-` and `.`, up to 32.
5. Choose the **Mode**. The one suited to the number of disks is already chosen.
6. Choose **Add**.
7. In *Erase these disks?* check the list, then choose **Erase and create**.

![Add music with New storage, one disk selected, the name and the mode](../assets/screenshots/luxos-archives-new.png)

![Erase these disks, with model, size and serial number of the disk](../assets/screenshots/luxos-archives-erase.png)

*Source added* appears, and the archive is in the list, **Protected**, or **Online** with a single disk. It is ready at once: [copy the music](music.md#copy-the-music) into it. *Storage not changed* comes with the reason.

## Use an existing archive

An archive made by another Lux OS, or a ZFS pool of another system, is added with its music.

1. If the old system still works, export the pool there: a pool still in use elsewhere is refused.
2. Connect all its disks.
3. In **Music**, choose **Add**, then **Attached storage**.
4. In **Volume**, pick **Archive** with its name, and choose **Add**.

Nothing is erased. To reinstall Lux OS on the same PC, follow [Restore](backup.md#restore), which takes the archives back by itself.

## The page of an archive

In **Music**, choose **Manage** on the archive.

[![The page of an archive with mode, space, last check and disks](../assets/screenshots/luxos-archives-page.png)](../assets/screenshots/luxos-archives-page.png)

The states are explained in [Status](status.md#overview). Each disk has its own under its name:

| Disk | Meaning |
|---|---|
| Only the temperature | It works |
| **Rebuilding** | It is being filled |
| **Degraded**, **Faulted** | It gives errors: [replace it](#replace-a-disk) |
| **Removed**, **Missing**, **Offline** | The PC does not see it: check its cables, then [replace it](#replace-a-disk) |

Errors found on a disk are counted next to it.

## Check

A check reads the whole archive and compares every file with its checksum. What is wrong is repaired from the other disks, when the mode has protection.

Lux OS does it by itself, in the hours of the night:

| What | When |
|---|---|
| Check of every archive | The 1st of the month, from 3:00 AM |
| Short self-test of every disk | Every Sunday, from 4:00 AM |
| Extended self-test of every disk | The 15th of the month, from 2:00 AM |

If the PC was off, they run at the next start.

**Check now** starts a check at once. **Last check** shows how far it is and then when it ended. The music goes on playing; a large archive takes hours.

- *Check of music: … repaired* in [Alerts](settings.md#alerts): the files are whole again. If it happens again, look at the [details](#details-of-a-disk) of the disks.
- *Check of music: … errors*: some files could not be repaired. Copy them again from your second copy, and check the disks.

## Details of a disk

Click a disk, here or in **Status**.

![Details of a failing disk, with the failed self-test and the reallocated sectors](../assets/screenshots/luxos-archives-disk-fault.png)

| Row | What to look at |
|---|---|
| **Health** | **Failing**: the disk declares a fault or its last self-test failed. Replace it. **Too hot**: over the limit of the disk; give it more air. **Asleep**: at rest. **Unknown**: the disk does not say, as many USB disks do |
| **Wear** | For an SSD, how much of its life is used |
| **Reallocated sectors** | For a hard disk, the damaged spots it has replaced. A number that grows announces a failure |
| **Last self-test** | **passed** or **failed**, and at how many hours of work |

## Replace a disk

When a disk fails, within a minute the archive reads **Not protected** and [Alerts](settings.md#alerts) shows *Archive music is not protected*. The music goes on playing. Replace the disk soon: with **Single parity**, or a **Mirror** of two, a second failure loses the archive.

[![An archive not protected, with a disk removed and Replace next to it](../assets/screenshots/luxos-archives-degraded.png)](../assets/screenshots/luxos-archives-degraded.png)

You need a disk as large as the failed one or larger, **with nothing on it you want to keep**.

1. On the page of the archive note the serial number of the failed disk, under its name. It is also on the label of the disk, and tells it from the others of the same model.
2. Shut down the PC and unplug it.
3. Take out the disk with that serial number and fit the new one.
4. Start the PC and open the page of the archive again.
5. Choose **Replace** next to the failed disk.
6. In **New disk** pick the new one by its serial number. **Disk to erase** shows its model, size and serial number: check them.
7. Choose **Erase and replace**.

![Replace a disk, with the failed one and the new one](../assets/screenshots/luxos-archives-replace.png)

The archive reads **Restoring protection**, with the percentage and the time left. It takes from minutes to many hours, depending on how much music there is. The music stays playable; until the end the archive is not protected, so leave the PC on.

[![Restoring protection, with the percentage and the time left](../assets/screenshots/luxos-archives-rebuild.png)](../assets/screenshots/luxos-archives-rebuild.png)

It is over when the archive reads **Protected** and the alert is gone. **Last check** keeps the date of the check before the replacement: choose **Check now** to do one at once.

What can go wrong:

- **No free disk as large as this one**: the new disk is smaller, even by a little, or the PC does not see it. Check its cables.
- **The disk is Failing and still works**: **Replace** is not there while the disk is **Online**. Read its serial number under its name, then start from step 2: once the disk is out, **Replace** appears.
- **After step 4 a different disk is missing**: the wrong one was taken out. Shut down, put it back and take out the right one.

## Add a disk

**Add disk** gives an archive one more disk, one at a time. It is there while the archive is **Protected**; an archive of a **Single disk** does not have it.

- **Single parity and Double parity**: the space grows. The number of disks that can fail stays the same.
- **Mirror**: the new disk is one more copy. One more disk can fail, and the space stays the same.

The disk must be as large as the largest of the archive, or larger, and **is erased**. It stays part of the archive for good.

1. Shut down the PC, connect the disk and start the PC.
2. Open the page of the archive and choose **Add disk**.
3. In **New disk** pick the new one by its serial number. **Disk to erase** shows its model, size and serial number: check them.
4. Choose **Erase and add**.

![Add a disk to the archive](../assets/screenshots/luxos-archives-add-disk.png)

With a parity mode the archive reads **Adding a disk**, with the percentage and the time left. The music stays playable and the archive protected. If a disk fails meanwhile, the work pauses until the archive is healthy again. At the end a check starts by itself. A **Mirror** reads **Restoring protection** while the new copy is written: the copies it already had go on protecting the music.

The space then shown is less than that of an archive created with all the disks: in our example 10.6 TB with four 4 TB disks, against 12 TB. The music already there [keeps its old proportion of parity](https://openzfs.github.io/openzfs-docs/man/v2.3/8/zpool-attach.8.html), and ZFS goes on estimating the free space with it: new music takes less space than the estimate expects.

## Archive unavailable

**Unavailable** means that more disks are missing than the mode allows.

1. Shut down the PC.
2. Check the power and data cables of every disk of the archive, and the controller they share.
3. Start the PC.

If the disks come back, the archive comes back with its music. If they are broken, create a new archive and copy the music from your second copy.
