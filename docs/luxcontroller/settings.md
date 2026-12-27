# Settings

## Choose LuxDSP

The choice holds for every browser that uses this LuxController. On Windows and macOS the player of the computer follows it.

1. Click **Settings** at the bottom of the menu.
2. Under **LuxDSP**, choose **Automatic** to use the one found on the network, or **Address** to enter it.
3. For **Address**, enter the IP address of LuxDSP on the home network, such as `192.168.1.10`. Change the **Port** only if you changed it in LuxDSP.
4. Click **Save**.

**LuxDSP**, above **Settings**, opens the administration of the LuxDSP in use.

## Language and theme

Choose them in **Settings**: they apply at once, to this browser only.

## Play on this computer

On Windows and macOS, **Play on this computer** in **Settings** keeps the computer among the players of LuxDSP. Turn it off to use LuxController only as a controller.

## Port and other startup settings

LuxController reads these variables when it starts:

| Variable | Meaning | Default |
|---|---|---|
| `LUXCONTROLLER_BIND` | The address and port of the pages, on Linux, FreeBSD and Docker | `0.0.0.0:8791` |
| `LUXCONTROLLER_LUXDSP` | The LuxDSP to use until you choose one in **Settings**, such as `192.168.1.10:8790` | The one found on the network |

| Installation | Where you set them | How you apply them |
|---|---|---|
| Windows | **Edit environment variables for your account** | Close LuxController, then open it again |
| macOS | `launchctl setenv LUXCONTROLLER_LUXDSP 192.168.1.10:8790`, until you log out | Close LuxController, then open it again |
| Linux | `/etc/luxcontroller/luxcontroller.env` | `sudo systemctl restart luxcontroller` |
| FreeBSD | `/usr/local/etc/luxcontroller.env` | `service luxcontroller restart` |
| Docker | The `environment` of the compose file | `docker compose up -d` |
