# Troubleshooting

A [player card](players.md#the-player-card) lists what keeps the player from playing, the most important first.

| Message | What to do |
|---|---|
| *To activate* | A new LuxPlayer waits for its device: **Activate** opens [Output](output.md#activate-a-player), where you choose it. |
| *To configure · device not found* | Switch the DAC on or connect it: the player finds it again within 5 seconds and comes back on its own. To play on another device, choose it in **Open Output**; see [Device not found](output.md#device-not-found). |
| *To configure · the player does not have this output* | The LuxPlayer program lacks the backend of the saved device, for example a build without ASIO. Choose another device in **Open Output**. |
| *To configure · the volume control is missing* | The control saved in **Volume control** is gone. Choose another control, or another volume, in **Open Output**. |
| "The player cannot open this device.", under **Device** in [Output](output.md#device) | Another application holds the device alone, or the device does not work. Close that application, or check the device. The saved device comes back on its own within 5 seconds; choose any other device again. |
| "The configured output does not fit the formats the player declares: the player does not play." followed by the reasons | Open **Output** and choose values the player accepts. This happens when the device or its settings change, for example other rates or no DSD. |
| "Bit-perfect: the player does not accept the source (…)" | The player declares no format that holds the source as it is. Turn **Bit-perfect** off in [Output](output.md#bit-perfect), or offer the rates of the source in the [Sample rates](output.md#sample-rates) of the device. |
| "Bit-perfect excludes the DSP profile: remove the profile from the player or turn bit-perfect off." | Choose **No profile**, or turn **Bit-perfect** off. |
| "The impulse «…» of the profile has no variant at …: add it in the FIR library or choose another output." | Add or generate the variant in [FIR impulses](fir-impulses.md#missing-rates), or choose an output that works at a rate the impulse covers. |
| "The DSP engine lacks the «…» effect the profile uses: update the engine or bypass the filter." | Update LuxDSP, which carries the engine, or bypass that filter in the [profile editor](profiles.md#the-chain). |
| "Playback stopped because of an error in the audio chain." | Read the **Server log** in [Diagnostics](diagnostics.md#server-log). |
| "Playback stopped because of an error in the player output." | Read the **Player log** of the player in [Diagnostics](diagnostics.md#player-log). |
| "Source: disconnected" | The player has lost its connection to the music server. Check the address and **Check** it in [Settings](settings.md#source). |
| "No music server configured" | Set the music server in [Settings](settings.md#source). |
| "LMS did not take the volume of the DAC, so it cannot raise it." | With the control of the music server on, the volume set on the device goes back to LMS. Check the state of **Control** in [Settings](settings.md#control). The message clears with the next volume LMS takes. |
| "Roon did not take the volume of the DAC: the Roon Core cannot be reached." | Check that the Roon Core is running and reachable from the server. |
