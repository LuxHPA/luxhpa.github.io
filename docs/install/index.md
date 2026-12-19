# Installation

A Lux High Precision Audio setup has three parts: the music server you already use, Lyrion Music Server (LMS) or Roon; one LuxDSP; one player for each DAC.

- **LuxDSP** runs on a computer of your home network that stays on while you listen. It can share the computer of the music server, or run on another one that reaches it.
- **A player** runs where the DAC is connected: LuxPlayer on a computer or a streamer, LuxDroid on an Android phone. One LuxDSP serves all the players of the network.

LuxDSP is made for the home network: the players and the browsers of the same network reach it on one port, 8790, which carries the web interface, its API, the live updates and the connections of the players. From outside the home LuxDSP is reached through a reverse proxy: see [Remote access](luxdsp/remote-access.md).

## Install LuxDSP

Each way installs the same server; they differ in who starts it and where it keeps its data.

| Way | What it is |
|---|---|
| [LMS plugin](luxdsp/lms-plugin.md) | A plugin of LMS that installs LuxDSP, starts it with LMS and updates it from the LMS settings. It runs LuxDSP on Linux x86_64 and ARM64, macOS Apple Silicon and Intel, Windows x64 and ARM64, and FreeBSD x86_64. |
| [Windows](luxdsp/windows.md) | An MSI installer. LuxDSP is an app with an icon in the notification area. |
| [macOS](luxdsp/macos.md) | A disk image with the app. LuxDSP is an app with an icon in the menu bar. |
| [Linux](luxdsp/linux.md) | A deb or rpm package that installs a systemd service. |
| [FreeBSD](luxdsp/freebsd.md) | A pkg package that installs an rc.d service. |
| [Docker](luxdsp/docker.md) | The image `ghcr.io/luxhpa/luxdsp` for amd64, with a compose file. |

The [Vulkan dependencies](luxdsp/vulkan.md) page lists what the DSP engine needs to run on a GPU, and [Configuration](luxdsp/configuration.md) lists the settings LuxDSP reads at startup.

## Then

1. [First start](first-start.md): connect LuxDSP to the music server and check its DSP engine.
2. Start the players: [LuxPlayer](luxplayer/install.md) on a computer, [LuxDroid](luxdroid.md) on an Android phone.
