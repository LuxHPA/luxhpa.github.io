# Linux

LuxDSP runs as a systemd service. The packages are for Ubuntu 22.04 and later, Debian 12 and later, and Fedora, on x86_64 and ARM64.

## Install

| Processor | Debian, Ubuntu | Fedora |
|---|---|---|
| x86_64 | [`luxdsp-amd64.deb`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-amd64.deb) | [`luxdsp-x86_64.rpm`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-x86_64.rpm) |
| ARM64 | [`luxdsp-arm64.deb`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-arm64.deb) | [`luxdsp-aarch64.rpm`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-aarch64.rpm) |

Download the package and install it. On ARM64, use the file name from the table:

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

The service starts right away and at every boot. Open `http://<computer>:8790` in a browser, where `<computer>` is the name or IP address of the computer running LuxDSP, and continue with [First start](../first-start.md).

The package installs:

| What | Where |
|---|---|
| The server, sox_ng2 and the web interface | `/opt/luxdsp` |
| The systemd unit `luxdsp.service` | `/usr/lib/systemd/system` |
| The service configuration | `/etc/luxdsp/luxdsp.env` |
| The data and the log | `/var/lib/luxdsp` |
| The man page, `man luxdsp` | `/usr/share/man/man8` |
| The manual and the licenses | `/usr/share/doc/luxdsp` |

The service runs as the system user `luxdsp`, which the package creates.

To change the [configuration](../configuration.md), edit `/etc/luxdsp/luxdsp.env`, with one `NAME=value` per line. Then restart the service:

```sh
sudo systemctl restart luxdsp
```

To update, install the new package the same way. To remove it, use `sudo apt remove luxdsp` or `sudo dnf remove luxdsp`. This keeps the data in `/var/lib/luxdsp` and the user `luxdsp`.

## Service and log

```sh
systemctl status luxdsp      # state of the service
journalctl -u luxdsp -f      # output of the service, live
```

The log is also in `/var/lib/luxdsp/luxdsp.log`. When it reaches 5 MB, it is renamed `luxdsp.log.1`, replacing the previous one. You can also read the log in [Diagnostics](../diagnostics.md).

## Firewall

If the computer has an active firewall, open port 8790:

=== "firewalld (Fedora)"

    ```sh
    sudo firewall-cmd --permanent --add-port=8790/tcp
    sudo firewall-cmd --reload
    ```

=== "ufw (Ubuntu)"

    ```sh
    sudo ufw allow 8790/tcp
    ```

## GPU

To process audio on a GPU, install a Vulkan driver: see [Vulkan dependencies](../vulkan.md).
