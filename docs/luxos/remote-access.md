# Remote access

Remote access lets you listen away from home with [LuxDroid](listen.md#luxdroid). It makes LuxDSP reachable from the internet, protected by a password and two-step verification.

!!! danger "Use at your own risk"
    Remote access exposes LuxDSP to the internet and comes without any warranty.

## What you need

1. **A public IPv4 address.** The internet address shown by your router must be the same as the one shown by [ipify](https://api.ipify.org/). If it is different, ask your internet provider for a public IPv4 address.
2. **Access to your router settings.**
3. **A domain name**: your own domain, or a free name from [Duck DNS](https://www.duckdns.org/).
4. **Enough upload speed**:

| Format | Upload speed per listener | Recommended |
|---|---|---|
| Opus | 0.5 Mbit/s | 1 Mbit/s |
| PCM 16-bit 44.1 kHz | 2 Mbit/s | 3 Mbit/s |
| PCM 24-bit 96 kHz | 6 Mbit/s | 10 Mbit/s |
| PCM 24-bit 192 kHz | 12 Mbit/s | 19 Mbit/s |
| DSD64 | 8 Mbit/s | 12 Mbit/s |

## Set up your domain name

=== "Cloudflare"

    1. Add a DNS record to your domain: type **A**, name `music`, your public IP address, and **Proxy status** set to **DNS only**.
    2. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the **Zone - DNS - Edit** and **Zone - Zone - Read** permissions for all zones.
    3. Copy your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

    | Field in LuxAdmin | Value |
    |---|---|
    | **Public name** | `music.example.org` |
    | **Provider** | **Cloudflare** |
    | **User** | The word `token` |
    | **Password** | Your API token |
    | **Zone** | `example.org` |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **Cloudflare**, then **API Token · Account ID** |
    | **API Token**, **Account ID** | The same token, and your Account ID |

=== "Duck DNS"

    Sign in to [Duck DNS](https://www.duckdns.org/), add a name and copy your **token**.

    | Field in LuxAdmin | Value |
    |---|---|
    | **Public name** | `mymusic.duckdns.org` |
    | **Provider** | **Duck DNS** |
    | **Password** | Your token |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **DuckDNS.org** |
    | **API Token** | The same token |

=== "Other providers"

    1. Create the name with your provider.
    2. In LuxAdmin, fill in the fields for your provider. The first group is for dynamic DNS. The second group is for the certificate and is explained in the [acme.sh documentation](https://github.com/acmesh-official/acme.sh/wiki/dnsapi).

    If your provider is not listed under **DNS provider**, set **Certificate check** to **TLS on port 443**.

## Router

1. In the DHCP settings of your router, reserve the current IP address of the appliance.
2. Create a port forwarding rule that sends TCP port **443** to port **443** of that IP address.

## Protect LuxDSP

In LuxDSP, open **Settings → Remote access** and set up a [password and two-step verification](../luxdsp/remote-access.md#luxdsp). **Remote sign-in** must show *Open*. You do not need to set up a proxy: Lux OS already includes one.

## Turn on remote access

1. In LuxAdmin, open **Settings → Remote access** and click **Configure**.
2. Fill in the form and click **Turn on**. This can take a few minutes.

![The Remote access form filled in for Cloudflare](../assets/screenshots/luxos-remote-access-form.png)

[![Remote access on, with the address, the name that resolves and the certificate](../assets/screenshots/luxos-remote-access-on.png)](../assets/screenshots/luxos-remote-access-on.png)

## Test it

On your phone, turn off Wi-Fi, open your address, such as `https://music.example.org`, and sign in.

At home, use `http://lux-living-room.local:8790` instead. With many routers, the public address does not work from your home network.

## Troubleshooting

| Problem | What to do |
|---|---|
| **Turn on** fails with a message about DNS or credentials | Check the token and its permissions. For Cloudflare, also check the **Account ID** |
| **Turn on** fails with **TLS on port 443** | Check the port forwarding rule and that the name points to your public IP address, or use **DNS** instead |
| **Name resolves to** shows **Does not resolve** | Make sure you created the name with your provider. A new name can take hours to work |
| **Name resolves to** shows another address | Check the dynamic DNS credentials. For Cloudflare, also check that **Proxy status** is **DNS only** |
| The page does not open away from home | Check the port forwarding rule and your [public IP address](#what-you-need) |
| You cannot sign in | See [Signing in](../luxdsp/remote-access.md#signing-in) |
