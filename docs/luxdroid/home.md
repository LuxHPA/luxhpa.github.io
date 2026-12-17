# LuxDroid

LuxDroid does two jobs at once:

- **It is a LuxDSP player.** The phone plays what LuxDSP sends: on a USB DAC through its own USB driver, on the built-in DAC, or wherever Android plays media. LuxDSP applies the DSP profile and the conversions of the phone as for any other player.
- **It is a remote of the music server.** **Home**, **Library** and **Search** browse the music server through LuxDSP, and play on the phone. Sorting, playlist editing, radio and favorites appear where the music server offers them; see [Library](library.md) and [Player](player.md).

The **DSP** tab is the administration of LuxDSP inside the app: see [DSP](dsp.md). **Settings** holds what the phone plays with: the LuxDSP it connects to, the output and its driver, the volume, and the behavior with calls and other apps; see [Settings](settings.md) and [Output drivers](output-drivers.md). The player keeps running in the background; see [Notification and remote controls](notification.md).

![Home with its shelves](../assets/screenshots/luxdroid-home.webp)

## Messages

Browsing and playing need LuxDSP, its connection to the music server, and the player of the phone listed on the music server. While one of them is missing, Home shows the player of the phone with the reason in place of the title; the reason clears by itself once the cause is gone. With LuxDSP not reachable, Home also shows its address, **Retry**, which tries again at once, and **Settings**, which opens [Settings → Source](settings.md#source).

| Message | What to do |
|---|---|
| **LuxDSP not reachable** | LuxDSP does not answer at the address of [Settings → Source](settings.md#source); LuxDroid keeps trying. Check that LuxDSP runs, that the address matches it, and, with the address of the home network, that the phone is on that network. |
| **Sign in to LuxDSP** | The address goes through the reverse proxy and LuxDSP asks for the sign-in. Tap the message and sign in; see [Sign-in](settings.md#sign-in). |
| **LuxDSP refused this phone: update LuxDroid (protocol N, LuxDSP M)** | LuxDSP speaks a newer version of the protocol of the players. Install the latest LuxDroid. N is the protocol version of the phone, M the one of LuxDSP. |
| **LuxDSP refused this phone: update LuxDSP (protocol N, LuxDSP M)** | LuxDroid speaks a newer version of the protocol of the players. Update LuxDSP to the latest version. |
| **No music server connected** | LuxDSP has no connection to control the music server. Set **Control** in the source settings of LuxDSP; see [Settings](../luxdsp/settings.md) in the LuxDSP guide. |
| **The music server rejected the credentials** | Correct the credentials of **Control** in the source settings of LuxDSP. |
| **Music server unreachable** | LuxDSP does not reach the music server. Check that the music server runs and that the source settings of LuxDSP point to it. |
| *Waiting for the output* | The output chosen is not connected: connect it, or choose another one in [Settings → Output](settings.md#output). |
| *LuxDroid needs access to the local network* | LuxDSP is on the local network, and from Android 17 LuxDroid needs its permission: allow it when the app asks. After a refusal the app does not ask again by itself: tap the message to be asked again, or, once Android no longer asks, to open the Android settings of the app, where you grant it under **Permissions**. Once it is granted the message clears within a few seconds, or, when Android has meanwhile suspended LuxDroid in the background, as soon as LuxDroid opens again. See [Installing LuxDroid](../install/luxdroid.md#permissions). |
| *Waiting for the access to the DAC* | Tap **Request access** on the **Phone player** row of [Settings](settings.md#phone-player) and accept the request of Android. |
| *Stopped* | The player of the phone is off: turn on **Phone player** in [Settings](settings.md#phone-player). |
| **The phone does not appear on** followed by the name of the music server | The player of the phone is connected to LuxDSP and waits for the music server to list it, under the name of [Settings → Advanced](settings.md#advanced). |

The protocol refusals also show in [Recently rejected players](../luxdsp/players.md#recently-rejected-players) of the LuxDSP administration.
