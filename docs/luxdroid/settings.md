# Settings

Use the **Settings** tab to set up the player on this phone. Tap **Save** on a page to apply your changes. If you change the source, output, volume, buffers, name, USB options or built-in DAC options while the player is running, the player restarts.

The first time you open the app, it shows the **LuxDSP** and **Output** pages. See [Installing LuxDroid](install.md).

![The Settings tab with the This phone section](../assets/screenshots/luxdroid-settings.webp)

## Phone player

Use the switch to turn the phone player on or off. If you turn it off, it turns on again the next time the app starts, unless you have chosen a [Controlled player](#controlled-player).

If the player needs access to a USB DAC, **Request access** replaces the switch. Tap it and accept the Android request.

| State | Meaning |
|---|---|
| *No source* | No LuxDSP is set. Enter its address in **Source**. |
| *Waiting for the output* | The output selected in **Output** is not connected, or the phone has no output that can play. |
| *Waiting for the access to the DAC* | The driver needs USB access to the DAC. Tap **Request access**. |
| *LuxDroid needs access to the local network* | LuxDSP is on the local network, and LuxDroid needs permission to connect to it. Allow access when the app asks. If you denied it, turn the player on again or tap the message in [Home](home.md) to be asked again. If Android no longer shows the request, tapping the message opens the app's Android settings. The player starts within a few seconds after you allow access. If it does not, open LuxDroid: Android may have suspended it in the background. |
| *Starting* | The player is starting. |
| *Stopped* | The player is off. |
| *LuxDSP not reachable* | The player is running but cannot reach LuxDSP at the address in **Source**. |
| *Playing*, *Paused*, *Idle* | The player is connected, and the music server is playing, paused or stopped. |

### Controlled player

You can use the app to control another LuxDSP player. Turn off **Phone player**, then choose a player in **Controlled player**, which appears below it. The list shows the LuxDSP players available on the music server.

While the app is open, Home, the music tabs, the player, the queue, the volume and the signal path all apply to that player. LuxDroid remembers your choice when you restart the app. If the player is not available on the music server, Home shows a message with its name.

To control the phone again, turn on **Phone player**. This clears your choice.

## Source

Choose the LuxDSP that the phone plays from.

- **Address** (required): `http://` or `https://` followed by the host name or IP address of LuxDSP, and the port if it is not the default for `http` or `https`. Do not include a path.
- **Accept self-signed certificates**: accepts any certificate from an `https://` address, including a self-signed one. If this is on, someone who intercepts the connection can read your password, your code and the music. Default: off.

The music, the player and the [DSP tab](dsp.md) all use this address. You can enter one of the following:

- **The home network address of LuxDSP**, such as `http://192.168.1.10:8790`. It needs no sign-in and works only on your home network.
- **The address of the LuxDSP reverse proxy**, such as `https://luxdsp.example.org`. It works both at home and away, and you must sign in. See [Remote access](../luxdsp/remote-access.md).

### Sign-in

If you connect through the reverse proxy, LuxDroid shows **Sign in to LuxDSP**. Enter the LuxDSP password in **Password** and the two-step verification code in **Authenticator code**. LuxDSP lists the phone by its model name among the signed-in devices.

You stay signed in as long as the app connects to LuxDSP at least once every 30 days. After a longer gap, or if you revoke the phone in LuxDSP, you must sign in again.

| Message | What to do |
|---|---|
| **Wrong password or code** | The password or the code is wrong, or the code was already used. Enter the password again with the next code from your authenticator app. |
| **Too many attempts: try again in a few minutes** | Wait a few minutes. |
| **Remote sign-in is closed: set the password and the two-step verification, or reopen it, from home** | On your home network, open [Settings → Remote access](../luxdsp/settings.md#remote-access) in LuxDSP. Set the password and two-step verification. If they are already set and there were too many failed attempts, tap **Reopen**. See [Remote access](../luxdsp/remote-access.md). |

## Output

Choose where the player plays and which driver it uses. For a comparison of the drivers, see [Output drivers](output-drivers.md).

![The Output page set to Automatic, showing the Android output in use](../assets/screenshots/luxdroid-settings-output.webp)

### Output

Turn off **Phone player** before you change the output. The default is **Automatic**.

- **Automatic** uses a connected USB DAC that LuxDroid has access to, with the LuxDroid USB driver. If there is none, it uses the Android output with the first driver in its list. When you connect or disconnect a device, the player switches automatically. If music is playing on the output it leaves, it pauses the music server first, so the music does not suddenly play on the speaker.
- **Android · device** plays on the device that Android uses for media, including Bluetooth. If that device changes, for example when you plug in headphones, the player switches too.
- **A USB DAC**, listed by name, plays only on that DAC, with the LuxDroid USB driver. If you unplug it, the output shows **Not available** and the player waits until you reconnect it.

### Driver

Choose a driver for the selected output. The list starts with the most direct one; see [Output drivers](output-drivers.md) for the limits of each. If a driver shows **(access needed)**, tap **Request access** to allow USB access.

With **Android · device**, if Android switches to a device that does not support your driver, the player uses the first driver available for that device. It uses your driver again when Android switches back to a device that supports it.

### DSD

**DSD (LuxDroid USB driver only)** sets how DSD is sent to the DAC. It appears only if the DAC supports both methods. Default: **DoP**.

- **DoP** sends DSD packed inside PCM samples.
- **Native** sends DSD directly.

A DAC may support different DSD rates with each method. Choose the one that supports the rates you want. The [Output](../luxdsp/output.md#dsd-output) dialog in LuxDSP shows the rates available with your choice.

### Delays

**Delay on sample-rate change** and **Delay on PCM/DSD switch** add a pause before playback starts in the new format. Choose **None**, 50, 100, 200, 300, 500, 1000 or 2000 ms. The default for both is **None**. **Delay on PCM/DSD switch** appears only if the driver supports DSD.

Increase the delay if your DAC clicks or cuts off the beginning of a track when the format changes. You will hear silence for that time at each change. The delay does not apply to the first track after the player starts.

### Max sample rate

This sets the highest PCM sample rate that LuxDSP sends to the phone: **No limit**, 44.1, 48, 88.2, 96, 176.4, 192 or 384 kHz. Default: **No limit**.

LuxDSP converts PCM sources above the limit to a lower sample rate, so they are not bit-perfect. The limit does not affect DSD.

### DAC warm-up

This plays silence at the start of each stream to give the DAC time to lock on to the signal: **None**, 100, 200, 300, 400, 500, 1000, 1500 or 2500 ms. Default: **None**. It applies only to the LuxDroid USB driver.

Increase it if your DAC cuts off the beginning of the music each time a stream starts. Playback then starts later by the same amount.

### Close when idle

**Seconds idle before the output closes** sets how long the player waits after playback stops before it releases the output to other apps. The output opens again with the next track. With **0**, the default, the output stays open while the player is on.

## Volume

By default, the phone sets the volume and ignores volume changes made on the music server. To keep the two in sync, turn on **Align the volume with the music server**. The other options depend on the output.

### On the Android output

- **Align the volume with the music server**: keeps the Android media volume and the music server volume in sync, in both directions. Default: off.

The player plays at full scale, including DSD if the driver supports it, and the Android media volume sets the level.

!!! note "The volume starts at the minimum"
    When the player starts on this output, LuxDroid lowers the Android media volume to its minimum so that playback does not start too loud. If Android does not allow this, the player does not start.

The volume bar shows the position of the media volume, such as 4/15. The player's volume bar and the music server can raise it to one position below the maximum. To reach the maximum, use the volume keys.

When the volumes are aligned, LuxDroid converts between positions and the music server's 0 to 100 scale. For example, position 7 of 15 corresponds to 47. A volume set on the music server is rounded down to the nearest position.

### On a USB DAC

The phone's volume keys and the buttons on the DAC change the player volume in steps. The player starts at the lowest step.

- **Align the volume with the music server**: keeps the player volume and the music server volume in sync. The player uses the step nearest to the volume set on the music server, between **Minimum volume** and **Maximum volume**, and sends changes made with the keys or on the DAC back to the music server. If the music server uses a fixed output level, the player plays at full scale. Default: off.
- **Volume key steps**: the number of steps above the minimum: 15, 30, 60 or 100. With more steps, each key press makes a smaller change. Default: 15.
- **Minimum volume** and **Maximum volume**: the volume at the lowest and highest steps, from 0 to 100. The minimum must be lower than the maximum. Defaults: 0 and 100. If your amplifier is already loud at half volume, lower the maximum to get finer control and keep the keys from going too loud.
- **Control (DACs with hardware volume)**: Default: **Hardware**.
    - **Hardware** uses the DAC's own volume control and keeps playback bit-perfect.
    - **Software** adjusts the audio samples in the player. LuxDSP converts DSD sources to PCM.
- **Play silence on Android audio**: keeps the volume keys working with the screen off, by playing an inaudible track on the phone speaker while the USB DAC is playing. On some phones, this works only if **Android 12+ volume fix** is also on. Default: on.
- **Android 12+ volume fix**: turn this on if the volume keys do nothing with the screen off. It requires Android 11 or later. By default, it is on for phones known to need it that run Android 12 or later, and off for all others.

    With the fix on, the player follows changes to the Android media volume. Each increase raises the player volume by one step, and each decrease lowers it by the same number of steps. When the media volume reaches either end of its range, LuxDroid moves it back to the middle. When the fix stops, the media volume returns to its previous level if that is lower.

The 0 to 100 scale is divided evenly in dB over the range of the output:

- With **Hardware**, the range is that of the DAC's volume control, limited to between −96 dB and 0 dB.
- With **Software**, the range is −60 dB to 0 dB.

If the DAC has no volume control, it plays at full scale, and the volume keys and the music server have no effect. Set the level on the DAC itself or on your amplifier.

## USB

These options control how the LuxDroid USB driver sends audio to the DAC. **USB** appears only if the output uses that driver.

- **Buffer**: the amount of audio queued for the DAC: 100, 200, 400 or 600 ms, or 1024, 2048, 4096, 8192, 16384 or 32768 frames. Increase it if the signal path shows underruns. A buffer set in frames lasts less time at higher sample rates: 32768 frames last 743 ms at 44.1 kHz and 85 ms at 384 kHz. Default: 200 ms.
- **Bus speed**: the USB speed to use if Android does not report it for your DAC. **Automatic** determines it from the DAC's USB descriptors. **Full speed (USB 1.1)** and **High speed (USB 2.0)** set it manually. If Android does not report the speed, the player log in LuxDSP shows *link speed not reported, taken as high speed* (or *full speed*). Default: **Automatic**.
- **Packets per transfer**: how the audio is divided into USB transfers. Default: **Default**.
    - **Default**: transfers of up to 32 KiB, each 4 to 16 ms long.
    - **Fewer, larger transfers**: up to 115 packets and 32 KiB per transfer. The phone has fewer transfers to process.
    - **1 packet per transfer** and **2 packets per transfer**: the smallest transfers. The phone has many more to process.
- **Release bandwidth when stopped**: frees the USB bandwidth used by the DAC when a stream ends. Some DACs need this, and others do not work with it. LuxDroid sets it automatically for the DACs it knows. Default: on.

## Built-in DAC

These options control how LuxDroid plays on the phone's built-in DAC, through the wired headphone and line outputs. **Built-in DAC** appears only if the output is **Phone, built-in Hi-Fi DAC**.

- **Driver flags**: the output flags to request from Android: **Direct**, **Direct PCM** and **MQA (selected models only)**. You can combine them. MQA is ignored on models that do not support it. Change the flags if the [play test](#play-test) shows that the audio goes through the Android mixer.

    By default, all flags are off. LuxDroid then uses the flags it knows for your model. If it knows none, it uses those of the direct output declared in the phone's audio policy, or **Direct** if there is no such output.

- **Audio format**: the sample format: **Auto**, **24-bit packed**, **8.24**, **16-bit**, **32-bit** or **32-bit float**. LuxDSP converts every PCM source to this format, so **16-bit** reduces the bit depth of hi-res sources. On phones that support DoP, only **24-bit packed** and **32-bit** can carry it. Default: **Auto**.

    **Auto** uses the format LuxDroid knows for your model, then the one in the phone's audio policy, then 24-bit packed. Choose another format if playback does not start with **Auto**.

- **Buffer**: 200, 400 or 600 milliseconds, or 32768, 65536 or 131072 frames. A larger buffer helps prevent dropouts when the phone is busy. Default: **400 milliseconds**.
- **Native DSD (built-in DAC)**: sends DSD directly to built-in DACs that support it. If this is off, LuxDSP converts DSD sources to PCM for them. Default: on.

## Behavior

Choose what happens during calls, when other apps play, and when you connect a USB DAC.

- **Start when the DAC is plugged in**: lets Android open LuxDroid when you connect a USB DAC. If this is off, the app closes immediately when Android opens it for a DAC. If it is on, the app asks for permission to record audio. LuxDroid never records audio, but Android needs this permission to offer to always open the app for a DAC that has an audio input. Default: on.
- **Stop when removed from recents**: stops the player when you remove LuxDroid from the recent apps. Turn this off to keep the music playing. Default: on.
- **Phone calls**: what happens to the music during a call, or when an app such as a voice assistant briefly uses the audio: **Pause, resume after the call**, **Pause** or **Keep playing**. Default: **Pause, resume after the call**.
- **Other apps playing**: what happens to the music when another app starts playing: **Pause** or **Keep playing**. Default: **Pause**.

The following options apply only to the LuxDroid USB driver. They release the DAC so that Android and other apps can use it. The player remains connected and takes the DAC back when the music server plays.

- **Release the DAC during calls**: releases the DAC until the call ends. Not available if **Phone calls** is set to **Keep playing**. Default: off.
- **Release the DAC when another app plays**: releases the DAC until you return to LuxDroid or press play. Not available if **Other apps playing** is set to **Keep playing**. Default: off.
- **Release the DAC on Home**: when you leave LuxDroid by going to the Home screen, pauses the music server and releases the DAC until you return to LuxDroid or press play. Default: off.

## Advanced

- **Name** (required): the name of the phone player in LuxDSP and on the music server. It can be up to 64 bytes long and cannot contain control characters. Default: the phone model.
- **Audio buffer**: the amount of decoded audio the player stores before the output: 1, 2, 4, 8, 16, 32 or 64 MB. A larger buffer covers longer network interruptions. The same buffer lasts less time at higher sample rates and bit depths. Default: 4 MB.
- **Theme**: **System default**, **Light** or **Dark**. Default: **System default**.

## Support the developer

Opens the developer's [Buy Me a Coffee](https://buymeacoffee.com/simonefil) page in the browser.

## Privacy policy

Opens the LuxDroid [privacy policy](privacy.md) in the browser.

## Diagnostics

Use **Diagnostics** to test the output, view its specifications and export a dump. To view the log of the app, the player and the output library, or change its level, open [Diagnostics](../luxdsp/diagnostics.md) in LuxDSP.

![The Diagnostics page with the play test](../assets/screenshots/luxdroid-diagnostics.webp)

### Play test

The play test plays a PCM or DSD test file on the output and driver selected in **Output**, and checks what reaches the DAC. Turn off **Phone player** before you start. To play the file in a loop, turn on **Repeat until stopped**.

The status line shows the position, any errors and the number of underruns as **xruns**, or **xruns not reported**.

With an Android driver, the test lowers the Android media volume to its minimum before it starts. With a USB DAC that has a hardware volume, use **Hardware volume** to set the level, and **Mute** if the DAC supports it.

### Verification

**Verification** shows whether the samples reach the DAC unchanged. Below the verdict, it lists the measured facts and the reasons.

| Verdict | Meaning |
|---|---|
| *bit-perfect guaranteed* | The LuxDroid USB driver controls the DAC directly, with no Android mixer, resampler or effects. The DAC confirmed its sample rate, the samples are sent unchanged, the DAC's hardware volume is in use and its other controls are neutral. |
| *bit-perfect by Android* | With **AudioTrack bit-perfect (Android)**, Android accepted the bit-perfect mixer settings for the device, and the track matches the mixer's rate, format and channels. |
| *bit-exact path*, with gaps | The path is bit-perfect, but the stream had gaps. The verdict includes the number of packets lost, underruns or frames of silence. |
| *direct to HAL* | The audio reaches the phone's audio hardware layer at the sample rate of the file, without the Android mixer. The hardware layer or a DSP behind it may still alter it. If the stream had gaps, the verdict includes their number. |
| *mixed/resampled possible* | The audio goes through the Android mixer, or there is not enough evidence that the samples are unchanged. The reasons show which applies. |

### Specifications

**Specifications** shows the details of the selected Android device or USB DAC, including its formats and controls. It also shows the Android system output and the version of the output library.

### Dump

If an output does not play, tap **Export the dump** and attach the file to your problem report. The dump is a text file with details about the phone, its audio policy, and each output with its specifications and drivers. If a driver is unavailable, the dump gives the reason.

## Exit

**Exit** stops the player and any test file, and closes the app.
