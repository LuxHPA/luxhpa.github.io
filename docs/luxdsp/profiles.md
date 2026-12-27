# Profiles

A DSP profile is a chain of filters, with a headroom setting before them. You create profiles on the **Profiles** page and assign them in [Players](players.md#assign-a-dsp-profile). A profile runs at the working rate set by each player's [output](output.md).

![The list of profiles, one of them assigned to a player](../assets/screenshots/luxdsp-profiles.png)

## The list

Each row shows the profile's name, number of filters, assigned players and the time it was last saved. Click a row to open the profile in the editor. The menu on each row contains:

- **Duplicate**: opens a copy named "Copy of …" in the editor. Save it to keep it.
- **Export**: saves the profile as a JSON file.
- **Delete**: permanently deletes the profile after you confirm. If it is in use, the dialog lists the players that will be left without a profile.

To create a profile, click **New profile**, enter a name and click **Create**. The profile is stored when you click **Save** in the editor.

## Import and export

An exported file contains the profile's name, headroom and filters, in the `luxhpa-dsp-profile` JSON format, schema version 1. It does not include FIR impulse files, only references to impulses in the server's [FIR library](fir-impulses.md).

To import a profile:

1. Click **Import** and choose a `.json` file of up to 5 MiB.
2. Check the name, headroom and number of filters in **Import a profile**. If the profile has a problem, such as a value out of range, the dialog shows "The profile needs fixing before it can be saved:" with the reason.
3. Click **Open in the editor**, fix any problem and save the profile.

If an FIR convolution shows *Impulse unavailable*, its impulse is not in this server's library. Choose another one.

| Message | Cause |
|---|---|
| "…: the file must contain data and be at most 5 MiB." | The file is empty or larger than 5 MiB. |
| "The file is not a LuxDSP profile." | The file's `format` field specifies a different format. |
| "…: the file is not a LuxDSP profile." | The server could not read a profile from the file, for example because it is not valid JSON. |
| "Profile version … is not supported." | The file's schema version is not 1. |
| "The profile exceeds 2 MiB, the limit of a saved profile." | The profile is larger than 2 MiB, measured without indentation. You cannot import or save it. |

## The editor

To rename the profile, edit the title. Names can have up to 128 characters. The editor has two tabs:

- **Chain**: the headroom and the filters, with the settings of the selected item.
- **Overall response**: the frequency response of the whole profile. See [Response graph](response-graph.md).

![The profile editor on the Chain tab, with an equalizer band selected](../assets/screenshots/luxdsp-profile-editor.png)

### The chain

The chain starts with **Headroom**, followed by the filters in the order they run. To add one to the end of the chain, click **Add filter** and choose Equalizer, FIR convolution, Equalizer curve, Biquad, Gain, Delay or Crossfeed. [Filters](filters.md) describes each type. A profile can contain up to 64 filters, and each equalizer band counts as one.

For each filter:

- Use the switch on its row, or **Active** in its settings, to bypass it or turn it back on.
- Use its menu to choose **Move up**, **Move down** or **Remove the filter**.
- Click it to see its settings and response. You can give it a **Name** of up to 128 characters.

Adjacent equalizer bands form one equalizer and share a response graph. **Add band** adds a band after them.

### Headroom

Headroom is a gain applied before the filters. Lowering it prevents clipping when a filter boosts some frequencies.

- If **Automatic headroom** is on, LuxDSP calculates the peak gain of the whole chain at the track's working rate. If the peak is above 0 dB, LuxDSP lowers the level by that amount, rounded down to 0.01 dB. The editor shows the **Computed headroom** for the selected **Analysis rate**.
- If **Automatic headroom** is off, set **Gain before the filters (dB)** yourself, from −60 to +24 dB.

The **Headroom** row shows the gain you set, or *Automatic* with the calculated value.

### Save and leave

Click **Save**, at the end of the title row. If the name is missing, you see "Enter a name for the profile." If a filter has a value out of range, you see "«…» has values the server does not accept." and that filter opens.

When the profile is saved, the message "Profile saved and applied" appears and every player that uses it gets the new version, as described in [Players](players.md#assign-a-dsp-profile). If you made more changes while it was saving, the message is "Profile saved, newer changes still unsaved". Save again to keep them.

If the profile was changed elsewhere after you opened it, for example in another browser, it cannot be saved and **Reload** appears. Reloading opens the version on the server and discards your changes, after you confirm.

If you leave the editor or choose **Sign out** with unsaved changes, LuxDSP asks *Discard the changes?* Choose **Keep** to stay in the editor or **Discard** to leave without saving. If you close or reload the page, the browser asks for confirmation. You can visit the FIR library, for example with **Open the FIR library** in an FIR convolution, and return to your unsaved changes.

## On a phone

On a narrow screen, the editor shows the overall response with the chain below it. Tap a filter or **Headroom** to open its settings on a separate screen. There you can also use **Add band** (for an equalizer), **Remove the filter** and **Save**. To return to the chain, tap **Back to the filters** or use the phone's back gesture.

![The profile editor on a phone, with the settings of a filter](../assets/screenshots/luxdsp-profile-editor-phone.webp)
