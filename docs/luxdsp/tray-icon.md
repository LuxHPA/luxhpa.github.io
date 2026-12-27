# Tray icon

If you installed LuxDSP with the [Windows installer](install/windows.md) or as a [macOS app](install/macos.md), it has an icon in the notification area on Windows or in the menu bar on macOS. Use it to check the state of the server, open LuxDSP or quit it. The menu is in English or Italian, depending on your system language.

=== "Windows"

    ![The menu of the LuxDSP icon on Windows](../assets/screenshots/luxdsp-tray-windows.png)

    Click the icon to open LuxDSP in your browser. Right-click it to open the menu.

=== "macOS"

    ![The menu of the LuxDSP icon in the macOS menu bar](../assets/screenshots/luxdsp-tray-macos.png)

    Click the icon to open the menu.

## The menu

- The first line shows the [state of the server](#states), updated every three seconds.
- **Open LuxDSP** opens the admin pages in your default browser, at `http://127.0.0.1:8790/`.
- The next line shows the version of LuxDSP.
- **Quit** stops the server and closes the app. This can take up to 25 seconds.

If you open LuxDSP again while it is running, the admin pages open in your browser.

## States

| State | Meaning | What to do |
|---|---|---|
| *Starting…* | The server is starting. | Wait a few seconds. |
| *Running* | The server and the DSP engine are ready. | — |
| *Running, DSP engine unavailable* | The server is running, but sox_ng2 cannot process audio. | Open LuxDSP and check [Settings → DSP engine](settings.md#dsp-engine), which shows the problem. On Windows, sox_ng2 needs the [Visual C++ Redistributable](install/windows.md#prerequisite-visual-c-redistributable). |
| *Port 8790 already in use* | Another program is using the LuxDSP port, and the server has stopped. | Close that program. It is often another LuxDSP, such as the one installed by the [LMS plugin](install/lms-plugin.md). Then click **Quit** and open LuxDSP again. To use a different port, see [Configuration](configuration.md). |
| *Server stopped: …* | The server stopped because of the error shown, such as an invalid variable. | Fix the problem, then click **Quit** and open LuxDSP again. For details, check the log file. |
| *Server stopped (exit code …)* | The server stopped with the exit code shown. | Check the log file, then click **Quit** and open LuxDSP again. |
| *Could not start the server: …* | The app could not start the server, for the reason shown. | Reinstall LuxDSP. |
| *Stopping…* | The server is stopping after you clicked **Quit**. | — |

The log file is `luxdsp.log`, in `%LOCALAPPDATA%\LuxDSP` on Windows and in `~/Library/Application Support/LuxDSP` on macOS. While the server is running, you can also read the log in [Diagnostics](diagnostics.md).
