# Overview

Lux OS turns a 64-bit PC into a music appliance: music archive, media server, LuxDSP and player in one machine that you manage from a browser.

## The services

| Service | What it does | Address |
|---|---|---|
| Admin | Manages Lux OS | `http://lux-living-room.local` |
| [LuxDSP](../luxdsp/overview.md) | Processes the audio and sends it to the players | `http://lux-living-room.local:8790` |
| [LuxPlayer](../luxplayer/install.md) | Plays on the DAC connected to the PC | |
| LMS | Media server | `http://lux-living-room.local:9000` |
| Roon Server | Media server; requires a Roon subscription | Roon app |
| Webserver | Secure access to LuxDSP from the internet; installed when you turn on [remote access](remote-access.md) | |

`living-room` is the name you choose in the [first setup](first-setup.md#1-name). Only one media server can be installed at a time: LMS or Roon Server.

## Which services to install

| You want | Services |
|---|---|
| One PC next to the DAC that does everything | LMS or Roon Server, LuxDSP, LuxPlayer |
| A server with players in other rooms | LMS or Roon Server, LuxDSP |
| LuxDSP for a media server you already have | LuxDSP, plus LuxPlayer if the DAC is connected to this PC |
| A player for LuxDSP running on another computer | LuxPlayer, on a PC or on a [Raspberry Pi](raspberry-pi.md) |
