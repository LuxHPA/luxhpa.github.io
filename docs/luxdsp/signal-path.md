# Signal path

The signal path shows every step the track in progress goes through, from the file the music server sends to the device of the player, with live values. Open it with **Path** on the card of the player in [Players](players.md). The dialog follows the player while it stays open; with the player stopped it reads *Player stopped*.

![The signal path of a track with a profile and a conversion, one step open](../assets/screenshots/luxdsp-signal-path.png)

## Reading the path

The route stands beside the title: the container and format of the source, then the format the player receives.

Each step has a name and a one-line summary. Steps with more data open with **Details**: the parameters of the step and, for the decoding and for the processing chain, the SoX command LuxDSP runs.

## The steps

- **Source**: the file or stream the music server sends, with its container. Its buffer value is how much audio LuxDSP holds ahead, out of what it can hold.
- **Decode**: a SoX process reads the source into 64-bit floating point. **Details** shows its SoX command.
- **Sample rate**: a rate conversion, from the rate before it to the new one. **Details** shows the quality and phase chosen in [Output](output.md#advanced-options). A path can hold more than one, for example a DSD source converted to 352.8 kHz for the profile and then to the DSD rate.
- **Silence tail**: the silence added at the end of the track so the delay of the FIR filters comes out whole.
- **Headroom**: the gain in front of the profile, with *Auto* when the profile computes it (see [Headroom](profiles.md#headroom)).
- The filters of the profile, each under its own name: an equalizer band with its shape, frequency, Q, gain and channels; an FIR convolution with its impulse, length, variant, peak offset and paths; a crossfeed with its preset, cutoff and level; a gain, a delay, an equalizer curve or a biquad. A bypassed filter is absent from the path. An equalizer band at or above half the working rate is left out of the chain, since its filter exists only below that frequency.
- **Channel alignment**: the delays that line the channels up with the slowest FIR filter, present when an FIR or a crossfeed needs the channels aligned.
- **Dither**: the output depth and the dither, from [Output](output.md#dither).
- **DSD modulator**: the modulator or its filter and the DSD rate; **Details** shows the trellis search when it is on.
- **Output write**: the format SoX writes, PCM integer at the depth of the player or the DSD bitstream. A depth narrower than its container reads, for example, "24-bit in 32".
- **Server → player**: the format LuxDSP sends to the player. Its queue value is how much audio waits to leave the server.
- **Device**: the device and backend of the player. **Details** shows the access (exclusive or shared), the sample format, the hardware rate and the delay the device declares. Its buffer value is how much audio the player holds.
- **Volume**: the volume control of the player (*Software*, *Hardware* or *Fixed*) and its level in dB or in steps, such as "Step 30 of 0–100". *Muted* and *Player silence* mark a silent output. Software volume acts on the samples, so its step comes before **Device**; the others come after it.

## The processing chain

The steps that run inside SoX sit under one heading: **SoX · CPU**, or **SoX · Vulkan** with the profile in use, after **Processing on** in [Settings](settings.md#processing-on). The heading shows *Running* while the chain processes the track and *Finished* once it has processed all of it, and its speed as a multiple of real time, such as "12×". **Details** shows the FIR latency of the chain, in milliseconds and samples at its rate, and the whole SoX command.

## Clipping and underruns

**Clipping** appears when samples of the track in progress exceed full scale somewhere in the chain. The step where it happens carries its count: "Clip 0" when nothing clipped, "Clip …" with the exact count of that step, "Clip ≈ …" with the running total SoX reports while the chain runs, and "Clip —" while that total is still unknown. A step that clips points to a gain that is too high for the signal: the headroom of the profile, a filter that boosts, or a loud source. [Headroom](profiles.md#headroom) sets the margin in front of the filters.

**Underruns …** counts the times the device of the player ran out of audio since the player connected. The count stays on the **Device** step and appears at the top of the path once it is above zero. An underrun is a gap in the sound: the player received the audio too late. The buffer values of **Source**, **Server → player** and **Device** show where the audio runs short, and the processing speed of the chain shows whether the server keeps up with real time.
