# Players

The **Players** page shows the players connected to LuxDSP, what they are playing, the audio format and their DSP profile. Below them, it lists players that were rejected because of their protocol version and known players that are offline.

![The Players page with a player that is playing, a stopped one, one whose DAC is missing and an offline one](../assets/screenshots/luxdsp-players.png)

## The player card

Each connected player has a card with its name. You name a LuxPlayer when you activate it in [Output](output.md#activate-a-player). Until then, the card shows its computer's host name. LuxDroid provides its own name.

- The mark before the name shows whether the player is connected to the music server.
- The playback state follows the name: *Stopped*, *Filling the buffer*, *Playing*, *Paused*, *Start scheduled*, *Skipping*, *Ending the track* or *Error*.
- *waiting for a free stream* means that all of the server's processing chains are in use. The track starts when one becomes free. To change how many can run, use **Concurrent processing chains** in [Settings](settings.md#processing).
- During playback, a waveform shows the part of the track played so far, with the left channel above the line and the right channel below.
- **Source** is the format received from the music server. **Output** is the format LuxDSP sends to the player. A bit-perfect output is marked **Bit-perfect**.

The three icons at the end of the title row are:

- **Path** opens the [signal path](signal-path.md) for the current track.
- **Output** opens the player's [output settings](output.md).
- **Information** opens the [player information](#player-information).

If a LuxPlayer needs attention before it can play, its card shows one of these states:

- *To activate*: the player is new and has no device. Click **Activate** to set it up.
- *To configure · device not found*: the saved device is missing, for example because the DAC is off. The player returns automatically when the device is available again. See [Device not found](output.md#device-not-found).
- *To configure* with another reason, such as *To configure · the volume control is missing*: the player rejected its saved settings when it started. Click **Open Output** to change them. If the reason is *the device cannot be read*, the player returns automatically when the device is free.

Until the player is active, it does not appear in the music server, and **Path** and **DSP profile** are unavailable.

If the page loses its connection to the server, the state shows "—" and the controls are locked until it reconnects.

## Assign a DSP profile

In **DSP profile**, choose one of the profiles saved on the [Profiles](profiles.md) page, or **No profile** to remove the current one. The field is locked when the output is bit-perfect.

The card shows the status of the profile:

- *Applied*: the current version of the profile is in use.
- *Applying*: LuxDSP is applying the profile to the current track.
- *From the next track*: the player is stopped. The profile applies when the next track plays.

When you save changes to a profile, they apply to every player that uses it, and the status updates in the same way.

If the profile does not work with the player's output, **Profile not assigned** appears with the reason. For example, an FIR impulse may have no variant for the output's working rate. See [Troubleshooting](troubleshooting.md).

## Messages on the card

If something prevents the player from playing, the card shows a message, with the most important one first. If the problem is in the output settings, click **Open Output** to fix it. [Troubleshooting](troubleshooting.md) explains each message.

## Player information

**Information** shows live details about the player and its device. Click **Open the log** to see the player's log in [Diagnostics](diagnostics.md#player-log).

![The Information dialog of a player](../assets/screenshots/luxdsp-player-information.png)

- **Player**: the name, identifier, version, operating system, host name, control and audio addresses, music server connection and **Uptime**.
- **Device**: the output backend and the device in use. **Read error** shows any error that occurred while reading the device's capabilities.
- **Device formats** and **Player accepts**: the formats the device supports, and the formats available to LuxDSP with the current device settings. The options in **Output** come from **Player accepts**. If the device supports DSD but the player does not offer it, the **Native DSD** or **DoP** row shows why. To fix it, change [DSD](output.md#dsd) or [Volume](output.md#volume) in **Output**. DSD does not work with software volume.
- **Start options**: the device settings in use, including **DSD output**, **Rates**, **Access**, **Volume** and **Follows the music server volume**. If that last setting shows *One way · music server control off*, LuxDSP is not set up to control the music server. The player follows the server's volume, but volume changes made on the device are not sent back.
- **Buffers**: the player buffer, the requested and actual device buffer and period, the largest audio block, the units in the buffer and the device delay.
- **Current output**: during playback, the format opened on the device, whether the operating system resamples it (**System resampling**), the access mode and the volume control in use.

## Players not connected

**Players not connected** lists the known players that are offline, with their assigned profile or, if they are waiting for a device, their state. For a LuxPlayer, click **Output** to view its saved settings.

To delete a player, click **Delete** at the end of its row and confirm. This deletes its name, assigned profile and output settings. If it connects again, a LuxPlayer appears as *To activate* and LuxDroid as a new player. You cannot delete a connected player.

## Recently rejected players

LuxDSP rejects players that use a different version of the Lux protocol. **Recently rejected players** shows what you need to update. Each row has the player's name or identifier, followed by "Version … · protocol …, LuxDSP protocol …": the player's program version, its protocol version (*none* if it did not send one) and the LuxDSP protocol version. The last item is one of these:

- **Update LuxPlayer**: a player on a computer uses an older protocol or did not send a version.
- **Update LuxDroid**: an Android phone uses an older protocol or did not send a version.
- **Update LuxDSP**: the player uses a newer protocol than the server.

A player disappears from the list when it connects with the right version. The list shows the 32 most recent players and is cleared when LuxDSP restarts. The server log also records each rejection.
