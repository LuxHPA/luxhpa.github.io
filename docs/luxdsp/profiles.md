# Profiles

A DSP profile is a chain of filters with a headroom in front of it. LuxDSP runs it on the audio of every player the profile is assigned to, at the working rate that the [output](output.md) of the player sets. You build profiles on the **Profiles** page and assign them in [Players](players.md#assign-a-dsp-profile).

![The list of profiles, one of them assigned to a player](../assets/screenshots/luxdsp-profiles.png)

## The list

Each row shows the name of the profile, the number of its filters, the players it is assigned to and the time of its last save. Choose a row to open the profile in the editor. The menu of a row holds:

- **Duplicate**: opens an unsaved copy named "Copy of …" in the editor. The copy exists once you save it.
- **Export**: saves the profile as a JSON file named after it.
- **Delete**: asks for a confirmation, then deletes the profile for good. When the profile is assigned, the dialog names the players left without a profile.

**New profile** asks for a name and opens an empty profile in the editor with **Create**. The profile is saved with the first **Save**.

## Import and export

An exported file is a JSON document of the `luxhpa-dsp-profile` format, schema version 1. It holds the name, the headroom and the filters. An FIR convolution names its impulse by identifier: the impulse files stay in the [FIR library](fir-impulses.md) of the server.

To import a profile:

1. Choose **Import** and pick a `.json` file of up to 5 MiB.
2. **Import a profile** shows what the server read: the name, the headroom and the number of filters. When the profile breaks a rule of the server, for example a value out of range, the dialog says "The profile needs fixing before it can be saved:" with the reason.
3. Choose **Open in the editor**. The profile opens unsaved, as a draft: fix what the dialog reported and save it.

An FIR convolution whose impulse is missing from the library of this server reads *Impulse unavailable* in the editor; choose an impulse of the library for it.

| Message | Cause |
|---|---|
| "…: the file must contain data and be at most 5 MiB." | The file is empty or larger than 5 MiB. |
| "The file is not a LuxDSP profile." | The `format` field of the file names another format. |
| "…: the file is not a LuxDSP profile." | The server read no profile from the file, for example a file that holds no JSON. |
| "Profile version … is not supported." | The file has a schema version other than 1. |
| "The profile exceeds 2 MiB, the limit of a saved profile." | A profile takes at most 2 MiB on the server, written without indentation. Import refuses a larger one, and so does a save. |

## The editor

The name of the profile is the title of the editor, edited in place, up to 128 characters. Under it come two tabs:

- **Chain**: the headroom and the filters, with the settings of the one selected.
- **Overall response**: the frequency response of the whole profile, described in [Response graph](response-graph.md).

![The profile editor on the Chain tab, with an equalizer band selected](../assets/screenshots/luxdsp-profile-editor.png)

### The chain

The chain starts with **Headroom** and lists the filters in the order they run. **Add filter** lists the types of filter: Equalizer, FIR convolution, Equalizer curve, Biquad, Gain, Delay and Crossfeed; the one you choose goes at the end of the chain. Each filter and its fields are described in [Filters](filters.md). A profile holds up to 64 filters, and every band of an equalizer counts as one.

For each filter:

- The switch of its row bypasses it or puts it back. A bypassed filter stays in the profile and leaves the chain that plays; the **Active** switch in its settings does the same.
- Its menu holds **Move up**, **Move down** and **Remove the filter**.
- Choosing it opens its settings: its type, a **Name** of up to 128 characters, its fields and the response of the filter.

Equalizer bands next to each other form one equalizer: the response of the filter shows all its bands together, and **Add band** adds a band right after them.

### Headroom

The headroom is a gain in front of the filters, so that a filter that boosts some frequencies leaves the peaks of the music below full scale.

- With **Automatic headroom** on, the server computes the peak gain of the whole chain and attenuates by that amount, rounded down to 0.01 dB, whenever the chain boosts above 0 dB. It does so for every chain it prepares, at the working rate of the track. The editor shows the **Computed headroom** at the **Analysis rate** you choose.
- With **Automatic headroom** off, **Gain before the filters (dB)** sets the gain by hand, from −60 to +24 dB.

The row of **Headroom** in the chain shows the value in force: the gain set by hand, or *Automatic* with the computed value.

### Save and leave

**Save**, at the end of the title row, sends the profile to the server. The name is required ("Enter a name for the profile."), and a filter with a value out of range stops the saving with "«…» has values the server does not accept." and opens that filter.

A save answers "Profile saved and applied": every player with the profile takes the new version, as described in [Players](players.md#assign-a-dsp-profile). Edits you make while the save runs stay unsaved, and the answer is then "Profile saved, newer changes still unsaved".

When the profile changed on the server after you opened it, for example from another browser, the save fails and offers **Reload**: it replaces your edits with the version on the server, after asking to discard them.

Leaving the editor with unsaved changes asks *Discard the changes?*: **Keep** stays in the editor, **Discard** leaves and drops the edits. The editor keeps the draft while you visit the FIR library, for example through **Open the FIR library** in an FIR convolution, and restores it when you come back. **Sign out** asks the same question. Closing or reloading the page with unsaved changes brings up the confirmation of the browser.

## On a phone

On a narrow screen the editor shows the chain first, under the response of the whole chain. Choosing a filter or **Headroom** opens its settings on a screen of its own, with **Back to the filters** to return. That screen offers **Add band** for an equalizer, **Remove the filter** and **Save**; the back gesture of the phone returns to the chain too.

![The profile editor on a phone, with the settings of a filter](../assets/screenshots/luxdsp-profile-editor-phone.webp)
