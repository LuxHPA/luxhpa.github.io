# Settings

The **Settings** tab holds the settings of the phone. A page applies its fields with **Save**. When the saved values change what the player runs with (the source, the output, the volume, the buffers, the name, the USB or built-in DAC options), the player stops and starts again with them; a player you turned off with **Phone player** stays off.

The pages **LuxDSP** and **Output** are also the two pages of the first start; see [Installing LuxDroid](install.md).

![The Settings tab with the rows of This phone](../assets/screenshots/luxdroid-settings.webp)

## Phone player

The switch turns the player of the phone on and off; turned off, it stays off until you turn it on or the app starts again, or, with a [Controlled player](#controlled-player) chosen, until you turn it on. While the player waits for the access to a USB DAC, **Request access** takes the place of the switch: tap it and accept the request of Android.

| State | Meaning |
|---|---|
| *No source* | No LuxDSP is set: fill in **Source**. |
| *Waiting for the output* | The output chosen in **Output** is not connected, or the phone has no output that plays. |
| *Waiting for the access to the DAC* | The driver needs the USB access to the DAC: tap **Request access**. |
| *LuxDroid needs access to the local network* | LuxDSP is on the local network and the player waits for its permission, which the app asks for: allow it. After a refusal it is asked again when you turn the player on, or from the message in [Home](home.md); once Android no longer asks, that message opens the Android settings of the app. Once granted, the player starts within a few seconds, or, when Android has meanwhile suspended LuxDroid in the background, as soon as LuxDroid opens again. |
| *Starting* | The player is starting. |
| *Stopped* | The player is off. |
| *LuxDSP not reachable* | The player runs and does not reach LuxDSP at the address of **Source**. |
| *Playing*, *Paused*, *Idle* | The player is connected; the music server plays, is paused, or is stopped. |

### Controlled player

With **Phone player** off, the field **Controlled player** appears under it: open it and choose, from the LuxDSP players the music server lists, the player the app controls in place of the phone. Home, the music tabs, the player, the queue, the volume and the signal path then follow that player while the app is open. The choice stays when the app starts again, and the player of the phone stays off. Turning **Phone player** on clears it, and the app controls the phone again. Without a choice, the app works as with the player of the phone off. While the player chosen does not appear on the music server, Home says so with its name.

## Source

The LuxDSP the phone plays from.

- **Address**: the address of LuxDSP, `http://` or `https://` followed by the host and, when it is not the default of the scheme, the port, without a path. Required.
- **Accept self-signed certificates**: on, an `https://` address is accepted with any certificate, such as a self-signed one. Anyone between the phone and LuxDSP can then read the password, the code and the music. Default off.

The app uses the address as it is, for the music, the player and the [DSP tab](dsp.md):

- The address of LuxDSP on the home network, such as `http://192.168.1.10:8790`, connects directly, without a sign-in. It works only on the home network.
- The address of the reverse proxy of LuxDSP, such as `https://luxdsp.example.org`, goes through the proxy everywhere, at home too, and needs the sign-in. See [Remote access](../luxdsp/remote-access.md).

### Sign-in

Through the proxy, LuxDroid opens **Sign in to LuxDSP** and asks for **Password**, the password of LuxDSP, and **Authenticator code**, the code of the two-step verification. The device takes the name of the model of the phone in the signed-in devices of LuxDSP. The app then stays signed in as long as it reaches LuxDSP at least once every 30 days; past that, or after a revocation in LuxDSP, it asks again.

| Message | What to do |
|---|---|
| **Wrong password or code** | LuxDSP checks the two together and does not tell which is wrong, and a code works once. Type the password again with the next code of the authenticator. |
| **Too many attempts: try again in a few minutes** | Wait a few minutes. |
| **Remote sign-in is closed: set the password and the two-step verification, or reopen it, from home** | From the home network, in [Settings → Remote access](../luxdsp/settings.md#remote-access) of LuxDSP: set both, or, after too many wrong attempts, tap **Reopen**. See [Remote access](../luxdsp/remote-access.md). |

## Output

Where the player plays and with which driver. The drivers, where each appears and how close to the DAC it gets are in [Output drivers](output-drivers.md).

![The Output page on Automatic, with the output of Android it took](../assets/screenshots/luxdroid-settings-output.webp)

### Output

Default **Automatic**. You change it while the player is stopped: turn off **Phone player** first.

- **Automatic** takes a connected USB DAC that LuxDroid has access to, on the LuxDroid USB driver; without one, the output of Android on its first driver. It follows the devices as they come and go, and pauses the music server before it moves away from an output that plays, so that the music never jumps to the speaker by itself.
- **Android · device** plays wherever Android plays media, and follows it when that changes, as when you plug in headphones or connect a Bluetooth device.
- A USB DAC by its name plays on the LuxDroid USB driver, and on that DAC only. Unplugged, it stays chosen and shows **Not available**; the player waits for it.

Choose a DAC by name to keep the player on it whatever else is connected; choose **Android · device** to play where Android plays, including Bluetooth.

### Driver

The drivers of the output chosen, the most direct first; see [Output drivers](output-drivers.md) for what each costs. A driver that needs the USB access reads **(access needed)**, and **Request access** appears. On the output of Android, when the device that plays media now lacks the driver chosen, the player plays with the first driver of that device, and your choice comes back with a device that has it.

### DSD

**DSD (LuxDroid USB driver only)**: how DSD reaches a DAC that takes it both ways; shown only for such a DAC. Default **DoP**.

- **DoP** carries DSD inside PCM samples.
- **Native** sends DSD as it is.

The two ways can reach different DSD rates on the same DAC: the [Output](../luxdsp/output.md#dsd-output) dialog of LuxDSP offers the rates of the way chosen. Choose the way that reaches the DSD rates you want.

### Delays

**Delay on sample-rate change** and **Delay on PCM/DSD switch**: a pause before the audio starts again after a change of sample rate, or after a switch between PCM and DSD: **None**, 50, 100, 200, 300, 500, 1000 or 2000 ms. Default **None** for both. The PCM/DSD delay shows for a driver that plays DSD.

Half the pause goes before the output opens in the new format, half after. Raise it when a DAC loses the first moment of a track, or clicks, after a change of format, which happens while it locks on the new format. Each change of format then costs that much silence; the first track after the player starts has none.

### Max sample rate

The highest PCM rate the player declares to LuxDSP: **No limit**, 44.1, 48, 88.2, 96, 176.4, 192 or 384 kHz. Default **No limit**.

LuxDSP converts every PCM source above the limit down to a rate the player declares, so such a source no longer plays bit-perfect; DSD is not limited.

### DAC warm-up

Silence a stream on the LuxDroid USB driver plays before the audio, while the DAC locks on it: **None**, 100, 200, 300, 400, 500, 1000, 1500 or 2500 ms. Default **None**.

Raise it when a DAC cuts the beginning of the music each time a stream starts. Each start of a stream then costs that much silence.

### Idle close

**Seconds idle before the output closes (0: never)**: after that many seconds without playback the player closes the output and frees it for other apps; the next track opens it again. Default **0**: the output stays open while the player is on.

## Volume

The phone owns the volume: whatever the music server asks, the player keeps the volume of the phone, unless you align the two. What the page offers depends on the output.

### On the output of Android

- **Align the volume with the music server**: on, a volume change on the music server moves the media volume of Android, and the media volume of Android moves the volume on the music server. Default off.

The player plays at full scale, DSD included where the driver carries it, and the media volume of Android sets the level, as in any app. When the player starts on this output, LuxDroid lowers the media volume of Android to its minimum, so that it never starts loud; the player does not start when Android refuses to lower it. The volume bar of the player and the music server stop the media volume one position below its maximum, and the music server never sets it above the volume it asks for; only the volume keys reach the top. The bar shows the position of the media volume, such as 4/15, and the alignment goes by position: position 7 of 15 stands for volume 47 of 100.

### On a USB DAC

The volume keys of the phone and the buttons of the DAC move the player through a fixed number of steps. The player starts at the lowest step.

- **Align the volume with the music server**: on, the player also takes the volume the music server asks for, at the nearest step, and reports the volume of the keys and of the DAC to the music server. The music server then moves the volume only between **Minimum volume** and **Maximum volume**; a music server that holds its output level fixed plays at full scale. Default off.
- **Volume key steps**: the steps above the minimum: 15, 30, 60 or 100. Default 15. More steps give finer changes and need more presses to cross the range.
- **Minimum volume**, **Maximum volume**: the volume of the lowest and of the top step, from 0 to 100, the minimum below the maximum. Defaults 0 and 100. Narrow them to spread the steps over the part of the range you use: with an amplifier that is loud already at half the range, a lower maximum gives every step to that half and keeps the keys from the loud end.
- **Control (DACs with hardware volume)**: **Hardware** sets the volume with the volume control of the DAC, and the samples reach the DAC unchanged; **Software** scales the samples in the player, and declares no DSD to LuxDSP, which converts DSD sources to PCM. Default **Hardware**, which keeps the path bit-perfect.
- **Play silence on Android audio**: while a USB DAC plays, a silent track plays on the speaker of the phone, below any level a speaker renders. Android gives the volume keys to an app only while it plays audio, so this keeps the keys on the player with the screen off. Default on. On some phones it plays only with **Android 12+ volume fix** on.
- **Android 12+ volume fix**: for the phones that keep the volume keys from the player with the screen off. While the player is on the USB driver, each change of the media volume of Android moves the player one step up, or as many steps down as the media volume went down, and LuxDroid moves the media volume back to the middle of its range when it reaches either end. It works from Android 11; when it stops, the media volume goes back to where it was, if that is lower. Default on for the phones known to need it, with Android 12 or later, off on the others. Turn it on when the volume keys do nothing with the screen off.

Each volume from 0 to 100 stands for a level in dB, evenly spread between the bottom and the top of the scale of the output. With **Hardware** the scale is the range of the volume control of the DAC, from no lower than −96 dB up to no higher than 0 dB; with **Software** it runs from −60 dB to 0 dB.

A DAC without a volume control has a fixed volume: it plays at full scale, the keys and the music server leave it as it is, and the level is set after the DAC, by its own knob or by the amplifier.

## USB

These settings shape how the LuxDroid USB driver streams to the DAC; the row shows while the output plays on that driver.

- **Buffer**: the audio queued for the DAC ahead of playback: 100, 200, 400 or 600 ms, or 1024, 2048, 4096, 8192, 16384 or 32768 frames. Default 200 ms. A larger buffer rides over longer stalls of the phone; raise it when the signal path counts underruns. A size in frames lasts less as the rate rises: 32768 frames are 743 ms at 44.1 kHz and 85 ms at 384 kHz.
- **Bus speed**: the USB speed of a DAC whose speed Android does not report: **Automatic** follows the descriptors of the DAC; **Full speed (USB 1.1)** and **High speed (USB 2.0)** set it. Default **Automatic**. The log of the player in LuxDSP then reads *link speed not reported, taken as high speed* (or *full speed*).
- **Packets per transfer**: how the queued audio is cut into USB transfers. Default **Default**.
    - **Default**: transfers of up to 32 KiB, 4 to 16 ms long.
    - **Fewer, larger transfers**: up to 115 packets and 32 KiB in each, so fewer transfers for the phone to handle.
    - **1 packet per transfer**, **2 packets per transfer**: one or two packets in each, the finest cut, with many more transfers.
- **Release bandwidth when stopped**: on, the DAC frees the USB bandwidth it holds when a stream ends. Default on. Some DACs need it and others fail with it; LuxDroid sets it by itself for the DACs known either way.

## Built-in DAC

These settings shape the track LuxDroid opens on the built-in DAC of the phone, **Phone, built-in Hi-Fi DAC**, which plays on the wired headphone and line outputs; the row shows while the output is that DAC.

- **Driver flags**: the output flags the track asks Android for: **Direct**, **Direct PCM**, **MQA (selected models only)**. The flags on combine. All off, the default, takes the flags LuxDroid knows for the model, else those of the direct output the audio policy of the phone declares, else **Direct**. MQA is ignored off the models that have it. Set them when the [play test](#play-test) shows the track going through the mixer of Android on your model.
- **Audio format**: the sample format of the track: **Auto**, **24-bit packed**, **8.24**, **16-bit**, **32-bit**, **32-bit float**. **Auto**, the default, takes the format LuxDroid knows for the model, else the one of the audio policy, else 24-bit packed. It is the only PCM format the driver declares, so LuxDSP converts every source to it: **16-bit** reduces the depth of hi-res sources. On the phones that take DoP, only **24-bit packed** and **32-bit** carry it. Choose another when the track does not open with **Auto**.
- **Buffer**: the buffer of the track: 200, 400 or 600 milliseconds, or 32768, 65536 or 131072 frames. Default **400 milliseconds**. A larger buffer rides over longer stalls of the phone.
- **Native DSD (built-in DAC)**: on, the players whose built-in DAC takes native DSD receive it as it is; off, LuxDSP converts DSD sources to PCM for them. Default on.

## Behavior

What calls and other apps do, and when the USB DAC goes back to Android.

- **Start when the DAC is plugged in**: on, Android can open LuxDroid when you plug in a USB DAC; off, the app closes at once when Android opens it for a DAC. Default on. With it on, the app asks for the permission to record audio: LuxDroid records nothing, and with that permission Android offers to always open LuxDroid also for a DAC that has an input.
- **Stop when removed from recents**: on, removing LuxDroid from the recent apps stops the player. Default on. Turn it off to keep the music playing after you swipe the app away.
- **Phone calls**: what a call, or an app that takes the audio for a moment, as a voice assistant, does to the music server: **Pause, resume after the call**, **Pause**, or **Keep playing**. The player pauses the music server as the pause button of its remote does. Default **Pause, resume after the call**.
- **Other apps playing**: what another app that starts playing does to the music server: **Pause** or **Keep playing**. Default **Pause**.

The three release settings act only on the LuxDroid USB driver. A released DAC goes back to Android, for the call or the other app to use; the player stays connected, and opens the DAC again when the music server plays.

- **Release the DAC during calls**: on, a call also gives the DAC back to Android until the call ends. Available unless **Phone calls** is **Keep playing**. Default off.
- **Release the DAC when another app plays**: on, another app that starts playing also gives the DAC back to Android, until LuxDroid is on the screen again or you press play. Available unless **Other apps playing** is **Keep playing**. Default off.
- **Release the DAC on Home**: on, leaving LuxDroid with Home pauses the music server and gives the DAC to Android until LuxDroid is on the screen again or you press play. Default off.

## Advanced

- **Name**: the name of the player of the phone in LuxDSP and on the music server. Required, at most 64 bytes, without control characters. Default the model of the phone.
- **Audio buffer**: the decoded audio the player holds ahead of the output: 1, 2, 4, 8, 16, 32 or 64 MB. Default 4 MB. A larger buffer rides over longer gaps of the network; the time it holds shrinks as the rate and the sample size grow.
- **Theme**: **System default**, **Light** or **Dark**. Default **System default**.

## Support the developer

**Support the developer** opens the [Buy Me a Coffee](https://buymeacoffee.com/simonefil) page of the developer in the browser.

## Privacy policy

**Privacy policy** opens the [privacy policy](privacy.md) of LuxDroid in the browser.

## Diagnostics

The play test, the specifications of the output and the export of the dump. The log of the app, the player and the output library is in LuxDSP, under [Diagnostics](../luxdsp/diagnostics.md), with the level set there.

![Diagnostics with the play test](../assets/screenshots/luxdroid-diagnostics.webp)

### Play test

The play test plays a test file bundled with the app, PCM or DSD, on the output and driver of **Output**, and checks what reaches the DAC. It runs with **Phone player** off; **Repeat until stopped** plays it in a loop.

The status line shows the position, the underruns as **xruns** (or **xruns not reported**) and any error. On a driver of Android the test, as the player, starts from the minimum media volume. On a USB DAC with a hardware volume, **Hardware volume** sets its level in the steps of the DAC, with **Mute** where the DAC has one.

### Verification

**Verification** tells how far the test proves that the samples reach the DAC unchanged, followed by the facts it read and the reasons for the verdict.

| Verdict | What it means |
|---|---|
| *bit-perfect guaranteed* | The LuxDroid USB driver drives the DAC itself: no Android mixer, resampler or effect is in the path; the DAC read back the rate it was set to, the samples go out unchanged, the volume is the hardware volume of the DAC and its other controls are neutral. |
| *bit-perfect by Android* | **AudioTrack bit-perfect (Android)**: Android accepted its bit-perfect mixer settings for the device, and the track matches the mixer rate, format and channels. |
| *bit-exact path*, with the gaps | A bit-perfect path whose stream had gaps: the label goes on with the counts of packets lost on the bus, underruns, or frames of silence. |
| *direct to HAL* | The stream reaches the audio hardware layer of the phone without the Android mixer, at the rate of the file; the hardware layer or a DSP behind it may still change it. A stream with gaps adds their counts to the label. |
| *mixed/resampled possible* | Nothing proves the samples are left as they are: the stream goes through the mixer of Android, or the evidence is missing. The reasons tell which. |

### Specifications

What the output library reads of the output chosen: the Android device or the USB DAC with its formats and controls, and the system output of Android, followed by the version of the output library.

### Dump

**Export the dump** reads the whole state of the outputs of the phone and saves it as a text file where you choose: the device, each output with its specifications and the drivers that reach it, with the reason a driver is unavailable, and the audio policy. Send it along with a problem report when an output does not play.

## Exit

**Exit** stops a test file and the player, ends the playback in the background and closes the app.
