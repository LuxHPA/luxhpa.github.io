# First setup

After the [installation on a PC](install.md), or after you [turn on the Raspberry Pi](raspberry-pi.md#3-turn-it-on), open `http://lux.local` or the address shown on the [screen of the appliance](console.md#the-screen). The appliance must be connected to the internet to download the services.

## 1. Name

![The Name step](../assets/screenshots/luxos-setup-name.png)

Enter an **Appliance name**, such as `living-room`, and click **Next**. The address becomes `lux-living-room.local`. To change the name later, you have to reinstall Lux OS.

## 2. Network

![The Network step](../assets/screenshots/luxos-setup-network.png)

Click **Next** to keep the current connection. [Remote access](remote-access.md) requires a fixed IP address, set here or reserved in your router. You can [change the network later](settings.md#network).

### Set a fixed IP address

![A static address in the Network step](../assets/screenshots/luxos-setup-network-static.png)

1. Under **Change**, choose the **Interface** and select **Static**.
2. Enter the **Address**. It must be outside the DHCP range of your router.
3. Enter the **Prefix length**, usually 24, and the **Gateway** and **DNS**, usually the IP address of your router.
4. Click **Apply**. If a **New address** appears, open its link.

### Connect to Wi-Fi

![The Wi-Fi networks found](../assets/screenshots/luxos-setup-network-wifi-list.png)

1. Under **Interface**, choose the Wi-Fi card.
2. Click the search icon and choose your network, or choose **Hidden network** and enter its name.
3. Enter the **Password** and click **Apply**.
4. If a **New address** appears, open its link.

![A hidden Wi-Fi network](../assets/screenshots/luxos-setup-network-wifi-hidden.png)

| Problem | What to do |
|---|---|
| The Wi-Fi card is not listed | See the [supported cards](requirements.md#network) |
| *Network not changed* | Check the password or the IP address. The previous network is still in use |
| Neither the old nor the new address opens | [Reset Ethernet to DHCP](console.md#recovery-menu) on the appliance |

## 3. Configuration

![The Configuration step](../assets/screenshots/luxos-setup-configuration.png)

Choose **New configuration**, or **Restore from backup** to [restore a previous installation](backup.md#restore).

## 4. Services

![The Services step](../assets/screenshots/luxos-setup-services.png)

Select [the services you want to install](overview.md#which-services-to-install). You can [add or remove them later](services.md).

## 5. Music

This step appears only if you selected LMS or Roon Server.

| Where your music is, or will be | Choose |
|---|---|
| On disks that already contain it | **Local disks**, **Disks as they are** |
| On new or empty disks | **Local disks**, **New archive** (PC only). On a Raspberry Pi, [format them first](music.md#new-storage) |
| On the system disk | **Local disks**, **Disks as they are**, **Music folder of the system disk** |
| On a NAS or another computer | **Network share** |

On a Raspberry Pi, **Local disks** shows the list of [disks as they are](#disks-as-they-are) directly.

### Disks as they are

![Two disks with music, used as they are](../assets/screenshots/luxos-setup-music-disks.png)

Select the disks that contain your music. The files stay on them.

### New archive

![Three disks joined in a new archive with single parity](../assets/screenshots/luxos-setup-music-archive.png)

!!! warning
    The disks you select are erased. You will be asked to confirm at the end of the setup.

1. Select the disks.
2. Enter an **Archive name**.
3. Choose the [**Mode**](archives.md#modes).

### Share the music on the home network

With **Local disks**, you can turn on the [home share](music.md#home-share) to copy music from your computer. Choose a **User** name and a **Password**.

### Network share

![A network share reached](../assets/screenshots/luxos-setup-music-share.png)

1. Choose **SMB** or **NFS**.
2. Enter the **Server**. For SMB, also enter the **Share**, **User** and **Password**. For NFS, enter the **Exported path**.
3. Click **Test**, then **Next**.

If the test fails, see [Network share](music.md#network-share).

## 6. Graphics card

This step appears only if you selected LuxDSP and the PC has a [supported graphics card](requirements.md#graphics-card).

![The Graphics card step](../assets/screenshots/luxos-setup-graphics.png)

Choose a graphics card or **Processor**. Click **Check** to test the card. You can change when LuxDSP uses it in [Processing on](../luxdsp/settings.md#processing-on).

## 7. Sound card

This step appears only on a Raspberry Pi, if you selected LuxPlayer.

| Output | Choose |
|---|---|
| Sound card (HAT) | The maker, then the **Model** |
| USB DAC or headphone jack | **None (USB or headphone jack)** |
| HDMI | **HDMI** |

![A sound card detected and already selected](../assets/screenshots/luxos-setup-sound-card.png)

## 8. Summary

![The Summary step](../assets/screenshots/luxos-setup-summary.png)

1. Click **Install**.
2. If you are creating an archive, check the list of disks and click **Erase and install**.

![The confirmation before erasing the disks of the archive](../assets/screenshots/luxos-setup-erase.png)

If a task fails, the reason appears below it. Click **Try again** to continue from that task.

![The setup completed](../assets/screenshots/luxos-setup-done.png)

Click **Open Lux OS**. If you chose a sound card or HDMI, the Raspberry Pi restarts instead. When it is on again, open its new address, such as `http://lux-living-room.local`.

Then go to [First listening](listen.md).
