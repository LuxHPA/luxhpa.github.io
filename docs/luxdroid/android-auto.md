# Android Auto

LuxDroid appears in Android Auto as a music app: the screen of the car browses the music server, searches it, also by voice, and controls the playback. The music plays on the player of the phone, and Android sends it to the car.

## Requirements

- **Remote access to LuxDSP.** In the car the phone is on the mobile network, so the address in [Settings → Source](settings.md#source) is the one of the reverse proxy, and LuxDroid is signed in. See [Remote access](../install/luxdsp/remote-access.md).
- **Unknown sources in Android Auto.** LuxDroid does not come from the Play Store, and Android Auto shows such an app only with **Unknown sources** on.
- **Opus, recommended.** On the mobile network, choose **Opus** in the [Output](../luxdsp/output.md#opus) dialog of the player of the phone.

## Allow LuxDroid in Android Auto

Once, on the phone:

1. Open the settings of Android Auto: in the Android settings, the app **Android Auto**, then **Additional settings in the app**. The path changes with the phone; searching "Android Auto" in the Android settings finds it.
2. In the **About** section near the bottom, tap **Version**.
3. Tap **Version and permission info** 10 times, then **OK** on **Allow development settings?**.
4. In the overflow menu at the top right, open the developer settings and turn on **Unknown sources**.

LuxDroid then appears among the apps of Android Auto.

## In the car

The car shows the library in four tabs:

| Tab | Content |
|---|---|
| **Home** | The albums of **Recently played** and of **Recently added**, in two groups, as many as on the Home of the app |
| **Library** | **Artists**, **Albums** and **Genres**; with the control of the music server set in LuxDSP, also **Tracks** and **Playlists**. An artist and a genre open their albums, an album and a playlist their tracks. |
| **Favorites** | The favorites of the music server |
| **Services and Radio** | The services of the music server, then **Radio** |

- Albums and playlists show as a grid. An album or a playlist opens its tracks, and the album or the playlist plays from the track chosen; a track of **Tracks** plays alone.
- **Artists**, **Albums** and **Genres** go whole up to 400 items, with the A–Z bar of Android Auto. A longer list opens first on its initial letters, and each letter on its items. For **Artists** and **Albums** this needs a music server that tells LuxDSP where each letter starts; without that, the list shows its first 400 items.
- Any other list, such as the tracks of the library or a large folder of a service, shows its first 400 items at most, and a list the car receives holds as many items as fit in one transfer to the car, about 384 KB: some 400 to 500 albums.
- **Favorites**, **Services and Radio** and the search stay empty until the music server lists the player of the phone.
- The search of the car looks in the library and in the services, and shows the matches in the groups **Artists**, **Albums**, **Tracks** and **Playlists**, as the search of the app.
- A voice request plays the first match of what the car understood: a track, an album or an artist. When the car understood none of them, it plays the first match of the search. A request with nothing to search, such as "play music", goes on with the queue.
- The playback controls are play, pause, next, previous, seek within the track and the queue, as the music server offers them, plus **Shuffle**, **Repeat** and, for a track that can be one, **Favorite**. Stop pauses.

The player of the phone starts on the first command of the car, as play, an item of the lists or a search, also when it was turned off in [Settings → Phone player](settings.md#phone-player), and plays once the music server lists it.

## Messages

While a command of the car turns the player on, the car shows it loading. A problem that does not pass by itself shows as a message, which stays until the cause is gone, another command of the car, or the phone connects to the car again. With **Open LuxDroid**, the remedy is in the app: with the car parked, tap it and go on on the phone.

| The car shows | What to do |
|---|---|
| **Sign in to LuxDSP**, with **Open LuxDroid** | LuxDroid was never signed in through the proxy, or its sign-in has expired or was revoked. Sign in; see [Sign-in](settings.md#sign-in). |
| *LuxDroid needs access to the local network*, with **Open LuxDroid** | LuxDSP is on the local network, and from Android 17 LuxDroid needs its permission. **Open LuxDroid** opens the app, where the message in [Home](home.md) asks for it. The message clears once it is granted. |
| *No source*, with **Open LuxDroid** | No LuxDSP is set: fill in [Settings → Source](settings.md#source). |
| *Waiting for the access to the DAC*, with **Open LuxDroid** | Tap **Request access** on the **Phone player** row of [Settings](settings.md#phone-player) and accept the request of Android. |
| **LuxDSP not reachable** | LuxDSP does not answer at the address of [Settings → Source](settings.md#source): see the [Requirements](#requirements). Also in place of the track playing, when the link to LuxDSP is lost for 20 seconds, or at once when a command of the car fails meanwhile; once LuxDSP is back, the car shows the player as it is. |
| **LuxDSP refused this phone: update LuxDroid (protocol N, LuxDSP M)**, or **update LuxDSP** | See [Troubleshooting → LuxDSP](troubleshooting.md#luxdsp). |
| **No music server connected**, **The music server rejected the credentials**, **Music server unreachable** | The connection of LuxDSP to the music server; see [Troubleshooting → Music server](troubleshooting.md#music-server). |
| *Waiting for the output* | The phone has no output that plays. |
| *Stopped* | The player of the phone did not start on the command of the car: a new command tries again. |
| **The phone does not appear on** followed by the name of the music server | The player of the phone is connected to LuxDSP and waits for the music server to list it, under the name of [Settings → Advanced](settings.md#advanced). |

**Sign in to LuxDSP**, the local network and **LuxDSP not reachable** show also with the player of the phone off. With the player off and nothing else wrong, the car shows it stopped, with no message: play starts it.

## Output

While the phone is connected to the car, the player plays on the output of Android with the **AudioTrack** driver, through the mixer of Android, which sends it to the car. When the phone disconnects, the player goes back to the output and driver of [Settings → Output](settings.md#output), which stays as it was saved. A player that is off stays off in both cases.

The level is the media volume of Android, as on [the output of Android](settings.md#on-the-output-of-android).
