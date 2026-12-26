# Raspberry Pi

On a Raspberry Pi, Lux OS runs only [LuxPlayer](../luxplayer/install.md): it plays the music that LuxDSP sends from another computer.

You need:

- A Raspberry Pi 3, 4, 5 or Zero 2 W
- A microSD card of at least 4 GB
- A sound card (HAT), a USB DAC, or a device connected to HDMI or to the headphone jack
- LuxDSP running on the same network, or on [another network](services.md#luxdsp-on-another-network)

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

1. Plug the card back into your computer and open the `LUXPLAYER` drive.
2. Make a copy of `network.txt.example` and name it `network.txt`.
3. Open it in a text editor and enter the `ssid` and `password` of your network. See [all settings](installation-stick.md#all-settings).
4. Save the file and eject the card.

If the Raspberry Pi does not connect, correct `network.txt` on the card. When this file changes, it replaces the network set in Admin.

## 3. First setup

1. With the power off, attach the sound card and insert the microSD card.
2. Turn on the Raspberry Pi and open `http://lux.local` on another device.
3. Enter an **Appliance name**, such as `kitchen`, and click **Next**. The address becomes `lux-kitchen.local`.
4. Check the [**Network**](first-setup.md#2-network) and click **Next**.
5. Choose the **Sound card**:

    | Output | Choose |
    |---|---|
    | Sound card (HAT) | The maker, then the **Model** |
    | USB DAC or headphone jack | **None (USB or headphone jack)** |
    | HDMI | **HDMI** |

    ![A sound card detected and already selected](../assets/screenshots/luxos-setup-sound-card.png)

6. Click **Next**, then **Apply**. If you chose a sound card or HDMI, the Raspberry Pi restarts.

Then [activate the player](listen.md#activate-the-player) in LuxDSP.

## Change the sound card

1. Turn off the Raspberry Pi from **Power**, unplug it and replace the card.
2. Turn it on and go to **Settings → Sound card**.
3. Click **Manage**, choose the new card and click **Apply**.
4. Confirm the restart.

![The choice of the sound card](../assets/screenshots/luxos-settings-sound-card.png)

## Update

Update Lux OS, which includes Admin, and LuxPlayer from [**Services**](services.md#update), as on a PC. The file to upload by hand is the one named `luxos-rpi`.
