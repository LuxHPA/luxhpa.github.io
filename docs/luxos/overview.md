# Overview

Lux OS turns a 64-bit PC into a music appliance: music archive, media server, LuxDSP and player on one machine, managed from the browser.

## The services

| Service | What it does | Address |
|---|---|---|
| Admin | Manages Lux OS | `http://lux-living-room.local` |
| [LuxDSP](../luxdsp/overview.md) | Processes the sound and sends it to the players | `http://lux-living-room.local:8790` |
| [LuxPlayer](../luxplayer/install.md) | Plays on the DAC connected to the PC | |
| LMS | Media server | `http://lux-living-room.local:9000` |
| Roon Server | Media server, with a Roon subscription | Roon app |
| Webserver | Encrypted access to LuxDSP from outside | |

`living-room` is the name chosen in the [first setup](first-setup.md#1-name). An appliance runs one media server: LMS or Roon Server.

## Which layout to choose

| You want | Layout | Installs |
|---|---|---|
| One PC beside the DAC that does everything | **All in one** | Media server, LuxDSP, LuxPlayer |
| A server, with players in the rooms | **Server only** | Media server, LuxDSP |
| LuxDSP for a media server you already have | **DSP only** | LuxDSP |
| LuxDSP and the DAC, with a media server you already have | **Lux only** | LuxDSP, LuxPlayer |
| A player for a LuxDSP on another computer | **Player only** | LuxPlayer |

## Where to start

1. [Requirements](requirements.md)
2. [Installation stick](installation-stick.md)
3. [Install on a PC](install.md) or in a [virtual machine](virtual-machine.md)
4. [First setup](first-setup.md)
5. [First listening](listen.md)
