# Other options and behavior

## Connection: -w and -I

`-w <host>[:<port>]` is the address of the LuxDSP server, on port 8790 without a port. A `ws://` or `wss://` URL gives the scheme, host and port of the server. `-I <id>` is the stable ID of the player: 1 to 128 characters among letters, digits, `.`, `_` and `-`. LuxDSP keeps the DSP profile and the output of each player under its ID, so the same ID finds the same settings at every start. `-w` and `-I` go together and are required to play.

## Name: -n

`-n <name>` is the name of the player in the admin and in the music server. The player cuts it to 64 bytes of UTF-8; it has no control characters. Without `-n` the name is the player ID.

## Output buffer: -b

`-b :<output>` sets the size of the output buffer in KiB (1024 bytes): `-b :8192`. The default is 3528000 bytes. The buffer holds at least one block of 16 KiB, so the smallest value is `:16`.

## Idle close: -C

`-C <seconds>` closes the output device after that many seconds without playback, and frees it for other applications; the next track opens it again. Without `-C` the device stays open while the player is on.

## Real-time priority: -p

`-p <priority>` sets the real-time priority of the ALSA output thread, from 1 to 99; the default is 45. It works on Linux with an ALSA output.

## PID file: -P

`-P <file>` writes the process ID to the file at start and removes it at exit, for service managers. It works on Linux and FreeBSD.

## Log: -d and -f

`-d <log>=<level>` sets the detail of a log: `output` (the audio device), `middleware` (the connection to LuxDSP), or `all`. Levels, from the least to the most detailed: `error`, `warn`, `info` (the default), `debug`. `-d` repeats: `-d all=info -d output=debug`.

The log goes to stderr. `-f <file>` appends stderr to a file; when the file does not open, the player says so and the log stays on stderr.

`-d` holds until the player connects: from then on the player records at the level LuxDSP saved for it, and sends its log to LuxDSP. See [Diagnostics](../luxdsp/diagnostics.md#player-log).

## Version and help: -t and -h

`-t` prints the version and the license. `-h`, `-?` or `--help` prints the options of the platform. `-t`, `-h` and `-l` run alone.

Every option has a long form, listed by `-h`: `--output`, `--name`, `--middleware` and so on.

## Connection and reconnection

The player opens two WebSockets to the `-w` port, `/player/control` for the control and `/player/audio` for the audio.

The player takes the connection for lost when it breaks, or when LuxDSP sends nothing for two heartbeats, 4 s with the default [heartbeat](../install/luxdsp/configuration.md). It goes on playing what it buffered, and tries to resume its session at once, then after a pause that starts at 250 ms and doubles up to 2 s, and up to 10 s once the 60 s below have passed. A resumed session goes on from the first block the player did not receive whole: the track goes on where it was.

LuxDSP keeps the session of a lost player for 60 s, counted from when it suspends it: at once when the connections close, and after the player timeout and the close of the connections when the network drops without closing them, about 20 s with the default timing. Meanwhile the music server keeps driving the session. Once the 60 s pass, LuxDSP closes the session and the music server stops the track; at its next attempt the player stops the track as well and opens a new session. A restart of LuxDSP ends the session in the same way. A new session that does not open is tried again after a pause that starts at 250 ms and doubles up to 10 s; a session that reaches the ready state resets the pause to 250 ms.

When the buffer runs empty while a track plays, the player pauses its output where the audio ran out, and plays again once it holds what the output needs to start, as at the start of a track, or the rest of the track.

A player that connects with the `-I` of a session LuxDSP still holds, as after a restart of the player, takes the place of that session at once. Two players with the same `-I` therefore take the session from each other in turn: give each player its own ID.

[LuxDroid](../luxdroid/home.md) reconnects at once when the network of the phone changes, as from Wi-Fi to mobile data.

LuxDSP can refuse the player. A refusal ends the player with the message `luxplayer: middleware rejected player (<code>): <message>` and exit status 1, except `DuplicatePlayerId`:

| Code | Cause | What to do |
|---|---|---|
| `ProtocolVersionMismatch` | LuxPlayer and LuxDSP speak different protocol versions | Update the older of the two; the admin shows the player in [Recently rejected players](../luxdsp/players.md#recently-rejected-players) |
| `IdentityCollision` | Another player ID maps to the same player identity (MAC address) on the music server | Change the ID of one of the two players |
| `InvalidPlayerId` | The ID breaks the rules of `-I` | Fix the ID |
| `ServerBusy` | LuxDSP cannot register the player at that moment, for example with the player registry full | Read the server log in [Diagnostics](../luxdsp/diagnostics.md) |

`DuplicatePlayerId` means that a device signed in through the reverse proxy of LuxDSP holds a session with the same `-I`. The player does not stop: it tries again with the pause of the reconnection until that session ends.

An address of `-w` that goes through the reverse proxy of LuxDSP ends the player with `luxplayer: server requires a session`: through the proxy LuxDSP takes only signed-in players, and LuxPlayer does not sign in. Give `-w` the address of LuxDSP on the home network; see [Remote access](../install/luxdsp/remote-access.md).

## Stop and exit status

SIGINT, SIGTERM, SIGQUIT and SIGHUP stop the player in order; on Windows Ctrl+C and Ctrl+Break do the same. The first signal starts the clean stop, a second one ends the process at once.

The exit status is 0 after a clean stop and 1 on an error. An error prints `luxplayer: <message>` on stderr: an invalid option, a device that `-o` does not find, a refusal of LuxDSP.
