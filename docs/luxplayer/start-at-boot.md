# Start at boot

On Linux, macOS and FreeBSD, LuxPlayer can run as a service that starts automatically and restarts if it stops. The service runs one player. It finds LuxDSP on your network, and you [choose its device in LuxDSP](install.md#activate-the-player-in-luxdsp). If it does not find LuxDSP, set the address with the `-w` option, as described below.

On Windows, start LuxPlayer from the command line.

## Linux (systemd)

The deb and rpm packages install, enable and start the service `luxplayer.service`. If the player stops, the service restarts it after 5 seconds. When you update the package, the service restarts if it is running.

The service runs as the user `luxplayer`, in the `audio` group, and can use the real-time priority set in LuxDSP. The [player ID](other-options.md#player-id) is in `/var/lib/luxplayer`.

To set the address of LuxDSP, add this line to `/etc/luxplayer/luxplayer.env`:

```sh
LUXPLAYER_OPTIONS=-w 192.168.1.10
```

With the deb package, create the file. With the rpm package, the file already contains the line: remove the `#` and change the address.

To apply the change, run `sudo systemctl restart luxplayer`. To read the log, run:

```sh
journalctl -u luxplayer -f
```

## macOS (launchd)

**With Homebrew**, start the service. It starts the player now and every time you log in, and restarts it if it stops:

```sh
brew services start luxplayer
```

To stop the player and turn off the automatic start, run `brew services stop luxplayer`. The log is in `$(brew --prefix)/var/log/luxplayer.log`.

To set the address of LuxDSP, edit `$(brew --prefix)/etc/luxplayer/luxplayer.env`. Remove the `#` from this line and change the address:

```sh
LUXPLAYER_OPTIONS=-w 192.168.1.10
```

To apply the change, run `brew services restart luxplayer`.

**With the archive**, use the LaunchAgent `io.github.luxhpa.luxplayer.plist`. It starts `/usr/local/luxplayer/luxplayer` when you log in and restarts it 5 seconds after it stops.

1. Copy it to your LaunchAgents folder:

    ```sh
    mkdir -p ~/Library/LaunchAgents
    cp /usr/local/luxplayer/service/io.github.luxhpa.luxplayer.plist ~/Library/LaunchAgents/
    ```

2. Edit the copy:
    - **StandardErrorPath** is the path of the log file, `/Users/USER/Library/Logs/luxplayer.log`. Replace `USER` with your account name. To find it, run `whoami`.
    - **ProgramArguments** contains the player and its options, each in its own `<string>`. To set the address of LuxDSP, add `-w` and the address:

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

The player starts immediately and every time you log in. If you change the file later, unload it and load it again:

```sh
launchctl bootout gui/$(id -u)/io.github.luxhpa.luxplayer
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/io.github.luxhpa.luxplayer.plist
```

The log is in `~/Library/Logs/luxplayer.log`. You can also read it in the Console app.

With both methods, the player runs under your user account, and the [player ID](other-options.md#player-id) is in `~/Library/Application Support/LuxPlayer`.

## FreeBSD (rc.d)

The [package](install.md#install) installs the `luxplayer` service. Enable it and start it:

```sh
sysrc luxplayer_enable=YES
service luxplayer start
```

If the player stops, the service restarts it after 5 seconds. The [player ID](other-options.md#player-id) is in `/var/db/luxplayer`.

You can set these variables in `/etc/rc.conf`:

| Variable | Meaning | Default |
|---|---|---|
| `luxplayer_enable` | `YES` starts LuxPlayer at boot | `NO` |
| `luxplayer_flags` | The options of the player. Use `-w` to set the address of LuxDSP, or leave it empty to find LuxDSP on the network. | — |
| `luxplayer_user` | The user that runs the player | `luxplayer` |
| `luxplayer_executable` | The path of the player | `/usr/local/luxplayer/luxplayer` |

For example, to set the address of LuxDSP, run `sysrc luxplayer_flags="-w 192.168.1.10"`. To apply a change, run `service luxplayer restart`.

The log goes to syslog, in `/var/log/messages`, with the tag `luxplayer`.

## Update from an earlier release

The device, volume, DSD, sample rates, buffers and name of each player are now set in LuxDSP. After you update from an earlier release:

1. In LuxDSP, activate the player, which has a new ID and appears as *To activate*. Choose its device, then set its conversion and DSP profile again.
2. Delete the old player from [Players not connected](../luxdsp/players.md#players-not-connected).
3. Remove the old options, such as `-I`, `-o` and `-g`, from `luxplayer.env`, `luxplayer_flags` or the LaunchAgent. Keep only `-w`. The player ignores options it does not recognize and lists them in a warning in its log.

The option for test output to stdout, `-o -`, is now `--stdout`.
