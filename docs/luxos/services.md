# Services

## Install

1. Choose **Install** on the card.
2. Confirm with **Install**.

[![LMS running, with Install off on Roon Server](../assets/screenshots/luxos-services-media-servers.png)](../assets/screenshots/luxos-services-media-servers.png)

Then set it up: [LMS](listen.md#lms), [Roon](listen.md#roon), [LuxPlayer](listen.md#activate-the-player).

## Change the media server

1. [Uninstall](#uninstall) the one in use.
2. Choose **Install** on the other.
3. Set it up as in [LMS](listen.md#lms) or [Roon](listen.md#roon).

## Uninstall

1. Choose **Uninstall** on the card.
2. Turn **Delete data too** on to delete the data below for good. With it off, the service finds them again when you reinstall it.
3. Confirm with **Uninstall**.

![Uninstall LMS with Delete data too selected](../assets/screenshots/luxos-services-uninstall-data.png)

| Service | Deleted with **Delete data too** |
|---|---|
| **LMS** | Settings, plugins, library, artwork and playlists |
| **Roon Server** | Program, library, edits, playlists, history, settings, and the backups kept in its data folder |
| **LuxDSP** | Settings, profiles, FIR impulses, players, password and two-step verification |

## Update

**Check for updates**, at the top of the page, looks for new versions.

### Services

Choose **Update** on the card and confirm. Updating LuxDSP, LuxPlayer or LMS stops the music. Roon Server is updated from the Roon app.

### Lux OS

Settings, services, archives and music stay.

![The Lux OS card with version 0.2.0 available](../assets/screenshots/luxos-updates-available.png)

1. Choose **Update** on the **Lux OS** card and confirm with **Update**. The music goes on playing.
2. In *Restart Lux OS now?* choose **Restart** or **Later**.

![Restart Lux OS now, with Later and Restart](../assets/screenshots/luxos-updates-restart.png)

### Lux OS from a file

For an appliance without internet.

1. On a computer, download `luxos-<version>.raucb` from the [releases of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest).
2. Choose **Upload update** on the **Lux OS** card, then **Choose file**. Keep the page open.
3. Choose **Update**, then **Restart** or **Later**.

![The uploaded file checked and ready, with its version and the installed one](../assets/screenshots/luxos-updates-upload-ready.png)

| Message | What to do |
|---|---|
| **Not a valid bundle**, **For another system**, **Larger than 4.3 GB** | Download the `.raucb` file again |
| **Not enough space** | Free the size of the file and 1.1 GB more on the system disk |
| **Upload interrupted**, **Upload not started** | Reload the page and upload it again |

### When the new version of Lux OS does not work

Keep the PC on: after three failed starts, up to about an hour, the previous version comes back with your data. The **Lux OS** card then reads **B not bootable** next to **Slots**.
