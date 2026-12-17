# Players

The **Players** page shows every player connected to LuxDSP and follows it live: what it plays, in which format, with which DSP profile. Below the connected players come the players LuxDSP refused for their protocol version and the players it knows that are offline.

![The Players page with a player that plays, a stopped one and an offline one](../assets/screenshots/luxdsp-players.png)

## The player card

Each connected player has a card titled with the name the player declares. LuxPlayer takes its name from the `-n` option (see [Other options and behavior](../luxplayer/other-options.md)); a player without a name shows its identifier. A player that plays takes the whole width of the page; the others share it.

- The mark before the name tells whether the player is connected to the music server.
- After the name comes the state of the playback: *Stopped*, *Filling the buffer*, *Playing*, *Paused*, *Start scheduled*, *Skipping*, *Ending the track* or *Error*. The addition *waiting for a free stream* means that every processing chain of the server is busy and the track starts when one is released; their number is **Concurrent processing chains** in [Settings](settings.md#processing).
- While the player plays, the wings of the card carry the waveform of the track: the bars of what has played rise up to the cursor, the left channel above the line and the right one below.
- While the player plays, **Source** is the format of the track as it arrives from the music server, and **Output** the format LuxDSP sends to the player. A bit-perfect output carries the **Bit-perfect** mark.

The three icons at the end of the title row are the actions of the card:

- **Path** opens the [signal path](signal-path.md) of the track in progress.
- **Output** opens the [output configuration](output.md) of the player.
- **Information** opens the [player information](#player-information).

While the page has lost its connection to the server, the state reads "—" and the controls stay locked until the connection returns.

## Assign a DSP profile

Choose a profile in **DSP profile** to apply it to the player, or **No profile** to remove it. The list holds the profiles saved on the [Profiles](profiles.md) page. With bit-perfect on, the field is locked: a bit-perfect output carries the source unchanged, so it takes no profile.

The card also shows where the profile stands:

- *Applied*: the chain that plays carries the current version of the profile.
- *Applying*: the player is busy with a track and LuxDSP replaces the chain of that track with one built on the new version. The state turns to *Applied* once the new chain plays.
- *From the next track*: the player is stopped; the profile takes effect with the next track it plays.

Saving a profile in the editor creates a new version of it, so every player that uses the profile goes through the same states again.

An assignment that the output of the player cannot play fails with **Profile not assigned** and the reason, for example an FIR impulse without a variant at the rate the output works at. The reasons and what to do about them are in the table below.

## Messages on the card

A card lists what keeps the player from playing, the most important first. The first message about the output configuration has an **Open Output** action that opens the dialog where you fix it.

| Message | What to do |
|---|---|
| "The configured output does not fit the formats the player declares: the player does not play." followed by the reasons | Open **Output** and choose values the player accepts. This happens when the player restarts with other options, for example other rates or without DSD. |
| "Bit-perfect: the player does not accept the source (…)" | The player declares no format that holds the source as it is. Turn **Bit-perfect** off in [Output](output.md#bit-perfect), or start the player with the rates of the source. |
| "The source at … is below 44.1 kHz." | LuxDSP plays PCM sources from 44.1 kHz up. |
| "Bit-perfect excludes the DSP profile: remove the profile from the player or turn bit-perfect off." | Choose **No profile**, or turn **Bit-perfect** off. |
| "The impulse «…» of the profile has no variant at …: add it in the FIR library or choose another output." | Add or generate the variant in [FIR impulses](fir-impulses.md#missing-rates), or choose an output that works at a rate the impulse covers. |
| "The DSP engine lacks the «…» effect the profile uses: update the engine or bypass the filter." | Update LuxDSP, which carries the engine, or bypass that filter in the [profile editor](profiles.md#the-chain). |
| "Playback stopped because of an error in the audio chain." | Read the **Server log** in [Diagnostics](diagnostics.md#server-log). |
| "Playback stopped because of an error in the player output." | Read the **Player log** of the player in [Diagnostics](diagnostics.md#player-log). |
| "Source: disconnected" | The player has lost its connection to the music server. Check the address and **Check** it in [Settings](settings.md#source). |
| "No music server configured" | Set the music server in [Settings](settings.md#source). |
| "LMS did not take the volume of the DAC, so it cannot raise it." | With the control of the music server on, the volume set on the device goes back to LMS. Check the state of **Control** in [Settings](settings.md#control). The message clears with the next volume LMS takes. |
| "Roon did not take the volume of the DAC: the Roon Core cannot be reached." | Check that the Roon Core is running and reachable from the server. |
| "Roon did not take the volume of the DAC." | Roon refused the last volume; the message clears with the next volume Roon takes. |

## Player information

**Information** opens the data the player reports about itself and its device, updated live. **Open the log** closes the dialog and opens [Diagnostics](diagnostics.md#player-log) on the log of this player.

![The Information dialog of a player](../assets/screenshots/luxdsp-player-information.png)

- **Player**: name, identifier, version, operating system, host name, the addresses of its control and audio connections, whether it is connected to the music server and its **Uptime**.
- **Device**: the output backend and the device the player opened. **Read error** reports the error the player met while reading the capabilities of the device.
- **Device formats** and **Player accepts**: the first section is what the device takes; the second is what the player offers to LuxDSP once its start options apply. The output choices of LuxDSP come from **Player accepts**. When the device takes DSD and the player offers none, the row of **Native DSD** or **DoP** gives the cause: *Player started without -D · …* (restart the player with `-D`, see [Sample rates and DSD](../luxplayer/sample-rates-and-dsd.md)) or *Software volume* (DSD takes no software attenuation, see [Volume](../luxplayer/volume.md)).
- **Start options**: the options the player started with, among them **DSD output**, **Rates**, **Access**, **Volume** and **Follows the music server volume**. The last one reads *One way · music server control off* while LuxDSP runs without the control of the music server: the player follows the music server volume and its own changes stay on the device.
- **Buffers**: the buffer of the player, the buffer and period of the device as asked and as applied, the largest audio block, the units held in the buffer and the delay of the device.
- **Current output**: present while a track plays. It shows the format opened on the device, whether the operating system resamples it (**System resampling**), the access and the volume control in use.

## Players not connected

**Players not connected** lists the players LuxDSP has registered that are offline, each with the profile assigned to it.

To remove one, choose **Delete** at the end of its row and confirm. The player is removed with its assigned profile and its output configuration; if it connects again, it starts as a new player. A connected player cannot be deleted.

## Recently rejected players

A player that speaks a different version of the LuxHPA protocol is refused at connection. **Recently rejected players** lists these players so you know what to update. Each row shows the name of the player, or its identifier, and the line "Version … · protocol …, LuxDSP protocol …": the version of the player program, its protocol version (*none* when it sends none) and the protocol version of LuxDSP. The last item says what to update:

- **Update LuxPlayer**: a computer player speaks an older protocol, or sends no version.
- **Update LuxDroid**: an Android phone speaks an older protocol, or sends no version.
- **Update LuxDSP**: the player speaks a newer protocol than the server.

A player leaves the list when it connects with the protocol version of the server. A new refusal of the same player replaces its earlier row, and the list keeps the 32 most recent players. The list lives in the memory of the server, so a restart of LuxDSP empties it. The player receives the reason of the refusal, and the server log records it.
