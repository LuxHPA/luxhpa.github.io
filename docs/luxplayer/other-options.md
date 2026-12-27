# Options and behavior

You set the audio output of each player in LuxDSP, in the [Output](../luxdsp/output.md) dialog. The LuxPlayer command-line options cover the connection to LuxDSP, the log and diagnostics.

## Connection: -w and discovery

Without `-w`, LuxPlayer searches for LuxDSP on your home network. It sends a request to UDP port 8790 from every active IPv4 interface and repeats it every 5 seconds until it finds LuxDSP.

- If it finds one LuxDSP, it connects to it and writes the address to its log.
- If it finds more than one, it writes the name, address and port of each to its log and keeps searching. Choose one with `-w`.
- If it finds a LuxDSP with a different protocol version, it writes the name and address to its log and keeps searching. Update LuxPlayer or LuxDSP, whichever is older.

If the connection is lost, LuxPlayer searches again, so it can find LuxDSP at a new address.

If LuxPlayer does not find LuxDSP, check that:

- LuxDSP accepts connections from the network. This is the default in every installation package. If `LUXDSP_BIND` is set to `127.0.0.1`, LuxDSP does not answer: see [Configuration](../luxdsp/configuration.md).
- The firewall on the computer running LuxDSP allows UDP port 8790. The LuxDSP installer for Windows opens this port. On macOS, the firewall may ask you to allow incoming connections for LuxDSP.

To connect to a specific LuxDSP, use `-w <host>[:<port>]` with its name or IP address. The default port is 8790. You can also enter a `ws://` or `wss://` URL. With `-w`, LuxPlayer always reconnects to the same address.

## Player ID

The first time it starts, LuxPlayer creates an ID, `luxplayer-` followed by 16 hexadecimal digits. It saves the ID in the file `player-id`, in this folder:

| System | Folder |
|---|---|
| Linux | `/var/lib/luxplayer`, or `~/.local/state/luxplayer` (`$XDG_STATE_HOME/luxplayer`) if the user cannot write there |
| FreeBSD | `/var/db/luxplayer`, or `~/.local/state/luxplayer` (`$XDG_STATE_HOME/luxplayer`) if the user cannot write there |
| macOS | `~/Library/Application Support/LuxPlayer` |
| Windows | `%ProgramData%\LuxPlayer` |

LuxDSP uses this ID to save the name, device, conversion and DSP profile of the player. The music server identifies the player by an address derived from the ID.

- If you delete the file, LuxPlayer creates a new ID and appears in LuxDSP as a new player that you need to activate.
- If the file does not contain a valid ID, LuxPlayer stops with an error.
- On Linux and FreeBSD, if you start LuxPlayer from your user account, it has a different ID from the service, and LuxDSP shows it as a separate player.

## Log: -d and -f

`-d <log>=<level>` sets the level of detail of a log:

- The logs are `output` (the audio device), `middleware` (the connection to LuxDSP) and `all`.
- The levels, from least to most detailed, are `error`, `warn`, `info` (the default) and `debug`.

You can use `-d` more than once, for example `-d all=info -d output=debug`. It applies only until the player connects to LuxDSP. After that, the player uses the level set in LuxDSP and sends its log there: see [Diagnostics](../luxdsp/diagnostics.md#player-log).

The log is written to stderr. To append it to a file, use `-f <file>`. If LuxPlayer cannot open the file, it shows a message and continues to write to stderr.

## PID file: -P

On Linux and FreeBSD, `-P <file>` writes the process ID to a file when LuxPlayer starts and removes the file when it exits. Service managers can use this file.

## Devices: -l and -L

`luxplayer -l` lists the output devices of the computer. For each device it shows the number, the name, the backend in brackets, the full ID if it is different from the name, and the system description. These are the devices you can choose in the [Output](../luxdsp/output.md#device) dialog.

`luxplayer -L <device>` lists the controls you can choose for hardware volume on a device. Enter the number, name or ID shown by `-l`. On Linux, these are the ALSA controls of the sound card. On Windows, for an ASIO driver, they are the WASAPI endpoints of the same DAC.

To check whether your build supports ASIO, run `luxplayer -h`. If it does, the last line, `Build features`, shows `asio`.

## Test output: --stdout

`--stdout` writes the audio samples to the standard output, for testing. The other output settings come from LuxDSP, as for any player.

## Version and help: -t and -h

- `-t` shows the version and the license.
- `-h`, `-?` or `--help` shows the options available on your system, including their long forms, such as `--middleware` for `-w`.

Use `-t`, `-h` and `-l` on their own, without other options.

## Unknown options

LuxPlayer ignores options it does not recognize and lists them in a warning in its log. If something does not work as expected, check this warning for typing errors. For example, if you mistype `-w`, LuxPlayer searches the network for LuxDSP.

If an option other than `-d` is repeated, or if its value is missing or invalid, LuxPlayer stops with an error.

## Connection and reconnection

LuxPlayer opens two WebSocket connections to LuxDSP on the same port: `/player/control` for control and `/player/audio` for audio.

LuxPlayer considers the connection lost when it breaks, or when it receives nothing from LuxDSP for two heartbeats (4 seconds with the default [heartbeat](../luxdsp/configuration.md)). It continues to play the audio in its buffer and tries to reconnect immediately. It then retries at intervals that increase from 250 ms to 2 seconds, and to 10 seconds after the first 60 seconds.

LuxDSP keeps the session for 60 seconds, and the track continues on the music server. If the network fails without closing the connections, the 60 seconds begin when LuxDSP detects the failure, after about 20 seconds with the default settings.

- If the player reconnects in time, the track continues from where it was.
- If it does not, LuxDSP closes the session and the music server stops the track. The next time the player connects, it starts a new session.

Restarting LuxDSP also ends the session.

If the buffer runs out during a track, playback pauses and resumes when enough audio has been received.

When the phone switches networks, for example from Wi-Fi to mobile data, [LuxDroid](../luxdroid/home.md) reconnects immediately.

If a player connects with the ID of a session that is still open, it takes over that session. If two computers have the same ID, for example because one was cloned from the other, they keep taking the session from each other. Delete the `player-id` file on one of them and restart LuxPlayer there to create a new ID.

If LuxDSP refuses the player, LuxPlayer shows `luxplayer: middleware rejected player (<code>): <message>` and stops with exit status 1:

| Code | Cause | What to do |
|---|---|---|
| `ProtocolVersionMismatch` | LuxPlayer and LuxDSP use different protocol versions | Update the older of the two. LuxDSP lists the player in [Recently rejected players](../luxdsp/players.md#recently-rejected-players). |
| `IdentityCollision` | Another player has the same identity (MAC address) on the music server | Delete the `player-id` file of one of the two players |
| `ServerBusy` | LuxDSP cannot register the player at the moment, for example because it has reached the maximum number of players | Check the server log in [Diagnostics](../luxdsp/diagnostics.md) |

With the code `DuplicatePlayerId`, LuxPlayer does not stop. A device signed in through the reverse proxy is using the same ID, and LuxPlayer retries until that session ends.

If LuxPlayer stops with `luxplayer: server requires a session`, the address you entered with `-w` goes through the reverse proxy. LuxPlayer cannot sign in, so it only works on your home network. Use the home network address of LuxDSP: see [Remote access](../luxdsp/remote-access.md).

## Stop and exit status

To stop LuxPlayer, press Ctrl+C. On Windows, you can also press Ctrl+Break. On other systems, you can also send SIGTERM, SIGQUIT or SIGHUP. If you press Ctrl+C or send the signal a second time, LuxPlayer stops immediately, without closing cleanly.

The exit status is 0 after a normal stop and 1 after an error. Errors are shown on stderr as `luxplayer: <message>`.
