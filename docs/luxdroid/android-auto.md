# Android Auto

LuxDroid appears in Android Auto as a music app: the screen of the car browses the music server, searches it, also by voice, and controls the playback. The music plays on the player of the phone, and Android sends it to the car.

## Requirements

- **LuxDSP reachable from outside.** In the car the phone is on the mobile network, so the address in [Settings → Source](settings.md#source) is the one of the reverse proxy, and LuxDroid is signed in. See [Access from outside](../install/luxdsp/remote-access.md).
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

The car shows the sections of the Home of the app in four tabs:

| Tab | Content |
|---|---|
| Library | Artists, albums, tracks, genres and playlists, browsed as in the app: an artist opens its albums, an album its tracks |
| Favorites | The favorites of the music server |
| Recently added and Recently played | The two lists, in two groups |
| Services and Radio | The services and the radios of the music server |

- Albums and playlists open as a grid, tracks as a list. An album or a playlist plays whole, a track plays from there.
- A long alphabetical list opens first on its letters, and each letter on its items. The bar A–Z of Android Auto moves through a list.
- Search takes an artist, an album or a track, by text or by voice. A voice request with nothing to search resumes the queue.
- The playback controls are those of the music server: play, pause, next, previous, seek, and the queue. Shuffle, repeat and favorite appear when the music server offers them.

The car alone starts nothing. A command from the car, as play, a choice in the lists or a voice request, turns on the player of the phone, also when it was turned off in [Settings → Phone player](settings.md#phone-player).

## Messages

When LuxDSP is not reachable, or the player of the phone does not play, the car shows the message of the [Home](home.md#messages) of the app.

When the sign-in has expired, the car asks to open LuxDroid on the phone: sign in there, with the car parked.

## Output and volume

While the phone is connected to the car, the player plays on an output of Android that reaches the car. When the phone disconnects, the player goes back to the output of [Settings → Output](settings.md#output); that setting does not change.

The volume starts from the minimum, as on every start of the player, and the volume controls of the car act on the output in use.
