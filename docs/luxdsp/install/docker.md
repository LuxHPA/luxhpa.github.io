# Docker

The image `ghcr.io/luxhpa/luxdsp` runs on Linux amd64 and arm64.

## Compose file

Create `docker-compose.yml`:

```yaml
services:
  luxdsp:
    image: ghcr.io/luxhpa/luxdsp:latest
    container_name: luxdsp
    restart: unless-stopped
    user: "1000:1000"
    network_mode: host
    volumes:
      - /path/to/luxdsp:/data:rw
```

- **`network_mode: host`**: LuxDSP uses the host's network. Browsers and players connect to port 8790 on the host. Host networking also lets LuxDSP distinguish your home network from [remote access](../remote-access.md). On a bridge network, if the container has only IPv4, Docker forwards IPv6 connections from its own bridge address, such as `172.17.0.1`. LuxDSP treats those connections as coming from your home network and does not ask for a sign-in.
- **`user`**: the user and group that run the server and own the data folder.
- **`volumes`**: the folder on the host for the database, the files and the log. Create it before the first start, owned by the user set in `user`:

    ```sh
    mkdir -p /path/to/luxdsp
    chown 1000:1000 /path/to/luxdsp
    ```

- **`restart: unless-stopped`**: Docker restarts LuxDSP if it stops unexpectedly and when the host starts.

Start it:

```sh
docker compose up -d
```

Open `http://<host>:8790` in a browser and continue with [First start](../first-start.md).

## Configuration

To set the variables described in [Configuration](../configuration.md), add an `environment` section to the service. For example, to set the reverse proxy for remote access and the log level:

```yaml
    environment:
      LUXDSP_TRUSTED_PROXIES: 192.168.1.2
      LUXDSP_LOG_LEVEL: info
```

To apply a change, run `docker compose up -d`. To read the log, run `docker logs luxdsp`.

## Update

```sh
docker compose pull
docker compose up -d
```

## With LMS in Docker

If LMS also runs in a container, install the [LMS plugin](lms-plugin.md) in LMS. In Docker, the plugin only adds the conversion rules for LuxPlayer, and LuxDSP runs in its own container.

## GPU

The image includes the Vulkan loader but no GPU driver. To process audio on a GPU, give the container access to the host's GPU and its Vulkan driver. Otherwise, LuxDSP uses the CPU. See [Vulkan dependencies](../vulkan.md).
