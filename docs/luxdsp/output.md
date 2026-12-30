# Output

The **Output** dialog sets up one player. To open it, click **Output** on the player's card in [Players](players.md).

- The **Device** section, at the top, sets which audio device the player uses, along with its volume, DSD, sample rates and buffers.
- The **Conversion** section sets what LuxDSP sends to the player: the original audio, or audio converted to a PCM, DSD or Opus format that the player accepts.
- The **Roon** section appears when Roon uses the [RAAT connection](settings.md#connection), and makes the player's [zone private](#private-zone).

For [LuxDroid](../luxdroid/home.md), the dialog has no **Device** section, because you choose the device on the phone.

![The Output dialog of a player whose DAC is missing](../assets/screenshots/luxdsp-output.png)

## Activate a player

A new LuxPlayer appears in [Players](players.md) as *To activate*. It can't play until you set it up. In its dialog:

1. Enter a **Name** for the player. This name appears in LuxDSP and in the music server.
2. Choose the **Device** and its settings, described below.
3. Click **Activate**.

The player opens the device and appears in the music server. The conversion settings become available, with the options the device supports.

When the player is active, the button changes to **Save**. After you save:

- **A new name** is sent to the music server. LMS shows it the next time the player connects. Roon uses it only if the zone has no name.
- **New device settings** apply immediately if the player is stopped. If it is playing, LuxDSP asks **Stop playback?**, because applying them stops the music. The volume then starts at the minimum until the music server sends its own.

If the player rejects the settings, the section shows the reason, such as "The volume control is missing" or "The player does not support this output", and the player keeps its previous settings.

The **Conversion** section shows *Inactive* and is locked until the device is set up, and whenever the **Device** section has unsaved changes.

If the player is not connected, the Device section shows the saved settings and is read-only.

## Device

The list shows the audio devices found on the player's computer. These are the same devices that `luxplayer -l` prints (see [Options and behavior](../luxplayer/other-options.md#devices-l-and-l)). The system default device of each backend comes first, as "System default · backend", followed by each device as "name · backend". For ALSA, the name is the system's description of the PCM.

LuxDSP identifies the device by an ID that survives restarts:

- **CoreAudio**: the UID.
- **WASAPI**: the endpoint ID.
- **ASIO**: the driver.
- **ALSA**: the PCM name, such as `hw:CARD=DAC,DEV=0`.
- **OSS**: `/dev/dspN`. USB DACs are numbered in the order they are connected.

If you choose the system default, the player uses whichever device is the default each time it starts: the default WASAPI endpoint on Windows, or the PCM `default` on ALSA.

The fields below show only the options the chosen device supports. On CoreAudio and WASAPI, they include the options for both shared and exclusive access. If the player cannot open the device, for example because another application has exclusive use of it, the field shows "The player cannot open this device." and no options are available until the device is free.

### Custom ALSA PCMs

A PCM defined in the ALSA configuration appears in the list if its definition includes a hint with a description:

```
pcm.dac {
    type hw
    card DAC
    device 0
    hint {
        show on
        description "USB DAC, direct"
    }
}
```

Put the definition in `/etc/asound.conf`. The LuxPlayer service runs as the user `luxplayer`, and every user can read that file.

### Exclusive access

**Exclusive access** gives the player sole use of the device and bypasses the system's mixing and conversion. If the volume is hardware or fixed, the samples then reach the DAC unchanged. The switch appears if the backend and the device support it.

The available sample rates and DSD modes depend on this setting. With shared access, you see only those the device supports through the system mixer.

During playback, the **Device** step in [Signal path](signal-path.md) shows the current access mode, exclusive or shared, under **Details**.

=== "Linux"

    Choose a PCM that opens the hardware directly, such as `hw:CARD=DAC,DEV=0`, and turn on exclusive access.

=== "macOS"

    Exclusive access uses hog mode, which prevents other applications from using the device.

=== "FreeBSD"

    FreeBSD mixes and converts the sound of every card unless you change two sysctl settings for that card: `dev.pcm.N.bitperfect=1` and `dev.pcm.N.play.vchans=0`, where `N` is the DAC's unit number. Exclusive access and DoP on OSS require both.

    1. Find `N`:

        ```sh
        cat /dev/sndstat
        ```

        Each card has a line such as `pcmN: <name> …`. `N` is the number after `pcm` on the DAC's line, for example `1` in `pcm1:`. The DAC's device is `/dev/dspN`.

    2. Stop the player, then set the two values. They can be changed only while nothing is playing on the card:

        ```sh
        sysctl dev.pcm.1.bitperfect=1 dev.pcm.1.play.vchans=0
        ```

    3. To set them at every boot, add them to `/etc/sysctl.conf`. They apply only if the DAC is connected at boot:

        ```sh
        dev.pcm.1.bitperfect=1
        dev.pcm.1.play.vchans=0
        ```

    4. Choose `/dev/dsp1` in the list and turn on exclusive access.

    If either value is wrong, the player reports "OSS: exclusive access and DoP require sysctl dev.pcm.1.bitperfect=1 and dev.pcm.1.play.vchans=0". To check the current values, run `sysctl dev.pcm.1.bitperfect dev.pcm.1.play.vchans`. They should be `1` and `0`.

=== "Windows"

    With WASAPI, exclusive access bypasses the Windows mixer. ASIO drivers always have exclusive access to the DAC.

## Volume

The music server sends the player a volume from 0 to 100. **Volume** sets how that volume is applied.

- *Software*: the player adjusts the samples, on a dB scale from −60 dB at volume 0 to 0 dB at volume 100. Muting in the music server silences the output. The device's own volume does not change. DSD cannot be attenuated in software, so the player plays only PCM in this mode.
- *Hardware*: the device's volume control sets the level, and the samples reach the device unchanged. This option appears if the device has a volume control.
    - **ALSA** uses one of the card's controls, which you choose in **Volume control**. The volume is mapped to the control's dB range. Each time the player opens the device, it unmutes the card's other playback controls and sets them to full volume.
    - **ASIO** has no volume control. In **Volume control**, choose the WASAPI endpoint of the same DAC, and the player uses its hardware volume.
    - **CoreAudio, WASAPI and OSS** use the device's own volume control.

    If you change the level on the device, for example with the volume knob or buttons on a USB DAC, LuxDSP is updated if the backend reports the change.
- *Fixed*: the player sends the samples at full level and ignores the music server's volume. Set the volume on the DAC or amplifier.

Fixed volume plays at full scale, so LuxDSP asks **Full-scale output?** before saving it, with or without DSD.

If the music server sets a fixed output level for the player, the player plays at full level in every mode.

## DSD

**DSD** sets how DSD is sent to the device. *Off* plays only PCM. DSD requires hardware or fixed volume. The list shows the modes that the backend and the device support:

| Backend | Modes |
|---|---|
| ALSA | *DoP*, *DoP 24-bit*, *DoP 24-bit packed*; *Native*, *Native, 8-bit*, *Native, 16-bit LE*, *Native, 16-bit BE*, *Native, 32-bit LE*, *Native, 32-bit BE* |
| WASAPI | *DoP* (32-bit), *DoP 24-bit*; both with exclusive access |
| ASIO | *DoP*, *Native* |
| CoreAudio | *DoP*, with exclusive access |
| OSS | *DoP*, on a device set up for bit-perfect playback (see [Exclusive access](#exclusive-access), FreeBSD) |

- *DoP* carries DSD inside PCM samples.
- *Native* sends native DSD and chooses the word size automatically. It uses the one that reaches the highest DSD rate. If several reach the same rate, it prefers the one that supports more rates, then the widest.
- The other native modes send native DSD with a fixed word size of 8, 16 or 32 bits.

!!! warning
    DSD plays at full scale. Set the volume on the device or on the amplifier.

To choose the DSD rate and the modulator, see [DSD output](#dsd-output) below.

## Sample rates

By default, the player can use every rate the device supports, shown as *All supported rates*.

- **Highest rate** limits the player to the standard rates up to the one you choose.
- **Rates**, in the advanced options, limits the player to the exact rates you choose, up to 20. It turns off **Highest rate**.

The standard rates are 8000, 11025, 12000, 16000, 22500, 24000, 32000, 44100, 48000, 88200, 96000, 176400, 192000, 352800, 384000, 705600, 768000, 1411200 and 1536000 Hz.

## Advanced device options

**Advanced options** in the Device section shows the settings available for the device's backend:

| Field | Backends | Meaning |
|---|---|---|
| Player buffer | all | The player's buffer, in KiB. Default 4096 KiB, minimum 16 KiB |
| Device buffer | ALSA, OSS, WASAPI, ASIO | ALSA: in *Milliseconds* or *Frames*, 40 ms by default. OSS: from 1 to 1000 ms, divided into four fragments, 40 ms by default. WASAPI: latency in ms, added to one device period; by default, one more device period. ASIO: latency in ms; by default, the driver's largest buffer |
| Period | ALSA | The number of periods *Per buffer*, or a size in *Frames*. Default 4 periods |
| PCM sample | ALSA, OSS, WASAPI | ALSA: 16-bit, 24-bit in 32, 24-bit packed in 3 bytes, or 32-bit. OSS and WASAPI: 16-bit, 24-bit packed, or 32-bit. By default, the player tries the widest format first |
| Transfer | ALSA | *Memory-mapped* or *Read/write*. By default, the player tries memory-mapped, then read/write |
| Open the device twice | ALSA | Opens the device twice before playing |
| PCM at 44.1 kHz before native DSD | ALSA | Opens the device as PCM at 44.1 kHz before native DSD |
| Real-time priority | ALSA on Linux | The priority of the output thread, from 1 to 99. Default 45 |
| Pause on rate change | all | A pause in ms when the rate changes, for DACs that need time to lock onto a new rate. Half falls before the output opens at the new rate, counted from when the previous output closed, and half after |
| Pause on PCM/DSD switch | all | A pause in ms when playback switches between PCM and DSD |
| Close the device when idle for | all | Closes the device after this many seconds without playback, so other applications can use it. The device opens again with the next track. *Never* keeps it open |
| Rates | all | The rates the player can use. See [Sample rates](#sample-rates) |

## Device not found

If the saved device is missing when the player or a track starts, for example because the DAC is off or unplugged, LuxDSP removes the player from the music server and marks it *To configure · device not found*. The dialog shows "Device not found: " followed by the device name, along with the saved settings. The same happens if you chose the system default device and it fails to open.

The player checks for the device every 5 seconds. When the device is available again, the player returns to the music server automatically. To play on a different device, choose it and save.

If the device disappears during playback, the music stops. The player remains active and tries the device again at the next track.

If the player rejects its saved settings when it starts, it is marked *To configure* with the reason:

- *To configure · the volume control is missing*, or *To configure · the player does not support this output* if, for example, this build has no ASIO support: choose other settings and save.
- *To configure · the device cannot be read*: another application may have exclusive use of the device. The player tries again every 5 seconds and returns automatically when the device is free.

## How the conversion works

The options you see depend on the rates, bit depths and DSD rates the player supports with its current device settings (see [Player information](players.md#player-information)). An option appears only if it works for every source of that type, from 44.1 to 768 kHz for PCM and from DSD64 to DSD1024 for DSD.

If something needs correcting, it is listed under "Fix before saving:" with the field it refers to. **Save** is available once the list is empty.

A change to the device or its settings can make a saved option unavailable. The dialog then shows "The saved configuration no longer matches the formats the player supports. The player does not play the affected tracks until you change it." The option is marked "… (unavailable)" with the message "The player no longer accepts this value: choose another." Choose another option and save.

You can change the settings only while the player is connected. Otherwise the fields are read-only and the dialog shows "The player is not connected. The options depend on the formats it supports, which LuxDSP reads when it connects."

Changes apply as soon as you save, even during playback.

To choose between native DSD and DoP, use [DSD](#dsd) in the Device section.

## Bit-perfect

**Bit-perfect** sends the source to the player unchanged: PCM at its original rate, in the widest bit depth the player supports at that rate, and DSD at its original rate. You cannot use a DSP profile with a bit-perfect output.

If the player does not support a track's format, playback stops and the player's card shows "Bit-perfect: the player does not accept the source (…)".

## Conversion

When bit-perfect is off, **Conversion** offers **Automatic**, **By source type** and **Opus**. **Opus** appears only if the player can decode it.

### Automatic

LuxDSP chooses the output for each source:

- **PCM sources** play at their original rate if the player supports it. Otherwise they play at the player's highest rate in the same family (see [Rate](#rate)) or, if there is none, at the player's highest rate. The bit depth is the highest the player supports at that rate, with TPDF dither below 24 bits.
- **DSD sources** play unchanged if the player supports their rate and its profile makes no changes to the audio. Otherwise they are modulated again at the original DSD rate or, if the player does not support it, at the player's highest DSD rate.
- **If the player does not support DSD**, DSD sources are converted to PCM at the player's highest rate in the 44.1 kHz family.
- **If the player supports only DSD**, PCM sources are converted to its highest DSD rate.

Sample rate conversion uses **Very high (175 dB)** with linear phase, or **Extreme (150 dB)** if the engine works in single precision.

### By source type

**By source type** has separate settings for **PCM sources** and **DSD sources**. For each one, set **Output format** to **PCM** or **DSD**, then choose the options for that format.

### Opus

**Opus** compresses all audio for players on a slow connection, such as a phone on a mobile network. The output is 48 kHz stereo. Opus is lossy, so the output is never bit-perfect. The player's DSP profile still applies.

PCM sources are converted to 48 kHz with the same quality as **Automatic**. DSD sources are converted to PCM first. No dither is added.

**Bit rate** sets the target bit rate: 96, 128, 160, 192, 256 or 320 kbps. The default is 192 kbps. The actual bit rate varies with the music.

[LuxDroid](../luxdroid/home.md) is the only Lux player that decodes Opus, and its output must support 48 kHz. If a player set to Opus can no longer use it, the option shows as unavailable and the player does not play until you choose another conversion.

The [signal path](signal-path.md) shows an **Opus encoder** step, such as *Opus · 48 kHz · 192 kbps · VBR*. The [player card](players.md#the-player-card) shows the output as *Opus 48 kHz · 192 kbps*.

## PCM output

### Rate

- **Same as source**: the track's original rate. If the track is above **Highest rate**, it plays at the player's highest rate in the same family, up to the limit. Available only in **PCM sources**.
- **Highest in the source family**: the player's highest rate in the same family as the source, up to the limit. In **DSD sources**, this option is called **Highest in the 44.1 kHz family**, which is the family DSD rates belong to.
- **Player maximum**: the player's highest rate, up to the limit, regardless of the source family.
- **A fixed rate**, such as 96 kHz: every source plays at that rate.

There are two rate families:

- **44.1 kHz**: 11.025 kHz multiplied by a power of two (22.05, 44.1, 88.2, 176.4 kHz and up).
- **48 kHz**: 8 or 12 kHz multiplied by a power of two (16, 32, 48, 96, 192 kHz and up).

### Highest rate

**Highest rate** limits the first three **Rate** options. Choose **No limit**, or "Up to" one of the player's rates. The field is hidden when you choose a fixed rate.

### Depth

**Player maximum** uses the highest bit depth the player supports at the output rate. You can also choose a fixed depth that the player supports, such as 24-bit.

### Dither

Dither adds a small amount of noise before the bit depth is reduced, so that rounding errors become noise unrelated to the music. It applies to outputs below 24 bits. If every output in the section is 24 bits or more, the field is hidden and the samples are rounded.

- **None**: the samples are rounded.
- **TPDF**: triangular dither with a flat spectrum.
- **Sloped TPDF**: triangular dither with more of its noise at high frequencies.
- **Noise shaping …**: dither with its noise shaped across the spectrum by a filter. The filters differ in how audible the noise is, how much noise they move to high frequencies and how fast they run. Each one works at output rates within 5% of its design rates:

| Filter | Design rates |
|---|---|
| Lipshitz | 44.1 kHz |
| F-weighted, Modified E-weighted, Improved E-weighted | 46 kHz, which covers 44.1 and 48 kHz |
| Gesemann | 44.1 and 48 kHz |
| Shibata | 8, 11.025, 16, 22.05, 32, 37.8, 44.1 and 48 kHz |
| Low Shibata | 44.1 and 48 kHz |
| High Shibata | 44.1 kHz |
| Shibata A0, Shibata A2 | 44.1, 48, 88.2, 96 and 192 kHz |
| Shibata A1 | 22.05, 44.1, 48, 88.2, 96 and 192 kHz |
| Shibata A3 to A6, Shibata B0 to B6 | 44.1 and 48 kHz |

The Shibata A and B filters use the shaper coefficients from Naoki Shibata's SSRC package. A filter appears in the list only if it covers the output rate of every source in the section.

### Dither only when needed

**Dither only when needed** applies the chosen dither and noise shaping only where the signal needs it, such as fades in a source that is already dithered. Detection is not always accurate, and the noise in a fade may rise and fall with the signal. This option requires a dither other than **None**.

## DSD output

If the dialog shows no DSD options, the player has no DSD output. Choose a mode in [DSD](#dsd), with hardware or fixed volume.

### DSD rate

- **Same as source**: the track's original DSD rate or, if the player does not support it, the next lower rate it supports. Available only in **DSD sources**.
- **Player maximum**: the player's highest DSD rate.
- **A fixed DSD rate**: every source plays at that rate.

A DSD source that is already at the output rate plays unchanged if the player's profile makes no changes to the audio. Otherwise it is converted to PCM at 352.8 kHz, processed by the profile and modulated back to DSD.

A PCM source is also converted to 352.8 kHz if the player has a profile. If it has none, the source is converted directly to the DSD rate.

### Modulator

The modulator converts PCM to the 1-bit DSD stream.

- **SDM (CPU)**: the sox_ng2 `sdm` modulator. It always runs on the CPU, whatever you choose in **Processing on**. You can choose its filter and use trellis search.
- **SDM Vulkan, MASH-2 (GPU)**: the `sdm-vulkan` modulator, a second-order MASH that runs on the Vulkan device. It has no options. It is available only if **Processing on** in [Settings](settings.md#processing-on) is set to a Vulkan option and the engine includes this modulator.

The Vulkan modulator has more noise than **SDM (CPU)**. With a sine wave at −6 dBFS, noise in the audio band is about 30 dB higher at DSD64 and about 40 dB higher at DSD128. It also lowers its input by 3 dB and limits it to full scale to remain stable. Samples beyond full scale are counted as clipped.

### Modulator filter

For **SDM (CPU)**, **Modulator filter** sets the noise-shaping filter:

- **Default for the rate**: the sox_ng2 default, **CLANS order 4**.
- **SDM order 4** to **SDM order 8**: SDM filters of order 4 to 8.
- **CLANS order 4** to **CLANS order 8**: CLANS filters of order 4 to 8.

Each filter has a version for DSD64, DSD128, DSD256, DSD512 and DSD1024. The modulator uses the version for the output rate or, if there is none, for the closest rate below it.

## Advanced options

**Advanced options** contains the sample rate conversion settings and, for **SDM (CPU)**, trellis search.

### Sample rate conversion quality

**Sample rate conversion quality** sets the filter used by the sox_ng2 `rate` effect. Higher quality takes more processing time.

- **Rejection**, the number in parentheses, is how far below the signal the conversion's images and aliases are.
- **Bandwidth** is how much of the audio band the filter preserves.
- **Precision** is the sample width the filter is designed for.

| Entry | Bandwidth | Precision |
|---|---|---|
| **Quick (~30 dB @ Fs/4)** | — (cubic interpolation) | — |
| **Low (100 dB)** | 80% | — |
| **Medium (100 dB)** | 95% | — |
| **Generic (100 dB)** | 95% | 16 bits |
| **High (125 dB)** | 95% | 20 bits |
| **Extreme (150 dB)** | 95% | 24 bits |
| **Very high (175 dB)** | 95% | 28 bits |
| **Ultra (200 dB)** | 95% | 32 bits |
| **Float (275 dB)** | 95% | 46 bits |
| **Double-double (578 dB)** | 95% | 96 bits, in double-double arithmetic |

The highest quality available depends on **Processing on**:

- **Vulkan · fast**: **Extreme (150 dB)**.
- **CPU** and **Vulkan · precise**: **Float (275 dB)**.
- **CPU reference (double-double)** and **Vulkan · reference**: **Double-double (578 dB)**.

For DSD sources, the lowest quality available is **Low (100 dB)**.

### Filter phase

**Filter phase** sets the phase response of the conversion filter. It determines where ringing occurs around a transient, such as a drum hit:

- **Linear**: equal ringing before the transient (pre-echo) and after it (post-echo).
- **Intermediate**: a short, low pre-echo and a medium-length post-echo.
- **Minimum**: no pre-echo and the longest post-echo.

The frequency of the ringing depends on the lower of the two sample rates. **Quick (~30 dB @ Fs/4)** and **Low (100 dB)** support only **Linear**.

### Trellis search

**Trellis search** adds a partial trellis (Viterbi) search to the **SDM (CPU)** noise-shaping filter, comparing several candidate paths. It has three settings:

- **Trellis order (3–32)**, default 13: the order of the search filter.
- **Paths (4–32)**, default 8: the number of paths kept at each step.
- **Latency in samples (100–2048)**, default 1024: how many samples the modulator waits before deciding a bit.

If a value is out of range, the dialog shows "the trellis parameters are out of range." and you cannot save.

!!! warning
    The effect of trellis search is hard to predict. It can increase noise or make the modulator unstable. If the modulator becomes unstable, playback stops and the player's card reports an error in the audio chain.

## Private zone

**Private zone** hides the player's zone from the Roon apps and keeps it out of groups. LuxDSP, LuxDroid and LuxController still control it.

The change applies at once, without **Save**. If the player is playing, LuxDSP asks for confirmation, because the change stops the music. The queue stays. You can also change the setting in Roon, in the device setup of the **Audio** tab.

When LuxDSP [enables a new player in Roon](first-start.md#with-roon), the zone of LuxDroid starts private and the zones of the other players do not.
