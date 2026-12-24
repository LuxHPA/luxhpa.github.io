# First listening

From the finished [first setup](first-setup.md) to the first album: start the media server, start LuxDSP, activate the player with your DAC, and play.

The addresses below are those of an appliance called `living-room`: yours are on the [screen of the PC](console.md#the-screen) and in the summary of the first setup. Do what serves your layout:

| Layout | Steps |
|---|---|
| **All in one** | [LMS](#lms) or [Roon](#roon), [LuxDSP](#luxdsp), [Activate the player](#activate-the-player), [Play](#play) |
| **Server only** | [LMS](#lms) or [Roon](#roon), [LuxDSP](#luxdsp), [Other players](#other-players), [Play](#play) |
| **Lux only** | [LuxDSP](#luxdsp), with the address of your media server, [Activate the player](#activate-the-player), [Play](#play) |
| **DSP only** | [LuxDSP](#luxdsp), with the address of your media server, [Other players](#other-players), [Play](#play) |
| **Player only** | [Activate the player](#activate-the-player), in the LuxDSP of the other computer |

Connect the DAC to a USB port of the PC and switch it on. The music must already be in its place: to copy it from your computer see [Home share](music.md#home-share).

## LMS

LMS opens at `http://lux-living-room.local:9000`. The first time it asks a few questions:

1. **Plugins**: the ones it proposes are already ticked. Keep **Material Skin**, the interface shown in this page. Press **Next**.
2. **Local Music Folder**: `/music` is already chosen, and holds all the sources of Lux OS. Press **Next**.
3. **Playlist Folder**: choose `playlist` in the list, so that `/playlist` appears in the field below. The playlists then enter the [backup](backup.md). Press **Next**.

    ![The playlist folder in the first start of LMS](../assets/screenshots/luxos-listen-lms-playlists.png)

4. Check the two folders in the summary, then press **Finish**.

    ![The summary of the first start of LMS](../assets/screenshots/luxos-listen-lms-finish.png)

LMS scans the music and the albums appear as it goes: a large library takes from some minutes to hours. Meanwhile go on with LuxDSP.

**The library stays empty**: check in [Music](music.md) that the source is there and holds files, then start the scan again from the settings of LMS.

## Roon

Roon Server is managed from the Roon app, on a computer, tablet or phone of the home network:

1. Open the app and choose the Roon Server of the appliance, which has the name of the appliance.
2. Sign in with your Roon account and choose whether to start a new library or restore a backup of Roon.
3. In **Settings > Storage** press **Add folder**, go to `/Music` and choose it. It holds all the sources of Lux OS, and Roon only reads it.
4. Turn on the Squeezebox support, which Roon uses to talk to LuxDSP: the steps are in [First start of LuxDSP, With Roon](../luxdsp/first-start.md#with-roon).

Then go on with LuxDSP. Lux OS has already set Roon as its source. Until the Squeezebox support is on, the player in LuxDSP says **Source: disconnected**:

![A player in LuxDSP before Roon is set up](../assets/screenshots/luxos-listen-luxdsp-roon.png)

After activating the player in LuxDSP, turn it on in **Settings > Audio** of Roon: it becomes a zone.

**The app does not find the server**: the app must be on the same network as the appliance. Check in [Status](status.md) that Roon Server is running; right after the installation it needs a few minutes.

## LuxDSP

LuxDSP opens at `http://lux-living-room.local:8790`, and its first start has three steps. They are described in [First start](../luxdsp/first-start.md); on the appliance they are already filled in.

1. **Source**: with a media server on the appliance, it is already chosen. Press **Next**. In the layouts **Lux only** and **DSP only** choose **LMS** or **Roon** and write the address of the computer it runs on.

    ![The Source step with the LMS of the appliance](../assets/screenshots/luxos-listen-luxdsp-source.png)

2. **DSP engine**: **SoX CPU** must be **Ready**. **SoX Vulkan** is **Unavailable** on a PC without a suitable graphics card: LuxDSP then works on the processor. Press **Next**.

    ![The DSP engine step without a graphics card](../assets/screenshots/luxos-listen-luxdsp-engine.png)

3. **First player**: press **Finish**, also when the list is empty. The player of the appliance waits in the page that opens next.

## Activate the player

LuxPlayer is the player on the appliance, with the DAC connected to it. In **Players** of LuxDSP it has the name of the appliance and waits **To activate**:

![LuxPlayer waiting to be activated](../assets/screenshots/luxos-listen-luxdsp-activate.png)

1. Press **Activate**.
2. In **Device** choose the DAC.
3. Keep the other values: they suit nearly every DAC, and each is described in [Output](../luxdsp/output.md).
4. Press **Activate** at the bottom.

![The output of the player](../assets/screenshots/luxos-listen-luxdsp-output.png)

The card of the player loses **To activate**, and the media server now lists the player.

- **Several entries have the name of the DAC**: they are different ways to open it. Choose the first; if it gives no sound, open **Output** on the card of the player and try the next.
- **The DAC is missing**: check that it is on and connected to the appliance, then see [Device not found](../luxdsp/output.md#device-not-found).
- **The player is missing**: check in [Status](status.md) that LuxPlayer is running. In the layout **Player only**, LuxDSP must be on the same network.

## Play

1. Open the media server: LMS in the browser, or the Roon app.
2. Choose the player: in LMS from the menu with its name at the top left, in Roon from the list of the zones.
3. Lower the volume, choose an album and play.

![An album playing in LMS](../assets/screenshots/luxos-listen-lms-playing.png)

LuxDSP shows the player as **Playing**, with the format that arrives from the media server and the one that goes to the DAC:

![The player in LuxDSP while it plays](../assets/screenshots/luxos-listen-luxdsp-playing.png)

**It plays and nothing is heard**: check the volume in the media server and on the amplifier, and the input of the DAC, then try another **Device** in **Output** of the player. Other cases are in [Troubleshooting](troubleshooting.md) and in [Troubleshooting of LuxDSP](../luxdsp/troubleshooting.md).

From here LuxDSP can correct the room, equalise and convert: choose or create a [DSP profile](../luxdsp/players.md#assign-a-dsp-profile).

## Other players

Every player connects to LuxDSP and is activated in the same way:

- **Another PC with Lux OS**, in the layout **Player only**: it finds LuxDSP on the home network by itself.
- **A computer with LuxPlayer**: [install it](../luxplayer/install.md) and start it. It finds LuxDSP by itself, or takes its address with `luxplayer -w lux-living-room.local`.
- **An Android phone**: LuxDroid, below.

## LuxDroid

[LuxDroid](../luxdroid/home.md) browses the library of the media server and plays on the phone, through LuxDSP.

**At home**

1. [Install LuxDroid](../luxdroid/install.md) and open it with the phone on the Wi-Fi of the home.
2. As the address of LuxDSP write the one with numbers, for example `http://192.168.1.50:8790`.

**Away from home**

1. Turn on [remote access](remote-access.md#turn-on), which gives LuxDSP an address such as `https://luxdsp.example.org`, protected by a password and a second step.
2. Write that address in the [Source](../luxdroid/settings.md#source) settings of LuxDroid and [sign in](../luxdroid/settings.md#sign-in).

LuxDroid can keep only the address from outside, which also works at home when the router lets the home network reach it.
