# macOS

On macOS, LuxDSP is a menu bar app. It has no icon in the Dock. The server runs while the app is open.

## Install

### With the disk image

1. Download the disk image for your Mac:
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

Then open **LuxDSP** from Applications. You can skip the steps in [Open LuxDSP for the first time](#open-luxdsp-for-the-first-time).

`brew upgrade --cask luxdsp` updates LuxDSP, and `brew uninstall --cask luxdsp` removes it. To also remove its data, use `brew uninstall --cask --zap luxdsp`.

## Open LuxDSP for the first time

If you installed LuxDSP from the disk image, macOS blocks it the first time you open it:

1. Open **LuxDSP** from Applications. When macOS says it cannot verify the app, choose **Done**.
2. In **System Settings → Privacy & Security**, under **Security**, choose **Open Anyway**.
3. Choose **Open Anyway** again, and confirm with your password or Touch ID.

When macOS asks whether LuxDSP can find devices on your local network, choose **Allow**. LuxDSP needs this to connect to your music server and players. You can change this later in **System Settings → Privacy & Security → Local Network**.

## Start and quit

Open **LuxDSP** from Applications. The server starts on port 8790, and the LuxDSP icon appears in the menu bar. Click the icon and choose **Open LuxDSP** to open the admin pages in your browser, then continue with [First start](../first-start.md).

To stop the server and close the app, choose **Quit** from the same menu. For the other items, see [Tray icon](../tray-icon.md).

### Open at login

To start LuxDSP every time you log in, open **System Settings → General → Login Items & Extensions**, click **+** under **Open at Login** and select **LuxDSP** in Applications.

## Data and log

LuxDSP stores its database, `luxdsp.sqlite3`, its other files and its log, `luxdsp.log`, in `~/Library/Application Support/LuxDSP`. When the log reaches 5 MB, it is renamed `luxdsp.log.1`, replacing the previous one. You can also read the log in [Diagnostics](../diagnostics.md).

To change startup settings, such as the reverse proxy for remote access, set `LUXDSP_*` environment variables: see [Configuration](../configuration.md#windows-and-macos).

## Update and remove

If you installed LuxDSP from the disk image:

- To update, quit LuxDSP, download the new disk image and drag **LuxDSP** onto **Applications**, replacing the old app. macOS may ask you to choose **Open Anyway** again.
- To remove it, quit LuxDSP and move the app to the Trash. To also remove its data, delete the folder `~/Library/Application Support/LuxDSP`.
