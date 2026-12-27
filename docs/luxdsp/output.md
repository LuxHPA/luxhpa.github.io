# Output

The **Output** dialog configures one player. Its **Device** section, at the top, chooses the device the player plays on and how: volume, DSD, rates and buffers. Below it, the conversion decides what LuxDSP sends to the player: the source as it is, or a conversion to a PCM, DSD or Opus format the player accepts. Open it with **Output** on the card of the player in [Players](players.md). [LuxDroid](../luxdroid/home.md) chooses its device on the phone, so its dialog holds the conversion alone.

![The Output dialog of a player whose DAC is missing](../assets/screenshots/luxdsp-output.png)

## Activate a player

A new LuxPlayer appears in [Players](players.md) as *To activate*: it is connected and opens no device until you configure it. In its dialog:

1. Give the player a **Name**: the admin shows it, and the music server receives it.
2. Choose the **Device** and its settings, described below.
3. Click **Activate**.

The player opens the device and declares the formats it reads from it. It then appears in the music server, and the conversion turns on with the choices of the device. LuxDSP keeps the configuration and sends it to the player at every connection.

For an active player the same button is **Save**. A new name alone goes to the music server: LMS takes it at its next connection, and Roon when the name of the zone is empty. The device settings go to the player, which applies them without restarting: at once while it is stopped, and after the confirmation **Stop the playback?** while it plays, since the playback stops. The volume then starts from the minimum until the music server sends its own. When the player refuses a configuration, the section shows why, for example "The volume control is missing" or "The player does not have this output", and the player keeps the configuration it had.

The **Conversion** section reads *Inactive* and stays locked until the device is applied, and while the **Device** section holds changes not yet saved.

The player lists its devices each time the dialog opens. A player that is not connected shows the Device section read-only, with the saved values.

## Device

The list holds the devices the player finds on its computer, the ones `luxplayer -l` prints (see [Options and behavior](../luxplayer/other-options.md#devices-l-and-l)): first the system default device of each backend, as "System default · backend", then each device as "name · backend". For ALSA the name is the description the system gives to the PCM.

LuxDSP keeps the device by its ID, which stays the same across restarts: the UID on CoreAudio, the endpoint ID on WASAPI, the driver on ASIO, the PCM name on ALSA, such as `hw:CARD=DAC,DEV=0`. On OSS the ID is `/dev/dspN`, numbered in the order the USB DACs are connected. The system default device is the one the system names at each start: the default WASAPI endpoint on Windows, the PCM `default` on ALSA.

The fields below offer only what the chosen device takes: the player reads the device each time the choice changes, and on CoreAudio and WASAPI it reads it again with exclusive access, so the device offers what it takes in both modes. When the player cannot open the device, for example while another application holds it alone, the field reads "The player cannot open this device." and offers nothing until the device is free.

### Custom ALSA PCMs

A PCM defined in the ALSA configuration appears in the list when its definition carries a hint with a description:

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

The service of LuxPlayer runs as the user `luxplayer`, so the definition goes in `/etc/asound.conf`, which every user reads.

### Exclusive access

**Exclusive access** hands the device to the player alone, so the system mixes and converts nothing; the switch appears when the backend and the device take it. The rates and the DSD modes follow it: with shared access the device offers only what it takes through the system mixer. With hardware or fixed volume the samples then reach the DAC unchanged. While the player plays, **Details** of **Device** in [Signal path](signal-path.md) shows the access, exclusive or shared.

=== "Linux"

    Choose a PCM that opens the hardware directly, such as `hw:CARD=DAC,DEV=0`, and turn exclusive access on.

=== "macOS"

    Exclusive access is hog mode: the player holds the device alone.

=== "FreeBSD"

    FreeBSD mixes and converts the sound of every card unless two sysctl settings of the card turn that off: `dev.pcm.N.bitperfect=1` and `dev.pcm.N.play.vchans=0`, where `N` is the unit of the DAC.

    1. Find `N`:

        ```sh
        cat /dev/sndstat
        ```

        Each card is a line `pcmN: <name> …`: `N` is the number after `pcm` on the line of the DAC, for example `1` in `pcm1:`. The device of the DAC is `/dev/dspN`.

    2. With the player stopped, set the two values (the card takes them only while nothing plays on it):

        ```sh
        sysctl dev.pcm.1.bitperfect=1 dev.pcm.1.play.vchans=0
        ```

    3. To set them at every boot, add them to `/etc/sysctl.conf`; they apply to the DAC connected at boot:

        ```sh
        dev.pcm.1.bitperfect=1
        dev.pcm.1.play.vchans=0
        ```

    4. Choose `/dev/dsp1` in the list and turn exclusive access on.

    Exclusive access and DoP on OSS need both settings: without them the player reports "OSS: exclusive access and DoP require sysctl dev.pcm.1.bitperfect=1 and dev.pcm.1.play.vchans=0". `sysctl dev.pcm.1.bitperfect dev.pcm.1.play.vchans` shows the values in force, `1` and `0`.

=== "Windows"

    With WASAPI, exclusive access takes the device away from the Windows mixer. An ASIO driver always plays to the DAC alone.

## Volume

The volume of the music server reaches the player as a neutral volume from 0 to 100. **Volume** chooses who turns it into a level.

- *Software*: the player applies the volume to the samples, on a scale in dB from −60 dB at volume 0 to 0 dB at volume 100; the mute of the music server silences the output. The device plays at the level it holds. DSD takes no attenuation, so with software volume the player plays PCM only.
- *Hardware*: the volume control of the device sets the level, and the samples reach the device unchanged. It appears when the device has a control.
    - **ALSA** uses one of the controls of the card, chosen in **Volume control**. The player maps the neutral volume onto the dB range of the control, and at each open it unmutes the other playback controls of the card and sets them to full volume, so the chosen control alone sets the level.
    - **ASIO** has no volume of its own: **Volume control** chooses the WASAPI endpoint of the same DAC, whose hardware volume the player uses.
    - **CoreAudio, WASAPI and OSS** use the volume control of the device itself.

    A level the device takes on its own, for example from the volume knob or the keys of a USB DAC, goes back to LuxDSP, when the backend reports it.
- *Fixed*: unity gain. The player keeps the samples unchanged and leaves the device level as it is, whatever volume the music server sends; the level is set after the player, on the DAC or on the amplifier.

Fixed volume plays at full scale, so saving it, alone or with DSD, asks for the confirmation **Full-scale output?**.

When the music server sets a fixed output level for the player, the player plays at unity gain in every mode.

## DSD

**DSD** chooses how DSD reaches the device; *Off* plays PCM only. It turns on with hardware or fixed volume, and offers the modes of the backend that the device declares:

| Backend | Modes |
|---|---|
| ALSA | *DoP*, *DoP 24 bit*, *DoP 24 bit packed*; *Native*, *Native, 8 bit*, *Native, 16 bit LE*, *Native, 16 bit BE*, *Native, 32 bit LE*, *Native, 32 bit BE* |
| WASAPI | *DoP* (32-bit), *DoP 24 bit*; both with exclusive access |
| ASIO | *DoP*, *Native* |
| CoreAudio | *DoP*, with exclusive access |
| OSS | *DoP*, on a device that plays bit-perfect (see [Exclusive access](#exclusive-access), FreeBSD) |

DoP carries DSD inside PCM samples. *Native* is native DSD in the word the device declares: the player takes the word that reaches the highest DSD rate; between words with the same highest rate, the one with more rates, then the widest. The other native modes are native DSD in a word of 8, 16 or 32 bits chosen by hand.

DSD plays at full scale: the device, or the amplifier after it, sets the level. The DSD rate and the modulator are chosen in [DSD output](#dsd-output), below.

## Sample rates

The player offers LuxDSP every rate the device takes, *All of the device*. **Highest rate** limits them to every standard rate up to that one. **Rates** in the advanced options offers exactly the rates chosen, at most 20, and turns **Highest rate** off.

The standard rates are 8000, 11025, 12000, 16000, 22500, 24000, 32000, 44100, 48000, 88200, 96000, 176400, 192000, 352800, 384000, 705600, 768000, 1411200 and 1536000 Hz.

## Advanced device options

**Advanced options** of the Device section holds the fields of the backend of the device:

| Field | Backends | Meaning |
|---|---|---|
| Player buffer | all | The buffer of the player, in KiB; 4096 KiB by default, at least 16 KiB |
| Device buffer | ALSA, OSS, WASAPI, ASIO | ALSA: in *Milliseconds* or *Frames*, 40 ms by default. OSS: in ms, as four fragments, from 1 to 1000, 40 ms by default. WASAPI: the latency in ms on top of one device period, one more device period by default. ASIO: the latency in ms, the largest buffer of the driver by default |
| Period | ALSA | *Per buffer*, a count of periods, or a size in *Frames*; 4 periods by default |
| PCM sample | ALSA, OSS, WASAPI | ALSA: 16, 24 in 32, 24 packed in 3 bytes, 32 bits. OSS: 16, 24 packed, 32 bits. WASAPI: 16, 24 packed, 32 bits. By default the player tries the widest first |
| Transfer | ALSA | *Memory-mapped* or *Read/write*; by default memory-mapped, then read/write |
| Open the device twice | ALSA | Opens the device twice before playing |
| PCM at 44.1 kHz before native DSD | ALSA | Opens the device as PCM at 44.1 kHz before native DSD |
| Real-time priority | ALSA on Linux | The priority of the output thread, from 1 to 99, 45 by default |
| Pause on rate change | all | A pause in ms when the rate changes, for DACs that need time to lock onto a new rate: half before the output opens at the new rate, counted from when the previous output closed, and half after |
| Pause on PCM/DSD switch | all | A pause in ms when the stream switches between PCM and DSD |
| Close the device when idle after | all | Closes the device after that many seconds without playback, and frees it for other applications; the next track opens it again. *Never* keeps it open |
| Rates | all | The rates the player offers, see [Sample rates](#sample-rates) |

## Device not found

When the saved device is missing as the player starts or as a track starts, for example a DAC switched off or unplugged, the player reports it. LuxDSP removes the player from the music server and shows it as *To configure · device not found*; its dialog opens with the banner "Device not found: " followed by the name of the device, and the saved values in the fields. The player opens the saved device alone; a saved system default device that fails to open counts as missing in the same way.

The player looks for the device every 5 seconds. When the device returns, the player opens it and comes back to the music server on its own, with the saved configuration. To play on another device, choose it and save.

A device that disappears while the player plays closes the output; the player stays active, and tries the device again at the next track.

A configuration the player refuses as it starts shows the player as *To configure* with the reason, for example *To configure · the volume control is missing* or *To configure · the player does not have this output* for a build without ASIO. Choose other values and save. With *To configure · the device cannot be read*, for example while another application holds the device alone, the player tries it again every 5 seconds and comes back on its own.

## How the conversion works

The choices come from the formats the player declares once its device is applied: its rates, depths and DSD rates, after the settings of the Device section apply (see [Player information](players.md#player-information)). Every change goes to the server, which checks it against those formats for every source rate it plays (PCM from 44.1 to 768 kHz, DSD from DSD64 to DSD1024) and answers with the choices that remain valid. A list holds only the entries the player can take for every source of that kind.

What blocks the saving appears under "To fix before saving:", with one line per problem and the field it concerns. **Save** stays off until the list is empty.

When the device or its settings change, a saved value can fall outside what the player now accepts. The dialog then opens with "The saved configuration no longer fits the formats the player declares: the player does not play until you change it." and the value shows as "… (unavailable)" with "The player no longer accepts this value: choose another." Choose another value and save.

The dialog edits a connected player. While the player is offline, it reads "The player is not connected: the choices depend on the formats it declares when it connects." and the fields are read-only.

A saved change applies at once: while the player plays, LuxDSP replaces the chain of the track in progress.

Whether a DSD output reaches the device as native DSD or as DoP is decided in [DSD](#dsd), in the Device section.

## Bit-perfect

**Bit-perfect** sends the source unchanged: PCM samples at their rate, in the widest depth the player declares at that rate, and DSD at its own rate. Nothing runs on the samples, so a bit-perfect player takes no DSP profile.

Bit-perfect is checked track by track. A source the player cannot take as it is stops with "Bit-perfect: the player does not accept the source (…)" on the card of the player.

## Conversion

With bit-perfect off, **Conversion** has three entries: **Automatic**, **By source type** and **Opus**. **Opus** appears only for a player that decodes Opus.

### Automatic

The server picks the output for each source:

- A PCM source plays at its own rate when the player takes it; otherwise at the highest rate the player declares in the family of the source (see [Rate](#rate)), and failing that at its highest rate. The depth is the highest the player declares at that rate, with TPDF dither below 24 bits.
- A DSD source plays as it is when the player takes its rate and the profile of the player changes nothing. Otherwise the modulator produces DSD at the rate of the source, or at the highest DSD rate of the player when it lacks that one. A player without DSD gets PCM at its highest rate of the 44.1 kHz family.
- A player that takes DSD and no PCM gets PCM sources modulated to its highest DSD rate.

The rate conversion uses **Very high (175 dB)** with linear phase, or **Extreme (150 dB)** where the engine in use computes in single precision.

### By source type

**By source type** gives one section to **PCM sources** and one to **DSD sources**, each with its own output. **Output format** chooses **PCM** or **DSD** for that kind of source; the fields below follow the format chosen.

### Opus

**Opus** compresses every source for a player on a slow network, such as a phone on the mobile network. The audio goes out as Opus at 48 kHz, stereo: a PCM source goes to 48 kHz with the rate conversion of **Automatic**, a DSD source goes to PCM and then to 48 kHz, and the encoder adds no dither. The DSP profile of the player runs before the encoder. Opus is lossy, so a player on Opus is never bit-perfect.

**Bit rate** sets the target of the encoder, which varies its bit rate with the music: 96, 128, 160, 192, 256 or 320 kbps. Default 192 kbps. A change of bit rate applies at once, as the other changes.

The player decodes Opus to 48 kHz PCM, so it declares Opus only when its output plays 48 kHz. Of the Lux players, only [LuxDroid](../luxdroid/home.md) decodes Opus. A saved Opus conversion on a player that no longer declares Opus shows as unavailable, and the player does not play until you choose another conversion.

The [signal path](signal-path.md) shows the encoder as **Opus encoder**, with *Opus · 48 kHz · 192 kbps · VBR*; the [card of the player](players.md#the-player-card) shows the output as *Opus 48 kHz · 192 kbps*.

## PCM output

### Rate

- **Same as the source**: the rate of the track. With **Highest rate**, a source above the limit plays at the highest rate the player declares in the family of the source, up to the limit. Offered in **PCM sources** only.
- **Highest of the source family**: the highest rate the player declares in the family of the source, up to the limit. The family of 44.1 kHz is 11.025 kHz times a power of two (22.05, 44.1, 88.2, 176.4 kHz and up); the family of 48 kHz is 8 or 12 kHz times a power of two (16, 32, 48, 96, 192 kHz and up). In **DSD sources** the entry reads **Highest of the 44.1 kHz family**, the family of the DSD rates.
- **Player maximum**: the highest rate the player declares, up to the limit, whatever the family of the source.
- A fixed rate, such as 96 kHz: every source plays at that rate.

### Highest rate

**Highest rate** caps the first three entries of **Rate**: **No limit**, or "Up to" one of the rates of the player. A fixed rate takes no limit, so the field disappears with it.

### Depth

**Depth** is **Player maximum**, the highest depth the player declares at the output rate, or a fixed depth among those it declares, such as 24 bit.

### Dither

Dither adds a small amount of noise before the samples are cut to the output depth, so the rounding error becomes noise unrelated to the music. It applies to outputs below 24 bits. When every output of the section has 24 bits or more, the field is absent and the samples are rounded.

- **None**: the samples are rounded.
- **TPDF**: triangular dither with a flat spectrum.
- **Sloped TPDF**: triangular dither tilted towards the high frequencies.
- **Noise shaping …**: dither whose noise a filter shapes across the spectrum. The filters differ in how audible their noise is, in how much shaped noise they push to the high frequencies and in processing speed. Each filter exists for its design rates and applies at an output rate within 5% of one of them:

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

The Shibata A and B filters use the shaper coefficients of the SSRC package by Naoki Shibata. The list offers a filter only when every source of the section reaches an output rate the filter covers.

### Dither only where needed

**Dither only where needed** turns the chosen dither, and its noise shaping, on only where the signal needs it, such as the fades of a source dithered already. The detection can miss: a faded passage can come out with noise that rises and falls with the signal. It works with a dither other than **None**.

## DSD output

No DSD choice in the dialog means the player declares no DSD: choose a mode in [DSD](#dsd), with hardware or fixed volume.

### DSD rate

- **Same as the source**: the rate of the DSD track; when the player lacks it, the highest lower DSD rate it takes. Offered in **DSD sources** only.
- **Player maximum**: the highest DSD rate the player declares.
- A fixed DSD rate: every source plays at that rate.

A DSD source at the output rate passes unchanged when the profile of the player changes nothing. Otherwise the source is converted to PCM at 352.8 kHz, the profile runs there and the modulator produces the DSD output. A PCM source goes through 352.8 kHz the same way when the player has a profile, and straight to the DSD rate in one conversion when it has none.

### Modulator

The modulator turns the PCM signal into the 1-bit DSD stream.

- **SDM (CPU)**: the `sdm` modulator of sox_ng2. It runs on the CPU under every **Processing on** entry and takes a filter and the trellis search.
- **SDM Vulkan, MASH-2 (GPU)**: the `sdm-vulkan` modulator, on the Vulkan device: a second-order MASH with a one-bit reducer, which gives the same bits from the same audio under every Vulkan profile. It takes no options. It scales its input by −3 dB and limits it to full scale, so a loud input keeps it stable; the samples beyond full scale are counted as clipped. Its noise shaping is of lower order than that of **SDM (CPU)**: a sine at −6 dBFS comes back about 30 dB noisier in the audio band at DSD64 and about 40 dB at DSD128. It runs only when **Processing on** in [Settings](settings.md#processing-on) is a Vulkan entry and the engine has this modulator.

### Modulator filter

With **SDM (CPU)**, **Modulator filter** chooses the noise-shaping filter of the modulator:

- **Default for the rate**: the default filter of sox_ng2, **CLANS order 4**.
- **SDM order 4** to **SDM order 8**: the SDM filters of order 4 to 8.
- **CLANS order 4** to **CLANS order 8**: the CLANS filters of order 4 to 8.

Each filter has a design for DSD64, DSD128, DSD256, DSD512 and DSD1024; the modulator uses the design for the highest of these rates up to the output rate.

## Advanced options

**Advanced options** holds the rate conversion and, for **SDM (CPU)**, the trellis search.

### Sample rate conversion quality

**Sample rate conversion quality** sets the filter of the rate conversion, the `rate` effect of sox_ng2. The number in brackets is the rejection: how far below the signal the images and aliases of the conversion lie. The bandwidth is the share of the audio band the filter keeps; the precision is the sample width the filter is designed for. Each step up costs more processing time.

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

The list depends on **Processing on**: **Vulkan · fast** offers up to **Extreme (150 dB)**; **CPU** and **Vulkan · precise** up to **Float (275 dB)**; **CPU reference (double-double)** and **Vulkan · reference** up to **Double-double (578 dB)**. For DSD sources the list starts at **Low (100 dB)**.

### Filter phase

**Filter phase** sets the phase response of the rate conversion filter, which decides where its ringing falls around a transient such as a percussive attack:

- **Linear**: ringing in equal amounts before the transient (pre-echo) and after it (post-echo).
- **Intermediate**: a short, low pre-echo and a post-echo of medium length.
- **Minimum**: no pre-echo and the longest post-echo.

The frequency of the ringing is related to the lower of the two rates. **Quick (~30 dB @ Fs/4)** and **Low (100 dB)** take **Linear** only.

### Trellis search

**Trellis search** combines the noise filter of **SDM (CPU)** with a partial trellis (Viterbi) search over several candidate paths. Three numbers set it:

- **Trellis order (3–32)**, default 13: the order of the search filter.
- **Paths (4–32)**, default 8: the paths kept at each step.
- **Latency in samples (100–2048)**, default 1024: how many samples the modulator waits before deciding a bit.

A value out of range shows "the trellis parameters are out of range." and blocks the saving. The outcome of a search is hard to predict: it can raise the noise or make the modulator unstable. A modulator driven past its stable range stops the processing with an error, and the card of the player reports that the audio chain stopped.
