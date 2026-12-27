# Settings

## Choose LuxDSP

This setting applies to every browser that uses this LuxController. On Windows and macOS, it also applies to the computer's own player.

1. Click **Settings** at the bottom of the menu.
2. Under **LuxDSP**, choose **Automatic** to use the LuxDSP found on the network, or **Address** to enter its address.
3. For **Address**, enter the IP address of LuxDSP on your home network, such as `192.168.1.10`. Change the **Port** only if you changed it in LuxDSP.
4. Click **Save**.

![Settings with the address of LuxDSP](../assets/screenshots/luxcontroller-settings.png)

To open the LuxDSP admin pages, click **LuxDSP**, above **Settings** in the menu.

## Language and theme

Choose them in **Settings**. The change takes effect immediately, in this browser only.

## Play on this computer

On Windows and macOS, **Play on this computer** in **Settings** makes the computer available as a LuxDSP player. Turn it off to use LuxController only as a controller.

## Port and other startup settings

LuxController reads these variables when it starts:

| Variable | Meaning | Default |
|---|---|---|
| `LUXCONTROLLER_BIND` | The address and port LuxController listens on, on Linux, FreeBSD and Docker | `0.0.0.0:8791` |
| `LUXCONTROLLER_LUXDSP` | The LuxDSP to use until you choose one in **Settings**, such as `192.168.1.10:8790` | The one found on the network |

| System | Where to set them | How to apply them |
|---|---|---|
| Windows | **Edit environment variables for your account** | Close LuxController, then open it again |
| macOS | `launchctl setenv LUXCONTROLLER_LUXDSP 192.168.1.10:8790`, until you log out | Close LuxController, then open it again |
| Linux | `/etc/luxcontroller/luxcontroller.env` | `sudo systemctl restart luxcontroller` |
| FreeBSD | `/usr/local/etc/luxcontroller.env` | `service luxcontroller restart` |
| Docker | `environment` in the Compose file | `docker compose up -d` |
