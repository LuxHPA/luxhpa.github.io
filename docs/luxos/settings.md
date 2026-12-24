# Settings

[Remote access](remote-access.md) has its own page.

## Alerts

[![Three alerts: a hot disk, a faulty disk and an archive not protected](../assets/screenshots/luxos-settings-alerts.png)](../assets/screenshots/luxos-settings-alerts.png)

| Alert | What to do |
|---|---|
| *Archive … is not protected* | [Replace the disk](archives.md#replace-a-disk) |
| *Archive … is unavailable* | [Archive unavailable](archives.md#archive-unavailable) |
| *Disk … reports a fault* | Replace it soon: see its [details](archives.md#details-of-a-disk) |
| *Disk … at … °C* | Check the fans and the air around the PC |
| *Check of …* | See [Check](archives.md#check) |
| *… not updated to …* | Try the [update](services.md#update) again |
| *Backup to … failed* | Solve the reason shown and choose [Back up now](backup.md#make-a-backup) |

## SSH

=== "Public key"

    1. Copy the public key of your computer:

        === "Windows"

            ```powershell
            type $env:USERPROFILE\.ssh\id_ed25519.pub
            ```

        === "macOS and Linux"

            ```bash
            cat ~/.ssh/id_ed25519.pub
            ```

        If the file is missing, create it with `ssh-keygen -t ed25519`.

    2. In **Settings → SSH** choose **Turn on**.
    3. Paste the line in **Public key** and choose **Turn on**.

=== "Password"

    1. In **Settings → SSH** choose **Turn on**.
    2. Open **Password**, type one of at least 8 characters and choose **Turn on**.

![Turn on SSH with a public key](../assets/screenshots/luxos-settings-ssh.png)

Connect with:

```bash
ssh lux@lux-living-room.local
```

The user `lux` can use `sudo`. The files of the system are replaced at each update, except `/etc` and `/var/lib/lux`.

To change the key or the password, choose **Turn off**, then **Turn on**.

## Time zone

It sets the times of backups and checks. In **Settings → Time zone** choose **Manage**, pick the zone and choose **Apply**.
