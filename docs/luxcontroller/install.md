# Install and first run

LuxController is the web controller of Lux High Precision Audio: from the browser of a computer you choose the music and control the players of LuxDSP. It runs on any computer of the home network, the one of LuxDSP included, and serves its pages on port 8791 to every browser of that network.

!!! note "Home network or VPN"
    LuxController answers the browsers of the home network, without a sign-in. Away from home, open it through a VPN to your home that gives the computer a private address, such as `10.0.0.2` or `192.168.1.20`.

## Before you start

In LuxDSP:

1. Set **Control** in [Settings → Source](../luxdsp/settings.md#control): LuxController reads the library through it.
2. [Activate a player](../luxdsp/output.md#activate-a-player).

## Install

=== "Windows"

    1. Download [`luxcontroller-windows-x86_64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-x86_64.msi) for x64, or [`luxcontroller-windows-arm64.msi`](https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-arm64.msi) for ARM64.
    2. Open the MSI. When Microsoft Defender SmartScreen shows "Windows protected your PC", choose **More info**, then **Run anyway**.
    3. Accept the request of User Account Control.
    4. Open **LuxController** from the Start menu. Its icon appears in the notification area.

    A left click on the icon opens the pages. A right click opens the menu, where **Quit** stops LuxController. To start it at every sign-in, put a shortcut to it in the Startup folder, as for [LuxDSP](../luxdsp/install/windows.md#start-with-windows).

    To update, choose **Quit** and open the new MSI. To uninstall, choose **Quit** and remove **LuxController** in **Settings → Apps → Installed apps**.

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

    To update, choose **Quit** in the menu of the icon and drag the app of the new disk image onto **Applications**. To remove it, choose **Quit** and move the app to the Trash.

    #### The menu bar

    When macOS asks to let LuxController find devices on the local network, allow it: that is how it reaches LuxDSP. The icon of LuxController in the menu bar opens a menu with **Open LuxController**, which opens the pages, and **Quit**, which stops it. To start it at every login, add **LuxController** in **System Settings → General → Login Items & Extensions**, under **Open at Login**.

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

1. Open `http://<computer>:8791` in a browser, with the name or the IP address of the computer that runs LuxController.
2. LuxController finds LuxDSP on the network by itself. If it shows **LuxDSP not found** or **More than one LuxDSP found**, [choose LuxDSP](settings.md#choose-luxdsp).
3. Choose a player in the list that opens. Each browser remembers its own.
4. Choose the music in the [library](library.md).
