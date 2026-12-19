# FreeBSD

On FreeBSD LuxDSP runs as an rc.d service, installed by the package [`luxdsp-freebsd-x86_64.pkg`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg) for FreeBSD 15 on x86_64. `pkg` also installs the libraries LuxDSP needs, and updates keep its configuration.

## Install

1. Download the package and install it:

    ```sh
    fetch https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg
    pkg install ./luxdsp-freebsd-x86_64.pkg
    ```

2. Enable the service at boot and start it:

    ```sh
    sysrc luxdsp_enable=YES
    service luxdsp start
    ```

The package installs:

| What | Where |
|---|---|
| The server, sox_ng2 and the web interface | `/usr/local/luxdsp` |
| The rc.d script `luxdsp` | `/usr/local/etc/rc.d` |
| The configuration of the service | `/usr/local/etc/luxdsp.env` |
| The data and the log | `/var/db/luxdsp` |
| The man page, `man luxdsp` | `/usr/local/share/man/man8` |
| The manual and the licenses | `/usr/local/share/doc/luxdsp` |

It creates the user `luxdsp`, which runs the service. LuxDSP listens on all the interfaces of the computer, on port 8790: open `http://<computer>:8790` in a browser and continue with [First start](../first-start.md).

The configuration lives in `/usr/local/etc/luxdsp.env`, one `NAME=value` per line, as described in [Configuration](../configuration.md). After a change, restart the service:

```sh
service luxdsp restart
```

To update, install the new package the same way, then run `service luxdsp restart`: the server starts with the new version, and `/usr/local/etc/luxdsp.env` keeps your changes. To remove the package, use `pkg delete luxdsp`: the service stops, and the data in `/var/db/luxdsp` and the user `luxdsp` stay, as does `/usr/local/etc/luxdsp.env` when you changed it.

## The service

`service luxdsp start`, `status` and `stop` drive the server; `stop` lets it end in order. The script reads these variables of `/etc/rc.conf`, which `sysrc` sets:

| Variable | Meaning | Default |
|---|---|---|
| `luxdsp_enable` | `YES` starts LuxDSP at boot | `NO` |
| `luxdsp_user` | The user LuxDSP runs as | `luxdsp` |
| `luxdsp_dir` | The folder of the `luxdsp` executable | `/usr/local/luxdsp` |
| `luxdsp_data` | The folder of the data, created at start | `/var/db/luxdsp` |
| `luxdsp_env_file` | The environment of LuxDSP | `/usr/local/etc/luxdsp.env` |

The log, `luxdsp.log` in `/var/db/luxdsp`, at 5 MB becomes `luxdsp.log.1`, replacing the previous one, so the log takes at most 10 MB; [Diagnostics](../diagnostics.md) shows it in the admin.

## GPU

The DSP engine runs on a GPU through Vulkan when the system has a Vulkan driver: see [Vulkan dependencies](../vulkan.md#freebsd).
