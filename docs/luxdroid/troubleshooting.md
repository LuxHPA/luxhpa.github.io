# Troubleshooting

If LuxDroid cannot browse or play music, Home shows the reason in place of the track title. The message disappears when the problem is solved.

## LuxDSP

| Message | What to do |
|---|---|
| **LuxDSP not reachable** | Check that LuxDSP is running and that the address in [Settings → Source](settings.md#source) is correct. If it is a home network address, check that the phone is connected to that network. Tap **Retry** to try again, or **Settings** to open [Settings → Source](settings.md#source). |
| **Sign in to LuxDSP** | Tap the message and sign in. See [Sign-in](settings.md#sign-in). |
| **LuxDSP refused this phone: update LuxDroid (…)** | Install the latest version of LuxDroid. See [Installing LuxDroid](install.md#install). |
| **LuxDSP refused this phone: update LuxDSP (…)** | Update LuxDSP to the latest version. |

If LuxDSP refuses the phone, the phone also appears in [Recently rejected players](../luxdsp/players.md#recently-rejected-players) on the LuxDSP admin pages.

## Music server

| Message | What to do |
|---|---|
| **No music server connected** | Set **Control** in the LuxDSP source settings. See [Settings → Control](../luxdsp/settings.md#control) in the LuxDSP guide. |
| **The music server rejected the credentials** | Correct the **Control** credentials in the LuxDSP source settings. |
| **Music server unreachable** | Check that the music server is running and that the LuxDSP source settings point to it. |

## Phone player

| Message | What to do |
|---|---|
| *Waiting for the output* | Connect the selected output, or choose another one in [Settings → Output](settings.md#output). |
| *LuxDroid needs access to the local network* | Allow access when the app asks. If you denied it, tap the message to be asked again. If the app's Android settings open instead, allow access under **Permissions**. |
| *Waiting for the access to the DAC* | In [Settings](settings.md#phone-player), tap **Request access** in the **Phone player** row and accept the Android request. |
| *Stopped* | Turn on **Phone player** in [Settings](settings.md#phone-player). |

## Android Auto

If **Open LuxDroid** appears next to the message, park the car, tap it and continue on the phone.

| Message in the car | What to do |
|---|---|
| **Sign in to LuxDSP** | Sign in. See [Sign-in](settings.md#sign-in). |
| *LuxDroid needs access to the local network* | Allow access in the app, as described in [Phone player](#phone-player). |
| *No source* | Enter the LuxDSP address in [Settings → Source](settings.md#source). |
| *Waiting for the access to the DAC* | In [Settings](settings.md#phone-player), tap **Request access** in the **Phone player** row and accept the Android request. |
| **LuxDSP not reachable** | See [LuxDSP](#luxdsp) above and the Android Auto [Requirements](android-auto.md#requirements). |
| **LuxDSP refused this phone: update LuxDroid (…)**, or **update LuxDSP (…)** | See [LuxDSP](#luxdsp) above. |
| **No music server connected**, **The music server rejected the credentials**, **Music server unreachable** | See [Music server](#music-server) above. |
| *Stopped* | Press play again, or repeat your last action, in the car. |
