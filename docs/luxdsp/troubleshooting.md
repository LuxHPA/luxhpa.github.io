# Troubleshooting

If a player cannot play, its [card](players.md#the-player-card) shows the reasons, starting with the most important.

| Message | What to do |
|---|---|
| *To activate* | This is a new LuxPlayer. Click **Activate** and choose its device in [Output](output.md#activate-a-player). |
| *To configure · device not found* | Turn on the DAC or connect it. The player detects it within 5 seconds. To play on another device, click **Open Output** and choose it. See [Device not found](output.md#device-not-found). |
| *To configure · the player does not support this output* | This build of LuxPlayer does not support the saved type of output, such as ASIO. Click **Open Output** and choose another device. |
| *To configure · the volume control is missing* | The control saved in **Volume control** is no longer available. Click **Open Output** and choose another control or another type of volume. |
| "The player cannot open this device.", under **Device** in [Output](output.md#device) | Another application has exclusive use of the device, or the device is not working. Close that application or check the device. If this is the saved device, the player opens it within 5 seconds. Otherwise, choose the device again. |
| "The configured output does not match the formats the player supports, so the player does not play." followed by the reasons | The device or its settings have changed, and it now supports different sample rates or no DSD, for example. Open **Output** and choose values the player supports. |
| "Bit-perfect: the player does not accept the source (…)" | The player does not support the format of the source. Turn off **Bit-perfect** in [Output](output.md#bit-perfect), or enable the sample rates of the source in the [Sample rates](output.md#sample-rates) of the device. |
| "Bit-perfect playback cannot use a DSP profile: remove the profile from the player or turn off bit-perfect." | Choose **No profile**, or turn off **Bit-perfect**. |
| "The profile's impulse “…” has no variant at …: add it in the FIR library or choose another output." | Add or generate the variant in [FIR impulses](fir-impulses.md#missing-rates), or choose an output with a sample rate the impulse supports. |
| "The DSP engine does not have the “…” effect used by the profile: update the engine or bypass the filter." | Update LuxDSP, which includes the engine, or bypass the filter in the [profile editor](profiles.md#the-chain). |
| "Playback stopped because of an error in the audio chain." | Check the **Server log** in [Diagnostics](diagnostics.md#server-log). |
| "Playback stopped because of an error in the player output." | Check the **Player log** in [Diagnostics](diagnostics.md#player-log). |
| "Source: disconnected" | The player has lost its connection to the music server. In [Settings](settings.md#source), make sure the address is correct and click **Check**. |
| "No music server configured" | Set your music server in [Settings](settings.md#source). |
| "LMS did not accept the DAC volume, so it cannot raise it." | LuxDSP could not update the volume in LMS after you changed it on the device. Check the state of **Control** in [Settings](settings.md#control). The message disappears the next time the volume is updated in LMS. |
| "Roon did not accept the DAC volume: the Roon Core cannot be reached." | Make sure the Roon Core is running and that the computer running LuxDSP can reach it. |

If a player does not appear in Roon with RAAT, check the address of the Roon Core, the network and the firewall: see [Connection](settings.md#connection).
