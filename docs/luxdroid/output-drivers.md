# Output drivers

A driver determines how the player sends audio to the hardware. LuxDroid has ten drivers: nine play through Android, and one controls a USB DAC directly. Choose the output and driver in [Settings → Output](settings.md#output), or choose **Automatic** to let LuxDroid select them.

## Where the drivers appear

The **Driver** field lists the drivers available for the selected output, starting with the most direct.

- **Android · device** offers the Android drivers supported by the device on which Android is currently playing media. If Android switches to another device, the player switches too.
- Each USB DAC is listed as a separate output that uses the **LuxDroid USB driver**. If Android also uses the DAC as a media device, the DAC appears in both places.

Devices used for calls, such as the earpiece and Bluetooth call audio, are not listed. To find out why a driver is missing on your phone, export the [dump](settings.md#dump). It lists every driver for each output and the reason any of them is unavailable.

## Choosing a driver

Choose the most direct driver that works, then check it with the [play test](settings.md#play-test). The verdict shows how directly the audio reaches the DAC. These are the best verdicts each driver can achieve:

- **LuxDroid USB driver**: *bit-perfect guaranteed*. The verdict is lower if the volume control is **Software**, if DAC controls that alter the signal are not neutral, or if the DAC does not confirm the sample rate it was set to.
- **AudioTrack bit-perfect (Android)**: *bit-perfect by Android*, if the track matches the rate, format and channels of the Android bit-perfect mixer.
- **Built-in DAC**, **Direct: track offload**, **Direct: HW A/V sync**: *direct to HAL*. The phone's audio hardware layer, or a DSP behind it, may still alter the samples. If the phone's audio policy provides no direct output for the track, the track goes through the mixer.
- **Direct: OpenSL ES track offload**: *direct to HAL*, only up to Android 8.1. Later versions do not let apps read the phone's audio routes, so the play test cannot verify the path.
- **AAudio exclusive (MMAP)**: *direct to HAL*, on Android 14 and later. The hardware must run at the sample rate of the source, and the Android media volume must be at maximum, which you can only reach with the volume keys. Otherwise, AAudio converts the sample rate or scales the samples.
- **AAudio shared**, **AudioTrack**, **OpenSL ES**: *mixed/resampled possible*. The Android mixer adds other sounds from the phone and converts the audio to its own sample rate.

The last three drivers work wherever Android plays audio, including Bluetooth. Use them when no more direct driver works on the device.

## Android drivers

These drivers appear under **Android · device**, in this order. Each one plays the formats listed here that the device also supports, at the sample rates the device reports. Android can still refuse a format when playback starts. Run the [play test](settings.md#play-test) to see what Android granted.

### Built-in DAC: native AudioTrack (private API)

Plays on the phone's built-in DAC through a private Android interface, using the flags, format and buffer set in [Settings → Built-in DAC](settings.md#built-in-dac).

- **Available on**: wired headset, headphone and line outputs, on 64-bit ARM phones whose version of Android has this interface. The output is then named **Phone, built-in Hi-Fi DAC**.
- **Formats**: one PCM format, set in **Audio format**, at the sample rates the model supports.

### AudioTrack bit-perfect (Android)

Uses the bit-perfect mixer settings that Android provides for USB devices.

- **Available on**: USB devices that report bit-perfect mixer settings, on Android 14 and later.
- **Formats**: 16-bit, 24-bit, 32-bit and 32-bit float PCM, depending on the mixer format.

### Direct: track offload

Requests a direct output to the built-in DAC that bypasses the mixer. The phone's audio policy must provide a direct output in the exact format of the track.

- **Available on**: wired headset, headphone and line outputs.
- **Formats**: 16-bit and 32-bit float PCM, and 24-bit PCM on Android 12 and later.

### Direct: HW A/V sync

Requests a direct output with hardware audio/video sync. Android opens this output without falling back to the mixer.

- **Available on**: wired headset, headphone and line outputs, unless the phone's audio policy can be read and declares no such output.
- **Formats**: 16-bit and 32-bit float PCM, and 24-bit PCM on Android 12 and later.

### Direct: OpenSL ES track offload

Requests track offload through OpenSL ES, which also supports 24-bit PCM on versions earlier than Android 12.

- **Available on**: wired headset, headphone and line outputs, if the phone supports OpenSL ES.
- **Formats**: 16-bit and 24-bit PCM.

### AAudio exclusive (MMAP)

Uses AAudio in exclusive mode, which gives LuxDroid sole use of the output if Android allows it.

- **Available on**: Android 8.0 and later. On Android 8.0, it appears only if a test stream works.
- **Formats**: 16-bit and 32-bit float PCM, and 24-bit and 32-bit PCM on Android 12 and later.

### AAudio shared

Uses AAudio in shared mode, in which Android mixes the audio with other apps.

- **Available on**: the same devices as **AAudio exclusive (MMAP)**.
- **Formats**: the same as **AAudio exclusive (MMAP)**.

### AudioTrack

Uses the standard Android media track, through the mixer.

- **Available on**: every Android output.
- **Formats**: the same as AAudio.

### OpenSL ES

Uses a standard OpenSL ES player, through the Android mixer.

- **Available on**: phones that support OpenSL ES.
- **Formats**: 16-bit, 24-bit, 32-bit and 32-bit float PCM.

## LuxDroid USB driver

The LuxDroid USB driver controls a USB Audio Class DAC directly and bypasses the Android audio system. Other apps cannot use the DAC while LuxDroid is playing on it. The driver is available for every connected USB DAC and supports the PCM formats and sample rates the DAC declares, as well as its hardware volume. To change how it streams audio, go to [Settings → USB](settings.md#usb).

The driver needs permission to access the DAC. Until you grant it, the driver shows **(access needed)** and the player waits. Tap **Request access**, on the **Output** page or in the **Phone player** row, and accept the request. LuxDroid also asks once automatically when you open the app and a connected DAC needs access.

## DSD

| Driver | DSD support |
|---|---|
| LuxDroid USB driver | DoP, native DSD or both, as declared by the DAC. If the DAC supports both, choose one in **DSD (LuxDroid USB driver only)**. |
| Built-in DAC: native AudioTrack (private API) | Depends on the model:<br>**Native DSD**, if the built-in DAC supports it and **Native DSD (built-in DAC)** is on. It plays at full scale, and the Android media volume sets the level.<br>**DoP**, on models that LuxDroid knows support it; on some phones, only up to Android 9. It requires the **24-bit packed** or **32-bit** audio format, and the sample rates and the maximum DSD rate depend on the model.<br>**PCM only** on all other models. LuxDSP converts DSD to PCM. |
| The other eight | PCM only. |

The player tells LuxDSP which formats its driver supports. For the conversions available in LuxDSP, see [Output](../luxdsp/output.md) in the LuxDSP guide.
