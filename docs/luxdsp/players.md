# Players

The **Players** page shows every player connected to LuxDSP and follows it live: what it plays, in which format, with which DSP profile. Below the connected players come the players LuxDSP refused for their protocol version and the players it knows that are offline.

![The Players page with a player that plays, a stopped one, one whose DAC is missing and an offline one](../assets/screenshots/luxdsp-players.png)

## The player card

Each connected player has a card titled with its name. A LuxPlayer receives its name when you activate it in [Output](output.md#activate-a-player); until then the card shows the host name of its computer. LuxDroid declares its own name.

- The mark before the name tells whether the player is connected to the music server.
- After the name comes the state of the playback: *Stopped*, *Filling the buffer*, *Playing*, *Paused*, *Start scheduled*, *Skipping*, *Ending the track* or *Error*. The addition *waiting for a free stream* means that every processing chain of the server is busy and the track starts when one is released; their number is **Concurrent processing chains** in [Settings](settings.md#processing).
- While the player plays, the wings of the card carry the waveform of the track: the bars of what has played rise up to the cursor, the left channel above the line and the right one below.
- While the player plays, **Source** is the format of the track as it arrives from the music server, and **Output** the format LuxDSP sends to the player. A bit-perfect output carries the **Bit-perfect** mark.

The three icons at the end of the title row are the actions of the card:

- **Path** opens the [signal path](signal-path.md) of the track in progress.
- **Output** opens the [output configuration](output.md) of the player.
- **Information** opens the [player information](#player-information).

A LuxPlayer waiting for its device shows its state on the card, with the action that opens its [Output](output.md):

- *To activate*: a new player, connected and without a device. **Activate** opens the dialog where you activate it.
- *To configure · device not found*: the saved device is missing, for example a DAC switched off. The player comes back on its own when the device returns; see [Device not found](output.md#device-not-found).
- *To configure* with the reason, for example *To configure · the volume control is missing*: the player refused the saved configuration as it started. **Open Output** opens the dialog where you change it. With *the device cannot be read*, the player comes back on its own when the device is free.

These players stay out of the music server, and **Path** and **DSP profile** stay off until the player is active.

While the page has lost its connection to the server, the state reads "—" and the controls stay locked until the connection returns.

## Assign a DSP profile

Choose a profile in **DSP profile** to apply it to the player, or **No profile** to remove it. The list holds the profiles saved on the [Profiles](profiles.md) page. With bit-perfect on, the field is locked: a bit-perfect output carries the source unchanged, so it takes no profile.

The card also shows where the profile stands:

- *Applied*: the chain that plays carries the current version of the profile.
- *Applying*: the player is busy with a track and LuxDSP replaces the chain of that track with one built on the new version. The state turns to *Applied* once the new chain plays.
- *From the next track*: the player is stopped; the profile takes effect with the next track it plays.

Saving a profile in the editor creates a new version of it, so every player that uses the profile goes through the same states again.

An assignment that the output of the player cannot play fails with **Profile not assigned** and the reason, for example an FIR impulse without a variant at the rate the output works at. The reasons and what to do about them are in [Troubleshooting](troubleshooting.md).

## Messages on the card

A card lists what keeps the player from playing, the most important first; the first message about the output configuration has **Open Output**, which opens the dialog where you fix it. What to do for each message is in [Troubleshooting](troubleshooting.md).

## Player information

**Information** opens the data the player reports about itself and its device, updated live. **Open the log** closes the dialog and opens [Diagnostics](diagnostics.md#player-log) on the log of this player.

![The Information dialog of a player](../assets/screenshots/luxdsp-player-information.png)

- **Player**: name, identifier, version, operating system, host name, the addresses of its control and audio connections, whether it is connected to the music server and its **Uptime**.
- **Device**: the output backend and the device the player opened. **Read error** reports the error the player met while reading the capabilities of the device.
- **Device formats** and **Player accepts**: the first section is what the device takes; the second is what the player offers to LuxDSP once the settings of its device apply. The output choices of LuxDSP come from **Player accepts**. When the device takes DSD and the player offers none, the row of **Native DSD** or **DoP** gives the cause, to fix in the [DSD](output.md#dsd) and [Volume](output.md#volume) fields of **Output**: DSD takes no software attenuation.
- **Start options**: the device settings the player applies, among them **DSD output**, **Rates**, **Access**, **Volume** and **Follows the music server volume**. The last one reads *One way · music server control off* while LuxDSP runs without the control of the music server: the player follows the music server volume and its own changes stay on the device.
- **Buffers**: the buffer of the player, the buffer and period of the device as asked and as applied, the largest audio block, the units held in the buffer and the delay of the device.
- **Current output**: present while a track plays. It shows the format opened on the device, whether the operating system resamples it (**System resampling**), the access and the volume control in use.

## Players not connected

**Players not connected** lists the players LuxDSP has registered that are offline, each with the profile assigned to it, or with its state while it waits for a device. **Output** on the row of a LuxPlayer shows its saved configuration read-only.

To remove one, choose **Delete** at the end of its row and confirm. The player is removed with its name, its assigned profile and its output configuration; a LuxPlayer that connects again shows as *To activate*, and LuxDroid as a new player. A connected player cannot be deleted.

## Recently rejected players

A player that speaks a different version of the Lux protocol is refused at connection. **Recently rejected players** lists these players so you know what to update. Each row shows the name of the player, or its identifier, and the line "Version … · protocol …, LuxDSP protocol …": the version of the player program, its protocol version (*none* when it sends none) and the protocol version of LuxDSP. The last item says what to update:

- **Update LuxPlayer**: a computer player speaks an older protocol, or sends no version.
- **Update LuxDroid**: an Android phone speaks an older protocol, or sends no version.
- **Update LuxDSP**: the player speaks a newer protocol than the server.

A player leaves the list when it connects with the protocol version of the server. A new refusal of the same player replaces its earlier row, and the list keeps the 32 most recent players. The list lives in the memory of the server, so a restart of LuxDSP empties it. The player receives the reason of the refusal, and the server log records it.
