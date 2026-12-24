# Updates of Lux OS

A new version of Lux OS is installed from Admin, next to the one in use, and starts at the next restart. If it does not work, the PC goes back to the previous version by itself. The updates of the services are in [Services](services.md#update).

## What an update keeps

Everything you set and stored stays: name, network, time zone, settings, services with their data, archives and music. Changes made by hand to the files of the system, over SSH, are lost, except those in `/etc` and in the data folder `/var/lib/lux`.

## The two slots

The system disk has two slots, A and B, each with a whole system. One is in use, the update goes to the other. The **Lux OS** card shows them next to **Slots**:

- **A in use**: the system running now.
- **B ready**: the slot holds a working system, the new version or the previous one.
- **B not bootable**: the slot is empty, as after a new installation, or its system did not work.
- **B not verified**: the state of the slot could not be read.

After each update the two change places.

![The Lux OS card with version 0.2.0 available](../assets/screenshots/luxos-updates-available.png)

## Update online

1. Open **Services**. When there is a new version, the **Lux OS** card shows it next to **Available**.
2. Choose **Update**, and confirm with **Update**.
3. Wait for **Downloading**, **Verifying** and **Installing**. The music goes on playing.
4. In *Restart Lux OS now?* choose **Restart**, or **Later** to go on listening.

![Restart Lux OS now, with Later and Restart](../assets/screenshots/luxos-updates-restart.png)

With **Later**, the card shows **Restart** until you use it. Any restart of the PC starts the new version.

A restart takes a few minutes and stops the music. Admin reads **Reconnecting** and comes back by itself. The update worked when **Version** on the card shows the new one.

Lux OS checks the file twice: its checksum after the download, and its signature before it writes the slot. Only a file signed by Lux is installed. If something fails, *Lux OS not updated* appears with the reason, and the system in use stays as it was: choose **Update** again.

## Upload an update file

For an appliance without internet, or for a version of your choice.

1. On a computer, download `luxos-<version>.raucb` from [the releases of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest). The `.iso` file is for [new installations](installation-stick.md).
2. In **Services**, choose **Upload update** on the **Lux OS** card.
3. Choose **Choose file** and pick the `.raucb` file. Keep the page open during **Uploading** and **Verifying**: closing it cancels the upload.
4. Check **Version** and **Installed**, then choose **Update**.
5. When **Installing** ends, choose **Restart** or **Later**, as for an online update.

![The uploaded file checked and ready, with its version and the installed one](../assets/screenshots/luxos-updates-upload-ready.png)

**Older than the installed one** and **Already installed** are notes: the file can be installed all the same.

| Message | What to do |
|---|---|
| **Not a valid bundle** | The file is damaged, is of another kind or is not signed by Lux. Download the `.raucb` again |
| **For another system** | The file is for another product. Download it from the address above |
| **Not enough space** | The system disk needs the size of the file and 1.1 GB more. [Uninstall](services.md#uninstall) a service you do not use, with its data |
| **Larger than 4.3 GB** | The file is not an update of Lux OS |
| **Upload interrupted** | The connection with the computer dropped. Upload it again |
| **Upload not started** | Reload the page and try again |

## When the new version does not work

The new version is on trial at its first start: it is confirmed when the services and Admin answer. If this does not happen within 15 minutes, the PC restarts. After three attempts it starts the previous version, with your data and settings.

Seen from outside: the PC restarts a few times, for up to about an hour, then Admin opens again. **Version** on the **Lux OS** card shows the old version and **Slots** reads **A in use · B not bootable**. The alert *Lux OS updated to …* refers to the installation and stays: the card is what tells the version in use.

Leave the PC on until it ends. You can then try the update again, or wait for the next version.
