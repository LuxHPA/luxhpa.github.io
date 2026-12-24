# Installation stick

You need a USB stick of at least 2 GB. **Everything on it will be erased.** For a [virtual machine](virtual-machine.md), you only need step 1.

## 1. Download

Download `luxos-<version>.iso` from the [latest release of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest).

## 2. Write the ISO to the stick

1. Open [balenaEtcher](https://etcher.balena.io/) and select the `.iso` file.
2. Select the stick.
3. Click **Flash!**.

If your computer asks to format the stick, choose **Cancel**.

## Network file

You need this file only if the PC uses Wi-Fi or a fixed IP address. Otherwise, go to [Install on a PC](install.md).

1. Plug the stick back into your computer and open the `LUXOS-NET` drive.
2. Make a copy of `network.txt.example` and name it `network.txt`.
3. Open it in a text editor, enter your values and remove the `#` from the lines you use.
4. Save the file and eject the stick.

On Windows, first turn on **File name extensions** in the **View** menu of File Explorer. Otherwise the file may be saved as `network.txt.txt`.

### Examples

Wi-Fi:

```ini
[wifi]
ssid = Home
password = your Wi-Fi password
```

Hidden network with WPA3 only:

```ini
[wifi]
ssid = Attic
password = your Wi-Fi password
security = wpa3
hidden = yes
```

Ethernet with a fixed IP address:

```ini
[ethernet]
address = 192.168.1.50/24
gateway = 192.168.1.1
dns = 192.168.1.1, 9.9.9.9
```

### All settings

| Section | Setting | Value | Default |
|---|---|---|---|
| `[wifi]` | `ssid` | Network name | Required |
| `[wifi]` | `password` | 8 to 63 characters, no accented letters | None (open network) |
| `[wifi]` | `security` | `auto` (WPA2 and WPA3), `wpa3`, `open` | `auto` with a password, `open` without one |
| `[wifi]` | `hidden` | `yes` or `no` | `no` |
| Both | `address` | `dhcp`, or an IP address with its prefix, such as `192.168.1.50/24` | `dhcp` |
| Both | `gateway` | The router's IP address (fixed `address` only) | |
| Both | `dns` | DNS servers, separated by commas (fixed `address` only) | |

Wi-Fi networks that require a user name or a sign-in page are not supported. Use Ethernet instead.

### If the file contains an error

The PC screen and the installation page show which line is wrong and why. Correct the file and boot from the stick again.

![The screen of the stick with an error in the second line of network.txt](../assets/screenshots/luxos-stick-network-error.png)
