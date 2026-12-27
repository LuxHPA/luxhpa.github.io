# Configuration

LuxDSP reads its startup settings from `LUXDSP_*` environment variables. All other settings, such as the music server and audio processing, are in the LuxDSP admin pages. After you change a variable, restart LuxDSP.

If a value is invalid, LuxDSP does not start. The log shows the variable and the reason, for example "LUXDSP_PLAYER_TIMEOUT_MS must be at least three heartbeat intervals and at most 300000".

## Variables

| Variable | Meaning | Server default |
|---|---|---|
| `LUXDSP_BIND` | The address and port LuxDSP listens on for browsers and players | `127.0.0.1:8790` |
| `LUXDSP_TRUSTED_PROXIES` | The reverse proxies used for [remote access](remote-access.md): IP addresses or networks, such as `192.168.1.2` or `172.17.0.0/16`, separated by commas | Not set: remote access is off |
| `LUXDSP_PLAYER_HEARTBEAT_INTERVAL_MS` | How often LuxDSP sends a heartbeat to each player, from 250 to 60000 ms | `2000` |
| `LUXDSP_PLAYER_TIMEOUT_MS` | How long a player can be silent before LuxDSP closes its connection, from three heartbeat intervals to 300000 ms. The player then has 60 seconds to resume its session. | `10000` |
| `LUXDSP_DATA_DIR` | The folder for the database and the other LuxDSP files. LuxDSP creates it at startup. | `data` in the working folder |
| `LUXDSP_SOX_PATH` | The path of the sox_ng2 executable | `sox_ng2` next to `luxdsp` |
| `LUXDSP_LOG_FILE` | A file to write the log to, in addition to the standard output. When it reaches 5 MB, it is renamed with `.1` at the end and a new file is started. | Not set: standard output only |
| `LUXDSP_LOG_LEVEL` | The [log level](#log-level) | Not set: the level chosen in [Diagnostics](diagnostics.md), or `info` |
| `LUXDSP_EXIT_ON_STDIN_CLOSE` | If `true`, LuxDSP stops when its standard input closes. The Windows and macOS app sets it for the server it starts. | `false` |
| `DOTNET_BUNDLE_EXTRACT_BASE_DIR` | The folder where the `luxdsp` executable extracts its native libraries the first time it starts. Set it if the user running LuxDSP has no writable home folder. | Chosen by .NET |

In `LUXDSP_BIND`, use `0.0.0.0` to accept connections from the network, or `127.0.0.1` to accept them only from the same computer. When LuxDSP accepts connections from the network, it also listens on UDP port 8790 so that [LuxPlayer can find it](../luxplayer/other-options.md#connection-w-and-discovery).

For on/off variables, use `true`, `yes` or `1`, and `false`, `no` or `0`.

### Log level

`LUXDSP_LOG_LEVEL` accepts one or more of these values, separated by commas:

- A level for the whole server. From least to most detailed: `off`, `error`, `warn`, `info`, `debug`.
- `target=level`, for one part of the server. The targets are `luxdsp` for LuxDSP itself, and `microsoft` and `system` for the .NET libraries, which log only errors by default.

For example, `info` or `luxdsp=debug,microsoft=warn`. While the variable is set, [Diagnostics](diagnostics.md) shows *Set when the server started*.

## Remote access password

The remote access password and two-step verification are set in [Settings → Remote access](settings.md#remote-access), from your home network. See [Remote access](remote-access.md).

## Default values by installation type

Each installation sets some of these variables. To override them, set your own values in the place shown in the last column. With the LMS plugin, you cannot change the data folder and the log file.

| Installation | Listens on | Data | Log file | Where to set variables |
|---|---|---|---|---|
| [LMS plugin](install/lms-plugin.md) | `0.0.0.0`, port 8790 | `LuxDSP` in the LMS preferences folder | `luxdsp.log` in the LMS log folder | The LMS environment |
| [Windows](install/windows.md) | `0.0.0.0`, port 8790 | `%LOCALAPPDATA%\LuxDSP` | `luxdsp.log` in the data folder | Your user environment variables |
| [macOS](install/macos.md) | `0.0.0.0`, port 8790 | `~/Library/Application Support/LuxDSP` | `luxdsp.log` in the data folder | `launchctl setenv` |
| [Linux deb, rpm](install/linux.md) | `0.0.0.0`, port 8790 | `/var/lib/luxdsp` | `/var/lib/luxdsp/luxdsp.log` | `/etc/luxdsp/luxdsp.env` |
| [FreeBSD](install/freebsd.md) | `0.0.0.0`, port 8790 | `/var/db/luxdsp` | `/var/db/luxdsp/luxdsp.log` | `/usr/local/etc/luxdsp.env` |
| [Docker](install/docker.md) | `0.0.0.0`, port 8790 on the host | `/data`, the volume | The container output | `environment` in the Compose file |

### Windows and macOS

- **Windows**: search for **Edit environment variables for your account** in the Start menu and add the variable under **User variables**. Then quit LuxDSP and open it again.
- **macOS**: set the variable in Terminal, then quit LuxDSP and open it again:

    ```sh
    launchctl setenv LUXDSP_TRUSTED_PROXIES 192.168.1.2
    ```

    The value lasts until you log out.
