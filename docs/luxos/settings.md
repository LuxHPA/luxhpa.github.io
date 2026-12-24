# Settings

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

In **Settings → SSH** choose **Turn on**, then paste your **Public key**, or open **Password** and type one of at least 8 characters.

![Turn on SSH with a public key](../assets/screenshots/luxos-settings-ssh.png)

Connect with:

```bash
ssh lux@lux-living-room.local
```

The user `lux` can use `sudo`. The files of the system are replaced at each update, except `/etc` and `/var/lib/lux`.

To change the key or the password, choose **Turn off**, then **Turn on**.

## Time zone

In **Settings → Time zone** choose **Manage**, pick the zone and choose **Apply**.
