# First start

Open `http://<computer>:8790` in a browser, where `<computer>` is the name or IP address of the computer running LuxDSP. The first time, **LuxDSP first start** guides you through three steps. You can change the language on these pages, and **Back** returns to the previous step.

On your home network, you do not need to sign in. Through a reverse proxy, you first [sign in](remote-access.md#signing-in) with your password and an authenticator code.

## With Roon

LuxDSP connects to Roon over SlimProto or RAAT: see [Connection](settings.md#connection). To use SlimProto, turn on Squeezebox support in Roon before the first start: open **Settings**, select the **Setup** tab and choose **Yes** for **Enable Squeezebox Support**.

Each new player must then be enabled in Roon, in the **Audio** tab of the settings, to become a zone:

- If you set **Control** in LuxDSP, LuxDSP enables each new player once and names its zone after the player. You can later disable, enable or rename it in Roon.
- If you do not set **Control**, enable each player in Roon yourself.

With RAAT, a new player starts at volume 0. Raise the volume in Roon.

## 1. Source

![The Source step of the first start](../assets/screenshots/setup-source.png)

1. Choose your music server: **LMS** or **Roon**.
2. For Roon, choose the [**Connection**](settings.md#connection), **SlimProto** or **RAAT**.
3. In **Host (name or IP)**, enter the name or address of the computer running the music server. If LMS runs on the same computer as LuxDSP, use `127.0.0.1`, which is filled in when you choose **LMS** and the field is empty.
4. Leave **SlimProto port** at 3483, unless you changed it in the music server.
5. Set **Control**. It is optional, but LuxDroid and LuxController need it to browse your library. It also keeps the volume of your devices in sync with the music server.
6. Click **Next**. LuxDSP tests the connection and saves your settings. If the music server does not answer, the step shows the cause.

To test the connection without saving, click **Check**. For details on each field, see [Settings → Source](settings.md#source).

## 2. DSP engine

![The DSP engine step of the first start](../assets/screenshots/setup-engine.png)

This step shows the state of the DSP engine, sox_ng2. When **SoX CPU** is *Ready*, click **Next**.

- If **SoX CPU** is *Unavailable*, the step shows what is missing. On Windows, sox_ng2 needs the [Visual C++ Redistributable](install/windows.md#prerequisite-visual-c-redistributable).
- **SoX Vulkan** shows your GPU and whether each Vulkan profile can run on it. Vulkan is optional: LuxDSP can process audio on the CPU. To use a GPU, see [Vulkan dependencies](vulkan.md).

For details on each row, see [Settings → DSP engine](settings.md#dsp-engine).

## 3. First player

![The First player step of the first start](../assets/screenshots/setup-player.png)

Connect a player now, or click **Finish** and connect one later.

- **[LuxPlayer](../luxplayer/install.md)**, on a computer or a streamer: the Linux packages start it as a service. On other systems, run `luxplayer` to find LuxDSP on your home network, or `luxplayer -w <address of LuxDSP>` to connect to a specific address.
- **[LuxDroid](../luxdroid/install.md)**, on an Android phone: enter the address of LuxDSP when you first open the app.

**Connected players** shows *Waiting for a player…* until a player connects.

**Finish** opens [Players](players.md). There, activate each LuxPlayer, which is marked *To activate*, by choosing its name and device. Then choose the output and the DSP profile of each player.
