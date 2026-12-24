# Services

The **Services** page installs, updates and removes the programs of the appliance. Each card shows the installed version and the available one.

| Service | What it does | Address |
|---|---|---|
| **Lux OS** | The system. It has [its own page](updates.md) | |
| **Admin** | These pages | `http://lux-living-room.local/` |
| **LuxDSP** | Processes the sound and sends it to the players | Port 8790 |
| **LuxPlayer** | Plays on the DAC connected to the PC | In LuxDSP |
| **LMS** | Media server: Lyrion Music Server | Port 9000 |
| **Roon Server** | Media server for Roon | The Roon app |
| **Webserver** | Receives the connections of [remote access](remote-access.md) | |

Admin and Webserver are part of every appliance and stay installed.

The versions are checked when you open **Status** or **Services** for the first time after a start. **Check for updates**, the icon at the top of the page, checks again; the time of the last check is at the bottom. **Not reachable** next to **Available** means that the versions could not be read: check the internet connection of the appliance.

One operation runs at a time: until it ends, the other buttons are off.

## Install

The appliance needs the internet: it downloads the service.

1. Open **Services** and choose **Install** on the card.
2. Confirm with **Install**.

*LMS installed* appears, and the card reads **Running**. If *LMS not installed* appears, the reason follows: usually the connection. Choose **Install** again.

An appliance runs one media server at a time. While LMS is installed, **Install** on Roon Server is off, and the other way round.

[![LMS running, with Install off on Roon Server](../assets/screenshots/luxos-services-media-servers.png)](../assets/screenshots/luxos-services-media-servers.png)

LuxDSP connects to the media server by itself, whichever of the two you install first. What is left to do is in [LMS](listen.md#lms) and [Roon](listen.md#roon). With Roon, LuxDSP reads **Source: disconnected** until Roon is set up in its app.

A LuxPlayer just installed waits in LuxDSP to be [activated](listen.md#activate-the-player).

## Change the media server

1. [Uninstall](#uninstall) the one in use. Keep **Delete data too** off if you may go back to it.
2. Choose **Install** on the other.
3. Set it up as in [LMS](listen.md#lms) or [Roon](listen.md#roon).

The music stays where it is, and LuxDSP moves to the new media server by itself.

## Uninstall

1. Choose **Uninstall** on the card.
2. Decide about **Delete data too**, as in the table below. It is there for the services with data of their own, all but LuxPlayer.
3. Confirm with **Uninstall**.

![Uninstall LMS with Delete data too selected](../assets/screenshots/luxos-services-uninstall-data.png)

With **Delete data too** off, the program goes and its data stay: installed again, the service finds everything as it was. With it on, the data below are deleted for good.

| Service | Deleted with **Delete data too** |
|---|---|
| **LMS** | Settings, plugins, library, artwork and playlists |
| **Roon Server** | The program and the whole database: library, edits, playlists, history and settings. Backups made by Roon go too, if you kept them in its own data folder |
| **LuxDSP** | Settings, profiles, FIR impulses, known players, password and two-step verification of remote access |

Always kept: the music, the other services with their data, the backups at their destination, and the identity of LuxPlayer, which LuxDSP recognises with its settings when you install it again.

!!! warning "Before deleting data"
    A [backup](backup.md) made before is the only way back, and it restores the whole appliance during the first setup.

## Update

**Update** appears on the card when there is a newer version.

1. Choose **Update** on the card.
2. Confirm with **Update** in *Update LuxDSP to …?*.

*LuxDSP updated to …* appears, and the card shows the new version. The data of the service stay. The outcome is also in [Alerts](settings.md#alerts).

What happens meanwhile:

| Update of | Effect |
|---|---|
| **LuxDSP** | The music stops on every player |
| **LuxPlayer** | The music stops on the DAC of the PC |
| **LMS** | The music it plays stops |
| **Webserver** | Connections from outside drop for a moment |
| **Admin** | The page reads **Reconnecting** and comes back by itself; the music goes on |

The new version is downloaded before the old one stops. If the new version of a service in a container does not start, the previous one is put back, and *LuxDSP not updated* appears with the reason.

**Roon Server updates itself**, from the Roon app. Its card shows the version in use, a little after the installation, and **—** next to **Available**.
