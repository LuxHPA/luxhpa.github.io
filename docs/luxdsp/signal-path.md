# Signal path

The signal path shows, live, every step the current track passes through on its way from the music server to the player's device. To open it, click **Path** on the player's card in [Players](players.md). If the player is stopped, the dialog shows *Player stopped*.

![The signal path of a track with a profile and a conversion, one step open](../assets/screenshots/luxdsp-signal-path.png)

## Reading the path

Next to the title, you see the source's container and format, followed by the format sent to the player.

Each step has a name and a short summary. Open **Details**, where available, to see the step's settings. For decoding and for the processing chain, it also shows the SoX command.

## The steps

- **Source**: the file or stream from the music server, with its container. The buffer value shows how much audio LuxDSP has read ahead, out of the maximum.
- **Decode**: SoX decodes the source to 64-bit floating point.
- **Sample rate**: a sample rate conversion, with the original and new rates. **Details** shows the quality and phase set in [Output](output.md#advanced-options). There can be more than one: for example, a DSD source is converted to 352.8 kHz for the profile, then to the DSD rate.
- **Silence tail**: silence added after the track so that the delay of the FIR filters does not cut off the end.
- **Headroom**: the gain applied before the profile's filters. *Auto* means that it is calculated automatically (see [Headroom](profiles.md#headroom)).
- **The profile's filters**, each under its own name and with its settings. Bypassed filters are not shown, nor are equalizer bands at or above half the working rate, which have no effect.
- **Channel alignment**: delays that align the channels with the slowest FIR filter. This step appears when an FIR filter or a crossfeed requires it.
- **Dither**: the output bit depth and the dither set in [Output](output.md#dither).
- **DSD modulator**: the modulator or its filter, and the DSD rate. **Details** shows the trellis search settings if it is on.
- **Opus encoder**: the format and bitrate of the audio when **Conversion** is set to [Opus](output.md#opus), such as *Opus · 48 kHz · 192 kbps · VBR*. **Details** shows the encoder complexity.
- **Output write**: the format SoX produces, either integer PCM at the player's bit depth or a DSD bitstream. If the samples are stored in a wider container, you see, for example, "24-bit in 32".
- **Server → player**: the format LuxDSP sends to the player. The queue value shows how much audio is waiting to be sent.
- **Device**: the player's device and backend. The buffer value shows how much audio the player has buffered. **Details** shows the access mode (exclusive or shared), the sample format, the hardware rate and the delay reported by the device.
- **Volume**: the volume control (*Software*, *Hardware* or *Fixed*) and its level in dB or steps, such as "Step 30 of 0–100". *Muted* and *Player silence* mean that the output is silent. Software volume appears before **Device**, and the other types appear after it.

## The processing chain

The steps performed by SoX are grouped under **SoX · CPU** or **SoX · Vulkan** with its profile, depending on **Processing on** in [Settings](settings.md#processing-on). The heading shows *Running* while the track is being processed and *Finished* when processing is complete. It also shows the speed as a multiple of real time, such as "12×". **Details** shows the chain's FIR latency, in milliseconds and samples, and the full SoX command.

## Clipping and underruns

**Clipping** appears when samples in the current track exceed full scale. The step where it happens shows a count:

- "Clip 0": no clipping.
- "Clip …": the exact number of clipped samples in that step.
- "Clip ≈ …": the running total reported by SoX while the chain is running.
- "Clip —": the total is not known yet.

Clipping means that the level is too high, because of the profile's headroom, a filter that boosts the signal or a loud source. To prevent it, adjust the [headroom](profiles.md#headroom).

**Underruns …** counts how many times the device has run out of audio since the player connected. Each one is a gap in the sound, caused by audio reaching the player too late. The count appears on the **Device** step and, when it is above zero, at the top of the path.

To find the cause, compare the buffer values of **Source**, **Server → player** and **Device** to see where the audio runs short. Also check the chain's processing speed to see whether the server keeps up with real time.
