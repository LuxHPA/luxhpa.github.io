# Filters

The filters of a profile run in the order of the chain, after the [headroom](profiles.md#headroom), at the working rate of the track. Add them with **Add filter** in the [profile editor](profiles.md#the-chain). Each filter has a **Name**, an **Active** switch and the fields below; the server refuses a value outside the ranges given here, and the editor marks the field.

Equalizer, Biquad, Gain and Delay have a **Channels** choice, **L** and **R**: the filter applies to the channels checked, at least one.

## Equalizer

An equalizer band is a second-order filter. **Shape** sets its kind:

- **Peak**: boosts or cuts a band around **Frequency (Hz)**; **Q** sets its width.
- **Low shelf** and **High shelf**: boost or cut everything below or above **Frequency (Hz)**; **Q** sets the slope of the transition.
- **Low pass** and **High pass**: second-order filters that keep the frequencies below or above **Frequency (Hz)**; **Q** sets the shape of the knee.
- **Notch**: removes a narrow band around **Frequency (Hz)**, as wide as **Q** sets.
- **All pass**: leaves the magnitude flat and turns the phase around **Frequency (Hz)**.

| Field | Range |
|---|---|
| **Frequency (Hz)** | 10 to 96,000 Hz |
| **Q** | 0.05 to 100 |
| **Gain (dB)** | −24 to +24 dB, for **Peak**, **Low shelf** and **High shelf** |

A new band starts as **Peak** at 1,000 Hz, Q 1, 0 dB. A band at or above half the working rate is left out of the chain, since its filter exists only below that frequency.

Bands next to each other in the chain make up one equalizer. Its graph shows every band as a point: drag a point to change frequency and gain, and use the wheel or a pinch on the selected point to change its Q (see [Response graph](response-graph.md#gestures)). **Add band** adds a band after the last one of the group.

## FIR convolution

An FIR convolution filters the audio with an impulse of the [FIR library](fir-impulses.md), such as a room or headphone correction made in another program.

- **Impulse** chooses the impulse. *Impulse unavailable* means that the profile names an impulse this library lacks.
- **Import into the library** opens an import form inside the filter: **File**, **Name** and, for a text file, **Coefficient rate (Hz)**. **Import and use** imports the impulse into the library and chooses it for the filter. The files and limits are those of [Import an impulse](fir-impulses.md#import-an-impulse).
- **Open the FIR library** goes to the library; the editor keeps your unsaved changes and restores them when you come back.
- **Channel mapping** shows how each channel of the impulse file applies to the stream.
- **Variants** lists the rates the impulse covers, each *Uploaded* or *Generated*, and chooses the variant the graph of the filter draws.
- **Missing rates** offers to generate the reference rates the impulse lacks, as in [Missing rates](fir-impulses.md#missing-rates).

At playback the filter uses the variant at the working rate of the track. An impulse without that variant stops the player with "The impulse «…» of the profile has no variant at …". The convolution delays the audio by the latency of the impulse; LuxDSP aligns the channels and adds a silence tail so the end of the track comes out whole. The [signal path](signal-path.md#the-processing-chain) shows the FIR latency.

## Equalizer curve

An equalizer curve is a linear-phase FIR filter of 2,047 taps whose response follows a smooth curve through the knots you set, flat beyond the first and the last knot. It filters every channel, and LuxDSP compensates its delay.

Each row of the table is a knot with **Frequency (Hz)** and **Gain (dB)**. **Add knot** adds a knot at twice the highest frequency, at 0 dB; the delete action of a row removes that knot, and the curve keeps at least one. The knots sort themselves by frequency, and two knots cannot share a frequency.

| Field | Range |
|---|---|
| **Frequency (Hz)** | 10 to 96,000 Hz |
| **Gain (dB)** | −24 to +24 dB |

On the graph of the filter, drag a knot to move it.

## Biquad

A biquad is a second-order filter given by its coefficients, H(z) = (b0 + b1·z⁻¹ + b2·z⁻²) / (a0 + a1·z⁻¹ + a2·z⁻²). **Numerator** holds **b0**, **b1** and **b2**; **Denominator** holds **a0**, **a1** and **a2**. A new biquad passes the signal unchanged: b0 = a0 = 1, the others 0.

The same coefficients apply at every working rate, so the frequencies of the filter move with the rate. The server refuses a0 = 0 and an unstable filter: once divided by a0, |a2| must stay below 1 and |a1| below 1 + a2.

## Gain

**Gain (dB)** raises or lowers the level of the channels checked, from −60 to +24 dB.

## Delay

**Delay (ms)** delays the channels checked, from 0 to 5,000 ms. The field shows the distance in air the delay stands for, at 34.3 cm per millisecond, for example to line up a speaker closer to the listener.

## Crossfeed

A crossfeed mixes part of each channel into the other, after Bauer's stereophonic-to-binaural network, to narrow the wide stereo image of headphone listening. Each output channel takes its own input through a first-order high-boost shelf and the opposite input through a first-order low-pass, scaled so that the bass, which both paths carry, keeps its level. It works on stereo streams.

![The Crossfeed settings in the profile editor](../assets/screenshots/luxdsp-profile-crossfeed.png)

**Preset** sets the two values:

| Preset | Cutoff | Level |
|---|---|---|
| **Bauer** | 700 Hz | 4.5 dB |
| **Chu Moy** | 700 Hz | 6 dB |
| **Meier** | 650 Hz | 9.5 dB |
| **Custom** | 300 to 2,000 Hz | 1 to 15 dB |

- **Cutoff frequency (Hz)** is the corner of the low-pass on the crossfed signal.
- **Level (dB)** is how far the crossfed signal sits below the direct one at low frequencies.

The two fields take values with **Custom**; the other presets fix them. A new crossfeed starts from **Bauer**.
