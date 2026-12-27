# Android Auto

LuxDroid appears in Android Auto as a music app. From the car screen, you can browse your music server, search it by typing or by voice, and control playback. The phone player plays the music, and Android sends it to the car.

## Requirements

- **Remote access to LuxDSP.** In the car, the phone uses the mobile network. The address in [Settings → Source](settings.md#source) must be the address of the reverse proxy, and you must be signed in. See [Remote access](../luxdsp/remote-access.md).
- **Unknown sources in Android Auto.** LuxDroid is not on the Play Store, and Android Auto shows such apps only if **Unknown sources** is on.
- **Opus (recommended).** For the mobile network, choose **Opus** in the phone player's [Output](../luxdsp/output.md#opus) dialog in LuxDSP.

## Allow LuxDroid in Android Auto

You only need to do this once, on the phone:

1. In the Android settings, open the **Android Auto** app, then **Additional settings in the app**. The path varies by phone; if you cannot find it, search the Android settings for "Android Auto".
2. In the **About** section near the bottom, tap **Version**.
3. Tap **Version and permission info** 10 times, then tap **OK** on **Allow development settings?**.
4. In the overflow menu at the top right, open the developer settings and turn on **Unknown sources**.

LuxDroid now appears among the Android Auto apps.

## In the car

The library has four tabs:

| Tab | Content |
|---|---|
| **Home** | The albums in **Recently played** and **Recently added**, as on the app's Home tab |
| **Library** | **Artists**, **Albums** and **Genres**. If music server control is set up in LuxDSP, also **Tracks** and **Playlists**. |
| **Favorites** | Your favorites on the music server |
| **Services and Radio** | The music server's streaming services, followed by **Radio** |

**Favorites**, **Services and Radio** and search are empty until the phone player appears on the music server.

### Browse and play

- Open an artist or genre to see its albums. Open an album or playlist to see its tracks.
- If you choose a track in an album or playlist, playback continues from that track. If you choose one in **Tracks**, only that track plays.
- The controls are play, pause, next, previous, seek and the queue, depending on what the music server supports. You can also use **Shuffle**, **Repeat** and, for tracks that support it, **Favorite**. Stop pauses the music.

The phone player starts when you press play, choose an item or search in the car, even if you turned it off in [Settings → Phone player](settings.md#phone-player). Music plays as soon as the player appears on the music server. In the car, LuxDroid always controls the phone, even if you chose a [Controlled player](settings.md#controlled-player).

### Long lists

- **Artists**, **Albums** and **Genres** show up to 400 items in full, with the Android Auto A–Z bar. Longer lists open on the initial letters; choose a letter to see its items. If the music server does not provide the letters for **Artists** or **Albums**, only the first 400 items appear.
- Other lists, such as **Tracks** or a large folder in a streaming service, show only the first 400 items.
- Android Auto also limits how much data a single list can contain. For albums, the limit is about 400 to 500.

### Search and voice

- Search covers your library and streaming services. The results are grouped into **Artists**, **Albums**, **Tracks** and **Playlists**.
- A voice request plays the first match for the track, album or artist that the car recognized. If it recognized none of these, the first search result plays.
- A request without a name, such as "play music", resumes the queue.

## Output

While the phone is connected to the car, the player uses the Android output with the **AudioTrack** driver, which plays through the Android mixer. When you disconnect the phone, the player returns to the output and driver selected in [Settings → Output](settings.md#output).

The Android media volume sets the level, as described in [On the Android output](settings.md#on-the-android-output).
