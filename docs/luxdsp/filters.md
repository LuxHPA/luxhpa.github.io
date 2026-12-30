# Filters

A profile's filters run in the order shown in the chain, after the [headroom](profiles.md#headroom), at the track's working rate. To add one, click **Add filter** in the [profile editor](profiles.md#the-chain). Every filter has a **Name**, an **Active** switch and the settings described below. If a value is out of range, the editor marks the field and you cannot save.

Equalizer, Biquad, Gain and Delay also have **Channels**. Select **L**, **R** or both to choose where the filter applies.

## Equalizer

Each equalizer band is a second-order filter. **Shape** sets its type:

- **Peak**: boosts or cuts a band around **Frequency (Hz)**. **Q** sets its width.
- **Low shelf** and **High shelf**: boost or cut everything below or above **Frequency (Hz)**. **Q** sets the slope of the transition.
- **Low pass** and **High pass**: keep the frequencies below or above **Frequency (Hz)**. **Q** sets the shape of the knee.
- **Notch**: removes a narrow band around **Frequency (Hz)**. **Q** sets its width.
- **All pass**: shifts the phase around **Frequency (Hz)** and leaves the magnitude flat.

| Field | Range |
|---|---|
| **Frequency (Hz)** | 10 to 96,000 Hz |
| **Q** | 0.05 to 100 |
| **Gain (dB)** | −24 to +24 dB, for **Peak**, **Low shelf** and **High shelf** |

A new band is a **Peak** at 1,000 Hz with a Q of 1 and a gain of 0 dB. Bands at or above half the working rate have no effect and are skipped.

Adjacent bands in the chain form one equalizer, and its graph shows each band as a point. Drag a point to change its frequency and gain. To change the Q of the selected point, use the mouse wheel or pinch (see [Response graph](response-graph.md#gestures)). **Add band** adds a band at the end of the group.

## FIR convolution

An FIR convolution applies an impulse from the [FIR library](fir-impulses.md), such as a room or headphone correction created in another program.

- **Impulse**: the impulse to use. *Impulse unavailable* means that the profile's impulse is not in this library.
- **Import into the library**: opens a form with **File**, **Name** and, for a text file, **Coefficient rate (Hz)**. Click **Import and use** to add the impulse to the library and select it for this filter. For supported files and limits, see [Import an impulse](fir-impulses.md#import-an-impulse).
- **Open the FIR library**: opens the library. Your unsaved changes are kept until you return to the editor.
- **Channel mapping**: shows how the impulse's channels apply to the audio channels.
- **Variants**: lists the impulse's sample rates, each marked *Uploaded* or *Generated*. Select one to see its response in the graph.
- **Missing rates**: generates variants for the reference rates that the impulse lacks. See [Missing rates](fir-impulses.md#missing-rates).

During playback, the filter uses the variant that matches the track's working rate. If there is none, playback stops with "The profile's impulse “…” has no variant at …".

FIR filters delay the audio. LuxDSP keeps the channels aligned and adds silence after the track so that the end is not cut off. The [signal path](signal-path.md#the-processing-chain) shows the FIR latency.

## Equalizer curve

An equalizer curve is a linear-phase FIR filter. Its response is a smooth curve through the points you set, called knots, and is flat before the first knot and after the last. It applies to all channels, and LuxDSP compensates for its delay.

**Taps** sets the length of the filter, 2,047 by default. More taps follow the curve more closely at low frequencies, and use more CPU. The higher the working rate, the more taps the same detail needs: 2,047 taps resolve about 22 Hz at 44.1 kHz, but about 172 Hz at 352.8 kHz. An even number is raised to the next odd one.

Each row of the table is a knot with **Frequency (Hz)** and **Gain (dB)**. You can also drag the knots on the graph.

**Add knot** adds a knot at twice the highest frequency, with a gain of 0 dB. To remove a knot, use the delete button on its row. The curve needs at least one knot, and each knot must have a different frequency.

| Field | Range |
|---|---|
| **Taps** | 11 to 524,287 |
| **Frequency (Hz)** | 10 to 96,000 Hz |
| **Gain (dB)** | −24 to +24 dB |

## Biquad

A biquad is a second-order filter defined by its coefficients: H(z) = (b0 + b1·z⁻¹ + b2·z⁻²) / (a0 + a1·z⁻¹ + a2·z⁻²). Enter **b0**, **b1** and **b2** in **Numerator**, and **a0**, **a1** and **a2** in **Denominator**. A new biquad does not change the signal: b0 and a0 are 1, and the others are 0.

The same coefficients are used at every working rate, so the filter's frequencies shift when the rate changes.

You cannot save a biquad if a0 is 0 or if the filter is unstable. For a stable filter, after dividing by a0, |a2| must be below 1 and |a1| must be below 1 + a2.

## Gain

**Gain (dB)** raises or lowers the level of the selected channels, from −60 to +24 dB.

## Delay

**Delay (ms)** delays the selected channels by 0 to 5,000 ms. For example, you can use it to compensate for a speaker that is closer to you than the other. The field also shows the equivalent distance in air, at 34.3 cm per millisecond.

## Crossfeed

Crossfeed mixes part of each channel into the other to narrow the wide stereo image you hear with headphones. It is based on Bauer's stereophonic-to-binaural network and keeps the bass at its original level. It requires a stereo stream.

![The Crossfeed settings in the profile editor](../assets/screenshots/luxdsp-profile-crossfeed.png)

**Preset** sets the cutoff frequency and level:

| Preset | Cutoff | Level |
|---|---|---|
| **Bauer** | 700 Hz | 4.5 dB |
| **Chu Moy** | 700 Hz | 6 dB |
| **Meier** | 650 Hz | 9.5 dB |
| **Custom** | 300 to 2,000 Hz | 1 to 15 dB |

- **Cutoff frequency (Hz)** is the cutoff of the low-pass filter applied to the crossfed signal.
- **Level (dB)** is how far the crossfed signal is below the direct signal at low frequencies. A higher value means less crossfeed.

You can edit these two fields only with **Custom**. The default preset is **Bauer**.
