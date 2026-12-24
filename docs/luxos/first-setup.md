# First setup

The first setup gives the appliance its name, its network and its music, and installs the services you choose. It opens in the browser after the [installation](install.md), at `http://lux.local` or at the address on the screen of the PC.

The steps are in one page, one under the other: **Next** opens the following one, **Back** returns to the previous one. If you close the page, open the address again and go on from where you were.

!!! note "Internet connection"
    The services are downloaded during the setup, from `ghcr.io` and `docker.io`. The PC must reach the internet, and a slow line takes longer.

## 1. Name

![The Name step](../assets/screenshots/luxos-setup-name.png)

1. Write **Appliance name**: a room or a use, such as `living-room`. The address it produces is shown below, here `lux-living-room.local`.
2. Press **Next**. The name is applied at once.

The name becomes the address, so capital letters become small, accents are removed and the other characters, spaces included, become dashes. With more than one Lux OS at home, give each its own name. Choose it now: Admin has no page to change it later.

**Name not applied**: press **Next** again. From now on the page also opens at the new address.

## 2. Network

![The Network step](../assets/screenshots/luxos-setup-network.png)

The step shows each network card with its state, **Address**, **Address assignment**, **Gateway** and **DNS**. When the connection is the one you want, press **Next**: nothing changes. The settings of a [network file](installation-stick.md#network-file) are already here. After the first setup the network is changed from the [screen of the PC](console.md#configure-the-network).

**Fixed address or automatic?** Automatic is right for nearly every home: the name `lux-living-room.local` follows the appliance even when the address changes. A fixed address is needed for [remote access](remote-access.md#router), where the router must always find the appliance at the same one; you can also obtain it by reserving the address in the router.

### Set a fixed address

![A static address in the Network step](../assets/screenshots/luxos-setup-network-static.png)

1. Under **Change** choose the **Interface** and **Static**.
2. Write **Address**, outside the range that the router assigns by itself; **Prefix length**, 24 in nearly every home; **Gateway**, the address of the router; **DNS**, usually the router too. More DNS servers are separated by a comma or a space.
3. Press **Apply**.
4. While the page reads **Applying…**, open the link next to **New address**, `http://192.168.1.60/` in the example. The setup goes on from this step.

### Connect by Wi-Fi

![The Wi-Fi networks found](../assets/screenshots/luxos-setup-network-wifi-list.png)

1. Under **Interface** choose the Wi-Fi card.
2. Press the search icon beside **Wi-Fi network** and choose your network from the list.
3. Write the **Password** and press **Apply**.
4. The card turns to **Connected**. Open the **New address**, then unplug the Ethernet cable if you want to use Wi-Fi alone.

For a network that does not announce its name choose **Hidden network**, then its **Security**, **Network name** and **Password**:

![A hidden Wi-Fi network](../assets/screenshots/luxos-setup-network-wifi-hidden.png)

| What you see | What to do |
|---|---|
| **Network not changed** | The previous settings are still active. Check password, address and gateway, then **Apply** again |
| The Wi-Fi card is missing from **Interface** | Its driver is missing: see [Network](requirements.md#network) in the requirements, and use Ethernet |
| Neither the old nor the new address opens | Read the address on the screen of the PC, or bring Ethernet back to automatic with [Reset Ethernet to DHCP](console.md#recovery-menu) |

## 3. Configuration

![The Configuration step](../assets/screenshots/luxos-setup-configuration.png)

- **New configuration** goes on with the steps below.
- **Restore from backup** brings back an appliance from one of its backups, on this or on another PC. It has its own steps, described in [Restore](backup.md#restore).

## 4. Layout

![The Layout step](../assets/screenshots/luxos-setup-layout.png)

Choose what this appliance does; **Services** shows what is installed. Which layout suits which use is in the [overview](overview.md#which-layout-to-choose). **DSP only** and **Lux only** go on from the graphics card, **Player only** from the summary.

A service can be [installed](services.md#install) or [removed](services.md#uninstall) later.

## 5. Music

Where the music is, or where it will be. Another source can be added later in [Music](music.md).

| Your music | Choose |
|---|---|
| Is already on disks connected to the PC | **Local disks**, **Disks as they are** |
| Goes on empty disks, or on disks that can be erased | **Local disks**, **New archive** |
| Fits on the system disk | **Local disks**, **Disks as they are**, **Music folder of the system disk** |
| Is on a NAS or on another computer | **Network share** |

### Disks as they are

![Two disks with music, used as they are](../assets/screenshots/luxos-setup-music-disks.png)

Tick the volumes that hold music: each keeps its content. Tick at least one to go on. A disk that is missing from the list is empty or has a format that Lux OS cannot read: see [Attached storage](music.md#attached-storage).

### New archive

![Three disks joined in a new archive with single parity](../assets/screenshots/luxos-setup-music-archive.png)

An archive joins one or more disks and, with two or more, keeps the music when a disk fails.

!!! warning
    The disks of a new archive are erased. The erasure starts only after the last step, with a confirmation that lists them: until then you can go back.

1. Tick the disks, recognising them by model, size and serial number. What a disk holds now is written beside the serial number. The system disk is left out of the list.
2. Keep `music` as **Archive name** or write another: a letter first, then letters, digits, `.`, `_` or `-`.
3. Choose the **Mode**. The one proposed suits the number of disks:

    | Disks | Proposed mode | Disks that can fail |
    |---|---|---|
    | 1 | **Single disk** | 0 |
    | 2 | **Mirror** | 1 |
    | 3 | **Single parity** | 1 |
    | 4 or more | **Double parity** | 2 |

4. Read **Capacity** and **Disks that can fail** below the mode: they follow your choices.

How to choose between the modes, and what can be changed afterwards, is in [Archives](archives.md#modes). An archive protects from the failure of a disk; files deleted by mistake are lost on every disk, so keep a copy of the music elsewhere.

### Share the music on the home network

With **Local disks** you can turn on **Share the music on the home network**, to copy the music from your computer. Write a **User**, with small letters and digits, and a **Password**: the computer will ask for them. The summary shows the address of the share, `\\lux-living-room.local\Music` in the example.

When you copy, open the folder of the archive inside the share, `music` by default, and copy there. How to open the share from each computer is in [Home share](music.md#home-share).

### Network share

![A network share reached](../assets/screenshots/luxos-setup-music-share.png)

1. Choose the **Protocol**: **SMB**, the one of Windows, macOS and nearly every NAS, or **NFS**.
2. For SMB write the **Server**, by name or address, the **Share**, **User** and **Password**. Leave the user empty for a share open to guests. For NFS write the **Server** and the **Exported path**.
3. Press **Test**. **Share reached** opens **Next**.

| Under **Share not reached** | What to do |
|---|---|
| **The server does not answer** | Check that the server is on, and its name; try its address with numbers |
| **Wrong user or password** | Use the account of the NAS that opens the share |
| **The share is not on the server** | Write the name of the share alone, without the folders inside it |

## 6. Media server

![The Media server step](../assets/screenshots/luxos-setup-media-server.png)

- **LMS**, Lyrion Music Server: free, managed from its own page in the browser.
- **Roon Server**: needs a Roon subscription, and is managed from the Roon app.

The two need different memory: see the [requirements](requirements.md#memory). One of them runs at a time; to change later, uninstall one and install the other in [Services](services.md#install).

## 7. Graphics card

![The Graphics card step](../assets/screenshots/luxos-setup-graphics.png)

LuxDSP can process the sound on the processor or on a graphics card. Without a card, or without one that LuxDSP can use, the step says **No graphics card: LuxDSP runs on the processor**: press **Next**.

1. Keep the card proposed, or choose **Processor**. A card marked **Not supported** is too old: see [Graphics card](requirements.md#graphics-card).
2. If you want to try it now, press **Check**: it installs LuxDSP and shows whether the card works, with **State**, **Device**, **Vulkan API** and **FP64**. With **Not available** choose **Processor**.

The choice makes the card available to LuxDSP. When LuxDSP uses it is decided in its settings, under [Processing on](../luxdsp/settings.md#processing-on).

## 8. Summary

![The Summary step](../assets/screenshots/luxos-setup-summary.png)

1. Read the choices, with the address of each service. Note the addresses, or find them later on the [screen of the PC](console.md#the-screen). The **Time zone** is that of your browser; it can be changed in [Settings](settings.md#time-zone).
2. Press **Install**.
3. With a new archive, **Erase these disks?** lists the disks by model, size and serial number. Check them, then press **Erase and install**.

![The confirmation before erasing the disks of the archive](../assets/screenshots/luxos-setup-erase.png)

### What the installation does

It applies the time zone, prepares the music and its share, prepares the graphics card, downloads and starts each service, and connects LuxDSP to the media server. **Progress** shows each task.

![The setup completed](../assets/screenshots/luxos-setup-done.png)

At **Setup complete** press **Open Lux OS**: Admin opens on [Status](status.md).

**When a task fails** its reason appears under it, and the tasks already done are kept.

- An **Installation of …** that fails is nearly always the internet: check the connection, then press **Try again**. The setup starts again from that task.
- For a disk or a share, press **Back**, correct the step and install again.

## Next

- [First listening](listen.md): the first start of the media server and of LuxDSP, and the DAC.
- [Backup](backup.md#destination): choose where the backups go.
- [Alerts](settings.md#alerts): where Admin tells you that a disk is failing.
