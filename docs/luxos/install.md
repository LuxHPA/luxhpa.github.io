# Install

The PC starts from the [installation stick](installation-stick.md), and you install Lux OS from the browser of another device. The screen and the keyboard of the PC serve only to set up its firmware.

!!! warning
    The installation erases the whole disk you choose, with every system and file on it. Copy elsewhere what you want to keep. The other disks stay untouched.

You need the stick, an Ethernet cable or a [network file](installation-stick.md#network-file) with the Wi-Fi, and a computer or phone on the same network.

## Prepare the firmware

1. Switch the PC on and press the key of its firmware (BIOS or UEFI) repeatedly, as soon as the first picture appears. The key is often written on that picture: usually **F2** or **Delete**, on some PCs **F1**, **F10** or **Esc**.
2. Turn **Secure Boot** off. It is usually in the **Security**, **Boot** or **Authentication** tab.
3. Set the PC to switch on again when the power returns, if the firmware offers it: useful for an appliance without a screen.
4. Save and exit.

On a PC with Windows 11 the firmware also opens from **Settings > System > Recovery > Advanced startup > Restart now**, then **Troubleshoot > Advanced options > UEFI Firmware Settings**.

## Start from the stick

1. With the PC off, plug in the stick and the Ethernet cable.
2. Switch the PC on and press the key of the boot menu repeatedly: usually **F12**, **F11**, **F8**, **F9** or **Esc**, depending on the maker. The manual of the PC or of the motherboard has the right one.
3. Choose the stick. When it appears twice, choose the entry with *UEFI*. The stick starts by itself, and in a minute or so the screen shows the addresses of the installation page.
4. On another device of the same network open `http://lux.local`, or the address with numbers.

![The screen of the stick with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

**Without a screen on the PC.** Wait a couple of minutes and open `http://lux.local`. If the browser does not find it, look for a device called `lux` in the list of the router and open its address.

| What you see | What to do |
|---|---|
| The PC starts its old system | Repeat with the key of the boot menu, or put the USB stick first in the boot order of the firmware |
| A message about Secure Boot, or a stick refused as unauthorised | Turn **Secure Boot** off |
| The stick is missing from the boot menu | Try another USB port, then [write the stick again](installation-stick.md#3-write-the-stick) |
| **Network not connected** | Check the Ethernet cable and the router: the addresses appear a few seconds after the connection. With Wi-Fi check name and password in the [network file](installation-stick.md#network-file) |
| `network.txt, line …` | Correct [that line of the file](installation-stick.md#when-the-file-has-a-mistake) and start again |
| `lux.local` does not open | Use the address with numbers, with `http://` in front. Check that the device is on the home network: a guest Wi-Fi or a VPN keeps it apart |

## Choose the disk

**Install Lux OS** shows a card for each disk. The stick is left out.

![The installation page with the disks of the PC](../assets/screenshots/luxos-install-disks.png)

1. Find the disk for the system by its model, **Size** and **Serial number**, which is also printed on the label of the disk. The name under **Device**, such as `/dev/sda`, can change at each start.
2. Press **Install** on its card. The disk serves the system alone: keep the disks for the music for the [first setup](first-setup.md#5-music).
3. **Erase this disk?** repeats the data of the disk. Check them, then press **Erase and install**. **Cancel** goes back with nothing touched.

![The confirmation before erasing the disk](../assets/screenshots/luxos-install-confirm.png)

| What you see | What to do |
|---|---|
| **Smaller than 32 GB** | The disk is too small for Lux OS: choose another |
| **No disks**, or a disk is missing | Check its cables and that the firmware sees it, then press **Read the disks again**. A disk behind a controller in RAID mode can stay hidden: set the controller to AHCI in the firmware |
| **The disks cannot be read** | Press **Read the disks again**; if it stays, start again from the stick |

## The installation

**Installing Lux OS** shows each step and takes a few minutes, most of them in **System**. Leave the stick in and the PC on.

![The installation in progress](../assets/screenshots/luxos-install-progress.png)

When a step fails, **Installation failed** shows the reason under it:

![An installation stopped by a mistake in network.txt](../assets/screenshots/luxos-install-failed.png)

- **Preparation** failed: the disk is still intact. The usual cause is a mistake in `network.txt`: correct it and start again from the stick.
- **Partitions** or a later step failed: the disk has already been erased. Press **Back to the disks** and install again. If it fails at the same step, try another disk; if **System** or **System verification** fails, [check the download](installation-stick.md#2-check-the-download) and write the stick again.
- **Connection to the stick lost**: the page has lost the PC. Check that the PC is on and connected, then open the address again.

## Restart

![The end of the installation](../assets/screenshots/luxos-install-done.png)

1. Unplug the stick.
2. Press **Restart**.
3. Leave the page open: it opens the [first setup](first-setup.md) by itself when the PC is ready, usually in less than a minute.

The screen of the PC now shows the address of Admin:

![The screen of the PC after the installation](../assets/screenshots/luxos-console-screen-new.png)

- **The first setup does not open by itself**: open the address on the screen of the PC, or `http://lux.local`. The router may have given the PC a different address.
- **The PC starts from the stick again**: unplug it and restart.
- **The PC finds no system**: in the firmware put the disk of Lux OS first in the boot order, and check that Secure Boot is off.

The screen and the keyboard can now be removed. What they still offer is in [Screen and recovery](console.md).
