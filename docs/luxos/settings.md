# Settings

**Settings** holds [remote access](remote-access.md), which has its own page, the alerts, SSH and the time zone. The theme is in the side bar.

## Alerts

**Settings → Alerts** lists what happened and what needs you. The alerts are in Admin only: look at them now and then, or at [Status](status.md).

[![Three alerts: a hot disk, a faulty disk and an archive not protected](../assets/screenshots/luxos-settings-alerts.png)](../assets/screenshots/luxos-settings-alerts.png)

These stay until the cause is solved, then go by themselves:

| Alert | What to do |
|---|---|
| *Archive … is not protected* | [Replace the disk](archives.md#replace-a-disk) |
| *Archive … is unavailable* | [Archive unavailable](archives.md#archive-unavailable) |
| *Disk … reports a fault* | The disk is about to fail. Look at its [details](archives.md#details-of-a-disk) and replace it |
| *Disk … at … °C* | It is too hot. Check the fans and the air around the PC |
| *Check of …: … errors* | Some files could not be repaired: see [Check](archives.md#check) |
| *Check of …: … repaired* | The files are whole again. If it comes back, look at the disks: see [Check](archives.md#check) |

These tell an outcome and stay until you choose **Dismiss**, the cross on their right:

| Alert | What to do |
|---|---|
| *… updated to …* | Nothing |
| *… not updated to …*, with the reason | The previous version goes on working. Try the [update](services.md#update) again |
| *Backup to … completed* | Nothing |
| *Backup to … failed*, with the reason | Solve it and choose [Back up now](backup.md#make-a-backup) |

## SSH

SSH opens a command line on the appliance from another computer of the home network. It is for assistance and diagnosis: daily use does not need it. It is off until you turn it on, and the user is always `lux`.

A key is safer than a password.

=== "Public key"

    1. Show the public key of your computer:

        === "Windows"

            In PowerShell:

            ```powershell
            type $env:USERPROFILE\.ssh\id_ed25519.pub
            ```

        === "macOS and Linux"

            In the terminal:

            ```bash
            cat ~/.ssh/id_ed25519.pub
            ```

        If the file does not exist, create the key with `ssh-keygen -t ed25519`, then show it again.

    2. Copy the whole line. It starts with `ssh-ed25519`.
    3. In Admin, open **Settings → SSH** and choose **Turn on**.
    4. In **Public key** paste the line, and choose **Turn on**.

=== "Password"

    1. In Admin, open **Settings → SSH** and choose **Turn on**.
    2. Open **Password** and type one of at least 8 characters.
    3. Choose **Turn on**.

![Turn on SSH with a public key](../assets/screenshots/luxos-settings-ssh.png)

*SSH access on* appears, and the card reads **On with key** or **On with password**. From the computer, on Windows, macOS or Linux:

```bash
ssh lux@lux-living-room.local
```

The first time, answer `yes` to the question about the identity of the appliance.

If *SSH access not turned on* appears, the reason follows: a password that is too short, or a text that is not a public key. Paste the content of the file ending in `.pub`.

SSH stays on after a restart. **Turn off** closes the open sessions and deletes the key and the password. To change them, choose **Turn off** and then **Turn on** with the new ones.

With Admin out of reach, SSH turns on from the [screen of the PC](console.md#enable-ssh).

!!! warning "What not to change"
    The user `lux` can become administrator with `sudo`. The files of the system cannot be changed, and an update replaces them: see [What an update keeps](updates.md#what-an-update-keeps).

## Time zone

The time zone decides when backups and checks start, and the times shown. The first setup takes it from your browser.

1. Open **Settings → Time zone** and choose **Manage**.
2. Pick the zone, such as **Europe/London**, and choose **Apply**.

*Time zone changed* appears, and **Time** shows the local time.

## Theme

The button at the bottom of the side bar changes the theme of Admin: **System**, which follows your device, **Light** or **Dark**.
