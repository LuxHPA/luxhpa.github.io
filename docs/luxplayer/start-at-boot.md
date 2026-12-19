# Start at boot

On Linux, macOS and FreeBSD the system can start LuxPlayer and start it again when it stops. The archives carry the service file of their system in `service/`, and the deb and rpm packages install the systemd one. Each service runs one player; the options are the same as on the command line (see [Install and first run](install.md#run-the-player)). On Windows LuxPlayer runs from the command line.

## Linux (systemd)

The unit `luxplayer.service` runs `/opt/luxplayer/luxplayer` as the user `luxplayer`, in the group `audio` of the sound devices, with the options of the variable `LUXPLAYER_OPTIONS` in `/etc/luxplayer/luxplayer.env`. It starts after the network, starts the player again 5 seconds after it stops, and allows the real-time priority of `-p`.

**With the deb or rpm package** the unit and `/etc/luxplayer/luxplayer.env` are installed and the service is off. Write the options, then enable and start it:

1. Edit `/etc/luxplayer/luxplayer.env`:

    ```sh
    LUXPLAYER_OPTIONS=-w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0
    ```

    The options are separated by spaces, and a value holds no spaces: `-n` takes a name such as `Living-room`.

2. Enable and start the service:

    ```sh
    sudo systemctl enable --now luxplayer
    ```

**With the archive** in `/opt/luxplayer`, create the user and install the two files first:

```sh
sudo useradd --system --user-group --groups audio --home-dir /nonexistent --no-create-home \
  --shell /usr/sbin/nologin --comment "LuxPlayer" luxplayer
sudo install -D -m 0644 /opt/luxplayer/service/luxplayer.env.example /etc/luxplayer/luxplayer.env
sudo cp /opt/luxplayer/service/luxplayer.service /etc/systemd/system/
sudo systemctl daemon-reload
```

then follow the two steps above.

After a change to the options, `sudo systemctl restart luxplayer` applies them. The log of the player is in the journal:

```sh
journalctl -u luxplayer -f
```

## macOS (launchd)

`io.github.luxhpa.luxplayer.plist` is a LaunchAgent: launchd starts the player when you log in and starts it again 5 seconds after it stops. It runs `/usr/local/luxplayer/luxplayer`.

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

The script `luxplayer` runs the player of the archive, installed with its two packages as in [Install and first run](install.md#install), in the background as the user of `luxplayer_user`, sends its output to syslog, and starts it again 5 seconds after it stops.

1. Create the user and install the script:

    ```sh
    pw useradd luxplayer -d /nonexistent -s /usr/sbin/nologin -c LuxPlayer
    install -m 0555 /usr/local/luxplayer/service/luxplayer /usr/local/etc/rc.d/luxplayer
    ```

2. Write the options and enable the service:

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
