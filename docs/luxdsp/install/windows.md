# Windows

On Windows, LuxDSP is an app with an icon in the notification area. The server runs while the app is open.

## Prerequisite: Visual C++ Redistributable

Before you install LuxDSP, install the [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) for your computer's architecture, X64 or ARM64. The DSP engine, sox_ng2, needs its `vcomp140.dll` file.

If it is missing, LuxDSP opens but cannot process audio. The tray icon shows *Running, DSP engine unavailable*, and [Settings → DSP engine](../settings.md#dsp-engine) shows **SoX CPU** as *Unavailable*. Install the redistributable, then restart LuxDSP.

## Install

1. Download the installer for your computer:
    - [`luxdsp-windows-x86_64.msi`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-x86_64.msi) for x64;
    - [`luxdsp-windows-arm64.msi`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-arm64.msi) for ARM64.
2. Open the MSI. If Microsoft Defender SmartScreen shows "Windows protected your PC", choose **More info**, then **Run anyway**.
3. When User Account Control asks for permission, choose **Yes**.

LuxDSP is installed in `C:\Program Files\LuxDSP`, with the manual and the licenses in `doc\`. The installer also adds two inbound rules to Windows Firewall: "LuxDSP TCP 8790", which allows browsers and players to connect, and "LuxDSP server", which allows LuxPlayer to find LuxDSP and Roon to connect over [RAAT](../settings.md#connection).

## Start and quit

Open **LuxDSP** from the Start menu. The server starts on port 8790, and the LuxDSP icon appears in the notification area. Click the icon to open the admin pages in your browser, then continue with [First start](../first-start.md).

To stop the server and close the app, right-click the icon and choose **Quit**. For the other items in the menu, see [Tray icon](../tray-icon.md).

### Start with Windows

To start LuxDSP every time you sign in, add a shortcut to the Startup folder:

1. Press ++win+r++, type `shell:startup` and press ++enter++. The Startup folder opens.
2. Open the Start menu, right-click **LuxDSP** and choose **More → Open file location**.
3. Copy the **LuxDSP** shortcut into the Startup folder.

You can then turn this on or off in **Settings → Apps → Startup**.

## Data and log

LuxDSP stores its database, `luxdsp.sqlite3`, its other files and its log, `luxdsp.log`, in `%LOCALAPPDATA%\LuxDSP`. Each Windows user who opens LuxDSP has a separate folder. When the log reaches 5 MB, it is renamed `luxdsp.log.1`, replacing the previous one. You can also read the log in [Diagnostics](../diagnostics.md).

To change startup settings, such as the reverse proxy for remote access, set `LUXDSP_*` environment variables for your user: see [Configuration](../configuration.md#windows-and-macos).

## Update and uninstall

To update, quit LuxDSP and open the new MSI.

To uninstall, quit LuxDSP and remove **LuxDSP** from **Settings → Apps → Installed apps**. To also remove its data, delete the folder `%LOCALAPPDATA%\LuxDSP`.
