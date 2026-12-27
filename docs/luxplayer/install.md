# Install and first run

LuxPlayer is a command-line program that connects to LuxDSP and plays on an audio device you choose in LuxDSP. It runs on Linux, macOS, FreeBSD and Windows. To use more than one DAC, run one LuxPlayer for each.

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

    The `luxplayer` service starts right away and at every boot, and looks for LuxDSP on your network. To set its options, see [Start at boot](start-at-boot.md#linux-systemd).

    The program is in `/opt/luxplayer`, and the manual is in `/usr/share/doc/luxplayer`. You can also run `man luxplayer`. The service runs as the system user `luxplayer`, in the `audio` group.

=== "macOS"

    #### With Homebrew

    ```sh
    brew tap luxhpa/tap
    brew trust --tap luxhpa/tap
    brew install luxplayer
    ```

    To start LuxPlayer automatically, see [Start at boot](start-at-boot.md#macos-launchd). `brew upgrade luxplayer` updates it, and `brew uninstall luxplayer` removes it.

    To read the manual, run `man luxplayer` or open `$(brew --prefix)/share/doc/luxplayer/luxplayer.pdf`.

    #### With the archive

    | Processor | Archive |
    |---|---|
    | Apple Silicon | [`luxplayer-macos-arm64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz) |
    | Intel | [`luxplayer-macos-x64.tar.gz`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-x64.tar.gz) |

    Download the archive in Terminal and extract it to `/usr/local`. On an Intel Mac, replace the file name with `luxplayer-macos-x64.tar.gz` in both commands:

    ```sh
    curl -LO https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz
    sudo mkdir -p /usr/local/share/man/man1
    sudo tar -xzf luxplayer-macos-arm64.tar.gz -C /usr/local
    sudo cp /usr/local/luxplayer/doc/luxplayer.1 /usr/local/share/man/man1/
    ```

    If you downloaded the archive with a browser, macOS blocks the player. To unblock it, run `sudo xattr -dr com.apple.quarantine /usr/local/luxplayer`.

    The player is `/usr/local/luxplayer/luxplayer`.

=== "FreeBSD"

    The package [`luxplayer-freebsd-x64.pkg`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.pkg) is for FreeBSD 15 on x86_64:

    ```sh
    fetch https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.pkg
    pkg install ./luxplayer-freebsd-x64.pkg
    ```

    To start LuxPlayer automatically, see [Start at boot](start-at-boot.md#freebsd-rcd).

    The program is in `/usr/local/luxplayer`, and the manual and the licenses are in `/usr/local/share/doc/luxplayer`. You can also run `man luxplayer`.

    To update, install the new package the same way, then run `service luxplayer restart`. To remove it, use `pkg delete luxplayer`. This keeps the user `luxplayer` and the folder `/var/db/luxplayer`, which contains the [player ID](other-options.md#player-id). If you install LuxPlayer again, LuxDSP recognizes it as the same player.

=== "Windows"

    | Processor | Archive |
    |---|---|
    | x64 | [`luxplayer-windows-x64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip) |
    | ARM64 | [`luxplayer-windows-arm64.zip`](https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-arm64.zip) |

    Extract the archive to a folder of your choice. Open PowerShell or the Command Prompt in the `luxplayer` folder and run the player from there. It plays through WASAPI and ASIO.

The macOS and Windows archives also include the manual, `doc/luxplayer.pdf`, and the licenses.

## First run

On Linux, the service is already running: go to [Activate the player in LuxDSP](#activate-the-player-in-luxdsp). On the other systems, start the player:

```sh
luxplayer
```

If you installed LuxPlayer from an archive, use the path of the player, such as `/usr/local/luxplayer/luxplayer` on macOS or `.\luxplayer.exe` on Windows.

LuxPlayer finds LuxDSP on your home network and connects to it. If it does not find LuxDSP, or if there is more than one on the network, use `-w` to enter the address:

```sh
luxplayer -w 192.168.1.10
```

The first time it starts, LuxPlayer creates a [player ID](other-options.md#player-id), which LuxDSP uses to recognize it.

LuxPlayer runs until you press Ctrl+C. If LuxDSP restarts, LuxPlayer reconnects automatically.

## Activate the player in LuxDSP

In LuxDSP, the new player appears in [Players](../luxdsp/players.md) under the host name of its computer, marked *To activate*. You must activate it before it can play:

1. Click **Activate** on its card.
2. In the **Device** section, enter a **Name** and choose the **Device**. Then set the volume, DSD and sample rates the device supports (see [Output](../luxdsp/output.md#device)).
3. Click **Activate**.

The player appears in your music server under the name you entered, and the **Conversion** section of the [Output](../luxdsp/output.md) dialog becomes available. LuxDSP saves these settings and applies them every time the player connects.

To start LuxPlayer with the computer, see [Start at boot](start-at-boot.md).
