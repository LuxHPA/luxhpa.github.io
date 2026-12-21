# Start at boot

On Linux, macOS and FreeBSD the system can start LuxPlayer and start it again when it stops. The deb, rpm and FreeBSD packages install the systemd unit or the rc.d script, Homebrew installs a service of `brew services`, and the macOS archive carries its service file in `service/`. Each service runs one player, which finds LuxDSP on the network and takes its device from LuxDSP (see [Install and first run](install.md#activate-the-player-in-luxdsp)). The only option a service may need is `-w`, the address of LuxDSP, when the search does not find it. On Windows LuxPlayer runs from the command line.

## Linux (systemd)

The unit `luxplayer.service` runs `/opt/luxplayer/luxplayer` as the user `luxplayer`, in the group `audio` of the sound devices. It starts after the network, starts the player again 5 seconds after it stops, and allows the real-time priority set in LuxDSP. The player keeps its ID in `/var/lib/luxplayer`.

The deb and rpm packages enable and start the service at installation; an update restarts it when it runs. The service needs options only to give the address of LuxDSP with `-w`. They go in the variable `LUXPLAYER_OPTIONS` of `/etc/luxplayer/luxplayer.env`, which you create from the example of the package:

```sh
sudo cp /usr/share/doc/luxplayer/luxplayer.env.example /etc/luxplayer/luxplayer.env
```

Then set the line, without the `#`:

```sh
LUXPLAYER_OPTIONS=-w 192.168.1.10
```

`sudo systemctl restart luxplayer` applies a change. The log of the player is in the journal:

```sh
journalctl -u luxplayer -f
```

## macOS (launchd)

**With Homebrew** the service of `brew services` is a LaunchAgent: launchd starts the player when you log in and starts it again when it stops. Start it, now and at every login:

```sh
brew services start luxplayer
```

`brew services stop luxplayer` stops the player and keeps it from starting at login. The log is in `$(brew --prefix)/var/log/luxplayer.log`. The options go in the variable `LUXPLAYER_OPTIONS` of `$(brew --prefix)/etc/luxplayer/luxplayer.env`, which Homebrew installs with the line commented out:

```sh
LUXPLAYER_OPTIONS=-w 192.168.1.10
```

`brew services restart luxplayer` applies a change.

**With the archive**, `io.github.luxhpa.luxplayer.plist` is a LaunchAgent: launchd starts the player when you log in and starts it again 5 seconds after it stops. It runs `/usr/local/luxplayer/luxplayer`.

1. Copy it to your LaunchAgents folder:

    ```sh
    mkdir -p ~/Library/LaunchAgents
    cp /usr/local/luxplayer/service/io.github.luxhpa.luxplayer.plist ~/Library/LaunchAgents/
    ```

2. Edit the copy:
    - **StandardErrorPath** is the log file. Replace `USER` with your account name, as `whoami` prints it: `/Users/USER/Library/Logs/luxplayer.log`.
    - **ProgramArguments** holds the player and its options, one per `<string>`. To give the address of LuxDSP, add `-w` and the address:

        ```xml
        <key>ProgramArguments</key>
        <array>
            <string>/usr/local/luxplayer/luxplayer</string>
            <string>-w</string>
            <string>192.168.1.10</string>
        </array>
        ```

3. Load it:

    ```sh
    launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/io.github.luxhpa.luxplayer.plist
    ```

The player starts at once and at every login. After a change to the file, unload it and load it again:

```sh
launchctl bootout gui/$(id -u)/io.github.luxhpa.luxplayer
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/io.github.luxhpa.luxplayer.plist
```

The log is in `~/Library/Logs/luxplayer.log`, which the Console app also shows. Both services run the player as your user, which keeps its ID in `~/Library/Application Support/LuxPlayer`.

## FreeBSD (rc.d)

The package installs the script `luxplayer`, the user `luxplayer` and the folder `/var/db/luxplayer`, where the player keeps its ID (see [Install and first run](install.md#install)). The script runs the player in the background as the user of `luxplayer_user`, sends its output to syslog, and starts it again 5 seconds after it stops. Enable and start it:

```sh
sysrc luxplayer_enable=YES
service luxplayer start
```

The script reads these variables of `/etc/rc.conf`:

| Variable | Meaning | Default |
|---|---|---|
| `luxplayer_enable` | `YES` starts LuxPlayer at boot | `NO` |
| `luxplayer_flags` | The options of the player: `-w` names the LuxDSP server, empty finds it on the network | — |
| `luxplayer_user` | The user the player runs as | `luxplayer` |
| `luxplayer_executable` | The player | `/usr/local/luxplayer/luxplayer` |

For example `sysrc luxplayer_flags="-w 192.168.1.10"`. After a change, `service luxplayer restart` applies it. The log goes to syslog with the tag `luxplayer`, in `/var/log/messages`.

## Update from an earlier release

The device, the volume, DSD, the rates, the buffers and the name of a player now live in LuxDSP. The options files of an existing installation stay as they are, and the player starts with them: it ignores every option it does not know, such as `-I`, `-o` or `-g`, and lists them in one warning in its log. Remove them from `luxplayer.env`, `luxplayer_flags` or the LaunchAgent, keeping only `-w`. The stdout output of the tests, `-o -`, is now `--stdout`.

The updated player creates a new ID, so it appears in LuxDSP as *To activate*: activate it with its device, then set its conversion and DSP profile again. The entry of the earlier ID stays among the [players not connected](../luxdsp/players.md#players-not-connected), where you can delete it.
