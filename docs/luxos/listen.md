# First listening

Connect the DAC to the appliance and turn it on.

## LMS

In LuxAdmin, go to **Services** and click **Open** on the **LMS** card:

1. **Plugins**: click **Next**.
2. **Local Music Folder**: leave `/music` and click **Next**.
3. **Playlist Folder**: choose `playlist`, so that your playlists are included in the [backup](backup.md), and click **Next**.

    ![The playlist folder in the first start of LMS](../assets/screenshots/luxos-listen-lms-playlists.png)

4. Click **Finish**. Your albums appear as LMS scans them.

    ![The summary of the first start of LMS](../assets/screenshots/luxos-listen-lms-finish.png)

## Roon

In the Roon app, on the same network:

1. Select the Roon Server named after your appliance and sign in.
2. In **Settings → Storage**, click **Add folder** and choose `/Music`.
3. Turn on [Squeezebox support](../luxdsp/first-start.md#with-roon).
4. After [activating the player](#activate-the-player), enable it in **Settings → Audio**.

Until you complete step 3, LuxDSP shows **Source: disconnected**:

![A player in LuxDSP before Roon is set up](../assets/screenshots/luxos-listen-luxdsp-roon.png)

To use [RAAT](../luxdsp/settings.md#connection), skip step 3. In the **Source** step of [LuxDSP](#luxdsp), choose **RAAT**.

## LuxDSP

In LuxAdmin, go to **Services** and click **Open** on the **LuxDSP** card:

1. **Source**: click **Next**. If your media server is on another computer, choose **LMS** or **Roon** and enter the address of that computer.

    ![The Source step with the LMS of the appliance](../assets/screenshots/luxos-listen-luxdsp-source.png)

2. **DSP engine**: click **Next**.

    ![The DSP engine step without a graphics card](../assets/screenshots/luxos-listen-luxdsp-engine.png)

3. **First player**: click **Finish**, even if the list is empty.

## Activate the player

In LuxDSP, open **Players**. LuxPlayer on the appliance appears with the name of the appliance:

![LuxPlayer waiting to be activated](../assets/screenshots/luxos-listen-luxdsp-activate.png)

1. Click **Activate**.
2. In **Device**, choose the DAC. If it is listed more than once, try the first entry.
3. Click **Activate** at the bottom.

![The output of the player](../assets/screenshots/luxos-listen-luxdsp-output.png)

If the DAC is not listed, see [Device not found](../luxdsp/output.md#device-not-found).

## Play

1. Choose the player: in LMS from the menu at the top left, in Roon from the list of zones.
2. Turn the volume down and play an album.

![An album playing in LMS](../assets/screenshots/luxos-listen-lms-playing.png)

![The player in LuxDSP while it plays](../assets/screenshots/luxos-listen-luxdsp-playing.png)

If there is no sound, try another **Device** in the **Output** settings of the player.

## LuxController

1. With Roon, open **Settings → Source** in LuxDSP and set [**Control**](../luxdsp/settings.md#control).
2. In LuxAdmin, go to **Services** and click **Open** on the **LuxController** card.
3. Choose a player and [play an album](../luxcontroller/library.md#play).

## Other players

- **Another PC or Raspberry Pi with Lux OS**: install only LuxPlayer.
- **A computer**: install [LuxPlayer](../luxplayer/install.md).
- **An Android phone**: install [LuxDroid](#luxdroid).

Then [activate](#activate-the-player) each player in LuxDSP.

## LuxDroid

1. [Install LuxDroid](../luxdroid/install.md).
2. Enter the IP address of LuxDSP, such as `http://192.168.1.50:8790`. The IP address of the appliance is in **Settings → Network** in LuxAdmin.
3. To listen away from home, turn on [remote access](remote-access.md), enter its `https://` address in [Source](../luxdroid/settings.md#source) and [sign in](../luxdroid/settings.md#sign-in).
