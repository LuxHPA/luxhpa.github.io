# Overview

Lux OS turns a 64-bit PC or a [Raspberry Pi](raspberry-pi.md) into a music appliance: music storage, media server, LuxDSP, LuxController and player in one machine that you manage from a browser.

## The services

| Service | What it does | Address |
|---|---|---|
| LuxAdmin | Manages Lux OS | `http://lux-living-room.local` |
| [LuxDSP](../luxdsp/overview.md) | Processes the audio and sends it to the players | `http://lux-living-room.local:8790` |
| [LuxPlayer](../luxplayer/install.md) | Plays on the DAC connected to the appliance | |
| [LuxController](../luxcontroller/install.md) | Plays the library on the players of LuxDSP, from the browser of a computer | `http://lux-living-room.local:8791` |
| LMS | Media server | `http://lux-living-room.local:9000` |
| Roon Server | Media server; PC only, requires a Roon subscription | Roon app |
| Webserver | Secure access to LuxDSP from the internet; installed when you turn on [remote access](remote-access.md) | |

`living-room` is the name you choose in the [first setup](first-setup.md#1-name). Only one media server can be installed at a time: LMS or Roon Server.

## Which services to install

| You want | Services |
|---|---|
| One machine next to the DAC that does everything | LMS or Roon Server, LuxDSP, LuxPlayer |
| A server with players in other rooms | LMS or Roon Server, LuxDSP |
| LuxDSP for a media server you already have | LuxDSP, plus LuxPlayer if the DAC is connected to the same machine |
| A player for LuxDSP running on another computer | LuxPlayer |
| The library and the players in the browser of your computer | LuxController, next to the services above |
