# Raspberry Pi

This guide also applies to a Raspberry Pi, with these differences:

| | On a Raspberry Pi |
|---|---|
| Media server | LMS |
| Music | On the microSD card, on attached disks or on a NAS |
| LuxDSP | On a Raspberry Pi 4, the processor is faster than the GPU |

You need:

- A Raspberry Pi 3, 4, 5 or Zero 2 W
- A microSD card
- For LuxPlayer: a sound card (HAT), a USB DAC, or a device connected to HDMI or to the headphone jack

## 1. Write the card

!!! warning
    Everything on the card will be erased.

1. Download [`luxos-rpi.img.xz`](https://github.com/LuxHPA/luxos/releases/latest/download/luxos-rpi.img.xz).
2. Open [balenaEtcher](https://etcher.balena.io/) and select the file.
3. Select the card.
4. Click **Flash!**.

If your computer asks to format the card, choose **Cancel**.

## 2. Set up Wi-Fi

With an Ethernet cable, go to the next step.

1. Plug the card back into your computer and open the `LUXOS` drive.
2. Make a copy of `network.txt.example` and name it `network.txt`.
3. Open it in a text editor and enter the `ssid` and `password` of your network. See [all settings](installation-stick.md#all-settings).
4. Save the file and eject the card.

If the Raspberry Pi does not connect, correct `network.txt` on the card. When this file changes, it replaces the network set in LuxAdmin.

## 3. Turn it on

1. With the power off, insert the microSD card and, if you have one, attach the sound card.
2. Turn on the Raspberry Pi and continue with the [first setup](first-setup.md).

## If the green LED flashes seven times

A Raspberry Pi 4 needs a bootloader from late 2022 or newer. To update it, use a spare microSD card, which will be erased:

1. Open [Raspberry Pi Imager](https://www.raspberrypi.com/software/) and select your Raspberry Pi.
2. Select **Misc utility images → Bootloader → SD Card Boot**, then the card, and write it.
3. Insert the card and turn on the Raspberry Pi.
4. When the green LED flashes steadily, turn off the Raspberry Pi and put the Lux OS card back.

## Change the sound card

If you installed LuxPlayer after the first setup and the sound card is already attached, start from step 2.

1. Turn off the Raspberry Pi from **Power**, unplug it and replace the card.
2. Turn it on and go to **Settings → Sound card**.
3. Click **Manage**, choose the [output](first-setup.md#7-sound-card) and click **Apply**.
4. Confirm the restart.

![The choice of the sound card](../assets/screenshots/luxos-settings-sound-card.png)
