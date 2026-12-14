# LuxDroid

LuxDroid is the player and the remote of LuxHPA for Android phones. It comes as an APK file, `io.github.luxhpa.luxdroid`, from the releases of LuxHPA.

## Install

1. On the phone, download [`luxdroid.apk`](https://github.com/LuxHPA/luxdroid/releases/latest/download/luxdroid.apk).
2. Open the downloaded file, from the notification of the download or from the Files app.
3. Android asks to let the app you opened it with, such as the browser or Files, install unknown apps. Choose **Settings**, turn on **Allow from this source**, and go back.
4. Choose **Install**.

To update, install the APK of the new release the same way: Android replaces the app and keeps its settings.

## First start

The first start opens two pages of the settings, each closed with **Continue**; then the app opens on its tabs.

### LuxDSP

![The LuxDSP page of the first start](../assets/screenshots/luxdroid-setup-luxdsp.webp)

- **Address**: the address of LuxDSP, such as `http://192.168.1.10:8790` on the home network, or the address of its reverse proxy, such as `https://luxdsp.example.org`; see [Settings → Source](../luxdroid/settings.md#source).

### Output

![The Output page of the first start](../assets/screenshots/luxdroid-setup-output.webp)

- **Output**: **Automatic** takes a USB DAC when one is connected and the output of Android otherwise; you can also choose the output of Android or a USB DAC.
- **Driver**: the way the player reaches the output. A driver that needs the USB access to the DAC shows **(access needed)**, and **Request access** asks Android for it.

Both pages are described in full in [Settings](../luxdroid/settings.md#source) and [Output drivers](../luxdroid/output-drivers.md); they stay in the **Settings** tab.

## Permissions

LuxDroid asks for the permissions it lacks:

| Permission | When | What for |
|---|---|---|
| Notifications | When it opens, on Android 13 and later | The notification of the player, with its controls, while it plays |
| Local network | When the address of LuxDSP is on the local network, on Android 17 and later | The connection to LuxDSP on the home network |
| Record audio | When it opens, with **Start when the DAC is plugged in** on, as at first | Android then offers to open LuxDroid also for a DAC that has an input. LuxDroid records nothing. |
| USB access | For each USB DAC, on **Request access** | The LuxDroid USB driver plays on the DAC directly |

A permission refused at first can be granted later in the Android settings of the app, under **Permissions**. **Start when the DAC is plugged in** is in [Settings → Behavior](../luxdroid/settings.md#behavior).

When the player plays, it appears in [Players](../luxdsp/players.md) of the admin of LuxDSP and in the music server. The use of the app starts in [Home](../luxdroid/home.md).
