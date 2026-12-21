# Options and behavior

LuxDSP configures the output of each player, in the [Output](../luxdsp/output.md) dialog. The options of LuxPlayer cover the connection to LuxDSP, the log and the diagnostics of the computer it runs on.

## Connection: -w and discovery

Without `-w` the player looks for LuxDSP on the home network: at start it sends a request on UDP port 8790 from every active IPv4 interface, collects the answers for one second, and asks again every 5 seconds until it finds one.

- One LuxDSP answers: the player connects to it and writes its address in the log.
- Several LuxDSP servers answer: the player writes the name, address and port of each one in the log and keeps looking. Choose one with `-w`.
- A LuxDSP with another protocol version answers: the player writes it in the log, with name and address, and keeps looking. Update the older of the two.

When the connection to the LuxDSP it found is lost, the player looks for LuxDSP again, so it follows a server that changes address.

LuxDSP answers when it listens on the network, as with the `0.0.0.0` of every package (see [Configuration reference](../luxdsp/configuration.md)); a LuxDSP that listens on `127.0.0.1` alone stays silent. The Windows installer of LuxDSP opens UDP port 8790 in the firewall; on macOS the application firewall can ask to allow LuxDSP to accept connections.

`-w <host>[:<port>]` connects to that LuxDSP, its name or IP address, on port 8790 without a port. A `ws://` or `wss://` URL gives the scheme, host and port of the server. With `-w` the player reconnects to the same address.

## Player ID

At its first start the player creates its ID, `luxplayer-` and 16 hexadecimal digits, and keeps it in the file `player-id` of its folder:

| System | Folder |
|---|---|
| Linux | `/var/lib/luxplayer`, the folder of the service; for a user who cannot write there, `~/.local/state/luxplayer` (`$XDG_STATE_HOME/luxplayer`) |
| FreeBSD | `/var/db/luxplayer`; for a user who cannot write there, `~/.local/state/luxplayer` (`$XDG_STATE_HOME/luxplayer`) |
| macOS | `~/Library/Application Support/LuxPlayer` |
| Windows | `%ProgramData%\LuxPlayer` |

LuxDSP keeps the name, the device, the conversion and the DSP profile of each player under its ID, and the music server knows the player by an address derived from it. The same file finds the same settings at every start. On Linux and FreeBSD a player started by hand from a user account keeps its ID in the folder of that user, so it is a different player from the one of the service.

A `player-id` file that does not read as an ID stops the player with an error. Without the file the player creates a new ID and appears in LuxDSP as a new player, to activate.

## Log: -d and -f

`-d <log>=<level>` sets the detail of a log: `output` (the audio device), `middleware` (the connection to LuxDSP), or `all`. Levels, from the least to the most detailed: `error`, `warn`, `info` (the default), `debug`. `-d` repeats: `-d all=info -d output=debug`.

The log goes to stderr. `-f <file>` appends stderr to a file; when the file does not open, the player says so and the log stays on stderr.

`-d` holds until the player connects: from then on the player records at the level LuxDSP saved for it, and sends its log to LuxDSP. See [Diagnostics](../luxdsp/diagnostics.md#player-log).

## PID file: -P

`-P <file>` writes the process ID to the file at start and removes it at exit, for service managers. It works on Linux and FreeBSD.

## Devices: -l and -L

`luxplayer -l` prints the output devices of the computer, numbered, with name, backend in brackets, the full ID when it differs from the name, and the description the system gives. They are the devices the [Output](../luxdsp/output.md#device) dialog offers.

`luxplayer -L <device>` lists the hardware volume controls of a device, given by its number, name or ID from `-l`: on Linux the ALSA controls of its card, on Windows with an ASIO driver the WASAPI endpoints of the same DAC. They are the controls the dialog offers for hardware volume.

`luxplayer -h` prints the options of the platform; its last line, `Build features`, says `asio` when the build has ASIO.

## Test output: --stdout

`--stdout` sends the samples to the standard output, for tests. LuxDSP configures the rest of the output as for any player.

## Version and help: -t and -h

`-t` prints the version and the license. `-h`, `-?` or `--help` prints the options of the platform. `-t`, `-h` and `-l` run alone.

Every option has a long form, listed by `-h`, such as `--middleware` for `-w`.

## Unknown options

The player ignores every option and every word it does not know, and lists them in one warning of its log, after `-f` has redirected it. A mistyped option is ignored the same way: a mistyped `-w` starts the search for LuxDSP, and the warning names it. A known option given twice, or with a missing or invalid value, stops the player with an error.

## Connection and reconnection

The player opens two WebSockets to the `-w` port, `/player/control` for the control and `/player/audio` for the audio.

The player takes the connection for lost when it breaks, or when LuxDSP sends nothing for two heartbeats, 4 s with the default [heartbeat](../luxdsp/configuration.md). It goes on playing what it buffered, and tries to resume its session at once, then after a pause that starts at 250 ms and doubles up to 2 s, and up to 10 s once the 60 s below have passed. A resumed session goes on from the first block the player did not receive whole: the track goes on where it was.

LuxDSP keeps the session of a lost player for 60 s, counted from when it suspends it: at once when the connections close, and after the player timeout and the close of the connections when the network drops without closing them, about 20 s with the default timing. Meanwhile the music server keeps driving the session. Once the 60 s pass, LuxDSP closes the session and the music server stops the track; at its next attempt the player stops the track as well and opens a new session. A restart of LuxDSP ends the session in the same way. A new session that does not open is tried again after a pause that starts at 250 ms and doubles up to 10 s; a session that reaches the ready state resets the pause to 250 ms.

When the buffer runs empty while a track plays, the player pauses its output where the audio ran out, and plays again once it holds what the output needs to start, as at the start of a track, or the rest of the track.

A player that connects with the ID of a session LuxDSP still holds, as after a restart of the player, takes the place of that session at once. Two players with the same ID, such as two computers cloned from one disk, therefore take the session from each other in turn: delete the `player-id` file of one of them, which creates a new ID at its next start.

[LuxDroid](../luxdroid/home.md) reconnects at once when the network of the phone changes, as from Wi-Fi to mobile data.

LuxDSP can refuse the player. A refusal ends the player with the message `luxplayer: middleware rejected player (<code>): <message>` and exit status 1, except `DuplicatePlayerId`:

| Code | Cause | What to do |
|---|---|---|
| `ProtocolVersionMismatch` | LuxPlayer and LuxDSP speak different protocol versions | Update the older of the two; the admin shows the player in [Recently rejected players](../luxdsp/players.md#recently-rejected-players) |
| `IdentityCollision` | Another player ID maps to the same player identity (MAC address) on the music server | Delete the `player-id` file of one of the two players |
| `ServerBusy` | LuxDSP cannot register the player at that moment, for example with the player registry full | Read the server log in [Diagnostics](../luxdsp/diagnostics.md) |

`DuplicatePlayerId` means that a device signed in through the reverse proxy of LuxDSP holds a session with the same ID. The player does not stop: it tries again with the pause of the reconnection until that session ends.

An address of `-w` that goes through the reverse proxy of LuxDSP ends the player with `luxplayer: server requires a session`: through the proxy LuxDSP takes only signed-in players, and LuxPlayer does not sign in. Give `-w` the address of LuxDSP on the home network; see [Remote access](../luxdsp/remote-access.md).

## Stop and exit status

SIGINT, SIGTERM, SIGQUIT and SIGHUP stop the player in order; on Windows Ctrl+C and Ctrl+Break do the same. The first signal starts the clean stop, a second one ends the process at once.

The exit status is 0 after a clean stop and 1 on an error. An error prints `luxplayer: <message>` on stderr: an invalid value of an option, a `player-id` file that does not read as an ID, a refusal of LuxDSP.
