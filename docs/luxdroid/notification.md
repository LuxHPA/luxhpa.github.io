# Notification and remote controls

While the player of the phone is on, LuxDroid keeps it running in the background, also with the screen off, and shows a notification of the **Playback** channel. The notification and the media controls of Android, of headphones and of Bluetooth devices control the music server through LuxDSP, as the player of the app does.

## The notification

With the player connected to LuxDSP, the notification shows the track in play: the title, the artist and the album, the cover, and the name of the player. It carries the buttons the music server takes at that moment: **Previous**, **Pause** or **Play**, **Next**. It also shows on the lock screen. A tap on the notification opens LuxDroid.

Without the track from LuxDSP, the notification has no buttons: it shows the name of the player and its output with its driver once the player runs, and **LuxDroid** with **Playing** while the player waits to start, as for its output, the access to the DAC or LuxDSP.

The notification stays while the player is on. It goes away when you turn off **Phone player** in [Settings](settings.md#phone-player), when you close the app with [Settings → Exit](settings.md#exit), and when you remove the app from the recent apps with **Stop when removed from recents** on, in [Settings → Behavior](settings.md#behavior).

While the player is on, LuxDroid keeps the processor and the Wi-Fi awake, so that the stream from LuxDSP keeps flowing with the screen off.

## Headphones and Bluetooth

The play, pause, next and previous buttons of wired headphones, of Bluetooth headphones and speakers, and of the media controls of Android reach the music server: they play, pause and move in the queue of the player of the phone. Play also takes back a USB DAC that LuxDroid gave to Android, as set in [Settings → Behavior](settings.md#behavior).

## Volume keys

The volume keys act on the output the player plays on:

- On a driver of Android they move the media volume of Android, as for any app.
- On the LuxDroid USB driver they move the steps of the player, as do the volume buttons of the DAC. With LuxDroid on the screen they reach the player also while the music is paused; with the screen off they reach it while the music plays, through **Play silence on Android audio** and, on the phones that need it, **Android 12+ volume fix**.
- On a DAC with a fixed volume Android shows a fixed volume, and the keys leave it as it is.

The steps, the scale and the alignment with the music server are in [Settings → Volume](settings.md#volume).

## Calls and other apps

A call, or another app that starts playing, takes the audio of the phone. What happens to the music server then, and whether the USB DAC goes back to Android meanwhile, is set in [Settings → Behavior](settings.md#behavior): by default a call pauses the music server and resumes it when the call ends, and another app pauses it.
