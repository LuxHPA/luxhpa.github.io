# Linux

On Linux LuxDSP runs as a systemd service, installed by a deb or rpm package for x86_64 and ARM64. The packages serve Ubuntu 22.04 and later, Debian 12 and later, and Fedora: the package manager installs the libraries LuxDSP needs, the service starts at once, and updates keep its configuration.

## Install

| Processor | Debian, Ubuntu | Fedora |
|---|---|---|
| x86_64 | [`luxdsp-amd64.deb`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-amd64.deb) | [`luxdsp-x86_64.rpm`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-x86_64.rpm) |
| ARM64 | [`luxdsp-arm64.deb`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-arm64.deb) | [`luxdsp-aarch64.rpm`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-aarch64.rpm) |

Download the package and install it with the package manager, which also installs the libraries it depends on:

=== "Debian, Ubuntu"

    ```sh
    curl -LO https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-amd64.deb
    sudo apt install ./luxdsp-amd64.deb
    ```

=== "Fedora"

    ```sh
    curl -LO https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-x86_64.rpm
    sudo dnf install ./luxdsp-x86_64.rpm
    ```

The package installs:

| What | Where |
|---|---|
| The server, sox_ng2 and the web interface | `/opt/luxdsp` |
| The systemd unit `luxdsp.service` | `/usr/lib/systemd/system` |
| The configuration of the service | `/etc/luxdsp/luxdsp.env` |
| The data and the log | `/var/lib/luxdsp` |
| The man page, `man luxdsp` | `/usr/share/man/man8` |
| The manual and the licenses | `/usr/share/doc/luxdsp` |

It creates the system user `luxdsp`, which runs the service, then enables and starts the service. LuxDSP listens on all the interfaces of the computer, on ports 8790, 8791 and 8792, without an admin password: open `http://<computer>:8790` in a browser and continue with [First start](../first-start.md).

The configuration lives in `/etc/luxdsp/luxdsp.env`, one `NAME=value` per line, as described in [Configuration](configuration.md). After a change, restart the service:

```sh
sudo systemctl restart luxdsp
```

To update, install the new package the same way: the service restarts with the new version, and `/etc/luxdsp/luxdsp.env` keeps your changes. To remove the package, use `sudo apt remove luxdsp` or `sudo dnf remove luxdsp`: the service stops, and the data in `/var/lib/luxdsp` and the user `luxdsp` stay.

## Service and log

```sh
systemctl status luxdsp      # state of the service
journalctl -u luxdsp -f      # output of the service, live
```

The log also goes to `/var/lib/luxdsp/luxdsp.log`, which moves to `luxdsp.log.1` at 5 MB. [Diagnostics](../../luxdsp/diagnostics.md) shows it in the admin.

## Firewall

With a firewall active on the computer, open the three ports to the network:

=== "firewalld (Fedora)"

    ```sh
    sudo firewall-cmd --permanent --add-port=8790-8792/tcp
    sudo firewall-cmd --reload
    ```

=== "ufw (Ubuntu)"

    ```sh
    sudo ufw allow 8790:8792/tcp
    ```

## GPU

The DSP engine runs on a GPU through Vulkan when the computer has a Vulkan driver: see [Vulkan dependencies](vulkan.md).
