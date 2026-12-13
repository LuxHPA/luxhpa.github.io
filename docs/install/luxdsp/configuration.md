# Configuration

LuxDSP reads a few settings at startup, from `LUXDSP_*` environment variables: the admin password, the addresses it listens on, the timing of the players, the folders and the log. Everything else, such as the music server and the processing, is set in the admin and kept in the database. A change to a variable applies at the next start of the server.

An invalid value stops the start, and the log names the variable and the reason, for example "LUXDSP_PLAYER_TIMEOUT_MS must be at least three heartbeat intervals and at most 300000".

## Variables

| Variable | Meaning | Default of the server |
|---|---|---|
| `LUXDSP_ADMIN_PASSWORD` | The password the admin asks for, also used by LuxDroid. When set, it holds at least one character. | Unset: the admin opens without a login |
| `LUXDSP_BIND` | The address and port of the web interface, its API and the live updates | `127.0.0.1:8790` |
| `LUXDSP_PLAYER_CONTROL_BIND` | The address and port of the control connection of the players | `127.0.0.1:8791` |
| `LUXDSP_PLAYER_AUDIO_BIND` | The address and port of the audio connection of the players | `127.0.0.1:8792` |
| `LUXDSP_PLAYER_HEARTBEAT_INTERVAL_MS` | The time between two heartbeats the server sends to a player, from 250 to 60000 ms | `2000` |
| `LUXDSP_PLAYER_TIMEOUT_MS` | The silence after which the server drops a player, from three heartbeat intervals to 300000 ms | `10000` |
| `LUXDSP_DATA_DIR` | The folder of the database and of the files of the server, created at start | `data` in the working folder |
| `LUXDSP_SOX_PATH` | The sox_ng2 executable | `sox_ng2` next to `luxdsp` |
| `LUXDSP_LOG_FILE` | A file the log also goes to. At 5 MB it moves to the same name with `.1` added, and a new file starts. | Unset: the log goes to the standard output |
| `LUXDSP_LOG_LEVEL` | The log filter, described below | Unset: errors only, and the level of [Diagnostics](../../luxdsp/diagnostics.md) applies |
| `LUXDSP_SECURE_COOKIE` | `true` marks the session cookie of the admin as `Secure`, for an admin served over HTTPS by a reverse proxy | `false` |
| `LUXDSP_EXIT_ON_STDIN_CLOSE` | `true` stops the server when its standard input closes; the Windows and macOS app sets it for the server it starts | `false` |
| `DOTNET_BUNDLE_EXTRACT_BASE_DIR` | The folder where the `luxdsp` executable unpacks its native libraries at its first start, for a user without a writable home | Chosen by .NET |

The three addresses are distinct. `0.0.0.0` listens on all the interfaces of the computer, `127.0.0.1` on the computer alone. The players connect to the control port and receive the audio port from the server; the admin shows both in [Settings → Players](../../luxdsp/settings.md#players).

The switches take `true`, `yes` or `1`, and `false`, `no` or `0`.

### Log level

`LUXDSP_LOG_LEVEL` holds directives separated by commas:

- a level, which applies to every part of the server: `off`, `error`, `warn`, `info`, `debug` or `trace`, from the least to the most detailed;
- `target=level`, which applies to a part: `luxdsp` is the server, `microsoft` and `system` are the .NET libraries, which stay at errors unless a directive names them.

For example `info` or `luxdsp=debug,microsoft=warn`. While the variable is set, [Diagnostics](../../luxdsp/diagnostics.md) reads *Set when the server started*.

## Admin password

Without `LUXDSP_ADMIN_PASSWORD` the admin opens to anyone who reaches port 8790. With it, the admin opens on **Sign in to LuxDSP**, and LuxDroid asks for the same password in its settings.

## Values of each installation

Each installation sets some variables for the server. A variable you set in the place of the last column wins over them, except the data folder and the log file of the LMS plugin, which the plugin always sets.

| Installation | Listens on | Data | Log file | Where you set variables |
|---|---|---|---|---|
| [LMS plugin](lms-plugin.md) | `0.0.0.0`, ports 8790–8792 | `LuxDSP` in the LMS preferences folder | `luxdsp.log` in the LMS log folder | The environment of LMS |
| [Windows](windows.md) | `0.0.0.0`, ports 8790–8792 | `%LOCALAPPDATA%\LuxDSP` | `luxdsp.log` in the data folder | The environment variables of the user |
| [macOS](macos.md) | `0.0.0.0`, ports 8790–8792 | `~/Library/Application Support/LuxDSP` | `luxdsp.log` in the data folder | `launchctl setenv` |
| [Linux deb, rpm](linux.md) | `0.0.0.0`, ports 8790–8792 | `/var/lib/luxdsp` | `/var/lib/luxdsp/luxdsp.log` | `/etc/luxdsp/luxdsp.env` |
| [FreeBSD](freebsd.md) | `0.0.0.0`, ports 8790–8792 | `/var/db/luxdsp` | `/var/db/luxdsp/luxdsp.log` | `/usr/local/etc/luxdsp.env` |
| [Docker](docker.md) | `0.0.0.0`, ports 8790–8792 of the host | `/data`, the volume | the container output | The `environment` of the compose file |

### Windows and macOS

The app reads the `LUXDSP_*` variables of its own environment and passes them to the server.

- **Windows**: search **Edit environment variables for your account** in the Start menu, add the variable under **User variables**, then quit LuxDSP and open it again.
- **macOS**: an app opened from the Finder takes its environment from launchd. Set the variable in Terminal, then quit LuxDSP and open it again:

    ```sh
    launchctl setenv LUXDSP_ADMIN_PASSWORD 'a password'
    ```

    The value lasts until logout.
