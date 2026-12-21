# Install and first run

LuxPlayer is a command-line program: it connects to LuxDSP and plays on one output device, which you choose in LuxDSP. It runs on Linux, macOS, FreeBSD and Windows; one LuxPlayer runs for each DAC.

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

    The package installs the player in `/opt/luxplayer` with the command `luxplayer` in `/usr/bin`, the man page (`man luxplayer`), the manual in `/usr/share/doc/luxplayer`, and the systemd service described in [Start at boot](start-at-boot.md#linux-systemd). It creates the system user `luxplayer` in the group `audio`, then enables and starts the service: the player looks for LuxDSP on the network at once.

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

    The package installs the player and its libraries in `/usr/local/luxplayer`, the command `luxplayer` in `/usr/local/bin`, the rc.d script `luxplayer` in `/usr/local/etc/rc.d`, the man page (`man luxplayer`) in `/usr/local/share/man/man1`, and the manual and the licenses in `/usr/local/share/doc/luxplayer`. It creates the user `luxplayer`, which runs the service described in [Start at boot](start-at-boot.md#freebsd-rcd), and the folder `/var/db/luxplayer` of the player ID.

    To update, install the new package the same way, then `service luxplayer restart`. To remove it, `pkg delete luxplayer`: it stops the service and keeps the user `luxplayer` and `/var/db/luxplayer`, so a new installation is the same player.

=== "Windows"

    | Processor | Archive |
    |---|---|
    | x64 | [`luxplayer-windows-x64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip) |
    | ARM64 | [`luxplayer-windows-arm64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-arm64.zip) |

    The archive holds a folder `luxplayer` with `luxplayer.exe`, its output library `luxoutput.dll`, and the manual and the licenses in `doc\`. Unpack it in a folder of your choice and run the player from PowerShell or the Command Prompt in that folder. The Windows build plays on WASAPI and ASIO.

    On Windows LuxPlayer runs from the command line, in the window that starts it.

The archives of macOS and Windows also hold the manual, `doc/luxplayer.pdf`, and the licenses.

## First run

```sh
luxplayer
```

From the archives, the command is the path of the player, such as `/usr/local/luxplayer/luxplayer` on macOS or `.\luxplayer.exe` on Windows. The player looks for LuxDSP on the home network and connects to it; with several LuxDSP servers on the network, or one the search does not reach, `-w` gives its address:

```sh
luxplayer -w 192.168.1.10
```

At its first start the player creates its ID, which it keeps on disk: LuxDSP knows the player by it. See [Options and behavior](other-options.md#player-id).

## Activate the player in LuxDSP

The new player appears in [Players](../luxdsp/players.md) of the admin as *To activate*, under the host name of its computer. It opens no device until you activate it:

1. Open **Output** on its card.
2. In the **Device** section, give the player a name and choose the device, then the volume, DSD and rates the device offers (see [Output](../luxdsp/output.md#device)).
3. Activate it with the button of the section.

The player opens the device and appears in the music server under the name you gave, and the conversion of the [Output](../luxdsp/output.md) dialog turns on. LuxDSP keeps the configuration and sends it to the player at every connection, so the player starts on the same device after a restart.

The player runs until Ctrl+C, and reconnects on its own when LuxDSP restarts. To start it with the computer, see [Start at boot](start-at-boot.md).
