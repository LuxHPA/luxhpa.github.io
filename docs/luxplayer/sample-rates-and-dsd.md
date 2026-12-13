# Sample rates and DSD

At startup LuxPlayer reads from the device the PCM rates it takes, with the deepest sample at each rate, and the DSD rates of the chosen DSD format. It declares them to LuxDSP, and the [Output](../luxdsp/output.md) dialog of the admin offers the choices that fit them. `-r` and `-D` shape what the player declares.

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
- `format` is how DSD reaches the device. DoP carries DSD inside PCM samples; the other formats are native DSD in words of 8, 16 or 32 bits.

| Output | Formats |
|---|---|
| ALSA | `dop` (default), `dop24`, `dop24_3`, `u8`, `u16le`, `u16be`, `u32le`, `u32be` |
| CoreAudio | `dop` |
| OSS | `dop` |
| WASAPI | `dop` (32-bit, default), `dop24`; both with exclusive access (`-a :1`) |
| ASIO | `dop` (default), `u8` (native DSD) |
| stdout | `dop` (default, in the 24 or 32-bit container of `-a`), `u8`, `u16le`, `u32le` (32-bit container), aligned to the high end of the container |

Examples:

```sh
# Linux: native DSD in 32-bit big-endian words, 300 ms on PCM/DSD switches
luxplayer -w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0 -g fixed -D 300:u32be

# Windows: DoP over WASAPI in exclusive access
luxplayer.exe -w 192.168.1.10 -I desk -o wasapi:3 -a :1 -g fixed -D :dop
```

### DSD and the volume

The player declares DSD to LuxDSP with `-D` and a volume mode other than software, that is with `-g hardware` or `-g fixed` (or `-V`). DSD plays at full scale: the device, or the amplifier after it, sets the level. With software volume the player offers PCM only. See [Volume](volume.md).

The choice between DoP and native DSD happens here, at the start of the player; in the admin the [DSD output](../luxdsp/output.md#dsd-output) chooses DSD rate and modulator.
