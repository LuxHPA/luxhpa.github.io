# Response graph

The response graph shows how a filter, a group of equalizer bands or a whole profile changes the signal at each frequency. The server computes it from the same SoX chain it plays, at the rate you choose, so the curve is the response of the filters as they run. The graph appears in the settings of each filter, on the **Overall response** tab of the [profile editor](profiles.md#the-editor), above the chain on a [phone](profiles.md#on-a-phone) and in the detail of an [FIR impulse](fir-impulses.md#the-impulse-detail).

![The Overall response tab of a profile with an equalizer and an FIR convolution](../assets/screenshots/luxdsp-overall-response.png)

## Reading the graph

- The frequency runs on a logarithmic scale, from 20 Hz to 20 kHz, or to half the analysis rate when that is lower.
- The solid curves are the magnitude, in dB.
- The dashed curves are the phase, from −180° to +180°.

Two views share the graph:

- **L + R** draws one curve for each output channel, so a filter on one channel shows apart from the other.
- **Overall** draws the mean of the output channels. A chain that changes nothing stays at 0 dB.

The detail of an FIR impulse draws one curve for each path of the impulse, from one input channel to one output channel. **Paths shown** chooses which; a path that carries no signal reads *No signal*.

## Analysis rate

**Analysis rate** sets the rate the server computes the response at: 44.1, 48, 88.2, 96, 176.4, 192, 352.8, 384, 705.6 or 768 kHz, 48 kHz at first. Choose the working rate of a player to see the response it plays. The same rate computes the **Computed headroom** of the profile, while each player gets the headroom of its own working rate.

The rate also matters for the filters themselves: a biquad has the same coefficients at every rate, so its frequencies move with the rate, and an equalizer band at or above half the rate is left out of the chain. The graph of an FIR convolution follows the variant chosen in **Variants** of the filter, and reads "Variant at …" with its rate.

A response that takes more than 10 seconds to compute stops with "The response analysis took more than 10 seconds.". An FIR convolution without an impulse has no response: the overall graph waits for an impulse in every FIR filter.

## Zoom and pan

**Magnitude** zooms the dB scale out and in; **Frequency** zooms the frequency scale out and in and pans it to lower or higher frequencies. Each scale zooms by 1.5 times a step, up to five steps. **Reset** returns both scales to the whole graph. On a phone the same commands sit in one menu of the graph.

## Gestures

### The reading cursor

- Move the mouse or the pen over the graph to read the value of each curve at that frequency: the frequency, then the magnitude and phase of each curve.
- A click pins the cursor; another click elsewhere moves it.
- With the graph focused:
    - the arrows move the cursor;
    - Home and End jump to the ends of the visible range;
    - Esc removes the cursor.

### Points

In an equalizer and in an equalizer curve, every band and knot is a point on the graph.

- Drag a point to move it.
- With a point focused, the left and right arrows change its frequency, and the up and down arrows change its gain where the shape has one.

### Wheel

- The wheel zooms the frequency scale around the pointer.
- Shift and the wheel zoom the magnitude scale.
- Over the selected equalizer band, the wheel changes its Q: up raises it.

### Touch

- Pinching over the selected equalizer band changes its Q; elsewhere it zooms the scale along the direction of the fingers.
- Two fingers moving together pan the graph.
- A double tap, or a double click, resets the zoom.
