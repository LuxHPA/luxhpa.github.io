# LuxDSP

A Lux High Precision Audio setup has three parts: a music server, LuxDSP, and a player for each DAC.

- **The music server** is the one you already use: Lyrion Music Server (LMS) or Roon.
- **LuxDSP** runs on a computer on your home network that is on whenever you listen. This can be the same computer as the music server. One LuxDSP serves all your players.
- **A player** runs on the device the DAC is connected to: LuxPlayer on a computer or a streamer, LuxDroid on an Android phone.

LuxDSP is designed for your home network. Browsers and players connect to it on port 8790. To use it away from home, set up [remote access](remote-access.md) through a reverse proxy.

## Install LuxDSP

| Method | Description |
|---|---|
| [LMS plugin](install/lms-plugin.md) | An LMS plugin that installs LuxDSP, starts it with LMS and updates it from the LMS settings. Runs on Linux x86_64 and ARM64, macOS Apple Silicon and Intel, Windows x64 and ARM64, and FreeBSD x86_64. |
| [Windows](install/windows.md) | An MSI installer. LuxDSP is an app with an icon in the notification area. |
| [macOS](install/macos.md) | A disk image. LuxDSP is an app with an icon in the menu bar. |
| [Linux](install/linux.md) | A deb or rpm package that installs a systemd service. |
| [FreeBSD](install/freebsd.md) | A pkg package that installs an rc.d service. |
| [Docker](install/docker.md) | The image `ghcr.io/luxhpa/luxdsp` for amd64 and arm64, with a Compose file. |

To process audio on a GPU, see [Vulkan dependencies](vulkan.md). To change the port, the data folder and other startup settings, see [Configuration](configuration.md).

## Next steps

1. Follow the [first start](first-start.md) to connect LuxDSP to your music server and check the DSP engine.
2. Set up your players: [LuxPlayer](../luxplayer/install.md) on a computer, [LuxDroid](../luxdroid/install.md) on an Android phone.
