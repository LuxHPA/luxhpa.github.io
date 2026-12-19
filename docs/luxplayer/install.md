# Install and first run

LuxPlayer is a command-line program: it connects to LuxDSP and plays on one output device. It runs on Linux, macOS, FreeBSD and Windows; one LuxPlayer runs for each DAC.

## Install

=== "Linux"

    | Processor | Debian, Ubuntu | Fedora |
    |---|---|---|
    | x86_64 | [`luxplayer-amd64.deb`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-amd64.deb) | [`luxplayer-x86_64.rpm`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-x86_64.rpm) |
    | ARM64 | [`luxplayer-arm64.deb`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-arm64.deb) | [`luxplayer-aarch64.rpm`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-aarch64.rpm) |

    ```sh
    sudo apt install ./luxplayer-amd64.deb     # Debian, Ubuntu
    sudo dnf install ./luxplayer-x86_64.rpm    # Fedora
    ```

    The package installs the player in `/opt/luxplayer` with the command `luxplayer` in `/usr/bin`, the man page (`man luxplayer`), the manual in `/usr/share/doc/luxplayer`, and the systemd service described in [Start at boot](start-at-boot.md#linux-systemd), which stays off until you configure it. It creates the system user `luxplayer` in the group `audio`.

=== "macOS"

    #### With Homebrew

    ```sh
    brew tap luxhpa/tap
    brew trust --tap luxhpa/tap
    brew install luxplayer
    ```

    Homebrew installs the command `luxplayer`, the man page (`man luxplayer`) and the manual, `$(brew --prefix)/share/doc/luxplayer/luxplayer.pdf`, and the service described in [Start at boot](start-at-boot.md#macos-launchd). `brew upgrade luxplayer` installs a new release; `brew uninstall luxplayer` removes it.

    #### With the archive

    | Processor | Archive |
    |---|---|
    | Apple Silicon | [`luxplayer-macos-arm64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz) |
    | Intel | [`luxplayer-macos-x64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-x64.tar.gz) |

    Download the archive in Terminal, which keeps it free of the quarantine macOS gives to downloads of the browser, and unpack it in `/usr/local`, where the service file it carries expects it:

    On an Intel Mac the archive is `luxplayer-macos-x64.tar.gz`, in the download and in the unpacking:

    ```sh
    curl -LO https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz
    sudo mkdir -p /usr/local/share/man/man1
    sudo tar -xzf luxplayer-macos-arm64.tar.gz -C /usr/local
    sudo cp /usr/local/luxplayer/doc/luxplayer.1 /usr/local/share/man/man1/
    ```

    An archive downloaded with the browser runs after removing that quarantine: `sudo xattr -dr com.apple.quarantine /usr/local/luxplayer`.

    The player is `/usr/local/luxplayer/luxplayer`.

=== "FreeBSD"

    [`luxplayer-freebsd-x64.pkg`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.pkg) is for FreeBSD 15 on x86_64. `pkg` also installs the libraries LuxPlayer needs:

    ```sh
    fetch https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.pkg
    pkg install ./luxplayer-freebsd-x64.pkg
    ```

    The package installs the player and its libraries in `/usr/local/luxplayer`, the command `luxplayer` in `/usr/local/bin`, the rc.d script `luxplayer` in `/usr/local/etc/rc.d`, the man page (`man luxplayer`) in `/usr/local/share/man/man1`, and the manual and the licenses in `/usr/local/share/doc/luxplayer`. It creates the user `luxplayer`, which runs the service described in [Start at boot](start-at-boot.md#freebsd-rcd); the service stays off until you configure it.

    To update, install the new package the same way, then `service luxplayer restart`. To remove it, `pkg delete luxplayer`: it stops the service and keeps the user `luxplayer`.

=== "Windows"

    | Processor | Archive |
    |---|---|
    | x64 | [`luxplayer-windows-x64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip) |
    | ARM64 | [`luxplayer-windows-arm64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-arm64.zip) |

    The archive holds a folder `luxplayer` with `luxplayer.exe`, its output library `luxoutput.dll`, and the manual and the licenses in `doc\`. Unpack it in a folder of your choice and run the player from PowerShell or the Command Prompt in that folder. The Windows build plays on WASAPI and ASIO.

    On Windows LuxPlayer runs from the command line, in the window that starts it.

The archives of macOS and Windows also hold the manual, `doc/luxplayer.pdf`, and the licenses.

## Find the device

```sh
luxplayer -l
```

From the archives, the command is the path of the player, such as `/usr/local/luxplayer/luxplayer -l` on macOS or `.\luxplayer.exe -l` on Windows. `-l` lists the output devices, numbered, with name and backend. The number, the name or the ID of a device selects it with `-o`. The details are in [Devices and outputs](devices-and-outputs.md).

## Bit-perfect output

The samples reach the DAC unchanged with `-g hardware` or `-g fixed`; the default, `-g software`, scales them (see [Volume](volume.md)). The system also has to hand the device to the player alone:

=== "Linux"

    Choose a PCM that opens the hardware directly, such as `hw:CARD=DAC,DEV=0`, and take it in exclusive access with `-a :::::1`:

    ```sh
    luxplayer -w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0 -a :::::1 -g fixed
    ```

=== "macOS"

    `-a 1` takes the device in exclusive access (hog mode): the player holds it alone.

    ```sh
    /usr/local/luxplayer/luxplayer -w 192.168.1.10 -I studio -o 2 -a 1 -g fixed
    ```

=== "FreeBSD"

    FreeBSD mixes and converts the sound of every card unless two sysctl settings of the card turn that off: `dev.pcm.N.bitperfect=1` and `dev.pcm.N.play.vchans=0`, where `N` is the unit of the DAC.

    1. Find `N`:

        ```sh
        cat /dev/sndstat
        ```

        Each card is a line `pcmN: <name> …`: `N` is the number after `pcm` on the line of the DAC, for example `1` in `pcm1:`. The device of the DAC is `/dev/dspN`, the ID `luxplayer -l` shows next to it.

    2. With the player stopped, set the two values (the card takes them only while nothing plays on it):

        ```sh
        sysctl dev.pcm.1.bitperfect=1 dev.pcm.1.play.vchans=0
        ```

    3. To set them at every boot, add them to `/etc/sysctl.conf`; they apply to the DAC connected at boot:

        ```sh
        dev.pcm.1.bitperfect=1
        dev.pcm.1.play.vchans=0
        ```

    4. Start the player on the DAC with exclusive access, `-a ::1`, and `-o` with the number `luxplayer -l` gives to `/dev/dsp1`:

        ```sh
        luxplayer -w 192.168.1.10 -I office -o 1 -a ::1 -g fixed
        ```

        Without the two settings the player does not play the device and reports "OSS: exclusive access and DoP require sysctl dev.pcm.1.bitperfect=1 and dev.pcm.1.play.vchans=0".

    `sysctl dev.pcm.1.bitperfect dev.pcm.1.play.vchans` shows the values in force, `1` and `0`.

=== "Windows"

    With WASAPI, `-a :1` takes the device in exclusive access; without it the sound goes through the Windows mixer.

    ```powershell
    .\luxplayer.exe -w 192.168.1.10 -I desk -o wasapi:3 -a :1 -g fixed
    ```

    With ASIO the player plays through the ASIO driver of the DAC; its `-a` sets only the latency.

While the player plays, **Details** of **Device** in [Signal path](../luxdsp/signal-path.md) shows the access, exclusive or shared. The output parameters of each system are in [Devices and outputs](devices-and-outputs.md#output-parameters).

## Run the player

```sh
luxplayer -w <host> -I <id> -o <device>
```

- **`-w <host>`** is the address of LuxDSP, its name or IP address. The player connects to port 8790; `-w <host>:<port>` gives another one.
- **`-I <id>`** is the ID of the player: 1 to 128 characters among letters, digits, `.`, `_` and `-`. LuxDSP keeps the output and the DSP profile of each player under its ID, so the same ID finds the same settings at every start.
- **`-o <device>`** is the output device, from `-l`. Without it the player plays on the default device of the system.

`-n <name>` gives the player the name it shows in the admin and in the music server; without it the name is the ID.

To play DSD, start it with `-D :native` (or `-D :dop`) and `-g fixed`: see [Play DSD](sample-rates-and-dsd.md#play-dsd).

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
    luxplayer -w 192.168.1.10 -I office -n Office -o 1
    ```

=== "Windows"

    ```powershell
    .\luxplayer.exe -w 192.168.1.10 -I desk -n Desk -o wasapi:3
    ```

The player appears in [Players](../luxdsp/players.md) of the admin, where it takes its output and DSP profile, and in the music server, which drives the playback. It runs until Ctrl+C, and reconnects on its own when LuxDSP restarts.

The other options are in the LuxPlayer guide: [Devices and outputs](devices-and-outputs.md), [Sample rates and DSD](sample-rates-and-dsd.md), [Volume](volume.md) and [Other options and behavior](other-options.md). `luxplayer -h` prints the options of the platform.

To start the player with the computer, see [Start at boot](start-at-boot.md).
