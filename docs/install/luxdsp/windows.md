# Windows

On Windows LuxDSP is an app: it starts when you open it, sits in the notification area of the taskbar, and stops when you quit it from there.

## Prerequisite: Visual C++ Redistributable

The DSP engine, sox_ng2, uses `vcomp140.dll`, the OpenMP runtime of the [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist). Install the redistributable for the architecture of the computer, X64 or ARM64, before LuxDSP. Without it sox_ng2 stops at its start; LuxDSP runs, the tray icon reads *Running, DSP engine unavailable*, and [Settings → DSP engine](../../luxdsp/settings.md#dsp-engine) shows **SoX CPU** as *Unavailable*. Installing the redistributable and restarting LuxDSP brings the engine up.

## Install

1. Download the installer for the processor of the computer:
    - [`luxdsp-windows-x86_64.msi`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-x86_64.msi) for x64;
    - [`luxdsp-windows-arm64.msi`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-arm64.msi) for ARM64.
2. Open the MSI. The installer carries no digital signature, so Microsoft Defender SmartScreen shows "Windows protected your PC". Choose **More info**, then **Run anyway**.
3. Accept the request of User Account Control. The installer shows its progress and closes when it is done.

The installer puts:

- the program in `C:\Program Files\LuxDSP`: the app `luxdsp-tray.exe`, the server with sox_ng2 and the web interface in `server\`, the manual and the licenses in `doc\`;
- **LuxDSP** in the Start menu;
- three inbound rules in Windows Firewall, "LuxDSP TCP 8790", "LuxDSP TCP 8791" and "LuxDSP TCP 8792", which let the players and the browsers of the network reach LuxDSP.

## Start and quit

Open **LuxDSP** from the Start menu. The server starts on all the interfaces of the computer, on ports 8790, 8791 and 8792, without an admin password, and the LuxDSP icon appears in the notification area. A left click on the icon opens the admin in the browser; a right click opens its menu, with the state of the server, **Open LuxDSP**, the version and **Quit**. The menu is described in [Tray icon](../../luxdsp/tray-icon.md).

**Quit** stops the server and closes the app. Opening LuxDSP while it already runs opens the admin.

Continue with [First start](../first-start.md).

### Start with Windows

LuxDSP starts when you open it. To start it at every sign-in, put a shortcut to it in the Startup folder:

1. Press ++win+r++, type `shell:startup` and press ++enter++: the Startup folder opens.
2. Open the Start menu, right-click **LuxDSP** and choose **More → Open file location**.
3. Copy the **LuxDSP** shortcut into the Startup folder.

**Settings → Apps → Startup** then lists LuxDSP, with a switch that turns its start on and off.

## Data and log

LuxDSP keeps its data in `%LOCALAPPDATA%\LuxDSP` of the user who opens it: the database `luxdsp.sqlite3`, the other files of the server, and the log `luxdsp.log`, which moves to `luxdsp.log.1` at 5 MB. The log is also in [Diagnostics](../../luxdsp/diagnostics.md).

The settings LuxDSP reads at startup, such as the admin password, come from `LUXDSP_*` environment variables of the user: see [Configuration](configuration.md#windows-and-macos).

## Update and uninstall

To update, quit LuxDSP, download the new MSI and open it: it replaces the installed version. The data in `%LOCALAPPDATA%\LuxDSP` stays.

To uninstall, quit LuxDSP and remove **LuxDSP** in **Settings → Apps → Installed apps**. The program, the Start menu entry and the firewall rules go away; the data in `%LOCALAPPDATA%\LuxDSP` stays, and you delete the folder to remove it.
