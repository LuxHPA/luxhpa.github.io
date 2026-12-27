# LMS plugin

The LuxDSP plugin installs LuxDSP on the computer running Lyrion Music Server (LMS) and starts it with LMS. It also adds the conversion rules that let LMS send your music files to LuxDSP in their original format. It requires LMS 9.0 or later.

## Add the plugin to LMS

1. In the LMS web interface, open **Settings → Manage Plugins**.
2. In **Additional Repositories**, at the bottom of the page, enter this address and apply the change:

    ```text
    https://github.com/LuxHPA/luxdsp/releases/latest/download/repo.xml
    ```

3. Select **LuxDSP** in the list of 3rd party plugins and apply the change. When LMS warns you that the plugin comes from an additional repository, confirm.
4. When LMS shows "Please restart Lyrion Music Server for the changes to take effect.", restart it.

    On Windows, LMS 9.1 does not start again after this restart. Start it from **Services** (*Lyrion Music Server*) or from **Manage Lyrion Music Server Service** in the Start menu.

To open the plugin settings, click **Settings** next to LuxDSP in **Manage Plugins**.

![The settings of the LuxDSP plugin in LMS](../../assets/screenshots/lms-plugin-settings.png)

## Install and run LuxDSP

First, install the [system libraries](#system-libraries). Then, in the plugin settings, click **Install**. The plugin downloads the latest version of LuxDSP, verifies it, installs it and starts it. If you see "LuxDSP is not available for this system.", there is no LuxDSP release for the system LMS runs on.

- **Start with LMS**: if **Start LuxDSP with LMS** is on, LuxDSP starts every time LMS starts. It is on by default.
- **Status**: shows *Running* or *Stopped*, with a **Stop** or **Start** button. While LuxDSP is running, it also shows one of these:
    - *audio ready*
    - *audio not ready, see the LuxDSP interface*: there is a problem with the [DSP engine](../settings.md#dsp-engine).
    - *not responding*
- **Open the LuxDSP interface**: opens the LuxDSP admin pages, on port 8790 of the computer running LMS. Continue with [First start](../first-start.md).

LuxDSP stops when LMS stops. If LuxDSP stops unexpectedly, the plugin restarts it within 30 seconds. If you click **Stop**, it remains stopped until you click **Start** or LMS starts again.

## Conversion rules

With the plugin's conversion rules, LMS sends files to LuxDSP in their original format, and LuxDSP decodes them. The rules cover FLAC, WAV, AIFF, ALAC and AAC in MP4, AAC, Ogg Vorbis, Opus, FLAC in Ogg, WavPack, Monkey's Audio, Musepack, MP3, DSF and DFF.

There are two exceptions: LMS decodes MP4 files whose index comes after the audio data, and converts DSD WavPack files to DSF.

In LMS, these are the LuxPlayer rules in **Settings → Advanced → File Types**. If you turned some of them off there, click **Restore** under **Conversion rules** in the plugin settings to turn them all back on.

## System libraries

LuxDSP needs some system libraries that the plugin does not install. Install them before you click **Install**:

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

On Linux, LuxDSP stops as soon as it starts if ICU or OpenSSL is missing. If ALSA (`libasound2`, `alsa-lib`) is missing, it runs, but the status shows *audio not ready*. To process audio on a GPU, you also need the Vulkan libraries: see [Vulkan dependencies](../vulkan.md).

## Updates

To update LuxDSP, click **Check for updates**. If the plugin shows *Available:* with a new version, click **Update**. LuxDSP restarts with the new version.

To update the plugin itself, use **Manage Plugins**, as for any other LMS plugin.

If something goes wrong, the plugin shows the error, for example *Download failed* or *The downloaded file does not match its checksum*. The error is also in the LMS log.

## File locations

| What | Where |
|---|---|
| The program | `LuxDSP/server` in the LMS cache folder |
| The database and the other LuxDSP files | `LuxDSP` in the LMS preferences folder |
| The log | `luxdsp.log` in the LMS log folder |

To find these folders, open the **Information** page in LMS.

## Network

LuxDSP accepts connections from your network on port 8790. On Windows, the plugin adds an inbound firewall rule named *LuxDSP* for it. To use a different address or port, set `LUXDSP_BIND` in the LMS environment: see [Configuration](../configuration.md).

## LMS in Docker

If LMS runs in a Docker container, the plugin only adds the conversion rules. Its settings show "The conversion rules for LuxPlayer are active." and the **Restore** button. Run LuxDSP in its own container: see [Docker](docker.md).
