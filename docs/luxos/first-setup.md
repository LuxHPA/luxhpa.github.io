# First setup

It opens after the [installation](install.md), at `http://lux.local` or at the address on the screen of the PC. The PC needs the internet to download the services.

## 1. Name

![The Name step](../assets/screenshots/luxos-setup-name.png)

Write **Appliance name**, such as `living-room`, and press **Next**. It gives the address, `lux-living-room.local`, and stays until the next installation.

## 2. Network

![The Network step](../assets/screenshots/luxos-setup-network.png)

Press **Next** to keep the connection in use. [Remote access](remote-access.md) needs a fixed address, set here or reserved in the router.

### Set a fixed address

![A static address in the Network step](../assets/screenshots/luxos-setup-network-static.png)

1. Under **Change** choose the **Interface** and **Static**.
2. Write **Address**, outside the DHCP range of the router, **Prefix length**, usually 24, **Gateway** and **DNS**, usually the address of the router.
3. Press **Apply** and open the link next to **New address**.

### Connect by Wi-Fi

![The Wi-Fi networks found](../assets/screenshots/luxos-setup-network-wifi-list.png)

1. Under **Interface** choose the Wi-Fi card.
2. Press the search icon and choose your network, or choose **Hidden network** and write its name.
3. Write the **Password** and press **Apply**.
4. Open the **New address**.

![A hidden Wi-Fi network](../assets/screenshots/luxos-setup-network-wifi-hidden.png)

| Problem | What to do |
|---|---|
| **Network not changed** | Check password, address and gateway, then **Apply** again |
| The Wi-Fi card is missing | See the [supported cards](requirements.md#network) |
| No address opens | [Reset Ethernet to DHCP](console.md#recovery-menu) from the screen of the PC |

## 3. Configuration

![The Configuration step](../assets/screenshots/luxos-setup-configuration.png)

Choose **New configuration**, or **Restore from backup** to bring back an appliance: see [Restore](backup.md#restore).

## 4. Layout

![The Layout step](../assets/screenshots/luxos-setup-layout.png)

See [Which layout to choose](overview.md#which-layout-to-choose).

## 5. Music

| Your music | Choose |
|---|---|
| Is already on disks connected to the PC | **Local disks**, **Disks as they are** |
| Goes on empty disks | **Local disks**, **New archive** |
| Goes on the system disk | **Local disks**, **Disks as they are**, **Music folder of the system disk** |
| Is on a NAS or on another computer | **Network share** |

### Disks as they are

![Two disks with music, used as they are](../assets/screenshots/luxos-setup-music-disks.png)

Tick the volumes that hold music: their content stays.

### New archive

![Three disks joined in a new archive with single parity](../assets/screenshots/luxos-setup-music-archive.png)

!!! warning
    The disks of a new archive are erased, after a confirmation at the end of the setup.

1. Tick the disks.
2. Write the **Archive name**.
3. Choose the **Mode**: see [Modes](archives.md#modes).

### Share the music on the home network

With **Local disks** you can turn on the [home share](music.md#home-share), to copy music from your computer. Choose a **User** and a **Password**.

### Network share

![A network share reached](../assets/screenshots/luxos-setup-music-share.png)

1. Choose **SMB** or **NFS**.
2. Fill in **Server**, with **Share**, **User** and **Password** for SMB, or **Exported path** for NFS.
3. Press **Test**, then **Next**.

If it fails, see [Network share](music.md#network-share).

## 6. Media server

![The Media server step](../assets/screenshots/luxos-setup-media-server.png)

Choose **LMS**, or **Roon Server** if you have a Roon subscription. You can [change it later](services.md#change-the-media-server).

## 7. Graphics card

![The Graphics card step](../assets/screenshots/luxos-setup-graphics.png)

Choose the card or **Processor**. **Check** tries the card. LuxDSP uses it according to [Processing on](../luxdsp/settings.md#processing-on).

## 8. Summary

![The Summary step](../assets/screenshots/luxos-setup-summary.png)

1. Press **Install**.
2. With a new archive, check the disks and press **Erase and install**.

![The confirmation before erasing the disks of the archive](../assets/screenshots/luxos-setup-erase.png)

If a task fails, the reason is under it: solve it, usually the internet connection, and press **Try again**.

![The setup completed](../assets/screenshots/luxos-setup-done.png)

Press **Open Lux OS**, then go to [First listening](listen.md).
