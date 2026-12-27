# Services

## Install

1. Click **Install** on the card of the service.
2. Click **Install** again to confirm.

[![LMS running, with Install off on Roon Server](../assets/screenshots/luxos-services-media-servers.png)](../assets/screenshots/luxos-services-media-servers.png)

Then set up the service: [LMS](listen.md#lms), [Roon](listen.md#roon), [LuxPlayer](listen.md#activate-the-player), [LuxController](listen.md#luxcontroller).

## Open

Click **Open** on the card of LuxDSP, LuxController or LMS. The button appears when the service is **Running**.

## Change the media server

1. [Uninstall](#uninstall) the current media server.
2. Install the other one.
3. Set up [LMS](listen.md#lms) or [Roon](listen.md#roon).

## Uninstall

1. Click **Uninstall** on the card of the service.
2. To permanently delete its data as well, turn on **Delete data too**. If you leave it off, the data will still be there when you reinstall the service.
3. Click **Uninstall** to confirm.

![Uninstall LMS with Delete data too selected](../assets/screenshots/luxos-services-uninstall-data.png)

| Service | What **Delete data too** deletes |
|---|---|
| **LMS** | Settings, plugins, library, artwork and playlists |
| **Roon Server** | Library, edits, playlists, history, settings, and any Roon backups stored in its data folder |
| **LuxDSP** | Settings, profiles, FIR impulses, players, password and two-step verification |
| **LuxController** | The LuxDSP chosen in its settings |

## Restart

1. Click **Restart** on the card of the service.
2. Click **Restart** again to confirm. The music stops when you restart LuxDSP, LuxPlayer, LMS or Roon Server.

If the service is stopped, **Restart** starts it.

## LuxDSP on another network

LuxPlayer finds LuxDSP by itself when both are on the same network. If LuxDSP is on another network or VLAN:

1. Click **Manage** on the **LuxPlayer** card and choose **Address**.
2. Enter the **Address** of LuxDSP. Change the **Port** only if you changed it in LuxDSP.
3. Click **Apply**.

![The address of LuxDSP for LuxPlayer](../assets/screenshots/luxos-services-luxdsp-server.png)

## Update

To look for new versions, click **Check for updates** at the top of the page.

### Services

Click **Update** on the card of the service and confirm. The music stops while LuxDSP, LuxPlayer, LMS or Roon Server is being updated. The **Roon Server** card shows and updates the Docker image. To update Roon itself, use the Roon app.

### Lux OS

An update does not affect your settings, services, archives or music.

![The Lux OS card with version 0.2.0 available](../assets/screenshots/luxos-updates-available.png)

1. Click **Update** on the **Lux OS** card, then click **Update** again to confirm. The music keeps playing.
2. When asked *Restart Lux OS now?*, click **Restart** or **Later**. The new version starts after the restart.

![Restart Lux OS now, with Later and Restart](../assets/screenshots/luxos-updates-restart.png)

### Lux OS from a file

Use this method if the appliance has no internet connection.

1. On your computer, download `luxos-<version>.raucb`, or `luxos-rpi-<version>.raucb` for a Raspberry Pi, from the [latest release of Lux OS](https://github.com/LuxHPA/luxos/releases/latest).
2. Click **Upload update** on the **Lux OS** card, then **Choose file**. Keep the page open during the upload.
3. Click **Update**, then **Restart** or **Later**.

![The uploaded file checked and ready, with its version and the installed one](../assets/screenshots/luxos-updates-upload-ready.png)

| Message | What to do |
|---|---|
| **Not a valid bundle**, **For another system**, **Larger than 4.3 GB** | Download the `.raucb` file for your PC or Raspberry Pi again |
| **Not enough space** | Free up space on the system disk: you need the size of the file plus 1.1 GB |
| **Upload interrupted**, **Upload not started** | Reload the page and upload the file again |

### If the new version of Lux OS does not start

Leave the appliance on. The previous version starts again with all your data: on a PC after three failed attempts, which can take up to an hour, and on a Raspberry Pi after one, which can take about 15 minutes. On the **Lux OS** card, **Slots** then shows **B not bootable** or **A not bootable**.
