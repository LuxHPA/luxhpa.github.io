# Install and first run

LuxPlayer is a command-line program: it connects to LuxDSP and plays on one output device. It runs on Linux, macOS, FreeBSD and Windows; one LuxPlayer runs for each DAC.

## Install

=== "Linux deb, rpm"

    | Processor | Debian, Ubuntu | Fedora |
    |---|---|---|
    | x86_64 | [`luxplayer-amd64.deb`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-amd64.deb) | [`luxplayer-x86_64.rpm`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-x86_64.rpm) |
    | ARM64 | [`luxplayer-arm64.deb`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-arm64.deb) | [`luxplayer-aarch64.rpm`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-aarch64.rpm) |

    ```sh
    sudo apt install ./luxplayer-amd64.deb     # Debian, Ubuntu
    sudo dnf install ./luxplayer-x86_64.rpm    # Fedora
    ```

    The package installs the player in `/opt/luxplayer` with the command `luxplayer` in `/usr/bin`, the man page (`man luxplayer`), the manual in `/usr/share/doc/luxplayer`, and the systemd service described in [Start at boot](start-at-boot.md#linux-systemd), which stays off until you configure it. It creates the system user `luxplayer` in the group `audio`.

=== "Linux archive"

    | Processor | Archive |
    |---|---|
    | x86_64 | [`luxplayer-linux-x64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-linux-x64.tar.gz) |
    | ARM64 | [`luxplayer-linux-arm64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-linux-arm64.tar.gz) |

    The player uses the ALSA library: `libasound2` (`libasound2t64` on Debian 13 and Ubuntu 24.04 and later), `alsa-lib` on Fedora. The archive unpacks to a folder `luxplayer/`; in `/opt` it matches the service files it carries:

    ```sh
    sudo tar -xzf luxplayer-linux-x64.tar.gz -C /opt
    sudo install -D -m 0644 /opt/luxplayer/doc/luxplayer.1 /usr/local/share/man/man1/luxplayer.1
    ```

    The player is `/opt/luxplayer/luxplayer`.

=== "macOS"

    [`luxplayer-macos-arm64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz) is for Apple Silicon. Download it in Terminal, which keeps it free of the quarantine macOS gives to downloads of the browser, and unpack it in `/usr/local`, where the service file it carries expects it:

    ```sh
    curl -LO https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz
    sudo mkdir -p /usr/local/share/man/man1
    sudo tar -xzf luxplayer-macos-arm64.tar.gz -C /usr/local
    sudo cp /usr/local/luxplayer/doc/luxplayer.1 /usr/local/share/man/man1/
    ```

    An archive downloaded with the browser runs after removing that quarantine: `sudo xattr -dr com.apple.quarantine /usr/local/luxplayer`.

    The player is `/usr/local/luxplayer/luxplayer`.

=== "FreeBSD"

    [`luxplayer-freebsd-x64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.tar.gz) is for FreeBSD 15 on x86_64. The player uses two libraries of the packages; install them first, then unpack the archive in `/usr/local`, where the rc.d script it carries expects it:

    ```sh
    pkg install krb5 libinotify
    fetch https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.tar.gz
    tar -xzf luxplayer-freebsd-x64.tar.gz -C /usr/local
    install -m 0444 /usr/local/luxplayer/doc/luxplayer.1 /usr/local/share/man/man1/luxplayer.1
    ```

    The player is `/usr/local/luxplayer/luxplayer`.

=== "Windows"

    [`luxplayer-windows-x64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip) holds a folder `luxplayer` with `luxplayer.exe`, its output library `luxoutput.dll`, and the manual and the licenses in `doc\`. Unpack it in a folder of your choice and run the player from PowerShell or the Command Prompt in that folder. The Windows build plays on WASAPI and ASIO.

    On Windows LuxPlayer runs from the command line, in the window that starts it.

Each archive also holds the manual, `doc/luxplayer.pdf`, and the licenses.

## Find the device

```sh
luxplayer -l
```

From the archives, the command is the path of the player, such as `/opt/luxplayer/luxplayer -l` on Linux or `.\luxplayer.exe -l` on Windows. `-l` lists the output devices, numbered, with name and backend. The number, the name or the ID of a device selects it with `-o`. The details are in [Devices and outputs](../../luxplayer/devices-and-outputs.md).

## Run the player

```sh
luxplayer -w <host> -I <id> -o <device>
```

- **`-w <host>`** is the address of LuxDSP, its name or IP address. The player connects to port 8791, the player control port; `-w <host>:<port>` gives another one.
- **`-I <id>`** is the ID of the player: 1 to 128 characters among letters, digits, `.`, `_` and `-`. LuxDSP keeps the output and the DSP profile of each player under its ID, so the same ID finds the same settings at every start.
- **`-o <device>`** is the output device, from `-l`. Without it the player plays on the default device of the system.

`-n <name>` gives the player the name it shows in the admin and in the music server; without it the name is the ID.

=== "Linux"

    ```sh
    luxplayer -w 192.168.1.10 -I livingroom -n "Living room" -o hw:CARD=DAC,DEV=0
    ```

=== "macOS"

    ```sh
    /usr/local/luxplayer/luxplayer -w 192.168.1.10 -I studio -n Studio -o 2
    ```

=== "FreeBSD"

    ```sh
    /usr/local/luxplayer/luxplayer -w 192.168.1.10 -I office -n Office -o 1
    ```

=== "Windows"

    ```powershell
    .\luxplayer.exe -w 192.168.1.10 -I desk -n Desk -o wasapi:3
    ```

The player appears in [Players](../../luxdsp/players.md) of the admin, where it takes its output and DSP profile, and in the music server, which drives the playback. It runs until Ctrl+C, and reconnects on its own when LuxDSP restarts.

The other options are in the LuxPlayer guide: [Devices and outputs](../../luxplayer/devices-and-outputs.md), [Sample rates and DSD](../../luxplayer/sample-rates-and-dsd.md), [Volume](../../luxplayer/volume.md) and [Other options and behavior](../../luxplayer/other-options.md). `luxplayer -h` prints the options of the platform.

To start the player with the computer, see [Start at boot](start-at-boot.md).
