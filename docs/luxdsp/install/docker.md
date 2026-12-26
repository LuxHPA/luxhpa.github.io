# Docker

The image `ghcr.io/luxhpa/luxdsp` runs LuxDSP on Linux amd64 and arm64, with sox_ng2 and the web interface.

## Compose file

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

- **`network_mode: host`**: LuxDSP uses the network of the host. It reaches the music server on the host or on the local network, and the players and the browsers reach it on port 8790 of the host. The image listens on all the interfaces. LuxDSP sees the address each connection comes from, which tells the home network from the [remote access](../remote-access.md): on a bridge network, Docker forwards IPv6 to a published port of a container with IPv4 only from the address of its bridge, such as `172.17.0.1`, which counts as the home network.
- **`user`**: the user and group the server runs as. They own the data folder.
- **`volumes`**: the folder of the host that holds the database, the files and the log of LuxDSP, mounted on `/data`. Create it before the first start, owned by the user of `user`:

    ```sh
    mkdir -p /path/to/luxdsp
    chown 1000:1000 /path/to/luxdsp
    ```

- **`restart: unless-stopped`**: Docker starts LuxDSP again after a stop on its own and at the start of the host.

Start it:

```sh
docker compose up -d
```

Open `http://<host>:8790` in a browser and continue with [First start](../first-start.md).

## Configuration

The variables of [Configuration](../configuration.md) go in an `environment` section of the service, for example the reverse proxy of the remote access and the log level:

```yaml
    environment:
      LUXDSP_TRUSTED_PROXIES: 192.168.1.2
      LUXDSP_LOG_LEVEL: info
```

`docker compose up -d` applies a change by recreating the container. The output of the server is in `docker logs luxdsp`.

## Update

```sh
docker compose pull
docker compose up -d
```

The data in the folder of `volumes` stays.

## With LMS in Docker

With LMS also in a container, install the [LMS plugin](lms-plugin.md) in it: inside Docker the plugin carries the conversion rules for LuxPlayer, and LuxDSP runs in its own container.

## GPU

The image carries the Vulkan loader and no GPU driver. The Vulkan engine finds a device when the container receives the GPU of the host and its Vulkan driver; otherwise LuxDSP processes on the CPU. See [Vulkan dependencies](../vulkan.md).
