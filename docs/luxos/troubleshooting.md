# Troubleshooting

## Installation

| Problem | What to do |
|---|---|
| The PC does not start from the stick | [Start from the stick](install.md#start-from-the-stick) |
| *network.txt, line …* | [Correct the network file](installation-stick.md#when-the-file-has-a-mistake) |
| A disk is missing | Check its cables; set its controller to AHCI, HBA or IT mode |
| *… the stick is damaged* | [Write the stick](installation-stick.md#2-write-the-stick) again, or use another one |
| *… the disk is faulty* | Use another disk |

## The address does not open

| Problem | What to do |
|---|---|
| `lux.local` does not open | After the first setup the name is the one you chose, such as `lux-living-room.local` |
| The name does not open | Use the address with numbers on the [screen of the PC](console.md), with `http://` in front |
| The address is right and nothing opens | Leave guest Wi-Fi and VPN, then see the [recovery menu](console.md#recovery-menu) |

## Admin and the services

| Problem | What to do |
|---|---|
| *Docker unreachable*, or services in the **Unknown** state | [Restart Docker](console.md#recovery-menu), then restart the PC |
| **Not reachable** next to **Available** | Check the internet connection, then **Check for updates** |
| **Install** is off on a media server | [Change the media server](services.md#change-the-media-server) |
| After an update the version is still the old one | [When the new version of Lux OS does not work](services.md#when-the-new-version-of-lux-os-does-not-work) |

## Music

| Problem | What to do |
|---|---|
| A disk is missing from **Volume** | Its file system is not [accepted](music.md#attached-storage), or it is already in use |
| A source shows **—** in place of its space | Connect the disk or turn the NAS on, then restart the PC |
| New albums do not appear | [New music in the media server](music.md#new-music-in-the-media-server) |
| An archive is **Not protected** | [Replace a disk](archives.md#replace-a-disk) |
| An archive is **Unavailable** | [Archive unavailable](archives.md#archive-unavailable) |

## Listening

| Problem | What to do |
|---|---|
| The player of the PC does not play | [Activate the player](listen.md#activate-the-player) |
| LuxDSP reads **Source: disconnected** with Roon | [Set up Roon](listen.md#roon) |
| The music stops at the same time every week or day | Change the **Time** of the [backup](backup.md#destination) |
| No sound, or dropouts | [LuxDSP → Troubleshooting](../luxdsp/troubleshooting.md) |
| LuxDroid does not connect | [LuxDroid → Troubleshooting](../luxdroid/troubleshooting.md) |

## Something forgotten

| What | What to do |
|---|---|
| The password of the home share | Set a new one with **Manage** in [Home share](music.md#home-share) |
| The password of SSH | [Turn SSH off and on again](settings.md#ssh) |
| The password or the authenticator of LuxDSP | [Set them again](../luxdsp/remote-access.md#luxdsp) from home |
