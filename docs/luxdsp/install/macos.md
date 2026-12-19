# macOS

On macOS LuxDSP is an app that lives in the menu bar: it starts when you open it, shows its icon at the top of the screen, and stops when you quit it from there. It stays out of the Dock and of the app switcher.

## Install

### With the disk image

1. Download the disk image for the processor of the Mac:
    - [`luxdsp-macos-arm64.dmg`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-arm64.dmg) for Apple Silicon;
    - [`luxdsp-macos-x86_64.dmg`](https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-x86_64.dmg) for Intel.
2. Open the disk image and drag **LuxDSP** onto **Applications**.
3. Eject the disk image.

### With Homebrew

```sh
brew tap luxhpa/tap
brew trust --tap luxhpa/tap
brew install --cask luxdsp
```

Homebrew puts **LuxDSP** in Applications without the quarantine of the download, so it opens at once, without the steps of the first opening. `brew upgrade --cask luxdsp` installs a new release; `brew uninstall --cask luxdsp` removes the app, and `brew uninstall --cask --zap luxdsp` also removes its data.

The app holds the server, sox_ng2 and the web interface; the manual and the licenses are in `LuxDSP.app/Contents/Resources/doc`.

## First opening

The app carries no Apple signature, so macOS blocks the first opening of the app of the disk image:

1. Open **LuxDSP** from Applications. macOS says that it cannot verify the app; choose **Done**.
2. Open **System Settings → Privacy & Security**. In **Security**, the line about LuxDSP has **Open Anyway**: choose it.
3. macOS asks again whether to open LuxDSP: choose **Open Anyway** and confirm with your password or Touch ID.

From then on LuxDSP opens like any other app. When it first connects to the music server and the players, macOS asks to let LuxDSP find and connect to devices on the local network: allow it. The choice stays in **System Settings → Privacy & Security → Local Network**.

## Start and quit

Opening LuxDSP starts the server on all the interfaces of the Mac, on port 8790, and puts the LuxDSP icon in the menu bar. A click on the icon opens its menu, with the state of the server, **Open LuxDSP**, which opens the admin in the browser, the version and **Quit**. The menu is described in [Tray icon](../tray-icon.md).

**Quit** stops the server and closes the app. Opening LuxDSP while it already runs opens the admin.

Continue with [First start](../first-start.md).

### Open at login

To start LuxDSP at every login, open **System Settings → General → Login Items & Extensions**, choose **+** under **Open at Login** and select **LuxDSP** in Applications.

## Data and log

LuxDSP keeps its data in `~/Library/Application Support/LuxDSP`: the database `luxdsp.sqlite3`, the other files of the server, and the log `luxdsp.log`, which at 5 MB becomes `luxdsp.log.1`, replacing the previous one: the log takes at most 10 MB. The log is also in [Diagnostics](../diagnostics.md).

The settings LuxDSP reads at startup, such as the reverse proxy of the remote access, come from `LUXDSP_*` environment variables: see [Configuration](../configuration.md#windows-and-macos).

## Update and remove

With the disk image, to update, quit LuxDSP, download the new disk image and drag **LuxDSP** onto **Applications** again, replacing the old app. The new app may ask for **Open Anyway** once more. The data stays.

To remove LuxDSP, quit it and move the app from Applications to the Trash. The data in `~/Library/Application Support/LuxDSP` stays, and you delete the folder to remove it.
