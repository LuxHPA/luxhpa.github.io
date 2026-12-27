# Install and first run

LuxController lets you browse your music and control the players connected to LuxDSP.

- On **Windows** and **macOS** it is a desktop app. It also turns the computer into a LuxDSP player.
- On **Linux**, **FreeBSD**, **Docker** and **Lux OS** it is a web app, available on port 8791 to any browser on your home network.

!!! note "Home network or VPN"
    LuxController works on your home network and has no sign-in. To use it away from home, connect through a VPN that gives your computer a private address, such as `10.0.0.2` or `192.168.1.20`.

## Before you start

In LuxDSP:

1. Set **Control** in [Settings → Source](../luxdsp/settings.md#control). LuxController uses it to read your library.
2. To play on another device, [activate its player](../luxdsp/output.md#activate-a-player).

## Install

=== "Windows"

    1. Download [`luxcontroller-windows-x86_64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-x86_64.msi) for x64, or [`luxcontroller-windows-arm64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-arm64.msi) for ARM64.
    2. Open the MSI. If Microsoft Defender SmartScreen shows "Windows protected your PC", choose **More info**, then **Run anyway**.
    3. When User Account Control asks for permission, choose **Yes**.
    4. Open **LuxController** from the Start menu.

    To update, close LuxController and open the new MSI. To uninstall, close it and remove **LuxController** from **Settings → Apps → Installed apps**.

=== "macOS"

    #### With Homebrew

    ```sh
    brew tap luxhpa/tap
    brew trust --tap luxhpa/tap
    brew install --cask luxcontroller
    ```

    Open **LuxController** from Applications. `brew upgrade --cask luxcontroller` updates it, and `brew uninstall --cask luxcontroller` removes it.

    #### With the disk image

    1. Download [`luxcontroller-macos-arm64.dmg`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-arm64.dmg) for Apple Silicon, or [`luxcontroller-macos-x86_64.dmg`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-x86_64.dmg) for Intel.
    2. Open the disk image and drag **LuxController** onto **Applications**.
    3. Open **LuxController** from Applications. When macOS says it cannot verify the app, choose **Done**.
    4. In **System Settings → Privacy & Security**, under **Security**, choose **Open Anyway**, then **Open Anyway** again, and confirm with your password or Touch ID.

    To update, close LuxController and drag the app from the new disk image onto **Applications**. To remove it, close it and move the app to the Trash.

    #### The local network

    When macOS asks whether LuxController can find devices on your local network, choose **Allow**. LuxController needs this to connect to LuxDSP.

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

        The `luxcontroller` service starts right away and at every boot.

    2. If the computer has an active firewall, open port 8791:

        ```sh
        # Ubuntu
        sudo ufw allow 8791/tcp
        # Fedora
        sudo firewall-cmd --permanent --add-port=8791/tcp
        sudo firewall-cmd --reload
        ```

    To update, install the new package the same way. To remove it, use `sudo apt remove luxcontroller` or `sudo dnf remove luxcontroller`. To read the log, run `journalctl -u luxcontroller`.

=== "FreeBSD"

    The package is for FreeBSD 15 on x86_64:

    ```sh
    fetch https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-freebsd-x86_64.pkg
    pkg install ./luxcontroller-freebsd-x86_64.pkg
    sysrc luxcontroller_enable=YES
    service luxcontroller start
    ```

    To update, install the new package the same way, then run `service luxcontroller restart`. To remove it, use `pkg delete luxcontroller`. The log is in `/var/db/luxcontroller/luxcontroller.log`.

=== "Docker"

    #### With Compose

    The image `ghcr.io/luxhpa/luxcontroller` runs on Linux amd64 and arm64.

    1. Create a folder for the settings, owned by the container user:

        ```sh
        mkdir -p /path/to/luxcontroller
        chown 1000:1000 /path/to/luxcontroller
        ```

    2. Create `docker-compose.yml`. LuxController needs host networking to find LuxDSP:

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

    To update, run `docker compose pull`, then `docker compose up -d`. To read the log, run `docker logs luxcontroller`.

On Lux OS, install LuxController from [Services](../luxos/services.md#install).

## First run

1. On Windows and macOS, open **LuxController**. On other systems, open `http://<computer>:8791` in a browser, where `<computer>` is the name or IP address of the computer running LuxController.
2. LuxController finds LuxDSP on the network automatically. If it shows **LuxDSP not found** or **More than one LuxDSP found**, [choose LuxDSP](settings.md#choose-luxdsp).
3. Choose a player from the list that opens. Each browser or app remembers its own choice.

    ![The list of players above the Choose a player button](../assets/screenshots/luxcontroller-choose-player.png)

4. Find something to play in the [library](library.md).

## Play on this computer

On Windows and macOS, the computer appears under its own name in LuxDSP, in [Players](../luxdsp/players.md), marked *To activate*:

1. In LuxDSP, [activate it](../luxdsp/output.md#activate-a-player) and choose its audio device.
2. In LuxController, choose it from the list of players.

Keep LuxController open while you listen: closing the window stops the music on this computer. To use LuxController only as a controller, turn off [**Play on this computer**](settings.md#play-on-this-computer). For a headless computer, use [LuxPlayer](../luxplayer/install.md).
