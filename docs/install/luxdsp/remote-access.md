# Remote access

!!! danger "Use at your own risk"
    Remote access exposes LuxDSP to the internet, without any warranty.

LuxDSP is reached from outside the home through a reverse proxy, such as Caddy, nginx, Apache or HAProxy, on a subdomain of its own, such as `luxdsp.example.org`. The proxy holds the HTTPS certificate and passes the requests to port 8790 of LuxDSP, which stays on HTTP. Everything goes through it: the admin, LuxDroid and its player.

| Who | From the home network | Through the proxy |
|---|---|---|
| Browser, LuxDroid | No sign-in | Sign-in with the password and the two-step verification |
| LuxDroid as a player | No sign-in | The session of the app |
| LuxPlayer | No sign-in | Refused |

LuxDSP tells the two apart by the address the connection comes from: a request from an address of `LUXDSP_TRUSTED_PROXIES` comes through the proxy, any other comes from the home network. A request from a public address that is not the proxy is refused, as is a request with the headers of a proxy from an address that is not the proxy.

LuxDSP is reachable from outside only through an HTTP reverse proxy that sends `X-Forwarded-For`, as the configurations of [Reverse proxy](#reverse-proxy) do. A forward that connects to LuxDSP from an address of the home without that header counts as the home network and needs no sign-in, for example:

- a TCP tunnel, such as frp, `ssh -R` or HAProxy in `mode tcp`;
- Docker forwarding IPv6 to a published port of a container with IPv4 only, which connects from its bridge, such as `172.17.0.1`.

## Reverse proxy

The proxy, with LuxDSP at 192.168.1.10:

=== "Caddy"

    ```
    luxdsp.example.org {
        reverse_proxy 192.168.1.10:8790 {
            stream_close_delay 5m
        }
    }
    ```

    **`stream_close_delay 5m`** keeps the connections of the players and of the admin open across a reload of Caddy. Without it, each reload drops them and the players reconnect.

=== "nginx"

    ```nginx
    map $http_upgrade $connection_upgrade {
        default upgrade;
        ''      close;
    }

    server {
        listen 443 ssl;
        server_name luxdsp.example.org;
        ssl_certificate     /etc/ssl/luxdsp.example.org/fullchain.pem;
        ssl_certificate_key /etc/ssl/luxdsp.example.org/privkey.pem;

        location / {
            proxy_pass http://192.168.1.10:8790;
            proxy_http_version 1.1;
            proxy_set_header Host $http_host;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto https;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection $connection_upgrade;
            proxy_read_timeout 1d;
            proxy_send_timeout 1d;
            proxy_buffering off;
        }
    }
    ```

    - **`Host`**, **`X-Forwarded-For`**: nginx sends neither on its own. Without `Host`, LuxDSP refuses the connections of the players and of the admin; without `X-Forwarded-For`, it does not know the address of the device.
    - **`Upgrade`**, **`Connection`** open the WebSocket connections of the players and of the admin; **`proxy_read_timeout 1d`** keeps them open while they are quiet.

=== "Apache"

    ```apache
    <VirtualHost *:443>
        ServerName luxdsp.example.org
        SSLEngine on
        SSLCertificateFile    /etc/ssl/luxdsp.example.org/fullchain.pem
        SSLCertificateKeyFile /etc/ssl/luxdsp.example.org/privkey.pem

        ProxyPreserveHost On
        ProxyPass        / http://192.168.1.10:8790/ upgrade=websocket timeout=86400
        ProxyPassReverse / http://192.168.1.10:8790/
        RequestHeader set X-Forwarded-Proto "https"
    </VirtualHost>
    ```

    - Apache 2.4.47 or later, with the modules `ssl`, `proxy`, `proxy_http` and `headers`.
    - **`ProxyPreserveHost On`**: without it, LuxDSP refuses the connections of the players and of the admin.
    - **`upgrade=websocket`** opens the WebSocket connections of the players and of the admin; **`timeout=86400`** keeps them open while they are quiet.

=== "HAProxy"

    ```haproxy
    defaults
        mode http
        timeout connect 5s
        timeout client  1m
        timeout server  1m
        timeout tunnel  1d

    frontend https-in
        bind :443 ssl crt /etc/haproxy/certs/luxdsp.example.org.pem
        option forwardfor
        http-request set-header X-Forwarded-Proto https
        default_backend luxdsp

    backend luxdsp
        server luxdsp 192.168.1.10:8790
    ```

    - **`mode http`** with **`option forwardfor`**, which sends `X-Forwarded-For`. In `mode tcp` LuxDSP takes every connection for the home network.
    - **`timeout tunnel 1d`** keeps the WebSocket connections of the players and of the admin open while they are quiet.
    - From HAProxy 3.3 a frontend and a backend cannot have the same name.

- **A subdomain**: LuxDSP serves its pages from the root of the address, so the proxy gives it the root of a subdomain of its own, such as `luxdsp.example.org`.
- **Router**: forward port 443 to the proxy. Never forward port 8790.
- **IPv6**: with IPv6 the computer of LuxDSP can be reachable from outside without any forward. Close port 8790 in the firewall of the router.

## LuxDSP

Set `LUXDSP_TRUSTED_PROXIES` of [Configuration](configuration.md) and restart LuxDSP: the address the proxy connects to LuxDSP from, or its network, such as `192.168.1.2`. Several go separated by commas.

Where the proxy runs decides the address:

- **Another computer of the network**: its address on the network.
- **The computer of LuxDSP**: the address of LuxDSP in the configuration of the proxy, which the proxy connects from too. With `127.0.0.1:8790` it is `127.0.0.1`: every program of that computer then counts as the proxy, so a LuxPlayer on the same computer connects with the network address of LuxDSP, such as `-w 192.168.1.10`.
- **A Docker container on a bridge network**: the address of the container on that network, such as `172.18.0.2`, or the whole network, such as `172.18.0.0/16`. `docker network inspect` shows both.

Then, from the home network, open [Settings → Remote access](../../luxdsp/settings.md#remote-access) in the admin and set the password and the two-step verification:

1. The pencil on the **Password** row asks for the password in **New password** and again in **Repeat the password**; **Save** keeps it.
2. The pencil on the **Two-step verification** row shows a QR code and the secret.
3. Scan the QR code with an authenticator app, or type the secret in it.
4. Type the code of the app in **Code of the authenticator** and choose **Turn on**.

**Remote sign-in** reads *Open* once **Password** and **Two-step verification** are both *Set*, until too many wrong sign-ins close it (see [Signing in](#signing-in)); while it reads *Closed*, every remote sign-in is refused. The pencil on the **Password** row then replaces the password and revokes every device. **Reset**, on the **Two-step verification** row, replaces the secret with a new one, **Remove** turns the verification off and closes the remote sign-in. All of them work from the home network only. With the password forgotten or the authenticator lost, set them again from home: the home network asks for neither.

## Signing in

In a browser, the admin opens on **Sign in to LuxDSP**, with **Password** and **Authenticator code**. LuxDroid asks for the same two; see [LuxDroid → Sign-in](../../luxdroid/settings.md#sign-in). LuxDSP checks the two together: a wrong password, a wrong or missing code, or both, get the same message, *The password or the code is not correct, or the code was already used.*

After the sign-in, a device stays signed in as long as it reaches LuxDSP at least once every 30 days. After 5 failed sign-ins in 15 minutes, an address waits 5 minutes before it can try again; an IPv6 address waits with its whole /64 network.

After 10 wrong passwords, or 10 wrong codes, from all addresses together, **Remote sign-in** reads *Closed* and every remote sign-in is refused, also after a restart of LuxDSP. The devices already signed in stay signed in. **Reopen**, on the **Remote sign-in** row, from the home network, opens it again. The count starts again from zero at every successful sign-in and at every **Reopen**.

## Devices

**Signed-in devices** in [Settings → Remote access](../../luxdsp/settings.md#remote-access) lists the devices signed in remotely, each with its name, the time and the address of its last use. LuxDroid takes the name of the model of the phone; a browser, its name and the one of its system, such as *Safari · macOS*. **Revoke** signs one out, **Revoke all** signs them all out; a revoked device has to sign in again, and its open connections close.

A new password signs out every device.

## Refused requests

LuxDSP answers 403 to the requests it refuses, and writes the reason in its log at the *Warning* level, such as *public address without the proxy* or *proxy headers from a peer that is not a trusted proxy*. To see them, set the level of the server to *Warning* or lower in [Diagnostics](../../luxdsp/diagnostics.md). Both reasons mostly mean that `LUXDSP_TRUSTED_PROXIES` does not hold the address the proxy connects from.
