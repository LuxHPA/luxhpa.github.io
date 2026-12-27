# FreeBSD

The package [`luxdsp-freebsd-x86_64.pkg`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg) is for FreeBSD 15 on x86_64. It installs LuxDSP as an rc.d service.

## Install

1. Download the package and install it:

    ```sh
    fetch https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg
    pkg install ./luxdsp-freebsd-x86_64.pkg
    ```

2. Enable the service and start it:

    ```sh
    sysrc luxdsp_enable=YES
    service luxdsp start
    ```

3. Open `http://<computer>:8790` in a browser, where `<computer>` is the name or IP address of the computer running LuxDSP, and continue with [First start](../first-start.md).

The package installs:

| What | Where |
|---|---|
| The server, sox_ng2 and the web interface | `/usr/local/luxdsp` |
| The rc.d script `luxdsp` | `/usr/local/etc/rc.d` |
| The service configuration | `/usr/local/etc/luxdsp.env` |
| The data and the log | `/var/db/luxdsp` |
| The man page, `man luxdsp` | `/usr/local/share/man/man8` |
| The manual and the licenses | `/usr/local/share/doc/luxdsp` |

The service runs as the user `luxdsp`, which the package creates.

To change the [configuration](../configuration.md), edit `/usr/local/etc/luxdsp.env`, with one `NAME=value` per line. Then restart the service:

```sh
service luxdsp restart
```

To update, install the new package the same way, then run `service luxdsp restart`. To remove it, use `pkg delete luxdsp`. This keeps the data in `/var/db/luxdsp`, the user `luxdsp` and, if you changed it, `/usr/local/etc/luxdsp.env`.

## The service

Use `service luxdsp start`, `service luxdsp stop` and `service luxdsp status` to control the service. You can set these variables in `/etc/rc.conf` with `sysrc`:

| Variable | Meaning | Default |
|---|---|---|
| `luxdsp_enable` | `YES` starts LuxDSP at boot | `NO` |
| `luxdsp_user` | The user that runs LuxDSP | `luxdsp` |
| `luxdsp_dir` | The folder that contains the `luxdsp` executable | `/usr/local/luxdsp` |
| `luxdsp_data` | The data folder, created at startup | `/var/db/luxdsp` |
| `luxdsp_env_file` | The file with the LuxDSP environment variables | `/usr/local/etc/luxdsp.env` |

The log is `/var/db/luxdsp/luxdsp.log`. When it reaches 5 MB, it is renamed `luxdsp.log.1`, replacing the previous one. You can also read the log in [Diagnostics](../diagnostics.md).

## GPU

To process audio on a GPU, install a Vulkan driver: see [Vulkan dependencies](../vulkan.md#freebsd).
