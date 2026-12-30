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

- **`network_mode: host`**: LuxDSP uses the host's network. Browsers and players connect to port 8790 on the host. Host networking also lets LuxDSP distinguish your home network from [remote access](../remote-access.md), and [RAAT](../settings.md#connection) requires it. On a bridge network, if the container has only IPv4, Docker forwards IPv6 connections from its own bridge address, such as `172.17.0.1`. LuxDSP treats those connections as coming from your home network and does not ask for a sign-in.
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

The image includes the [Vulkan loader](../vulkan.md) and the Mesa drivers for Intel and AMD GPUs. To process audio on one of them, add the devices of the host and the groups that own them to the service:

```yaml
    devices:
      - /dev/dri:/dev/dri
    group_add:
      - "44"
      - "992"
```

The two numbers are the IDs of the `video` and `render` groups. To find them on the host:

```sh
stat -c '%g %n' /dev/dri/card* /dev/dri/renderD*
```

For an NVIDIA GPU, install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) on the host and add `gpus: all` to the service.
