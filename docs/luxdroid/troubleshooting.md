# Troubleshooting

While LuxDroid cannot browse or play, Home shows the player of the phone with the reason in place of the title. The reason clears by itself once the cause is gone.

## LuxDSP

| You see | What to do |
|---|---|
| **LuxDSP not reachable** | Check that LuxDSP runs and that the address in [Settings → Source](settings.md#source) matches it; with an address of the home network, check that the phone is on that network. **Retry** tries again at once, **Settings** opens [Settings → Source](settings.md#source). |
| **Sign in to LuxDSP** | Tap the message and sign in; see [Sign-in](settings.md#sign-in). |
| **LuxDSP refused this phone: update LuxDroid** | Install the latest LuxDroid; see [Installing LuxDroid](../install/luxdroid.md#install). |
| **LuxDSP refused this phone: update LuxDSP** | Update LuxDSP to the latest version. |

The refusals also show in [Recently rejected players](../luxdsp/players.md#recently-rejected-players) of the LuxDSP administration.

## Music server

| You see | What to do |
|---|---|
| **No music server connected** | Set **Control** in the source settings of LuxDSP; see [Settings → Control](../luxdsp/settings.md#control) in the LuxDSP guide. |
| **The music server rejected the credentials** | Correct the credentials of **Control** in the source settings of LuxDSP. |
| **Music server unreachable** | Check that the music server runs and that the source settings of LuxDSP point to it. |

## Phone player

| You see | What to do |
|---|---|
| *Waiting for the output* | Connect the output chosen, or choose another one in [Settings → Output](settings.md#output). |
| *LuxDroid needs access to the local network* | Allow it when the app asks. After a refusal, tap the message: Android asks again, or, if it does not, the Android settings of the app open, where you grant it under **Permissions**. |
| *Waiting for the access to the DAC* | Tap **Request access** on the **Phone player** row of [Settings](settings.md#phone-player) and accept the request of Android. |
| *Stopped* | Turn on **Phone player** in [Settings](settings.md#phone-player). |

## Android Auto

With **Open LuxDroid** next to the message, park the car, tap it, and go on on the phone.

| The car shows | What to do |
|---|---|
| **Sign in to LuxDSP** | Sign in; see [Sign-in](settings.md#sign-in). |
| *LuxDroid needs access to the local network* | Allow it in the app, as in [Phone player](#phone-player). |
| *No source* | Fill in [Settings → Source](settings.md#source). |
| *Waiting for the access to the DAC* | Tap **Request access** on the **Phone player** row of [Settings](settings.md#phone-player) and accept the request of Android. |
| **LuxDSP not reachable** | As in [LuxDSP](#luxdsp); see also the [Requirements](android-auto.md#requirements) of Android Auto. |
| **LuxDSP refused this phone: update LuxDroid**, or **update LuxDSP** | As in [LuxDSP](#luxdsp). |
| **No music server connected**, **The music server rejected the credentials**, **Music server unreachable** | As in [Music server](#music-server). |
| *Stopped* | Give the command again from the car. |
