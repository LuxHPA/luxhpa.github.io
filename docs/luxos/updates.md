# Updates of Lux OS

Settings, services, archives and music stay. The new version goes in the free slot of the system disk, A or B, and starts at the next restart.

![The Lux OS card with version 0.2.0 available](../assets/screenshots/luxos-updates-available.png)

## Update online

1. In **Services**, choose **Update** on the **Lux OS** card and confirm with **Update**. The music goes on playing.
2. In *Restart Lux OS now?* choose **Restart** or **Later**.

![Restart Lux OS now, with Later and Restart](../assets/screenshots/luxos-updates-restart.png)

## Upload an update file

For an appliance without internet.

1. On a computer, download `luxos-<version>.raucb` from the [releases of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest).
2. In **Services**, choose **Upload update** on the **Lux OS** card, then **Choose file**. Keep the page open.
3. Choose **Update**, then **Restart** or **Later**.

![The uploaded file checked and ready, with its version and the installed one](../assets/screenshots/luxos-updates-upload-ready.png)

| Message | What to do |
|---|---|
| **Not a valid bundle**, **For another system**, **Larger than 4.3 GB** | Download the `.raucb` file again |
| **Not enough space** | Free the size of the file and 1.1 GB more on the system disk |
| **Upload interrupted**, **Upload not started** | Reload the page and upload it again |

## When the new version does not work

Keep the PC on: after three failed starts, up to about an hour, the previous version comes back with your data. The **Lux OS** card then reads **B not bootable** next to **Slots**.
