# Troubleshooting

## LuxDSP

| You see | What to do |
|---|---|
| **LuxDSP not found** | Check that LuxDSP runs. If it is on another network or VLAN, [enter its address](settings.md#choose-luxdsp) |
| **More than one LuxDSP found** | [Enter the address](settings.md#choose-luxdsp) of the one to use |
| **LuxDSP not reachable** | Check that LuxDSP runs and that the address in [Settings](settings.md#choose-luxdsp) is right |
| **LuxDSP asks for a sign-in** | In [Settings](settings.md#choose-luxdsp), enter the address of LuxDSP on the home network in place of the one of its reverse proxy |

## Music server and players

| You see | What to do |
|---|---|
| **No music server connected** | Set **Control** in [LuxDSP → Settings](../luxdsp/settings.md#control) |
| **The music server rejected the credentials** | Correct **LMS user** and **LMS password** in [LuxDSP → Settings](../luxdsp/settings.md#control) |
| **Music server unreachable** | Check that the music server runs and that its address in [LuxDSP → Settings](../luxdsp/settings.md#source) is right |
| **No players** | [Activate a player](../luxdsp/output.md#activate-a-player) in LuxDSP and check that it is on |
| *… does not appear on …* | With Roon, turn the player on in **Settings → Audio** of Roon |

## The pages

| Problem | What to do |
|---|---|
| The page does not open | Check that LuxController runs and that port 8791 is open in the firewall of its computer |
| The browser shows error 403 | Open LuxController from the home network, at the address of its computer. Through a VPN, the computer needs a private address: those from `100.64.0.0` to `100.127.255.255`, as Tailscale gives, are refused |
| **Connection to LuxController lost** | Check that the computer of LuxController is on and connected |
