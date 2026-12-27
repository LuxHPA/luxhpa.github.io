# Diagnostics

**Diagnostics** shows the server log and the log of each connected player. You can set how much detail they record and download everything in one file to attach to a problem report.

![The server log with lines at several levels](../assets/screenshots/luxdsp-diagnostics.png)

The logs update continuously, with the newest lines at the top. Click **Pause** to stop the updates while you read, and **Resume** to restart them.

The levels, from most to least severe, are *Error*, *Warning*, *Info* and *Debug*. Each level also includes the more severe ones.

- **Info**, the default, records errors, warnings and the main events: new tracks with their server, path and format, players connecting and disconnecting, profile assignments, saved settings and the LMS connection status.
- **Debug** also records every sox_ng2 run with its command line, exit code and error output, transport and LMS commands, and volume changes. Use it to reproduce a problem, then switch back to *Info*.

If the same message repeats, such as a rejected request, it appears once every 10 seconds, followed by "N more: …" with the number of repeats.

## Server log

Each line in **Server log** shows the **Time**, **Level**, **Origin** (the part of the server that wrote the line and the player it refers to) and **Message**.

To filter the list, use:

- **Lowest level shown**: shows this level and the more severe ones.
- **Player**: shows the lines about one player, or **All**.
- **Text**: shows the lines whose origin or message contains the text.

The server keeps the last 2,000 lines in memory, with up to 16 KiB per message. The page shows up to 1,000 of them. Both numbers appear in "Last … lines · server keeps …".

### Level the server records

**Level the server records** sets how much detail the server logs. Choose a level and click **Apply**. The change takes effect immediately and is kept after a restart. The .NET libraries used by the server log only errors, whatever level you choose.

You can also set the level during installation with the `LUXDSP_LOG_LEVEL` variable (see [Configuration](configuration.md#log-level)). In that case, the field shows *Set when the server started*. If you choose another level and click **Apply**, it lasts until the server restarts, when the variable applies again.

If the `LUXDSP_LOG_FILE` variable is set, the server also writes its log and the player logs to that file. When the file exceeds 5 MiB, it is renamed with `.1` at the end and a new one is started. The two files use up to 10 MiB of disk space.

## Player log

Players send their logs to LuxDSP continuously, even when Diagnostics is closed. LuxDSP keeps the last 2,000 lines of each player in memory. It also writes every line to the server output and the log file, marked with `player` and the player's ID.

If the connection drops, the player stores up to 2,048 lines and sends them when it reconnects. If there are more, the oldest are lost and the log shows "N log lines dropped by the player".

To view a player's log:

1. Choose the player in **Player**. If no players are connected, the tab shows "No player connected."
2. Read the lines. Each one shows the **Time**, **Level**, **Component** (the part of the player that wrote it) and **Message**. For LuxDroid, lines from the app and its output library have the component `droid`.
3. To change how much detail the player logs, choose a level in **Level the player records** and click **Apply**. The level takes effect immediately and is saved for that player. The default is *Info*.

Until it connects, LuxPlayer uses the level set by its [-d option](../luxplayer/other-options.md#log-d-and-f), and LuxDroid uses *Debug*. LuxDroid also keeps the last 512 lines written while its player is not running, starting from when the app opens, and sends them when the player connects.

## Diagnostic package

**Download the diagnostic package** saves a JSON file named `luxdsp-diagnostics-` followed by the date and time. Attach it to your problem report. It contains:

- the browser used and the time;
- the server's health and system information, settings, players, profiles and FIR impulses;
- the server log level and the last 2,000 lines of the server log;
- the last 2,000 log lines of each connected player.

If the server cannot read some of this information, the file contains an error in its place.
