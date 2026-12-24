# First listening

Connect the DAC to the PC and switch it on. The addresses are on the [screen of the PC](console.md#the-screen).

## LMS

Open `http://lux-living-room.local:9000`:

1. **Plugins**: press **Next**.
2. **Local Music Folder**: keep `/music` and press **Next**.
3. **Playlist Folder**: choose `playlist`, so that the playlists enter the [backup](backup.md), and press **Next**.

    ![The playlist folder in the first start of LMS](../assets/screenshots/luxos-listen-lms-playlists.png)

4. Press **Finish**. The albums appear as the scan goes on.

    ![The summary of the first start of LMS](../assets/screenshots/luxos-listen-lms-finish.png)

## Roon

In the Roon app, on the same network:

1. Choose the Roon Server with the name of the appliance and sign in.
2. In **Settings > Storage** press **Add folder** and choose `/Music`.
3. Turn on the Squeezebox support: see [With Roon](../luxdsp/first-start.md#with-roon).
4. After [activating the player](#activate-the-player), turn it on in **Settings > Audio**.

Until step 3 LuxDSP reads **Source: disconnected**:

![A player in LuxDSP before Roon is set up](../assets/screenshots/luxos-listen-luxdsp-roon.png)

## LuxDSP

Open `http://lux-living-room.local:8790`:

1. **Source**: press **Next**. In the layouts **Lux only** and **DSP only** choose **LMS** or **Roon** and write the address of its computer.

    ![The Source step with the LMS of the appliance](../assets/screenshots/luxos-listen-luxdsp-source.png)

2. **DSP engine**: press **Next**.

    ![The DSP engine step without a graphics card](../assets/screenshots/luxos-listen-luxdsp-engine.png)

3. **First player**: press **Finish**, even with an empty list.

## Activate the player

In **Players** of LuxDSP the player of the PC has the name of the appliance:

![LuxPlayer waiting to be activated](../assets/screenshots/luxos-listen-luxdsp-activate.png)

1. Press **Activate**.
2. In **Device** choose the DAC. If it is listed several times, try the first entry.
3. Press **Activate** at the bottom.

![The output of the player](../assets/screenshots/luxos-listen-luxdsp-output.png)

If the DAC is missing, see [Device not found](../luxdsp/output.md#device-not-found).

## Play

1. In LMS choose the player from the menu at the top left, in Roon from the list of the zones.
2. Lower the volume, choose an album and play.

![An album playing in LMS](../assets/screenshots/luxos-listen-lms-playing.png)

![The player in LuxDSP while it plays](../assets/screenshots/luxos-listen-luxdsp-playing.png)

If there is no sound, check the input of the DAC, then try another **Device** in **Output** of the player.

## Other players

- **Another PC with Lux OS**: layout **Player only**.
- **A computer**: [LuxPlayer](../luxplayer/install.md).
- **An Android phone**: [LuxDroid](#luxdroid).

Each one is [activated](#activate-the-player) in LuxDSP.

## LuxDroid

1. [Install LuxDroid](../luxdroid/install.md).
2. At home, write the address of LuxDSP with numbers, such as `http://192.168.1.50:8790`.
3. Away from home, turn on [remote access](remote-access.md), write its `https://` address in [Source](../luxdroid/settings.md#source) and [sign in](../luxdroid/settings.md#sign-in).
