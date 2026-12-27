# Settings

## Network

[![An Ethernet card and two Wi-Fi cards, all connected](../assets/screenshots/luxos-settings-network.png)](../assets/screenshots/luxos-settings-network.png)

To change the Wi-Fi network or the IP address, go to **Settings → Network**, click **Manage** on the card and fill in the same fields as in the [first setup](first-setup.md#set-a-fixed-ip-address). If the new network does not work, Lux OS goes back to the previous one within a minute.

### Add a Wi-Fi card

![The Wi-Fi network of a new card](../assets/screenshots/luxos-settings-network-wifi.png)

1. Click **Use** on the card.
2. Click **Apply** to join the same network as the other card, or choose another network and enter its **Password**.

All the cards stay connected at the same time.

To disconnect a card, click **Turn off Wi-Fi**.

## Alerts

[![Three alerts: a hot disk, a faulty disk and an archive not protected](../assets/screenshots/luxos-settings-alerts.png)](../assets/screenshots/luxos-settings-alerts.png)

| Alert | What to do |
|---|---|
| *Archive … is not protected* | [Replace the disk](archives.md#replace-a-disk) |
| *Archive … is unavailable* | [Archive unavailable](archives.md#archive-unavailable) |
| *Disk … reports a fault* | Look at the [disk details](archives.md#disk-details) and replace the disk soon |
| *Check of …* | See [Check](archives.md#check) |

## SSH

In **Settings → SSH**, click **Turn on**. Then paste your **Public key**, or select **Password** and enter a password of at least 8 characters.

![Turn on SSH with a public key](../assets/screenshots/luxos-settings-ssh.png)

To connect:

```bash
ssh lux@lux-living-room.local
```

The `lux` user can use `sudo`. Every update replaces the system files. Only changes in `/etc` and `/var/lib/lux` are kept.

To change the key or the password, turn SSH off and on again.

To read the logs since the last start, run `sudo journalctl -b`. For a single service, run:

```bash
sudo docker logs --tail 100 lms
```

The services are `luxdsp`, `luxcontroller`, `lms`, `roonserver` and `caddy`.

## Time zone

In **Settings → Time zone**, click **Manage**, choose your time zone and click **Apply**.

## CPU temperature

If the temperature in **Status** is missing or wrong, go to **Settings → CPU temperature**, click **Manage**, choose another sensor and click **Apply**.
