# Remote access

Opens LuxDSP to the internet, with a password and two-step verification, to listen away from home with [LuxDroid](listen.md#luxdroid).

!!! danger "Use at your own risk"
    Remote access exposes LuxDSP to the internet, without any warranty.

## What you need

1. **A public IPv4 address**: the internet address shown by the router must match the one of [ipify](https://api.ipify.org/). If they differ, ask your provider for a public address.
2. **Access to the settings of the router.**
3. **A name** at a dynamic DNS provider: a domain of yours, or a free name from [Duck DNS](https://www.duckdns.org/).

| Format | Upload for one listener | Recommended |
|---|---|---|
| Opus | 0.5 Mbit/s | 1 Mbit/s |
| PCM 16-bit 44.1 kHz | 2 Mbit/s | 3 Mbit/s |
| PCM 24-bit 96 kHz | 6 Mbit/s | 10 Mbit/s |
| PCM 24-bit 192 kHz | 12 Mbit/s | 19 Mbit/s |
| DSD64 | 8 Mbit/s | 12 Mbit/s |

## Prepare the provider

=== "Cloudflare"

    1. In the DNS records of the domain add one: type **A**, name `music`, your public address, **Proxy status** on **DNS only**.
    2. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with **Zone - DNS - Edit** and **Zone - Zone - Read** on all the zones.
    3. Copy the [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

    | Field in Admin | Value |
    |---|---|
    | **Public name** | `music.example.org` |
    | **Provider** | **Cloudflare** |
    | **User** | the word `token` |
    | **Password** | the API token |
    | **Zone** | `example.org` |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **Cloudflare**, then **API Token · Account ID** |
    | **API Token**, **Account ID** | the same token, and the Account ID |

=== "Duck DNS"

    Sign in to [Duck DNS](https://www.duckdns.org/), add a name and copy the **token**.

    | Field in Admin | Value |
    |---|---|
    | **Public name** | `mymusic.duckdns.org` |
    | **Provider** | **Duck DNS** |
    | **Password** | the token |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **DuckDNS.org** |
    | **API Token** | the same token |

=== "Others"

    1. Create the name at the provider.
    2. Fill in the fields the form asks for: the first group is for *dynamic DNS*, the second for the certificate, described in the [documentation of acme.sh](https://github.com/acmesh-official/acme.sh/wiki/dnsapi).

    If the provider is missing from **DNS provider**, choose **TLS on port 443** as **Certificate check**, after forwarding the port.

## Router

1. Reserve for the appliance its current address, in the DHCP settings.
2. Forward TCP port **443** to that address, port 443.

## Protect LuxDSP

In LuxDSP open **Settings → Remote access** and set the password and the two-step verification: see [LuxDSP → Remote access](../luxdsp/remote-access.md#luxdsp). **Remote sign-in** must read *Open*. The proxy described there is already set up.

## Turn on

1. In Admin, open **Settings → Remote access** and choose **Configure**.
2. Fill in the form and choose **Turn on**. It takes up to a few minutes.

![The Remote access form filled in for Cloudflare](../assets/screenshots/luxos-remote-access-form.png)

[![Remote access on, with the address, the name that resolves and the certificate](../assets/screenshots/luxos-remote-access-on.png)](../assets/screenshots/luxos-remote-access-on.png)

## Test it from outside

On a phone with Wi-Fi off, open `https://music.example.org`, with your name, and sign in.

At home use `http://lux-living-room.local:8790`: many routers block the outside address from inside.

## What can go wrong

| Problem | What to do |
|---|---|
| **Turn on** fails with a message about the DNS or the credentials | Check the token and its permissions, and the **Account ID** for Cloudflare |
| **Turn on** fails with **TLS on port 443** | Check the rule on the router and the address of the name, or choose **DNS** |
| **Name resolves to** reads **Does not resolve** | Create the name at the provider, or wait: a new name can take hours |
| **Name resolves to** shows another address | Check the credentials of the dynamic DNS, and **DNS only** for Cloudflare |
| The page does not open from outside | Check the rule on the router and the [public address](#what-you-need) |
| The sign-in is refused | See [Signing in](../luxdsp/remote-access.md#signing-in) |
