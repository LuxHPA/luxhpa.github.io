# FIR impulses

The FIR library holds the impulses that the [FIR convolution](filters.md#fir-convolution) filters of the profiles use: room corrections, headphone corrections or any other filter made in another program as a list of coefficients. The library lives on the server, and every profile refers to its impulses by identifier.

## Impulses and variants

An FIR filter is designed for one sample rate: the same coefficients at another rate give another response. An impulse of the library therefore holds one variant for each rate, up to 32 variants. At playback the convolution uses the variant at the working rate of the track; a track whose working rate has no variant stops the player with a message naming the impulse and the rate.

A variant is *Uploaded*, read from a file you imported, or *Generated*, resampled by the server from an uploaded one. Every variant of an impulse has the same channels.

Each row of the library shows the name of the impulse, its rates, its channels and its length in taps.

## Import an impulse

**Import** opens **Import an impulse**:

![The Import an impulse dialog](../assets/screenshots/luxdsp-fir-import.png)

1. In **File**, choose the files. Several WAV files at different rates become the variants of one impulse; a text file goes one at a time.
2. **Name** takes the name of the first file; change it if you like, up to 128 characters.
3. For a text file, give its rate in **Coefficient rate (Hz)**, from 8,000 to 768,000 Hz. A WAV file carries its own rate.
4. Choose **Import**. The impulse opens in its detail.

The server takes these files:

- WAV: the coefficients are the samples of the file, read by SoX, at the rate of the file. The reading stops with an error after 10 seconds.
- TXT and CSV: one line per tap, with one coefficient for each channel. Commas, semicolons and blanks separate the coefficients; everything after `#` on a line is a comment; empty lines are skipped. The file is in UTF-8, every line has the same number of columns, and the numbers use the dot as decimal separator.

The limits:

| What | Limit |
|---|---|
| File size | 1 byte to 32 MiB |
| Channels | 1, 2 or 4; a file with another count is refused with "The file must have 1, 2 or 4 channels." |
| Length | up to 262,144 taps per channel in a file |
| Coefficients | numbers with an absolute value of at most 1,000,000 |
| Rate | 8,000 to 768,000 Hz |

The channels of the file decide how the impulse applies to the stream:

- 1 channel: the same filter on every channel of the stream.
- 2 channels: the first filters the left channel, the second the right.
- 4 channels: a full stereo matrix, in the order left to left, left to right, right to left, right to right: each output channel is the sum of both inputs, each through its own filter.

A profile can use the impulse in an FIR convolution as soon as it is imported. The editor of a profile imports an impulse too, with **Import into the library** in an FIR convolution.

## The impulse detail

Choose an impulse in the library to open its detail.

![The FIR library with the detail of an impulse, its uploaded and generated variants](../assets/screenshots/luxdsp-fir-impulses.png)

- To rename the impulse, change its name and choose **Save**; Enter saves it too.
- The graph draws the magnitude and phase of each path of the impulse, for the variant chosen in **Variant**. The [Response graph](response-graph.md) page describes how to read it.
- **Imported** is when the impulse arrived, **File channels** the channels of its files, **Channel mapping** how they apply to the stream, as "input 1 → output 2" or *every channel*, and **Profiles that use it** the profiles that name it.

**Variants** lists every variant with its rate, its length, its origin, as "Uploaded (file name)" or "Generated from …", and its **Peak**: how far the main peak of the coefficients lies from the centre of the impulse, which the convolution compensates, in samples and in ms.

To add an uploaded variant at another rate, use **Add a variant from a file**; for a text file, give **Rate of a text file (Hz)** first. The file must have the channels of the impulse, and a rate without a variant yet.

## Missing rates

**Missing rates** lists the reference rates the impulse lacks: 44.1, 48, 88.2, 96, 176.4, 192, 352.8, 384, 705.6 and 768 kHz. Check the rates you need and choose **Generate … variants**, which counts the rates checked. When every rate is present, the section reads "Every reference rate covered". The same section sits in an FIR convolution of the profile editor.

The server builds each generated variant from the uploaded variant closest in rate, through a linear-phase Kaiser resampling filter designed for 310 dB of stop-band attenuation, which measures about 283 dB, with its transition from 98.2% of the Nyquist frequency of the lower of the two rates up to Nyquist, so nothing aliases. The coefficients are scaled by the ratio of the rates, so the gain of the impulse stays the same. The length scales with the rate, up to 8,388,608 taps per channel; a variant that would be longer is refused.

## Delete

- **Delete the variant at …** removes one variant. A generated variant can be generated again later; until then, a profile that uses the impulse stops at that rate. The last uploaded variant goes only with the impulse.
- **Delete the impulse** removes the impulse with all its variants. It works once no profile uses the impulse: remove it from every FIR convolution first, as **Profiles that use it** lists them.

Deletion cannot be undone. While a track plays or prepares with the impulse, or the server generates its variants, the deletion fails with "The impulse is in use by a preparation, a playback or a generation."
