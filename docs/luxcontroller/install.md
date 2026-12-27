# Install and first run

With LuxController you choose the music and control the players of LuxDSP.

- On **Windows** and **macOS** it is an app with its own window, for the computer it runs on. It also plays on that computer, which appears among the players of LuxDSP.
- On **Linux**, **FreeBSD**, **Docker** and **Lux OS** it serves its pages on port 8791 to every browser of the home network.

!!! note "Home network or VPN"
    LuxController reaches LuxDSP, and the browsers reach LuxController, on the home network, without a sign-in. Away from home, use a VPN to your home that gives the computer a private address, such as `10.0.0.2` or `192.168.1.20`.

## Before you start

In LuxDSP:

1. Set **Control** in [Settings → Source](../luxdsp/settings.md#control): LuxController reads the library through it.
2. To play on another device, [activate its player](../luxdsp/output.md#activate-a-player).

## Install

=== "Windows"

    1. Download [`luxcontroller-windows-x86_64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-x86_64.msi) for x64, or [`luxcontroller-windows-arm64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-arm64.msi) for ARM64.
    2. Open the MSI. When Microsoft Defender SmartScreen shows "Windows protected your PC", choose **More info**, then **Run anyway**.
    3. Accept the request of User Account Control.
    4. Open **LuxController** from the Start menu.

    To update, close LuxController and open the new MSI. To uninstall, close it and remove **LuxController** in **Settings → Apps → Installed apps**.

=== "macOS"

    #### With Homebrew

    ```sh
    brew tap luxhpa/tap
    brew trust --tap luxhpa/tap
    brew install --cask luxcontroller
    ```

    Open **LuxController** from Applications. `brew upgrade --cask luxcontroller` installs a new release; `brew uninstall --cask luxcontroller` removes it.

    #### With the disk image

    1. Download [`luxcontroller-macos-arm64.dmg`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-arm64.dmg) for Apple Silicon, or [`luxcontroller-macos-x86_64.dmg`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-x86_64.dmg) for Intel.
    2. Open the disk image and drag **LuxController** onto **Applications**.
    3. Open **LuxController** from Applications. When macOS says that it cannot verify the app, choose **Done**.
    4. In **System Settings → Privacy & Security**, under **Security**, choose **Open Anyway**, then **Open Anyway** again, and confirm with your password or Touch ID.

    To update, close LuxController and drag the app of the new disk image onto **Applications**. To remove it, close it and move the app to the Trash.

    #### The local network

    When macOS asks to let LuxController find devices on the local network, allow it: that is how it reaches LuxDSP.

=== "Linux"

    | Processor | Debian, Ubuntu | Fedora |
    |---|---|---|
    | x86_64 | [`luxcontroller-amd64.deb`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-amd64.deb) | [`luxcontroller-x86_64.rpm`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-x86_64.rpm) |
    | ARM64 | [`luxcontroller-arm64.deb`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-arm64.deb) | [`luxcontroller-aarch64.rpm`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-aarch64.rpm) |

    1. Install the package you downloaded:

        ```sh
        sudo apt install ./luxcontroller-amd64.deb     # Debian, Ubuntu
        sudo dnf install ./luxcontroller-x86_64.rpm    # Fedora
        ```

        The service `luxcontroller` starts at once and at every boot.

    2. With a firewall active on the computer, open port 8791:

        ```sh
        # Ubuntu
        sudo ufw allow 8791/tcp
        # Fedora
        sudo firewall-cmd --permanent --add-port=8791/tcp
        sudo firewall-cmd --reload
        ```

    To update, install the new package the same way. To remove it, use `sudo apt remove luxcontroller` or `sudo dnf remove luxcontroller`. The log is in `journalctl -u luxcontroller`.

=== "FreeBSD"

    The package is for FreeBSD 15 on x86_64:

    ```sh
    fetch https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-freebsd-x86_64.pkg
    pkg install ./luxcontroller-freebsd-x86_64.pkg
    sysrc luxcontroller_enable=YES
    service luxcontroller start
    ```

    To update, install the new package the same way, then run `service luxcontroller restart`. To remove it, use `pkg delete luxcontroller`. The log is `/var/db/luxcontroller/luxcontroller.log`.

=== "Docker"

    #### With Compose

    The image `ghcr.io/luxhpa/luxcontroller` runs on Linux amd64 and arm64.

    1. Create the folder of the settings, owned by the user of the container:

        ```sh
        mkdir -p /path/to/luxcontroller
        chown 1000:1000 /path/to/luxcontroller
        ```

    2. Write `docker-compose.yml`. The host network lets LuxController find LuxDSP:

        ```yaml
        services:
          luxcontroller:
            image: ghcr.io/luxhpa/luxcontroller:latest
            container_name: luxcontroller
            restart: unless-stopped
            user: "1000:1000"
            network_mode: host
            volumes:
              - /path/to/luxcontroller:/data:rw
        ```

    3. Start it:

        ```sh
        docker compose up -d
        ```

    To update, run `docker compose pull`, then `docker compose up -d`. The log is in `docker logs luxcontroller`.

On Lux OS, install LuxController from [Services](../luxos/services.md#install).

## First run

1. On Windows and macOS open **LuxController**. For the other installations open `http://<computer>:8791` in a browser, with the name or the IP address of the computer that runs LuxController.
2. LuxController finds LuxDSP on the network by itself. If it shows **LuxDSP not found** or **More than one LuxDSP found**, [choose LuxDSP](settings.md#choose-luxdsp).
3. Choose a player in the list that opens. Each browser, and each app, remembers its own.
4. Choose the music in the [library](library.md).

## Play on this computer

On Windows and macOS the computer appears in [Players](../luxdsp/players.md) of LuxDSP as *To activate*, under its name:

1. In LuxDSP, [activate it](../luxdsp/output.md#activate-a-player) and choose its audio device.
2. In LuxController, choose it among the players.

The computer plays while LuxController is open: closing the window stops the music on it. To use LuxController only as a controller, turn off [**Play on this computer**](settings.md#play-on-this-computer). For a computer without a screen there is [LuxPlayer](../luxplayer/install.md).
