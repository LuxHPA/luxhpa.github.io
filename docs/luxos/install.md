# Install on a PC

!!! warning
    The installation erases the whole disk you choose.

You need the [stick](installation-stick.md), Ethernet or a [network file](installation-stick.md#network-file) with the Wi-Fi, and a computer or phone on the same network.

## Prepare the firmware

1. Switch the PC on and press the key of the firmware repeatedly: usually **F2** or **Delete**.
2. Turn **Secure Boot** off, in the **Security**, **Boot** or **Authentication** tab.
3. Save and exit.

## Start from the stick

1. With the PC off, plug in the stick and the Ethernet cable.
2. Switch the PC on and press the key of the boot menu repeatedly: usually **F12**, **F11** or **F8**.
3. Choose the stick, the *UEFI* entry if there are two.
4. On another device open `http://lux.local`, or the address on the screen.

![The screen of the stick with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

| Problem | What to do |
|---|---|
| The PC starts its old system | Put the USB stick first in the boot order of the firmware |
| The stick is missing or refused | Check that Secure Boot is off, try another USB port, then [write the stick again](installation-stick.md#3-write-the-stick) |
| **Network not connected** | Check the Ethernet cable, or name and password in the [network file](installation-stick.md#network-file) |
| `lux.local` does not open | Use the address with numbers, from a device on the same network |

## Choose the disk

![The installation page with the disks of the PC](../assets/screenshots/luxos-install-disks.png)

1. Press **Install** on the disk for the system: check model, size and serial number.
2. Press **Erase and install**.

![The confirmation before erasing the disk](../assets/screenshots/luxos-install-confirm.png)

If a disk is missing, check its cables and set its controller to AHCI in the firmware, then press **Read the disks again**.

## The installation

![The installation in progress](../assets/screenshots/luxos-install-progress.png)

If a step fails, the reason is under it:

![An installation stopped by a mistake in network.txt](../assets/screenshots/luxos-install-failed.png)

| Failed step | What to do |
|---|---|
| **Preparation** | Correct `network.txt` and start again from the stick |
| **System**, **System verification** | [Check the download](installation-stick.md#2-check-the-download) and write the stick again |
| Another step | Press **Back to the disks** and install again, or use another disk |

## Restart

![The end of the installation](../assets/screenshots/luxos-install-done.png)

1. Unplug the stick.
2. Press **Restart**. The page opens the [first setup](first-setup.md) in about a minute; otherwise open the address on the screen of the PC.

![The screen of the PC after the installation](../assets/screenshots/luxos-console-screen-new.png)
