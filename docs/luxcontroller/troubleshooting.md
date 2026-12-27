# Troubleshooting

## LuxDSP

| You see | What to do |
|---|---|
| **LuxDSP not found** | Check that LuxDSP is running. If it is on another network or VLAN, [enter its address](settings.md#choose-luxdsp) |
| **More than one LuxDSP found** | [Enter the address](settings.md#choose-luxdsp) of the one you want to use |
| **LuxDSP not reachable** | Check that LuxDSP is running and that the address in [Settings](settings.md#choose-luxdsp) is correct |
| **LuxDSP asks for a sign-in** | In [Settings](settings.md#choose-luxdsp), enter the home network address of LuxDSP, which replaces the address of its reverse proxy |

## Music server and players

| You see | What to do |
|---|---|
| **No music server connected** | Set **Control** in [LuxDSP → Settings](../luxdsp/settings.md#control) |
| **The music server rejected the credentials** | Correct **LMS user** and **LMS password** in [LuxDSP → Settings](../luxdsp/settings.md#control) |
| **Music server unreachable** | Check that the music server is running and that its address in [LuxDSP → Settings](../luxdsp/settings.md#source) is correct |
| **No players** | [Activate a player](../luxdsp/output.md#activate-a-player) in LuxDSP and check that it is turned on |
| *… does not appear on …* | With Roon, enable the player in Roon, under **Settings → Audio** |

## This computer as a player

This section applies to Windows and macOS.

| Problem | What to do |
|---|---|
| The computer is not listed in LuxDSP, under **Players** | Turn on [**Play on this computer**](settings.md#play-on-this-computer) and check that LuxController is connected to [the right LuxDSP](settings.md#choose-luxdsp) |
| The computer is not listed among the players in LuxController | [Activate it](../luxdsp/output.md#activate-a-player) in LuxDSP |

## Windows and macOS app

| Problem | What to do |
|---|---|
| The app asks for **Microsoft Edge WebView2 Runtime** | Install the [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) from Microsoft, then open LuxController again |
| **Could not start the server** or **Server stopped** | Close LuxController and open it again. If it happens again, check `luxcontroller.log`, in `%LOCALAPPDATA%\LuxController` on Windows and in `~/Library/Application Support/LuxController` on macOS |
| On macOS, LuxDSP is not found or not reachable | Turn on **LuxController** in **System Settings → Privacy & Security → Local Network** |

## Web browser

| Problem | What to do |
|---|---|
| The page does not open | Check that LuxController is running and that the firewall on its computer allows port 8791 |
| The browser shows error 403 | Connect from your home network, using the address of the computer running LuxController. Over a VPN, your computer needs a private address. Addresses from `100.64.0.0` to `100.127.255.255`, which Tailscale uses, are refused |
| **Connection to LuxController lost** | Check that the computer running LuxController is on and connected to the network |
