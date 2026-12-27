# DSP

The **DSP** tab shows the same LuxDSP admin pages you see in a browser, for the LuxDSP set in [Settings → Source](settings.md#source). The LuxDSP guide describes them: [Players](../luxdsp/players.md) to assign a profile to the phone, [Output](../luxdsp/output.md) to set its conversions, [Profiles](../luxdsp/profiles.md) and [Filters](../luxdsp/filters.md) to edit them (on a phone screen, see [On a phone](../luxdsp/profiles.md#on-a-phone)), [Signal path](../luxdsp/signal-path.md) and [Diagnostics](../luxdsp/diagnostics.md).

On the phone:

- The pages use the app's sign-in, theme and language.
- If the pages fail to load, for example because LuxDSP is unreachable, open the tab again to retry.
- **Back** closes the open dialog, then goes to the previous page and finally to the tab you came from.

## The phone's signal path

In the [player](player.md), tap the format to open the phone's [signal path](../luxdsp/signal-path.md). The last step, **This phone · Android**, replaces the **Device** step and, with an Android driver, the **Volume** step as well. It shows the output, the driver, any underruns and how the phone is playing:

- *Exclusive* or *Shared*: whether the driver has exclusive use of the output or shares it with other Android apps.
- The format, or *Requested … → granted …* if Android granted a different format from the one requested.
- The volume. With an Android driver, this is the Android media volume, such as *Android volume 4/15*, or *Muted* if you muted it in the app. With the USB driver, it is *Hardware volume*, *Software volume* or *Fixed volume*.

## Android System WebView too old

The pages need Android System WebView 114 or later. With an older version, the tab shows this message:

> **The LuxDSP pages need Android System WebView 114 or later; this phone has version N. Update Android System WebView from the Play Store.**

Update it from the Play Store, close LuxDroid with [Settings → Exit](settings.md#exit), then open it again.
