# Tray icon

On Windows and macOS, LuxDSP installed with the [MSI](../install/luxdsp/windows.md) or the [disk image](../install/luxdsp/macos.md) runs as an app with an icon: in the notification area of the taskbar on Windows, in the menu bar on macOS. The app starts the server, shows its state and stops it. The texts follow the language of the system, English or Italian.

=== "Windows"

    ![The menu of the LuxDSP icon on Windows](../assets/screenshots/luxdsp-tray-windows.png)

    A left click on the icon opens the admin in the browser, a right click opens the menu.

=== "macOS"

    ![The menu of the LuxDSP icon in the macOS menu bar](../assets/screenshots/luxdsp-tray-macos.png)

    A click on the icon opens the menu.

## The menu

- **The state of the server**, the first line. It reads the server every three seconds.
- **Open LuxDSP** opens the admin in the default browser, at `http://127.0.0.1:8790/`.
- **The version** of LuxDSP.
- **Quit** stops the server in order, within 25 seconds, and closes the app.

Opening LuxDSP again while it runs opens the admin. One LuxDSP app runs for each user.

## States

| State | Meaning | What to do |
|---|---|---|
| *Starting…* | The server is starting. | Wait a few seconds. |
| *Running* | The server answers and its DSP engine is ready. | — |
| *Running, DSP engine unavailable* | The server answers and sox_ng2 cannot process audio. | Open the admin: [Settings → DSP engine](settings.md#dsp-engine) names the problem. On Windows, sox_ng2 needs the [Visual C++ Redistributable](../install/luxdsp/windows.md#prerequisite-visual-c-redistributable). |
| *Port 8790 already in use* (or 8791, 8792) | Another program holds a port of LuxDSP, and the server stopped. | Close that program, often another LuxDSP such as the one of the [LMS plugin](../install/luxdsp/lms-plugin.md), then **Quit** and open LuxDSP again. Another port is set with the variables of [Configuration](../install/luxdsp/configuration.md). |
| *Server stopped: …* | The server stopped on an error, which the line quotes, such as an invalid variable. | Correct the cause, then **Quit** and open LuxDSP again. The log file has the details. |
| *Server stopped (exit code …)* | The server stopped with that exit code. | Read the log file, then **Quit** and open LuxDSP again. |
| *Could not start the server: …* | The app could not run the server, for the reason quoted. | Install LuxDSP again. |
| *Stopping…* | **Quit** is stopping the server. | — |

The log file is `luxdsp.log` in the data folder: `%LOCALAPPDATA%\LuxDSP` on Windows, `~/Library/Application Support/LuxDSP` on macOS. While the server runs, the same log is in [Diagnostics](diagnostics.md).
