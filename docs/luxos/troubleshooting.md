# Troubleshooting

## Installation

| Problem | What to do |
|---|---|
| The PC does not boot from the stick | [Boot from the stick](install.md#boot-from-the-stick) |
| The Raspberry Pi does not start and its green LED flashes seven times | [Update the bootloader](raspberry-pi.md#if-the-green-led-flashes-seven-times) |
| *network.txt, line …* | [Correct the network file](installation-stick.md#if-the-file-contains-an-error) |
| A disk is missing | Check its cables and set its controller to AHCI, HBA or IT mode |
| *… the stick is damaged* | [Write the ISO to the stick](installation-stick.md#2-write-the-iso-to-the-stick) again, or use another stick |

## The address does not open

| Problem | What to do |
|---|---|
| `lux.local` does not open | After the first setup, use the name you chose, such as `lux-living-room.local` |
| The name does not work | Use the IP address shown on the [screen of the appliance](console.md), starting with `http://` |
| The address is correct, but nothing opens | Disconnect from guest Wi-Fi and VPN. If it still does not open, use the [recovery menu](console.md#recovery-menu) |

## LuxAdmin and the services

| Problem | What to do |
|---|---|
| *Docker unreachable*, or services in the **Unknown** state | [Restart Docker](console.md#recovery-menu), then restart the appliance |
| A service does not respond | [Restart it](services.md#restart) |
| **Install** is grayed out on a media server | [Change the media server](services.md#change-the-media-server) |
| After an update, Lux OS is still on the old version | [If the new version of Lux OS does not start](services.md#if-the-new-version-of-lux-os-does-not-start) |

## Music

| Problem | What to do |
|---|---|
| A disk is not listed in **Volume** | It is already in use, or its file system is not [supported](music.md#attached-storage) |
| A source shows **—** instead of its space | Connect the disk or turn on the NAS, then restart the appliance |
| New albums do not appear | [Update the library](music.md#update-the-library-after-adding-music) |
| An archive is **Not protected** | [Replace a disk](archives.md#replace-a-disk) |
| An archive is **Unavailable** | [Archive unavailable](archives.md#archive-unavailable) |

## Listening

| Problem | What to do |
|---|---|
| The player on the appliance does not play | [Activate the player](listen.md#activate-the-player) |
| LuxDSP shows **Source: disconnected** with Roon | [Set up Roon](listen.md#roon) |
| The music stops at the same time every week or day | Change the **Time** of the [backup](backup.md#destination) |
| There is no sound, or the sound drops out | [LuxDSP → Troubleshooting](../luxdsp/troubleshooting.md) |
| LuxDroid does not connect | [LuxDroid → Troubleshooting](../luxdroid/troubleshooting.md) |

## Forgotten passwords

| Password | What to do |
|---|---|
| Home share | In [**Home share**](music.md#home-share), click **Manage** and set a new one |
| SSH | [Turn SSH off and on again](settings.md#ssh) |
| LuxDSP password or two-step verification | [Set them up again](../luxdsp/remote-access.md#luxdsp) from home |
