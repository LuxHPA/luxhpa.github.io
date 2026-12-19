# Sample rates and DSD

At startup LuxPlayer reads from the device the PCM rates it takes, with the deepest sample at each rate, and the DSD rates of the chosen DSD format. It declares them to LuxDSP, and the [Output](../luxdsp/output.md) dialog of the admin offers the choices that fit them. `-r` and `-D` shape what the player declares.

## Play DSD

The [Output](../luxdsp/output.md) dialog of LuxDSP offers DSD only for a player that declares DSD, and the player declares it only when it starts with both:

1. **`-D`** with the way DSD reaches the device: `-D :native` for native DSD, on ALSA and ASIO, in the word the device declares; `-D :dop` for DoP, DSD carried in PCM samples, on every output.
2. **A volume mode other than software**: `-g fixed`, where the DAC or the amplifier sets the level, or the volume control of the device, `-g hardware` or `-V` (see [Volume](volume.md)). The default, `-g software`, attenuates the samples, and DSD takes no attenuation: with it the player declares PCM only.

Without one of the two the player plays PCM, and the Output dialog has no DSD choice.

To set it up:

1. `luxplayer -l` lists the output devices: note the number of the DAC.
2. Start the player with the command of its platform, with that number after `-o`.
3. In LuxDSP, open the [player information](../luxdsp/players.md#player-information): **DSD output** among the **Start options** reads Native with its word, such as Native U32BE, or DoP, and **Player accepts** lists the DSD rates.
4. In **Output**, choose the DSD output (see [DSD output](../luxdsp/output.md#dsd-output)).

=== "Linux (ALSA)"

    ```sh
    luxplayer -w 192.168.1.10 -I livingroom -o 3 -g fixed -D :native
    ```

    A DAC that takes DSD only as DoP: `-D :dop`.

=== "Windows (ASIO)"

    ```powershell
    luxplayer.exe -w 192.168.1.10 -I desk -o 8 -g fixed -D :native
    ```

    The ASIO build is needed: the last line of `luxplayer.exe -h`, `Build features`, says `asio`.

=== "Windows (WASAPI)"

    ```powershell
    luxplayer.exe -w 192.168.1.10 -I desk -o 3 -a :1 -g fixed -D :dop
    ```

    WASAPI carries DSD as DoP only, in exclusive access: `-a :1`.

=== "macOS (CoreAudio)"

    ```sh
    luxplayer -w 192.168.1.10 -I study -o 2 -a 1 -g fixed -D :dop
    ```

    CoreAudio carries DSD as DoP only, in exclusive access (hog mode): `-a 1`.

=== "FreeBSD (OSS)"

    ```sh
    luxplayer -w 192.168.1.10 -I study -o 2 -g fixed -D :dop
    ```

    OSS carries DSD as DoP only, on a device that plays bit-perfect: `dev.pcm.N.bitperfect=1` and `dev.pcm.N.play.vchans=0`, set as in [Bit-perfect output](install.md#bit-perfect-output), FreeBSD.

With `-g fixed` the volume of the music server no longer changes the level, for PCM too: to keep it, use the volume control of the device, `-g hardware` or `-V`.

When **Player accepts** still lists PCM only:

- the player started without `-D`, or with software volume: restart it with both;
- with `-D :native`, the device declares no native DSD, and the log of the player says "-D :native: the device declares no native DSD": use `-D :dop`;
- with a word chosen by hand, such as `-D :u8`, the device does not take that word: use `-D :native`, which takes the word the device declares.

## Sample rates: -r

`-r <rates>[:<delay>]` limits the rates the player offers to LuxDSP, among those the device takes. Without `-r` the player offers every rate the device takes.

| Form | Rates offered |
|---|---|
| `-r 192000` | Every standard rate up to 192000 Hz, and 192000 itself |
| `-r 44100-96000` | Every standard rate from 44100 to 96000 Hz, and 96000 itself |
| `-r 44100,88200,176400` | Exactly the rates listed, at most 20 |

The standard rates are 8000, 11025, 12000, 16000, 22500, 24000, 32000, 44100, 48000, 88200, 96000, 176400, 192000, 352800, 384000, 705600, 768000, 1411200 and 1536000 Hz.

`:<delay>` is a pause in ms when the rate changes, for DACs that need time to lock onto a new rate: `-r 384000:500`. The pause goes half before the output opens at the new rate, counted from when the previous output closed, and half after.

With `-o -` (stdout) the device query is replaced by `-r`: stdout plays at the rates of `-r`, and at 44100 Hz without it.

## DSD: -D

`-D [delay][:format]` declares that the output device takes DSD.

- `delay` is a pause in ms when the stream switches between PCM and DSD: `-D 300`.
- `format` is how DSD reaches the device. DoP carries DSD inside PCM samples; `native` is native DSD in the word the device declares; the other formats are native DSD in a word of 8, 16 or 32 bits chosen by hand.

With `native` the player reads the native DSD words the device declares, the ones `Device formats` lists in the player information, and takes the one that reaches the highest DSD rate; between words with the same highest rate, the one with more rates, then the widest. A device that declares no native DSD gets no DSD, and the log says why.

| Output | Formats |
|---|---|
| ALSA | `dop` (default), `dop24`, `dop24_3`, `native`, `u8`, `u16le`, `u16be`, `u32le`, `u32be` |
| CoreAudio | `dop` |
| OSS | `dop` |
| WASAPI | `dop` (32-bit, default), `dop24`; both with exclusive access (`-a :1`) |
| ASIO | `dop` (default), `native` |
| stdout | `dop` (default, in the 24 or 32-bit container of `-a`), `u8`, `u16le`, `u32le` (32-bit container), aligned to the high end of the container |

Examples:

```sh
# Linux: native DSD in the word the device declares, 300 ms on PCM/DSD switches
luxplayer -w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0 -g fixed -D 300:native

# Windows: DoP over WASAPI in exclusive access, on device 3 of -l
luxplayer.exe -w 192.168.1.10 -I desk -o 3 -a :1 -g fixed -D :dop
```

### DSD and the volume

The player declares DSD to LuxDSP with `-D` and a volume mode other than software, that is with `-g hardware` or `-g fixed` (or `-V`). DSD plays at full scale: the device, or the amplifier after it, sets the level. With software volume the player offers PCM only. See [Play DSD](#play-dsd) and [Volume](volume.md).

The choice between DoP and native DSD happens here, at the start of the player; in the admin the [DSD output](../luxdsp/output.md#dsd-output) chooses DSD rate and modulator.
