# Start at boot

On Linux, macOS and FreeBSD the system can start LuxPlayer and start it again when it stops. The deb, rpm and FreeBSD packages install the systemd unit or the rc.d script, Homebrew installs a service of `brew services`, and the macOS archive carries its service file in `service/`. Each service runs one player; the options are the same as on the command line (see [Install and first run](install.md#run-the-player)). On Windows LuxPlayer runs from the command line.

## Linux (systemd)

The unit `luxplayer.service` runs `/opt/luxplayer/luxplayer` as the user `luxplayer`, in the group `audio` of the sound devices, with the options of the variable `LUXPLAYER_OPTIONS` in `/etc/luxplayer/luxplayer.env`. It starts after the network, starts the player again 5 seconds after it stops, and allows the real-time priority of `-p`.

The deb and rpm packages install the unit and `/etc/luxplayer/luxplayer.env`, with the service off. Write the options, then enable and start it:

1. Edit `/etc/luxplayer/luxplayer.env`:

    ```sh
    LUXPLAYER_OPTIONS=-w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0
    ```

    The options are separated by spaces, and a value holds no spaces: `-n` takes a name such as `Living-room`.

2. Enable and start the service:

    ```sh
    sudo systemctl enable --now luxplayer
    ```

After a change to the options, `sudo systemctl restart luxplayer` applies them. The log of the player is in the journal:

```sh
journalctl -u luxplayer -f
```

## macOS (launchd)

**With Homebrew** the service of `brew services` is a LaunchAgent: launchd starts the player when you log in and starts it again when it stops, with the options of the variable `LUXPLAYER_OPTIONS` in `$(brew --prefix)/etc/luxplayer/luxplayer.env`. The service is off. Write the options, then start it:

1. Edit `$(brew --prefix)/etc/luxplayer/luxplayer.env`:

    ```sh
    LUXPLAYER_OPTIONS=-w 192.168.1.10 -I studio -o 2
    ```

    The options are separated by spaces, and a value holds no spaces.

2. Start the service, now and at every login:

    ```sh
    brew services start luxplayer
    ```

After a change to the options, `brew services restart luxplayer` applies them; `brew services stop luxplayer` stops the player and keeps it from starting at login. The log is in `$(brew --prefix)/var/log/luxplayer.log`.

**With the archive**, `io.github.luxhpa.luxplayer.plist` is a LaunchAgent: launchd starts the player when you log in and starts it again 5 seconds after it stops. It runs `/usr/local/luxplayer/luxplayer`.

1. Copy it to your LaunchAgents folder:

    ```sh
    mkdir -p ~/Library/LaunchAgents
    cp /usr/local/luxplayer/service/io.github.luxhpa.luxplayer.plist ~/Library/LaunchAgents/
    ```

2. Edit the copy:
    - **ProgramArguments** holds the player and its options, one per `<string>`. Set the address of LuxDSP after `-w` and the player ID after `-I`, and add `-o` with the device:

        ```xml
        <key>ProgramArguments</key>
        <array>
            <string>/usr/local/luxplayer/luxplayer</string>
            <string>-w</string>
            <string>192.168.1.10</string>
            <string>-I</string>
            <string>studio</string>
            <string>-o</string>
            <string>2</string>
        </array>
        ```

    - **StandardErrorPath** is the log file. Replace `USER` with your account name, as `whoami` prints it: `/Users/USER/Library/Logs/luxplayer.log`.

3. Load it:

    ```sh
    launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/io.github.luxhpa.luxplayer.plist
    ```

The player starts at once and at every login. After a change to the file, unload it and load it again:

```sh
launchctl bootout gui/$(id -u)/io.github.luxhpa.luxplayer
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/io.github.luxhpa.luxplayer.plist
```

The log is in `~/Library/Logs/luxplayer.log`, which the Console app also shows.

## FreeBSD (rc.d)

The package installs the script `luxplayer` and the user `luxplayer` (see [Install and first run](install.md#install)). The script runs the player in the background as the user of `luxplayer_user`, sends its output to syslog, and starts it again 5 seconds after it stops. The service is off: write the options, then enable and start it:

```sh
sysrc luxplayer_flags="-w 192.168.1.10 -I office -o 1"
sysrc luxplayer_enable=YES
service luxplayer start
```

The script reads these variables of `/etc/rc.conf`:

| Variable | Meaning | Default |
|---|---|---|
| `luxplayer_enable` | `YES` starts LuxPlayer at boot | `NO` |
| `luxplayer_flags` | The options of the player | — |
| `luxplayer_user` | The user the player runs as | `luxplayer` |
| `luxplayer_executable` | The player | `/usr/local/luxplayer/luxplayer` |

After a change, `service luxplayer restart` applies it. The log goes to syslog with the tag `luxplayer`, in `/var/log/messages`.
