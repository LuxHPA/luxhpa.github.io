# Notification and remote controls

While the phone player is on, LuxDroid runs in the background, even with the screen off, and shows a notification in the **Playback** channel. You can control the music from this notification, from the Android media controls, and from headphones and Bluetooth devices.

## The notification

When the player is connected to LuxDSP, the notification shows the current track, artist, album and cover, and the name of the player. It has **Previous**, **Pause** or **Play**, and **Next** buttons, depending on what the music server allows at that moment. It also appears on the lock screen. Tap it to open LuxDroid.

If LuxDSP provides no track information, the notification has no buttons:

- If the player is running, it shows the name of the player, its output and its driver.
- If the player is waiting to start, for example for its output, for access to the DAC or for LuxDSP, it shows **LuxDroid** and **Playing**.

The notification disappears when you do one of the following:

- Turn off **Phone player** in [Settings](settings.md#phone-player).
- Close the app with [Settings → Exit](settings.md#exit).
- Remove the app from the recent apps, if **Stop when removed from recents** is on in [Settings → Behavior](settings.md#behavior).

While the player is on, LuxDroid keeps the processor and Wi-Fi awake so that playback continues with the screen off.

## Headphones and Bluetooth

The play, pause, next and previous buttons on wired headphones, Bluetooth headphones and speakers, and in the Android media controls, control the phone player's queue on the music server. If LuxDroid has released a USB DAC to Android, as set in [Settings → Behavior](settings.md#behavior), pressing play also takes the DAC back.

## Volume keys

What the volume keys do depends on the output and driver:

- **Android drivers**: the keys change the Android media volume.
- **LuxDroid USB driver**: the keys, and the volume buttons on the DAC, change the player volume in steps. While LuxDroid is on the screen, the keys work even if the music is paused. While the screen is off, they work only during playback. This requires **Play silence on Android audio** and, on some phones, **Android 12+ volume fix**.
- **DAC with a fixed volume**: the keys have no effect, and Android shows a fixed volume.

To set the steps, the volume range and the alignment with the music server, go to [Settings → Volume](settings.md#volume).

## Calls and other apps

By default, a call pauses the music server, and the music resumes when the call ends. If another app starts playing, the music server pauses and does not resume automatically. To change this, or to release the USB DAC to Android in these cases, go to [Settings → Behavior](settings.md#behavior).
