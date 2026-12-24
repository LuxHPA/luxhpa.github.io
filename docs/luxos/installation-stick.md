# Installation stick

Lux OS is installed from a USB stick. This page downloads the image, checks it, writes it to the stick and, where needed, adds the settings of the network.

You need a USB stick of 2 GB or more: **writing erases everything on it**. For a virtual machine, download and check the image, then go to [Virtual machine](virtual-machine.md).

## 1. Download

From the [latest release of Lux OS](https://github.com/LuxHPA/luxos-releases/releases/latest) download:

- `luxos-<version>.iso`, the image, about 1 GB;
- `SHA256SUMS`, which holds the checksum of each file.

The `.raucb` file of the same page serves the [updates](updates.md#upload-an-update-file) of an appliance already installed.

## 2. Check the download

A damaged download gives a stick that starts badly or fails halfway. Compute the checksum in the folder of the download, with the name of your file:

=== "Windows"

    In PowerShell:

    ```powershell
    Get-FileHash .\luxos-0.1.0.iso -Algorithm SHA256
    ```

=== "macOS"

    In Terminal:

    ```bash
    shasum -a 256 luxos-0.1.0.iso
    ```

=== "Linux"

    ```bash
    sha256sum luxos-0.1.0.iso
    ```

Open `SHA256SUMS` with a text editor: the line of the `.iso` must hold the same 64 characters. Capital and small letters are equivalent. When they differ, delete the file and download it again.

## 3. Write the stick

The image must be written as it is, block by block. A stick made by copying the files of the image lacks the volume of the network settings.

=== "balenaEtcher"

    [balenaEtcher](https://etcher.balena.io/) runs on Windows, macOS and Linux, and copies the image byte by byte.

    1. Choose the image file `luxos-<version>.iso`.
    2. Choose the stick. Check its size and name.
    3. Press **Flash!** and wait for the end of the writing and of the check.

=== "Rufus (Windows)"

    1. In [Rufus](https://rufus.ie/), choose the stick under **Device** and the image with **SELECT**.
    2. Press **START**.
    3. Rufus recognises an *ISOHybrid* image and asks how to write it. Choose **Write in DD Image mode**: the mode it proposes, **ISO Image mode**, copies only the files.
    4. Confirm that the stick is erased and wait for the end.

=== "dd (macOS, Linux)"

    `dd` writes to the disk you name without asking: check the name twice.

    On macOS, find the stick, unmount it and write. Replace `disk4` with the number of your stick:

    ```bash
    diskutil list external
    diskutil unmountDisk /dev/disk4
    sudo dd if=luxos-0.1.0.iso of=/dev/rdisk4 bs=4m
    diskutil eject /dev/disk4
    ```

    On Linux, name the whole disk, `sdX`, without a partition number. Unmount its partitions first, if the desktop opened them:

    ```bash
    lsblk -o NAME,SIZE,MODEL,TRAN
    sudo dd if=luxos-0.1.0.iso of=/dev/sdX bs=4M status=progress conv=fsync
    ```

After the writing, unplug the stick and plug it in again: a small volume called `LUXOS-NET` appears, with the file `network.txt.example` inside. The stick is ready.

!!! warning "If the computer offers to format the stick"
    Answer **Cancel**. The stick also holds partitions that Windows and macOS cannot read, and formatting them destroys the installation.

**`LUXOS-NET` does not appear.** Write the stick again, checking the mode of Rufus. Windows shows the volumes of a stick with several partitions from Windows 10 version 1703 on.

## Network file

With a network cable and a router that assigns the addresses, as nearly every home router does, the stick needs no settings: go to [Install](install.md).

Write a network file when:

- the PC connects by Wi-Fi;
- the PC must have a fixed address from the start.

To write it, plug the stick into your computer:

1. Open the volume `LUXOS-NET`.
2. Copy `network.txt.example` as `network.txt`, in the same volume.
3. Open `network.txt` with a text editor (Notepad on Windows, TextEdit on macOS) and write your values, as in the examples below. Lines that start with `#` are comments: remove the `#` from the lines you use.
4. Save as plain text and eject the stick.

The name must be exactly `network.txt`. Windows hides the extension of the files: with **File name extensions** on, in the **View** menu of File Explorer, a `network.txt.txt` shows itself.

The installation copies these settings to the installed system. The cable always works, also with a Wi-Fi network in the file.

### Examples

Wi-Fi with a password, WPA2 or WPA3:

```ini
[wifi]
ssid = Home
password = the password of the network
```

A network that accepts WPA3 alone:

```ini
[wifi]
ssid = Home
password = the password of the network
security = wpa3
```

A hidden network, which does not announce its name:

```ini
[wifi]
ssid = Attic
password = the password of the network
hidden = yes
```

An open network, without a password:

```ini
[wifi]
ssid = Guests
```

Wi-Fi with a fixed address:

```ini
[wifi]
ssid = Home
password = the password of the network
address = 192.168.1.50/24
gateway = 192.168.1.1
dns = 192.168.1.1
```

Cable with a fixed address and two DNS servers:

```ini
[ethernet]
address = 192.168.1.50/24
gateway = 192.168.1.1
dns = 192.168.1.1, 9.9.9.9
```

Choose a fixed address outside the range that the router assigns by itself, so that no other device receives it.

### Every key

| Section | Key | Value | Without the key |
|---|---|---|---|
| `[wifi]` | `ssid` | Name of the network, up to 32 bytes, with its capital and small letters | Required |
| `[wifi]` | `password` | 8 to 63 characters: letters without accents, digits and symbols | Open network |
| `[wifi]` | `security` | `auto` for WPA2, WPA3 and mixed networks, `wpa3` for WPA3 alone, `open` for no password | `auto` with a password, `open` without |
| `[wifi]` | `hidden` | `yes` or `no` | `no` |
| both | `address` | `dhcp`, or the address with its prefix, as `192.168.1.50/24` | `dhcp` |
| both | `gateway` | Address of the router, with a fixed `address` | None |
| both | `dns` | DNS servers separated by a comma, with a fixed `address` | None |

The prefix `/24` corresponds to the subnet mask 255.255.255.0, the usual one at home. Write a value between quotes when it starts or ends with a space. With a fixed address always write `gateway` and `dns`: the first setup downloads the services from the internet.

Networks that ask for a user name, such as those of offices and universities, and networks with a sign-in page are outside what the file can describe: use a cable.

### When the file has a mistake

The stick uses the cable with an automatic address and writes the line and the reason on the screen, for example:

![The screen of the stick with an error in the second line of network.txt](../assets/screenshots/luxos-stick-network-error.png)

The installation page shows the same message and stops before touching the disk. Correct the file on your computer and start again from the stick.

| Message | Remedy |
|---|---|
| `"192.168.1.60" is neither dhcp nor an address with its prefix, as 192.168.1.50/24` | Add the prefix: `192.168.1.60/24` |
| `gateway needs a static address` | Write `address` too, or remove `gateway`; the same goes for `dns` |
| `[wifi] needs the ssid of the network` | Write `ssid`, or remove the section `[wifi]` |
| `the password must have 8 to 63 printable ASCII characters` | Check the password; one with accented letters cannot be used here |
| `security auto needs the password of the network` | Write `password`, or `security = open` |
| `an open network takes no password` | Remove `password`, or `security = open` |
| `unknown key "x" in [wifi]; the keys are …` | Correct the name of the key |
| `key outside a section; start with [wifi] or [ethernet]` | Remove the `#` before `[wifi]` or `[ethernet]` |
| `expected key = value` | Put `=` between the key and its value, or `#` at the start of a comment |

A wrong Wi-Fi password or network name is discovered only when the PC tries to connect: the screen then stays on **Network not connected**.

Next: [Install](install.md).
