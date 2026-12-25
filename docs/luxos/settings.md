# Settings

## Network

[![A connected Ethernet card and two Wi-Fi cards, one in use](../assets/screenshots/luxos-settings-network.png)](../assets/screenshots/luxos-settings-network.png)

To change the Wi-Fi network or the IP address, go to **Settings → Network**, click **Manage** on the card and fill in the same fields as in the [first setup](first-setup.md#set-a-fixed-ip-address). If the new network does not work, Lux OS goes back to the previous one within a minute.

### Choose the Wi-Fi card

Lux OS uses one Wi-Fi card at a time.

![Use another Wi-Fi card with the same network](../assets/screenshots/luxos-settings-network-wifi.png)

1. Click **Use** on the card you want.
2. Click **Apply** to keep the same network, or choose another one and enter its **Password**.

If you unplug this card, Lux OS connects to the same network with another Wi-Fi card.

To use only Ethernet, click **Turn off Wi-Fi**.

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

## Time zone

In **Settings → Time zone**, click **Manage**, choose your time zone and click **Apply**.

## CPU temperature

If the temperature in **Status** is missing or wrong, go to **Settings → CPU temperature**, click **Manage**, choose another sensor and click **Apply**.
