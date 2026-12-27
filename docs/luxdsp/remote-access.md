# Remote access

!!! danger "Use at your own risk"
    Remote access exposes LuxDSP to the internet and comes without any warranty.

Remote access lets you use LuxDSP away from home through a reverse proxy, such as Caddy, nginx, Apache or HAProxy, on its own subdomain, such as `luxdsp.example.org`. The proxy handles HTTPS and forwards requests to LuxDSP over HTTP, on port 8790. The LuxDSP admin pages, LuxDroid and playback on your phone all use this one address.

| Client | From your home network | Through the proxy |
|---|---|---|
| Browser, LuxDroid | No sign-in | Sign-in with password and two-step verification |
| LuxDroid as a player | No sign-in | Uses the app's sign-in |
| LuxPlayer | No sign-in | Refused |

LuxDSP uses the address of each connection to decide whether it is remote. Connections from an address in `LUXDSP_TRUSTED_PROXIES` are remote, and connections from any other private address are treated as coming from your home network. LuxDSP refuses connections from any other public address. It also refuses requests that have proxy headers but come from an address that is not in the list.

Expose LuxDSP to the internet only through an HTTP reverse proxy that sends `X-Forwarded-For`, like the ones configured below. If connections are forwarded from an address on your home network without that header, LuxDSP treats them as local and does not ask for a sign-in. This happens, for example, with:

- a TCP tunnel, such as frp, `ssh -R` or HAProxy in `mode tcp`;
- Docker, when it forwards IPv6 connections to a published port of an IPv4-only container. These connections come from the Docker bridge, such as `172.17.0.1`.

## Reverse proxy

These examples use 192.168.1.10 as the address of LuxDSP. Replace it with yours:

=== "Caddy"

    ```
    luxdsp.example.org {
        reverse_proxy 192.168.1.10:8790 {
            stream_close_delay 5m
        }
    }
    ```

    **`stream_close_delay 5m`** keeps connections open when you reload Caddy. Without it, every reload disconnects the players and the admin pages.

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

    - **`Host`** and **`X-Forwarded-For`** are both required. Without `Host`, LuxDSP refuses connections from the players and the admin pages. Without `X-Forwarded-For`, it cannot identify the address of the device.
    - **`Upgrade`** and **`Connection`** allow the WebSocket connections used by the players and the admin pages. **`proxy_read_timeout 1d`** keeps them open when they are idle.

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

    - You need Apache 2.4.47 or later, with the `ssl`, `proxy`, `proxy_http` and `headers` modules.
    - **`ProxyPreserveHost On`** is required. Without it, LuxDSP refuses connections from the players and the admin pages.
    - **`upgrade=websocket`** allows the WebSocket connections used by the players and the admin pages. **`timeout=86400`** keeps them open when they are idle.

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

    - **`mode http`** and **`option forwardfor`** are both required to send `X-Forwarded-For`. In `mode tcp`, LuxDSP treats every connection as coming from your home network.
    - **`timeout tunnel 1d`** keeps the WebSocket connections used by the players and the admin pages open when they are idle.
    - From HAProxy 3.3, a frontend and a backend cannot have the same name.

Whichever proxy you use:

- **Subdomain**: give LuxDSP its own subdomain, such as `luxdsp.example.org`. It does not work under a path.
- **Router**: forward port 443 to the proxy. Never forward port 8790.
- **IPv6**: with IPv6, the computer running LuxDSP may be reachable from the internet even without port forwarding. Block port 8790 in your router's firewall.

## LuxDSP

First, set `LUXDSP_TRUSTED_PROXIES` in the [Configuration](configuration.md) to the address from which the proxy connects to LuxDSP, such as `192.168.1.2`, or to its network. Separate multiple values with commas. Then restart LuxDSP.

The address depends on where the proxy runs:

- **On another computer on your network**: use the address of that computer.
- **On the same computer as LuxDSP**: use the LuxDSP address you entered in the proxy configuration. If it is `127.0.0.1:8790`, use `127.0.0.1`. In this case LuxDSP treats every program that connects through `127.0.0.1` as the proxy, so a LuxPlayer on the same computer must connect to the network address of LuxDSP, for example with `-w 192.168.1.10`.
- **In a Docker container on a bridge network**: use the address of the container on that network, such as `172.18.0.2`, or the whole network, such as `172.18.0.0/16`. `docker network inspect` shows both.

Then, from your home network, open [Settings → Remote access](settings.md#remote-access) in LuxDSP:

1. On the **Password** row, click the pencil. Enter the password in **New password** and **Repeat the password**, then click **Save**.
2. On the **Two-step verification** row, click the pencil. A QR code and a secret appear.
3. Scan the QR code with an authenticator app, or type the secret into the app.
4. Enter the code from the app in **Code of the authenticator** and click **Turn on**.

When **Password** and **Two-step verification** are both *Set*, **Remote sign-in** shows *Open*. While it shows *Closed*, nobody can sign in remotely.

You can change these settings later, from your home network only:

- The pencil on the **Password** row changes the password and signs out every device.
- **Reset**, on the **Two-step verification** row, creates a new secret.
- **Remove**, on the same row, turns off two-step verification and closes remote sign-in.

If you forget the password or lose the authenticator, set them again from your home network, where you do not need to sign in.

## Signing in

In a browser, enter your **Password** and **Authenticator code** on the **Sign in to LuxDSP** page. In LuxDroid, enter the same two in the [app settings](../luxdroid/settings.md#sign-in). If either one is wrong, LuxDSP shows *The password or the code is not correct, or the code was already used.*

A device remains signed in as long as it connects to LuxDSP at least once every 30 days.

Failed sign-ins are limited in two ways:

- **By address**: after 5 failed sign-ins in 15 minutes, an address must wait 5 minutes before trying again. For IPv6, the limit applies to the whole /64 network.
- **In total**: after 10 wrong passwords or 10 wrong codes from all addresses combined, **Remote sign-in** changes to *Closed* and all remote sign-ins are refused, even after you restart LuxDSP. Devices that are already signed in keep working. To allow sign-ins again, click **Reopen** on the **Remote sign-in** row, from your home network. A successful sign-in or **Reopen** resets the count.

## Devices

**Signed-in devices**, in [Settings → Remote access](settings.md#remote-access), lists the devices that are signed in remotely, with the time and address of their last use. LuxDroid appears under the phone model, and a browser under its name and operating system, such as *Safari · macOS*.

To sign out a device, click **Revoke**. To sign out all of them, click **Revoke all**. The devices are disconnected and must sign in again.

## Refused requests

When LuxDSP refuses a request, it returns error 403 and writes the reason to its log at the *Warning* level. To see these entries, set the server log level to *Warning* or a more detailed level in [Diagnostics](diagnostics.md).

If the reason is *public address without the proxy* or *proxy headers from a peer that is not a trusted proxy*, check that `LUXDSP_TRUSTED_PROXIES` contains the address from which the proxy connects.
