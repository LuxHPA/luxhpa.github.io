# Devices and outputs

LuxPlayer plays on the audio system of its platform: ALSA on Linux, CoreAudio on macOS, OSS on FreeBSD, WASAPI on Windows, and ASIO on Windows with the ASIO build. Each platform also has the stdout output, which writes the samples to the standard output. `luxplayer -h` prints the options of the platform it runs on; the last line, `Build features`, says `asio` when the build has ASIO.

## List the devices

```sh
luxplayer -l
```

`-l` prints the output devices, numbered, with name, backend in brackets, the full ID when it differs from the name, and the description the system gives. The number, the name and the ID all select a device with `-o`. `-l` runs alone.

## Choose the device

`-o <device>` selects the output device:

- `default` is the default device of the system, and the value LuxPlayer uses without `-o`. On Windows it is the default WASAPI endpoint.
- `-` is stdout.
- Any other value is a number or a name shown by `-l`, or the full device ID. A number refers to the list of `-l`; a name selects the device with that name, and a name that several devices share asks for the number or the ID.

The device may carry its backend as a prefix, as `-l` shows it: `alsa:`, `coreaudio:`, `oss:`, `wasapi:` or `asio:`, for example `-o asio:8` or `-o alsa:22`. The prefix is optional on every platform: a number or an ID takes the backend of its device, and a name the backend of the devices that have it. On Windows the same DAC often appears on WASAPI and on ASIO with the same name: that name asks for the number or the prefix. A prefix that is not the backend of the numbered device ends with a message that gives the right one.

On Linux a name that is not a number goes to ALSA as it is, so `-o` takes every ALSA PCM name, for example `hw:CARD=DAC,DEV=0`.

## Output parameters

`-a` sets the parameters of the output that `-o` selects, as fields separated by `:`. An empty field keeps its default, so `-a ::32` sets only the third field. Each output takes at most its own number of fields.

=== "Linux (ALSA)"

    `-a <b>:<p>:<f>:<m>:<r>:<e>`

    | Field | Meaning | Default |
    |---|---|---|
    | `b` | Buffer: below 500 a time in ms, from 500 a size in frames | 40 ms |
    | `p` | Period: below 50 a period count, from 50 a size in frames | 4 periods |
    | `f` | Sample format: `16`, `24` (24 bits in 32), `24_3` (packed in 3 bytes), `32` | tries 32, 24, 24_3, 16 |
    | `m` | `1` memory-mapped access, `0` read/write | tries mmap, then read/write |
    | `r` | Flags, added together: `1` opens the device twice before playing, `2` opens PCM at 44.1 kHz before native DSD | none |
    | `e` | `1` exclusive access | `0` |

    Buffer and period are greater than zero. Exclusive access works on a PCM that opens the hardware directly, such as `hw:` devices.

    `-L` lists the volume controls of the card of the `-o` device, for `-V` (see [Volume](volume.md)). `-L` runs alone or with `-o`.

=== "macOS (CoreAudio)"

    `-a <e>`

    | Field | Meaning | Default |
    |---|---|---|
    | `e` | `1` exclusive access (hog mode): the player holds the device alone | `0` |

=== "FreeBSD (OSS)"

    `-a <b>:<f>:<e>`

    | Field | Meaning | Default |
    |---|---|---|
    | `b` | Buffer in ms, as four fragments, from 1 to 1000 | 40 |
    | `f` | Sample format: `16`, `24_3` (packed in 3 bytes), `32` | tries 32, 24_3, 16 |
    | `e` | `1` exclusive access | `0` |

    Exclusive access requires the sysctl settings `dev.pcm.N.bitperfect=1` and `dev.pcm.N.play.vchans=0` for the card `N`.

=== "Windows (WASAPI)"

    `-a <l>:<e>:<f>`

    | Field | Meaning | Default |
    |---|---|---|
    | `l` | Latency in ms on top of one device period | one more device period |
    | `e` | `1` exclusive access | `0` (shared, through the Windows mixer) |
    | `f` | Sample format: `16`, `24` (packed), `32` | tries 32, 24, 16 |

=== "Windows (ASIO)"

    `-a <l>`

    | Field | Meaning | Default |
    |---|---|---|
    | `l` | Latency in ms | the largest buffer of the driver |

    With an ASIO `-o`, `-L` lists the WASAPI endpoints usable with `-V`, the hardware volume of the same DAC (see [Volume](volume.md)).

=== "stdout"

    `-a <f>`

    | Field | Meaning | Default |
    |---|---|---|
    | `f` | Sample format: `16`, `24` (packed), `32` | `32` |

    The samples are interleaved little-endian. stdout plays at the rates of `-r`, 44100 Hz without it (see [Sample rates and DSD](sample-rates-and-dsd.md)).

## Examples

```sh
# Linux: card "DAC", exclusive access, 24-bit samples in 32
luxplayer -w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0 -a ::24:::1

# macOS: device 2 of -l, hog mode
luxplayer -w 192.168.1.10 -I studio -o 2 -a 1

# FreeBSD: device 1 of -l, 80 ms buffer, exclusive access
luxplayer -w 192.168.1.10 -I office -o 1 -a 80::1

# Windows: WASAPI exclusive access on device 3 of -l
luxplayer.exe -w 192.168.1.10 -I desk -o wasapi:3 -a :1

# Windows: ASIO driver by name
luxplayer.exe -w 192.168.1.10 -I desk -o "asio:My ASIO Driver"
```

`-w` and `-I` connect the player to LuxDSP: see [Install and first run](../install/luxplayer/install.md).
