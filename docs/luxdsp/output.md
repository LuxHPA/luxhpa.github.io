# Output

The **Output** dialog decides what LuxDSP sends to one player: the source as it is, or a conversion to a PCM, DSD or Opus format the player accepts. Open it with **Output** on the card of the player in [Players](players.md).

![The Output dialog in By source type mode, with the advanced options open](../assets/screenshots/luxdsp-output.png)

## How the dialog works

The choices come from the formats the player declares when it connects: its rates, depths and DSD rates, after its start options apply (see [Player information](players.md#player-information)). Every change goes to the server, which checks it against those formats for every source rate it plays (PCM from 44.1 to 768 kHz, DSD from DSD64 to DSD1024) and answers with the choices that remain valid. A list holds only the entries the player can take for every source of that kind.

What blocks the saving appears under "To fix before saving:", with one line per problem and the field it concerns. **Save** stays off until the list is empty.

When the player restarts with other options, a saved value can fall outside what it now accepts. The dialog then opens with "The saved configuration no longer fits the formats the player declares: the player does not play until you change it." and the value shows as "… (unavailable)" with "The player no longer accepts this value: choose another." Choose another value and save.

The dialog edits a connected player. While the player is offline, it reads "The player is not connected: the choices depend on the formats it declares when it connects." and the fields are read-only.

A saved change applies at once: while the player plays, LuxDSP replaces the chain of the track in progress.

Whether a DSD output reaches the device as native DSD or as DoP is decided when LuxPlayer starts, by its `-D` option. See [Sample rates and DSD](../luxplayer/sample-rates-and-dsd.md).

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

No DSD choice in the dialog means the player declares no DSD: start it with `-D` and `-g fixed`, or with the volume control of the device. See [Play DSD](../luxplayer/sample-rates-and-dsd.md#play-dsd).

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
