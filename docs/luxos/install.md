# Install on a PC

!!! warning
    The installation erases the entire disk you choose.

You need the [installation stick](installation-stick.md), an Ethernet connection or a [network file](installation-stick.md#network-file) for Wi-Fi, and a computer or phone on the same network.

## Turn off Secure Boot

1. Turn on the PC and repeatedly press the key that opens the BIOS settings, usually **F2** or **Delete**.
2. Turn off **Secure Boot** in the **Security**, **Boot** or **Authentication** tab.
3. Save and exit.

## Boot from the stick

1. With the PC turned off, plug in the stick and the Ethernet cable.
2. Turn on the PC and repeatedly press the key that opens the boot menu, usually **F12**, **F11** or **F8**.
3. Select the stick. If it appears twice, select the *UEFI* entry.
4. On another device, open `http://lux.local` or the address shown on the PC screen.

![The screen of the stick with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

| Problem | What to do |
|---|---|
| The PC starts its old system | Move the USB stick to the top of the boot order in the BIOS settings |
| The stick is not listed or does not start | Make sure Secure Boot is off, try another USB port, then [write the ISO to the stick again](installation-stick.md#2-write-the-iso-to-the-stick) |
| **Network not connected** on Wi-Fi | Check the name and password in the [network file](installation-stick.md#network-file) |
| `lux.local` does not open | Use the IP address shown on the PC screen, from a device on the same network |

## Choose the disk

![The installation page with the disks of the PC](../assets/screenshots/luxos-install-disks.png)

1. Check the model, size and serial number, then click **Install** next to the disk you want to use.
2. Click **Erase and install**.

![The confirmation before erasing the disk](../assets/screenshots/luxos-install-confirm.png)

If a disk is missing, check its cables, set its controller to AHCI in the BIOS settings, then click **Read the disks again**.

## Installation

![The installation in progress](../assets/screenshots/luxos-install-progress.png)

If a step fails, the reason appears below it:

![An installation stopped by a mistake in network.txt](../assets/screenshots/luxos-install-failed.png)

| Failed step | What to do |
|---|---|
| **Preparation** | Correct `network.txt` and boot from the stick again |
| **System**, **System verification** | [Download the ISO again](installation-stick.md#1-download) and write it to the stick |
| Any other step | Click **Back to the disks** and try again, or use another disk |

## Restart

![The end of the installation](../assets/screenshots/luxos-install-done.png)

1. Unplug the stick.
2. Click **Restart**. The [first setup](first-setup.md) opens in about a minute. If it does not, open the address shown on the PC screen.

![The PC screen after the installation](../assets/screenshots/luxos-console-screen-new.png)
