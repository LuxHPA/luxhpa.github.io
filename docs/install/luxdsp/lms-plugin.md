# LMS plugin

The LuxDSP plugin installs LuxDSP next to Lyrion Music Server (LMS) 9.0 or later and runs it as long as LMS runs. It also carries the conversion rules with which LMS sends the files to LuxDSP as they are.

## Add the plugin to LMS

1. In the LMS web interface open **Settings → Manage Plugins**.
2. In **Additional Repositories**, at the bottom of the page, enter the address of the LuxHPA repository and apply:

    ```text
    https://github.com/LuxHPA/luxdsp/releases/latest/download/repo.xml
    ```

3. **LuxDSP** appears among the 3rd party plugins. Select it and apply.
4. Restart LMS when it asks: "Please restart Lyrion Music Server for the changes to take effect."

The plugin settings open from the **Settings** link of LuxDSP in **Manage Plugins**.

![The settings of the LuxDSP plugin in LMS](../../assets/screenshots/lms-plugin-settings.png)

## Install and run LuxDSP

**LuxDSP** shows *Not installed* at first. On a system outside the releases of LuxDSP it reads "LuxDSP is not available for this system." **Install** downloads the LuxDSP release for the system LMS runs on, checks it against the `SHA256SUMS` file of the release and installs it. The line shows the step in progress: *Looking for the latest version…*, *Downloading…*, *Installing…*. Once installed, LuxDSP starts.

- **Start with LMS**: with **Start LuxDSP with LMS** on, LuxDSP starts every time LMS starts. On at first.
- **Status**: *Running* or *Stopped*, with **Stop** or **Start**. While LuxDSP runs, the line adds what its health check answers: *audio ready*, *audio not ready, see the LuxDSP interface* (the DSP engine has a problem: see [DSP engine](../../luxdsp/settings.md#dsp-engine)) or *not responding*.
- **Open the LuxDSP interface** opens the LuxDSP admin on port 8790 of the LMS computer. Continue with [First start](../first-start.md).

LuxDSP runs as a process of LMS. When it stops on its own, the plugin starts it again within 30 seconds; **Stop** keeps it stopped until **Start** or the next start of LMS.

## System libraries

LuxDSP uses some libraries of the system, which the plugin does not install. Install them before **Install**:

| System | Command |
|---|---|
| Debian 12 | `sudo apt install libicu72 libasound2 libssl3` |
| Debian 13 | `sudo apt install libicu76 libasound2t64 libssl3t64` |
| Ubuntu 22.04 | `sudo apt install libicu70 libasound2 libssl3` |
| Ubuntu 24.04 | `sudo apt install libicu74 libasound2t64 libssl3t64` |
| Fedora | `sudo dnf install libicu alsa-lib openssl-libs` |
| FreeBSD 15 | `pkg install icu krb5 libinotify` |
| macOS | Nothing to install. |
| Windows | The Visual C++ Redistributable: see [Windows](windows.md#prerequisite-visual-c-redistributable). |

On Linux, without ICU or OpenSSL LuxDSP stops as soon as it starts; without ALSA (`libasound2`, `alsa-lib`) it runs, and the status reads *audio not ready*. The DSP engine on a GPU also needs the Vulkan libraries: see [Vulkan dependencies](vulkan.md).

## Updates

LuxDSP updates when you ask. **Check for updates** reads the latest release: the line shows *Up to date*, or *Available:* with the version and **Update**. **Update** installs the new version as **Install** does and restarts LuxDSP. The data and the settings of LuxDSP stay.

The plugin itself updates from **Manage Plugins**, as every LMS plugin does.

An error of the last action shows under the line, for example *Download failed* or *The downloaded file does not match its checksum*, with the detail. The LMS log holds the same lines.

## Where the files go

| What | Where |
|---|---|
| The program, with sox_ng2 and the web interface | `LuxDSP/server` in the cache folder of LMS |
| The database and the files of LuxDSP | `LuxDSP` in the preferences folder of LMS |
| The log | `luxdsp.log` in the log folder of LMS |

The **Information** page of LMS shows these folders.

## Network

The plugin starts LuxDSP on all the interfaces of the computer, on ports 8790, 8791 and 8792, without an admin password, so the players and the browsers of the network reach it. The three addresses come from `LUXDSP_BIND`, `LUXDSP_PLAYER_CONTROL_BIND` and `LUXDSP_PLAYER_AUDIO_BIND` when they are in the environment of LMS: see [Configuration](configuration.md).

## LMS in Docker

With LMS in a Docker container, the plugin carries only the conversion rules: its settings read "The conversion rules for LuxPlayer are active." LuxDSP runs in its own container: see [Docker](docker.md).
