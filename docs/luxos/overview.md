# Overview

Lux OS turns a 64-bit PC into a music appliance: it keeps the music, runs the media server, processes the sound with LuxDSP and plays it on the DAC connected to the PC. It takes the whole system disk of the PC, and you manage it from a browser on any computer or phone of the home network.

## What it does

- **Keeps the music**: on the disks of the PC, as they are or joined in an archive that survives the failure of a disk, or on a network share. The music can be shared on the home network, so that you copy albums from your computer.
- **Installs and updates the services** listed below, each with a button.
- **Looks after itself**: health of the disks, monthly checks of the archives, scheduled backups, alerts in Admin.
- **Opens LuxDSP to the internet**, when you want it, for listening away from home.

## The services

| Service | What it does | Where it opens |
|---|---|---|
| Admin | The pages you manage Lux OS from | `http://lux-living-room.local` |
| [LuxDSP](../luxdsp/overview.md) | Processes the sound and sends it to the players | `http://lux-living-room.local:8790` |
| [LuxPlayer](../luxplayer/install.md) | Plays on the DAC connected to the appliance | From LuxDSP |
| LMS | Media server: Lyrion Music Server | `http://lux-living-room.local:9000` |
| Roon Server | Media server of Roon, with your Roon subscription | In the Roon app |
| Webserver | Encrypts the access to LuxDSP from outside the home | Works by itself |

`living-room` stands for the name you give the appliance in the [first setup](first-setup.md#1-name). Every address also works with the IP address of the appliance, for example `http://192.168.1.50:8790`. The pages open from the home network; from outside, only LuxDSP can be reached, once [remote access](remote-access.md) is on.

One media server at a time runs on an appliance: LMS or Roon Server.

## Which layout to choose

The first setup asks for the **Layout**, which decides the services to install. Services can be added and removed later in [Services](services.md).

| You want | Layout | Installs |
|---|---|---|
| One PC beside the DAC that does everything | **All in one** | Media server, LuxDSP, LuxPlayer |
| A server in a cupboard, and players in the rooms | **Server only** | Media server, LuxDSP |
| LuxDSP for a media server you already have, players elsewhere | **DSP only** | LuxDSP |
| LuxDSP and the DAC on this PC, with a media server you already have | **Lux only** | LuxDSP, LuxPlayer |
| Only a player, for a LuxDSP that runs on another computer | **Player only** | LuxPlayer |

Webserver comes with every layout. The players in the rooms can be other PCs with **Player only**, computers with [LuxPlayer](../luxplayer/install.md) and Android phones with [LuxDroid](../luxdroid/install.md).

## Where to start

1. [Requirements](requirements.md): choose what you want to run, and read what the PC needs.
2. [Installation stick](installation-stick.md): download Lux OS and write it to a USB stick, with the Wi-Fi network when there is no Ethernet.
3. [Install](install.md): start the PC from the stick and install. On Proxmox VE or VirtualBox, follow [Virtual machine](virtual-machine.md).
4. [First setup](first-setup.md): name, network, layout, music and services, in one page.
5. [First listening](listen.md): from the finished setup to the first album.

From then on:

- [Status](status.md) shows how everything is; [Services](services.md) and [Updates](updates.md) keep it current.
- [Music](music.md) and [Archives](archives.md) cover sources, disks and their replacement.
- [Backup](backup.md) saves the appliance and brings it back on a new PC.
- [Remote access](remote-access.md) and [Settings](settings.md) cover listening away from home, alerts, SSH and time zone.
- [Screen and recovery](console.md) serves when Admin cannot be reached; [Troubleshooting](troubleshooting.md) starts from the symptom.
