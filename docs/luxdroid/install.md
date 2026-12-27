# Install and first run

LuxDroid is the Lux High Precision Audio player and remote control for Android phones. It is distributed as an APK file; its package name is `io.github.luxhpa.luxdroid`.

## Install

### With Obtainium

Obtainium installs LuxDroid from its GitHub releases and keeps it up to date.

1. Install Obtainium from its [releases](https://github.com/ImranR98/Obtainium/releases), [F-Droid](https://f-droid.org/packages/dev.imranr.obtainium.fdroid/) or [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/dev.imranr.obtainium).
2. In Obtainium, tap the add button, enter `https://github.com/LuxHPA/luxdroid` in **App source URL**, and tap **Add**.
3. Tap **Install**.
4. The first time, Android asks whether Obtainium can install unknown apps. Choose **Settings**, turn on **Allow from this source**, and go back.
5. Choose **Install**.

Obtainium checks for new releases in the background. To change how often, open **Settings → Updates** in Obtainium. On Android 12 and later, if you installed LuxDroid with Obtainium, updates install automatically. Otherwise, Obtainium notifies you, and you tap **Update** to install the new version.

If you installed LuxDroid from the APK, you can add it to Obtainium in the same way. Android asks you to confirm the first update.

### From the APK

1. On the phone, download [`luxdroid.apk`](https://github.com/LuxHPA/luxdroid/releases/latest/download/luxdroid.apk).
2. Open the file from the download notification or from the Files app.
3. Android asks whether the app you opened it with, such as the browser or Files, can install unknown apps. Choose **Settings**, turn on **Allow from this source**, and go back.
4. Choose **Install**.

To update, install the new APK the same way.

## First start

The first time you open LuxDroid, it shows two settings pages. Fill in each one and tap **Continue**.

### LuxDSP

![The LuxDSP page shown at first start](../assets/screenshots/luxdroid-setup-luxdsp.webp)

- **Address**: the address of LuxDSP on your home network, such as `http://192.168.1.10:8790`, or the address of its reverse proxy, such as `https://luxdsp.example.org`. See [Settings → Source](settings.md#source).

### Output

![The Output page shown at first start](../assets/screenshots/luxdroid-setup-output.webp)

- **Output**: **Automatic** uses a USB DAC if one is connected, and the Android output otherwise. You can also choose the Android output or a specific USB DAC.
- **Driver**: how the player sends audio to the output. If a driver shows **(access needed)**, tap **Request access** to let LuxDroid use the USB DAC.

You can change these options later in the **Settings** tab. For details, see [Settings](settings.md#source) and [Output drivers](output-drivers.md).

## Permissions

LuxDroid asks for these permissions:

| Permission | When | Why |
|---|---|---|
| Notifications | When you open the app, on Android 13 and later | To show the player notification and its controls |
| Local network | When the LuxDSP address is on the local network, on Android 17 and later | To connect to LuxDSP on your home network |
| Record audio | When you open the app, if **Start when the DAC is plugged in** is on (the default) | To let Android offer to open LuxDroid for a DAC that has an audio input. LuxDroid never records audio. |
| USB access | For each USB DAC, when you tap **Request access** | To let the LuxDroid USB driver play directly on the DAC |

If you deny a permission, you can grant it later in the app's Android settings, under **Permissions**. To change **Start when the DAC is plugged in**, go to [Settings → Behavior](settings.md#behavior).

When the player is running, it appears in LuxDSP, in [Players](../luxdsp/players.md), and on the music server. To start listening, go to [Home](home.md). If nothing plays, see [Troubleshooting](troubleshooting.md).
