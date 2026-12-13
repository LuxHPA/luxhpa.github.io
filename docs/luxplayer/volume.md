# Volume

The volume of the music server reaches the player as a neutral volume from 0 to 100. `-g` chooses who turns it into a level.

## -g software

The default. The player applies the volume to the samples, on a scale in dB from −60 dB at volume 0 to 0 dB at volume 100; the mute of the music server silences the output. The device plays at the level it holds.

With software volume the player declares PCM only: the player cannot attenuate DSD (see [Sample rates and DSD](sample-rates-and-dsd.md#dsd-and-the-volume)).

## -g hardware

The volume control of the device sets the level, and the samples reach the device unchanged.

- **ALSA** needs the control: `-V <control>[,<index>]`, one of those `-L` lists for the card of `-o`. `-V` implies `-g hardware`. The player maps the neutral volume onto the dB range of the control. The output opens only on a card that has the control, and at each open the player unmutes the other playback controls of the card and sets them to full volume, so the chosen control alone sets the level.
- **ASIO** has no volume of its own: `-V <endpoint>` names the WASAPI render endpoint of the same DAC, by name or ID, and the player uses its hardware volume. With an ASIO `-o`, `-L` lists the usable endpoints.
- **CoreAudio, WASAPI and OSS** use the volume control of the device itself.

A level the device takes on its own, for example from the volume knob or the keys of a USB DAC, goes back to LuxDSP, when the backend reports it.

```sh
# Linux: hardware volume on the ALSA control "PCM"
luxplayer -l
luxplayer -o hw:CARD=DAC,DEV=0 -L
luxplayer -w 192.168.1.10 -I livingroom -o hw:CARD=DAC,DEV=0 -V PCM

# Windows: ASIO with the volume of the WASAPI endpoint of the same DAC
luxplayer.exe -o "asio:My ASIO Driver" -L
luxplayer.exe -w 192.168.1.10 -I desk -o "asio:My ASIO Driver" -V "Speakers (My DAC)"
```

## -g fixed

Unity gain: the player keeps the samples unchanged and leaves the device level as it is, whatever volume the music server sends. The level is set after the player, on the DAC or on the amplifier.

## Fixed output level in the music server

When the music server sets a fixed output level for the player, the player plays at unity gain in every mode.

stdout takes `-g software` and `-g fixed`.
