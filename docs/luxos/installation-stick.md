# Installation stick

You need a USB stick of 2 GB or more. **Writing erases it.** For a [virtual machine](virtual-machine.md) steps 1 and 2 are enough.

## 1. Download

From the [latest release of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest) download `luxos-<version>.iso` and `SHA256SUMS`.

## 2. Check the download

=== "Windows"

    In PowerShell:

    ```powershell
    Get-FileHash .\luxos-0.1.0.iso -Algorithm SHA256
    ```

=== "macOS"

    ```bash
    shasum -a 256 luxos-0.1.0.iso
    ```

=== "Linux"

    ```bash
    sha256sum luxos-0.1.0.iso
    ```

The result must match the line of the `.iso` in `SHA256SUMS`. If it differs, download the file again.

## 3. Write the stick

=== "balenaEtcher"

    1. In [balenaEtcher](https://etcher.balena.io/) choose the `.iso` file.
    2. Choose the stick.
    3. Press **Flash!**.

=== "Rufus (Windows)"

    1. In [Rufus](https://rufus.ie/) choose the stick under **Device** and the image with **SELECT**.
    2. Press **START**.
    3. Choose **Write in DD Image mode**.

=== "dd (macOS, Linux)"

    Check the name of the disk twice: `dd` erases it at once.

    On macOS, with the number of your stick in place of `disk4`:

    ```bash
    diskutil list external
    diskutil unmountDisk /dev/disk4
    sudo dd if=luxos-0.1.0.iso of=/dev/rdisk4 bs=4m
    diskutil eject /dev/disk4
    ```

    On Linux, with your stick in place of `sdX`:

    ```bash
    lsblk -o NAME,SIZE,MODEL,TRAN
    sudo dd if=luxos-0.1.0.iso of=/dev/sdX bs=4M status=progress conv=fsync
    ```

Plug the stick in again: the volume `LUXOS-NET` appears. If the computer offers to format the stick, answer **Cancel**.

## Network file

For a PC on Wi-Fi, or with a fixed address from the start. With Ethernet and DHCP go to [Install](install.md).

1. Open the volume `LUXOS-NET` on your computer.
2. Copy `network.txt.example` as `network.txt`.
3. Write your values with a text editor, removing the `#` from the lines you use.
4. Save and eject the stick.

On Windows turn on **File name extensions** in the **View** menu of File Explorer, to avoid a `network.txt.txt`.

### Examples

Wi-Fi:

```ini
[wifi]
ssid = Home
password = the password of the network
```

Hidden network, WPA3 only:

```ini
[wifi]
ssid = Attic
password = the password of the network
security = wpa3
hidden = yes
```

Ethernet with a fixed address:

```ini
[ethernet]
address = 192.168.1.50/24
gateway = 192.168.1.1
dns = 192.168.1.1, 9.9.9.9
```

### Every key

| Section | Key | Value | Default |
|---|---|---|---|
| `[wifi]` | `ssid` | Name of the network | Required |
| `[wifi]` | `password` | 8 to 63 characters, without accents | Open network |
| `[wifi]` | `security` | `auto` (WPA2 and WPA3), `wpa3`, `open` | `auto` with a password, `open` without |
| `[wifi]` | `hidden` | `yes` or `no` | `no` |
| both | `address` | `dhcp`, or an address with its prefix, as `192.168.1.50/24` | `dhcp` |
| both | `gateway` | Address of the router, with a fixed `address` | |
| both | `dns` | DNS servers separated by a comma, with a fixed `address` | |

Networks with a user name or a sign-in page need Ethernet.

### When the file has a mistake

The screen of the PC and the installation page show the line and the reason. Correct the file and start again from the stick.

![The screen of the stick with an error in the second line of network.txt](../assets/screenshots/luxos-stick-network-error.png)
