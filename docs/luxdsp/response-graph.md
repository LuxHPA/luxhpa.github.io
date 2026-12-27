# Response graph

The response graph shows how a filter, a group of equalizer bands or a whole profile changes the signal at each frequency. The server calculates it with the same SoX processing it uses for playback, at the sample rate you choose.

You can find the graph in:

- the settings of each filter;
- the **Overall response** tab of the [profile editor](profiles.md#the-editor) or, [on a phone](profiles.md#on-a-phone), above the chain;
- the details of an [FIR impulse](fir-impulses.md#impulse-details).

![The Overall response tab of a profile with an equalizer and an FIR convolution](../assets/screenshots/luxdsp-overall-response.png)

## Reading the graph

- The frequency scale is logarithmic, from 20 Hz to 20 kHz, or to half the analysis rate if that is lower.
- Solid curves show the magnitude, in dB.
- Dashed curves show the phase, from −180° to +180°.

You can choose between two views:

- **L + R** shows a curve for each output channel. Use it to see filters that apply to only one channel.
- **Overall** shows the average of the output channels.

For an FIR impulse, the graph shows a curve for each path from an input channel to an output channel. Use **Paths shown** to choose which paths to display. A path with no signal is marked *No signal*.

## Analysis rate

**Analysis rate** is the sample rate used to calculate the response: 44.1, 48, 88.2, 96, 176.4, 192, 352.8, 384, 705.6 or 768 kHz. The default is 48 kHz. To see the response a player produces, choose its working rate.

The analysis rate affects:

- **Calculated headroom**, which is calculated at this rate. During playback, each player uses the headroom for its own working rate.
- **Biquads**, whose frequencies shift with the rate because the coefficients are fixed.
- **Equalizer bands**, which are skipped if they are at or above half the rate.

For an FIR convolution, the graph uses the variant selected in the filter's **Variants** and shows "Variant at …" with its rate.

If the calculation takes more than 10 seconds, it stops with "The response analysis took more than 10 seconds." The overall response is available only when every FIR convolution has an impulse.

## Zoom and pan

Use **Magnitude** to zoom the dB scale, and **Frequency** to zoom the frequency scale or pan it to lower or higher frequencies. Each scale has up to five zoom steps of 1.5×. **Reset** shows the whole graph again. On a phone, these controls are in the graph's menu.

## Gestures

### The reading cursor

- Move the mouse or pen over the graph to see the frequency and the magnitude and phase of each curve at that point.
- Click to pin the cursor. Click elsewhere to move it.
- When the graph has keyboard focus:
    - use the arrow keys to move the cursor;
    - press Home or End to go to either end of the visible range;
    - press Esc to remove the cursor.

### Points

In an equalizer or an equalizer curve, each band or knot is a point on the graph.

- Drag a point to move it.
- When a point has keyboard focus, press the left and right arrow keys to change its frequency, and the up and down arrow keys to change its gain, if its shape has one.

### Wheel

- Scroll to zoom the frequency scale around the pointer.
- Hold Shift and scroll to zoom the magnitude scale.
- Scroll over the selected equalizer band to change its Q. Scroll up to increase it.

### Touch

- Pinch over the selected equalizer band to change its Q. Pinch elsewhere to zoom the scale in the direction of your fingers.
- Drag with two fingers to pan the graph.
- Double-tap, or double-click, to reset the zoom.
