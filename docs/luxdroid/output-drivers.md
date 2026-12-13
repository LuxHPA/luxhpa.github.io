# Output drivers

A driver is the way the player hands its audio to the hardware. LuxDroid has ten: nine reach the device through Android, one drives a USB DAC by itself. You choose the output and the driver in [Settings → Output](settings.md#output); **Automatic** picks them for you.

## Where the drivers appear

The **Driver** field lists the drivers of the output chosen, the most direct first. A driver appears only where it can play.

- **Android · device** carries the nine drivers of Android, those the device where Android plays media can use. They follow Android: when media moves to another device, the player moves with it.
- Each USB DAC is an output of its own, with the **LuxDroid USB driver**. A DAC that Android also uses as a media device appears in both places.

Devices that carry calls, as the earpiece and Bluetooth for calls, are never listed. To read why a driver is missing on your phone, record the [diagnostic log](settings.md#diagnostic-log): it lists every driver of each output, available or not, with the reason.

## Choosing a driver

Take the most direct driver that plays, and check it with the [play test](settings.md#play-test): its verdict tells how close to the DAC the samples got. The best verdict each driver can reach:

- **LuxDroid USB driver**: *bit-perfect guaranteed*. Lower when the volume is **Software**, when controls of the DAC that change the signal are not neutral, or when the DAC does not read back the rate it was set to.
- **AudioTrack bit-perfect (Android)**: *bit-perfect by Android*, when the track matches the rate, format and channels of the bit-perfect mixer of Android.
- **Built-in DAC**, **Direct: track offload**, **Direct: HW A/V sync**: *direct to HAL*. The audio hardware layer of the phone, or a DSP behind it, may still change the samples; the track goes through the mixer when the audio policy gives it no direct output.
- **Direct: OpenSL ES track offload**: *direct to HAL* only up to Android 8.1, where the audio routes of the phone can be read; later nothing proves the path.
- **AAudio exclusive (MMAP)**: *direct to HAL* from Android 14, which reports the hardware rate, when the hardware runs at the rate of the source and the media volume of Android is at its maximum, which only the volume keys reach. Otherwise AAudio converts the rate or scales the samples.
- **AAudio shared**, **AudioTrack**, **OpenSL ES**: *mixed/resampled possible*. The mixer of Android mixes in the other sounds of the phone and converts to its own rate.

The mixer drivers play wherever Android plays, Bluetooth included; use them when no more direct driver plays on the device.

## The drivers of Android

They appear in this order under **Android · device**.

### Built-in DAC: native AudioTrack (private API)

Plays the built-in DAC of the phone through a private interface of Android, with the output flags, the format and the buffer of [Settings → Built-in DAC](settings.md#built-in-dac). It appears on the wired headset, headphone and line outputs, on 64-bit ARM phones whose Android has that interface; the output is then named **Phone, built-in Hi-Fi DAC**. It plays one PCM format, the one of **Audio format**, at the rates of the model.

### AudioTrack bit-perfect (Android)

Plays with the bit-perfect mixer attributes that Android offers for USB devices. It appears from Android 14 on, on USB devices that report bit-perfect mixer attributes. It plays 16-bit, 24-bit, 32-bit and 32-bit float PCM, taking the format of the mixer it finds.

### Direct: track offload

Asks Android for a direct output to the built-in DAC, bypassing the mixer, with a plain media track that the audio policy of the phone promotes to a direct output when it declares one in the exact format of the track. It appears on the wired headset, headphone and line outputs. It plays 16-bit PCM, 24-bit PCM from Android 12, and 32-bit float PCM.

### Direct: HW A/V sync

Asks Android for a direct output with hardware audio/video sync, which Android opens without falling back to the mixer. It appears on the wired headset, headphone and line outputs, unless the readable audio policy of the phone declares no such output. It plays 16-bit PCM, 24-bit PCM from Android 12, and 32-bit float PCM.

### Direct: OpenSL ES track offload

The track offload through OpenSL ES, which also submits 24-bit PCM before Android 12. It appears on the wired headset, headphone and line outputs where OpenSL ES is available. It plays 16-bit and 24-bit PCM.

### AAudio exclusive (MMAP)

An AAudio stream in exclusive mode, which takes the output for itself when Android grants it. It appears from Android 8.0 on; on Android 8.0 only when a test stream works. It plays 16-bit and 32-bit float PCM, and 24-bit and 32-bit PCM from Android 12.

### AAudio shared

An AAudio stream in shared mode, mixed with the other apps by Android. It appears where **AAudio exclusive (MMAP)** does, and plays the same formats.

### AudioTrack

The standard media track of Android, through its mixer. It appears on every output of Android and plays the same formats as AAudio.

### OpenSL ES

A standard OpenSL ES player, through the mixer of Android. It appears where OpenSL ES is available and plays 16-bit, 24-bit, 32-bit and 32-bit float PCM.

Each driver plays the formats among these that the device reports, at the rates the device reports; Android can still refuse a format when the stream opens. The [play test](settings.md#play-test) shows what Android granted and how close to the DAC the samples got.

## LuxDroid USB driver

The LuxDroid USB driver drives a USB Audio Class DAC directly, without the audio of Android: Android leaves the DAC to LuxDroid while it plays. It appears for every connected USB DAC, and plays the PCM formats and rates the DAC declares, with its hardware volume where it has one. Its streaming options are in [Settings → USB](settings.md#usb).

The driver needs the USB access to the DAC: until Android grants it, the driver shows **(access needed)** and the player waits. Tap **Request access**, in **Output** or on the **Phone player** row, and accept. When the app comes on the screen with a DAC that waits for its access, it asks for the access once by itself.

## DSD

| Driver | DSD |
|---|---|
| LuxDroid USB driver | The DSD the DAC declares: DoP, native DSD, or both. With both, **DSD (LuxDroid USB driver only)** chooses. |
| Built-in DAC: native AudioTrack (private API) | Native DSD on the HiBy, Cayin and EvoAria players that take it, with **Native DSD (HiBy, Cayin)** on, at full scale under the media volume of Android. DoP, in the **24-bit packed** or **32-bit** format of the track and within its rates: on the FiiO M players up to DSD128 (every rate on the M11), PCM only on those of the qti brand; on the Astell&Kern players; on the LG V30, V35, V40, V50, V50S, G7, G8, G8S and G8X up to Android 9. PCM only on the other phones, and on those LG phones from Android 10: LuxDSP converts DSD to PCM. |
| The other eight | PCM only. |

The player declares to LuxDSP the formats of its driver; the conversions LuxDSP offers for them are in [Output](../luxdsp/output.md) of the LuxDSP guide.
