# Remote access

Remote access opens LuxDSP to the internet on a name of yours, such as `https://music.example.org`, with an encrypted connection. It serves to listen with [LuxDroid](listen.md#luxdroid) away from home and to reach LuxDSP from a browser.

!!! danger "Use at your own risk"
    Remote access exposes LuxDSP to the internet, without any warranty.

## What is reachable from outside

| | From the home network | From outside |
|---|---|---|
| **LuxDSP** | Without sign-in | With password and two-step verification |
| **Admin**, **LMS**, the home share, SSH | Yes | Never |
| **LuxPlayer** on another computer | Yes | Refused by LuxDSP |

Webserver receives the connections on port 443 and passes them to LuxDSP. The ports of Admin, LMS, LuxDSP and SSH answer the home network.

Roon has a remote service of its own, with its own port: set it up in Roon.

## What you need

1. **A public IPv4 address.** Open the page of your router and look for its internet address, often called WAN. Compare it with the one shown by a site such as [ipify](https://api.ipify.org/). If the two are the same, it is public. If they differ, your provider shares one address among several customers (CGNAT), or there is a second router in front of yours: ask the provider for a public address, or forward the port on both routers.
2. **Access to the settings of the router**, to forward port 443.
3. **A name**, from one of the providers in the next section. The address of a home connection changes; the provider keeps the name pointing to the current one.

| Format | Upload for one listener | Recommended |
|---|---|---|
| Opus | 0.5 Mbit/s | 1 Mbit/s |
| PCM 16-bit 44.1 kHz | 2 Mbit/s | 3 Mbit/s |
| PCM 24-bit 96 kHz | 6 Mbit/s | 10 Mbit/s |
| PCM 24-bit 192 kHz | 12 Mbit/s | 19 Mbit/s |
| DSD64 | 8 Mbit/s | 12 Mbit/s |

## Choose the name and the provider

Admin updates the address of the name every five minutes, with one of these dynamic DNS providers:

1984 Hosting, ChangeIP, Cloudflare, ClouDNS, DigitalOcean, Dinahosting, DNSExit, DNS Made Easy, Domeneshop, DonDominio, Duck DNS, Dyn, easyDNS, Enom, FreeDNS, freemyip, Gandi, GoDaddy, Hetzner, Infomaniak, Key-Systems, Mythic Beasts, Namecheap, NearlyFreeSpeech, Njalla, No-IP, OVH, Porkbun, Regfish, Sitelutions, Woima, Yandex, ZoneEdit.

- **You have a domain** at one of them: use a name inside it, such as `music.example.org`.
- **You have a domain elsewhere, or none**: take a name from one of the free services, such as [Duck DNS](https://www.duckdns.org/).
- **Your address is fixed**: a provider is needed all the same. It goes on confirming the same address.

### The certificate check

The certificate, from Let's Encrypt, proves that the name is yours. There are two ways to check it:

| **Certificate check** | How it works | When to choose it |
|---|---|---|
| **DNS** | The appliance writes a temporary record at the provider of the name | Whenever your provider is in the **DNS provider** list, which has over 150. It works before the router is ready |
| **TLS on port 443** | Let's Encrypt connects to your appliance | When the provider is not in that list. The name must already lead to your address and port 443 must already be forwarded |

The certificate renews by itself. With **TLS on port 443**, the connections from outside drop for a moment during the renewal.

## Prepare the provider

=== "Cloudflare"

    For a domain managed by Cloudflare. In the example the domain is `example.org` and the name `music.example.org`.

    1. In the Cloudflare dashboard, open the DNS records of the domain and add one: type **A**, name `music`, your public address as IPv4 address, **Proxy status** on [**DNS only**](https://developers.cloudflare.com/dns/proxy-status/). The appliance keeps this record up to date. With **DNS only** the name leads to your home.
    2. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with two permissions, **Zone - DNS - Edit** and **Zone - Zone - Read**, on all the zones of the account, as [the program that updates the address](https://github.com/ddclient/ddclient/blob/v3.11.2/ddclient.in) asks. Copy the token: Cloudflare shows it only once.
    3. Copy the [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/): it is in the **API** section of the overview of the domain.

    In the form of Admin:

    | Field | Value |
    |---|---|
    | **Public name** | `music.example.org` |
    | **Provider** | **Cloudflare** |
    | **User** | the word `token` |
    | **Password** | the API token |
    | **Zone** | `example.org` |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **Cloudflare**, then **API Token · Account ID** |
    | **API Token**, **Account ID** | the same token, and the Account ID |
    | **Zone ID. Optional.** | empty |

=== "Duck DNS"

    A free name, such as `mymusic.duckdns.org`.

    1. Sign in to [Duck DNS](https://www.duckdns.org/) and add a name.
    2. Copy the **token** shown on the page.

    In the form of Admin:

    | Field | Value |
    |---|---|
    | **Public name** | `mymusic.duckdns.org` |
    | **Provider** | **Duck DNS** |
    | **Password** | the token |
    | **Certificate check** | **DNS** |
    | **DNS provider** | **DuckDNS.org** |
    | **API Token** | the same token |

=== "Others"

    The form shows the fields the chosen provider asks for. The first group updates the address, the second one makes the certificate check, and each can ask for different credentials: look for *dynamic DNS* and for *API* in the pages of your provider. The fields of the certificate check are described, provider by provider, in the [documentation of acme.sh](https://github.com/acmesh-official/acme.sh/wiki/dnsapi).

    Create the name at the provider before going on: many update an existing name and do not create it.

## Router

1. Reserve for the appliance its current address, in the DHCP settings of the router. The address is on the [screen of the PC](console.md).
2. Forward port **443**, protocol **TCP**, to that address, on port 443. The function is often called *port forwarding* or *virtual server*.

## Protect LuxDSP

Do this before turning remote access on. From home, open LuxDSP, `http://lux-living-room.local:8790`, then **Settings → Remote access**, and set the password and the two-step verification as in [LuxDSP → Remote access](../luxdsp/remote-access.md#luxdsp).

On the appliance the proxy is Webserver, and LuxDSP already trusts it: the part of that page on `LUXDSP_TRUSTED_PROXIES` and on the configuration of the proxy is already done.

**Remote sign-in** must read *Open*. Until it does, LuxDSP refuses every sign-in from outside.

## Turn on

1. In Admin, open **Settings → Remote access** and choose **Configure**.
2. Fill in the form as prepared above.
3. Choose **Turn on**. It takes up to a few minutes: the certificate is requested meanwhile.

![The Remote access form filled in for Cloudflare](../assets/screenshots/luxos-remote-access-form.png)

*Remote access on* appears, and the card reads **On**:

[![Remote access on, with the address, the name that resolves and the certificate](../assets/screenshots/luxos-remote-access-on.png)](../assets/screenshots/luxos-remote-access-on.png)

- **Name resolves to** shows your public address. A new name can take some minutes, or hours with some providers.
- **Certificate** shows until when it is valid.
- **Dynamic DNS** reads **Running**.

If *Remote access not changed* appears, the reason is in the form and on the card: see [What can go wrong](#what-can-go-wrong). To correct a value, choose **Configure** again: the passwords and tokens already typed read **Saved** and can stay empty.

## Test it from outside

1. On a phone, turn Wi-Fi off, so that it uses the mobile network.
2. Open `https://music.example.org`, with your name, in the browser.
3. Sign in with the password and the code of the authenticator.

The admin of LuxDSP opens. From home the same address may not open, because many routers do not lead back inside: at home, use `http://lux-living-room.local:8790`.

For LuxDroid, set the same `https://` address and sign in, as in [LuxDroid → Sign-in](../luxdroid/settings.md#sign-in). The devices signed in are listed in [LuxDSP](../luxdsp/remote-access.md#devices), where you can revoke them.

## Change or turn off

**Manage** opens the form again; **Save** applies the changes.

**Turn off** closes the access and stops the updates of the address. The values of the form stay, for the next time. The rule on the router and the name at the provider stay too: delete them if you will not use them any more.

## What can go wrong

| What happens | What to do |
|---|---|
| **Turn on** fails with a message about the DNS or the credentials | Check the token or the password and its permissions. In the Cloudflare example, check the **Account ID** too |
| **Turn on** fails with **TLS on port 443** | Let's Encrypt did not reach the appliance: check the rule on the router and that the name leads to your public address, or choose **DNS**. After [five failures in an hour](https://letsencrypt.org/docs/rate-limits/) Let's Encrypt makes you wait |
| **Name resolves to** reads **Does not resolve** | The name does not exist at the provider, or is too new. For Cloudflare, create the **A** record |
| **Name resolves to** shows another address | The provider has not received the current address: check the credentials of the dynamic DNS. For Cloudflare, check **DNS only** |
| The card is right and the page does not open from outside | Check the rule on the router: TCP, port 443, to the current address of the appliance. Then check for CGNAT in [What you need](#what-you-need). Some providers block port 443 |
| The page opens and the sign-in is refused | See [LuxDSP → Signing in](../luxdsp/remote-access.md#signing-in): **Remote sign-in** may read *Closed* |
