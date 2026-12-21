# Configuration

LuxDSP reads a few settings at startup, from `LUXDSP_*` environment variables: the address it listens on, the reverse proxy of the remote access, the timing of the players, the folders and the log. Everything else, such as the music server and the processing, is set in the admin and kept in the database. A change to a variable applies at the next start of the server.

An invalid value stops the start, and the log names the variable and the reason, for example "LUXDSP_PLAYER_TIMEOUT_MS must be at least three heartbeat intervals and at most 300000".

## Variables

| Variable | Meaning | Default of the server |
|---|---|---|
| `LUXDSP_BIND` | The address and port of the web interface, its API, the live updates and the players | `127.0.0.1:8790` |
| `LUXDSP_TRUSTED_PROXIES` | The reverse proxies that reach LuxDSP from outside the home: IP addresses or networks, such as `192.168.1.2` or `172.17.0.0/16`, separated by commas | Unset: no remote access |
| `LUXDSP_PLAYER_HEARTBEAT_INTERVAL_MS` | The time between two heartbeats the server sends to a player, from 250 to 60000 ms | `2000` |
| `LUXDSP_PLAYER_TIMEOUT_MS` | The silence after which the server closes the connections of a player and keeps its session 60 s for the player to resume, from three heartbeat intervals to 300000 ms | `10000` |
| `LUXDSP_DATA_DIR` | The folder of the database and of the files of the server, created at start | `data` in the working folder |
| `LUXDSP_SOX_PATH` | The sox_ng2 executable | `sox_ng2` next to `luxdsp` |
| `LUXDSP_LOG_FILE` | A file the log also goes to. At 5 MB it moves to the same name with `.1` added, and a new file starts. | Unset: the log goes to the standard output |
| `LUXDSP_LOG_LEVEL` | The log filter, described below | Unset: the level of [Diagnostics](diagnostics.md) applies, `info` until one is chosen |
| `LUXDSP_EXIT_ON_STDIN_CLOSE` | `true` stops the server when its standard input closes; the Windows and macOS app sets it for the server it starts | `false` |
| `DOTNET_BUNDLE_EXTRACT_BASE_DIR` | The folder where the `luxdsp` executable unpacks its native libraries at its first start, for a user without a writable home | Chosen by .NET |

`0.0.0.0` listens on all the interfaces of the computer, `127.0.0.1` on the computer alone. The players connect to the same port as the browsers. A LuxDSP that listens on the network also answers, on UDP port 8790, the LuxPlayers that look for it (see [LuxPlayer options](../luxplayer/other-options.md#connection-w-and-discovery)); a LuxDSP on `127.0.0.1` alone stays silent.

The switches take `true`, `yes` or `1`, and `false`, `no` or `0`.

### Log level

`LUXDSP_LOG_LEVEL` holds directives separated by commas:

- a level, which applies to every part of the server: `off`, `error`, `warn`, `info` or `debug`, from the least to the most detailed;
- `target=level`, which applies to a part: `luxdsp` is the server, `microsoft` and `system` are the .NET libraries, which stay at errors unless a directive names them.

For example `info` or `luxdsp=debug,microsoft=warn`. While the variable is set, [Diagnostics](diagnostics.md) reads *Set when the server started*.

## Remote access password

From the home network LuxDSP opens without a password. The password of the remote sign-in, through the reverse proxy, is set with the two-step verification in [Settings → Remote access](settings.md#remote-access), from the home network: see [Remote access](remote-access.md).

## Values of each installation

Each installation sets some variables for the server. A variable you set in the place of the last column wins over them, except the data folder and the log file of the LMS plugin, which the plugin always sets.

| Installation | Listens on | Data | Log file | Where you set variables |
|---|---|---|---|---|
| [LMS plugin](install/lms-plugin.md) | `0.0.0.0`, port 8790 | `LuxDSP` in the LMS preferences folder | `luxdsp.log` in the LMS log folder | The environment of LMS |
| [Windows](install/windows.md) | `0.0.0.0`, port 8790 | `%LOCALAPPDATA%\LuxDSP` | `luxdsp.log` in the data folder | The environment variables of the user |
| [macOS](install/macos.md) | `0.0.0.0`, port 8790 | `~/Library/Application Support/LuxDSP` | `luxdsp.log` in the data folder | `launchctl setenv` |
| [Linux deb, rpm](install/linux.md) | `0.0.0.0`, port 8790 | `/var/lib/luxdsp` | `/var/lib/luxdsp/luxdsp.log` | `/etc/luxdsp/luxdsp.env` |
| [FreeBSD](install/freebsd.md) | `0.0.0.0`, port 8790 | `/var/db/luxdsp` | `/var/db/luxdsp/luxdsp.log` | `/usr/local/etc/luxdsp.env` |
| [Docker](install/docker.md) | `0.0.0.0`, port 8790 of the host | `/data`, the volume | the container output | The `environment` of the compose file |

### Windows and macOS

The app reads the `LUXDSP_*` variables of its own environment and passes them to the server.

- **Windows**: search **Edit environment variables for your account** in the Start menu, add the variable under **User variables**, then quit LuxDSP and open it again.
- **macOS**: an app opened from the Finder takes its environment from launchd. Set the variable in Terminal, then quit LuxDSP and open it again:

    ```sh
    launchctl setenv LUXDSP_TRUSTED_PROXIES 192.168.1.2
    ```

    The value lasts until logout.
