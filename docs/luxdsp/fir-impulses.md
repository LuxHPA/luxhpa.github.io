# FIR impulses

The FIR library stores the impulses used by [FIR convolution](filters.md#fir-convolution) filters: room corrections, headphone corrections or any other filter created in another program as a list of coefficients. The library is on the server and is shared by all profiles.

## Impulses and variants

An FIR filter is designed for one sample rate and has a different response at any other rate. For this reason, an impulse contains a separate variant for each rate, up to 32.

During playback, LuxDSP uses the variant that matches the track's working rate. If there is none, playback stops with a message that shows the impulse and the rate.

A variant is either *Uploaded*, from a file you imported, or *Generated*, resampled by the server from an uploaded one. All variants of an impulse have the same channels.

The library shows each impulse's name, sample rates, channels and length in taps.

## Import an impulse

Click **Import** to open **Import an impulse**:

![The Import an impulse dialog](../assets/screenshots/luxdsp-fir-import.png)

1. In **File**, choose the files. You can choose several WAV files with different sample rates, and they become variants of one impulse. Import text files one at a time.
2. Change the **Name** if you like, up to 128 characters. By default, it is the name of the first file.
3. For a text file, enter its sample rate in **Coefficient rate (Hz)**, from 8,000 to 768,000 Hz. For WAV files, the rate is read from the file.
4. Click **Import**. The impulse's details open.

You can also import an impulse from the profile editor, with **Import into the library** in an FIR convolution.

The supported files are:

- **WAV**: the samples are the coefficients. If the file takes more than 10 seconds to read, the import fails.
- **TXT and CSV**: UTF-8 text with one line per tap and one coefficient per channel.
    - Separate the coefficients with commas, semicolons or spaces.
    - Use a period as the decimal separator.
    - Every line must have the same number of columns.
    - Empty lines and anything after `#` are ignored.

These limits apply:

| What | Limit |
|---|---|
| File size | 1 byte to 32 MiB |
| Channels | 1, 2 or 4. Other files are rejected with "The file must have 1, 2 or 4 channels." |
| Length | up to 8,388,608 taps per channel |
| Coefficients | numbers with an absolute value of at most 1,000,000 |
| Rate | 8,000 to 768,000 Hz |

The number of channels in the file determines how the impulse is applied:

- **1 channel**: the same filter is applied to every audio channel.
- **2 channels**: the first filters the left channel and the second filters the right.
- **4 channels**: a full stereo matrix, in this order: left to left, left to right, right to left, right to right. Each output channel is the sum of both inputs, each with its own filter.

## Impulse details

Click an impulse in the library to see its details.

![The FIR library with the detail of an impulse, its uploaded and generated variants](../assets/screenshots/luxdsp-fir-impulses.png)

- To rename the impulse, edit its name and click **Save** or press Enter.
- The graph shows the magnitude and phase of each path for the variant selected in **Variant**. See [Response graph](response-graph.md).
- **Imported** is the date and time of the import.
- **File channels** shows the channels in the file, and **Channel mapping** shows how they apply to the audio, such as "input 1 → output 2" or *every channel*.
- **Profiles that use it** lists the profiles that contain this impulse.

**Variants** shows each variant's sample rate, length and origin, either "Uploaded (file name)" or "Generated from …". **Peak** is the position of the main peak relative to the center of the impulse, in samples and ms. LuxDSP compensates for this offset.

To add a variant for another sample rate, click **Add a variant from a file**. For a text file, enter **Rate of a text file (Hz)** first. The file must have the same channels as the impulse, and its rate must not already have a variant.

## Missing rates

**Missing rates** lists the reference rates for which the impulse has no variant. The reference rates are 44.1, 48, 88.2, 96, 176.4, 192, 352.8, 384, 705.6 and 768 kHz. Select the rates you need and click **Generate … variants**. If the impulse has them all, the section shows "Every reference rate covered". You can also do this from an FIR convolution in the profile editor.

Each variant is generated from the uploaded variant with the closest rate, using a linear-phase filter that prevents aliasing. Its response is preserved up to 98.2% of the Nyquist frequency of the lower of the two rates, and its gain is the same. The number of taps increases or decreases with the rate. A variant that would exceed 8,388,608 taps per channel cannot be generated.

## Delete

- **Delete the variant at …** deletes one variant. You can generate a generated variant again later. Until you do, profiles that use the impulse do not play at that rate. You cannot delete the last uploaded variant unless you delete the whole impulse.
- **Delete the impulse** deletes the impulse and all its variants. First, remove it from every profile listed in **Profiles that use it**.

!!! warning
    Deletion cannot be undone.

If the impulse is being used for playback or to generate variants, it cannot be deleted and you see "The impulse is in use by a preparation, a playback or a generation." Try again later.
