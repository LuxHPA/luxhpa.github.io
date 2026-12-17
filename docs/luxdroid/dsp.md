# DSP

The **DSP** tab shows the administration of LuxDSP, the same pages a browser opens, for the LuxDSP of [Settings → Source](settings.md#source). They are described in the LuxDSP guide: [Players](../luxdsp/players.md) to assign a profile to the phone, [Output](../luxdsp/output.md) for its conversions, [Profiles](../luxdsp/profiles.md) and [Filters](../luxdsp/filters.md) to edit them (on a phone screen, see [On a phone](../luxdsp/profiles.md#on-a-phone)), [Signal path](../luxdsp/signal-path.md) and [Diagnostics](../luxdsp/diagnostics.md).

What differs on the phone:

- The pages open with the session of the app, signed in through the proxy when the address of **Source** goes through it, and follow the theme and the language of the app.
- They load the first time the tab shows, and again when the address of LuxDSP changes. Pages that failed to load, as with LuxDSP unreachable, load again the next time the tab shows.
- Back closes an open dialog first, then goes to the previous page inside a section, and from the page of a section returns to the tab you came from.

## Signal path of the phone

The signal line of the [player](player.md), with the format the phone plays, opens the [signal path](../luxdsp/signal-path.md) of the phone. Its last step, **This phone · Android**, takes the place of the **Device** step, and on a driver of Android of the **Volume** step too: the output and the driver, the underruns, and a line that tells how the phone plays.

- *exclusive* or *shared*: whether the driver holds the output for itself or shares it with Android.
- The format; **requested** → **granted** when the driver got another format than the one asked.
- The volume: **Android volume** with the position of the media volume of Android, such as *Android volume 4/15*, and *muted* while the app muted it, on a driver of Android; otherwise *hardware volume*, *software volume* or *fixed volume*.

## Android System WebView too old

The pages need Android System WebView 114 or later. With an older one the tab shows, in place of the pages:

> **The LuxDSP pages need Android System WebView 114 or later; this phone has version N. Update Android System WebView from the Play Store.**

Update it from the Play Store, then close LuxDroid with [Settings → Exit](settings.md#exit) and open it again: the app reads the WebView version as it opens.
