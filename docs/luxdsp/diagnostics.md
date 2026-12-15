# Diagnostics

**Diagnostics** shows the log of the server and the log of each connected player, sets how much they record and gathers everything into one file to send along with a problem report.

![The server log with lines at several levels](../assets/screenshots/luxdsp-diagnostics.png)

Both logs list the newest line first. The page reads them again every 1.5 seconds and puts the new lines on top. **Pause** stops the reading, so the lines stay still while you read them; **Resume** starts it again.

The levels, from the most to the least severe, are *Error*, *Warning*, *Info* and *Debug*. Each level records its own lines and those of the more severe levels.

- **Info**, the default, records the errors, the warnings and the main events: each new track with its server, path and format, the players that connect and disconnect, the profile assigned to a player, the settings saved, the state of the connection to LMS.
- **Debug** adds every step: each sox_ng2 run with its full command line, its exit code and what it wrote on its error output, the transport and LMS commands, the volume changes. Choose it to reproduce a problem, then go back to *Info*.

A message that repeats, such as a refused request, appears once every 10 seconds; the line "N more: …" that follows counts the repeats.

## Server log

**Server log** lists the lines of the server with **Time**, **Level**, **Origin** (the part of the server that wrote the line, and the player it concerns) and **Message**.

Three filters narrow the list:

- **Lowest level shown**: the list shows that level and the more severe ones.
- **Player**: the lines about one player, or **All**.
- **Text**: the lines whose origin or message contain the text.

The server keeps its last 2,000 lines in memory, each message up to 16 KiB; the page holds the last 1,000 it read. The line "Last … lines · server keeps …" gives both numbers.

### Level the server records

**Level the server records** sets how much the server writes to its log. Choose the level and **Apply**: it takes effect at once, is saved, and holds after a restart of the server. The .NET libraries the server uses record only their errors at any level.

The level can also come from the `LUXDSP_LOG_LEVEL` variable, set at installation (see [Configuration](../install/luxdsp/configuration.md#log-level)). While the variable sets it, the field reads *Set when the server started*; **Apply** replaces it until the server restarts, and at the next start the variable applies again.

With the `LUXDSP_LOG_FILE` variable the server also writes its log, and the lines of the players, to that file. Past 5 MiB the file moves to the same name with `.1` appended and a new file starts, so the log takes at most 10 MiB on disk.

## Player log

Each player sends its log to LuxDSP as it writes it, and LuxDSP keeps it whether or not Diagnostics is open: the last 2,000 lines of each player in memory, and every line in the server output and in the log file, marked with `player` and the ID of the player. While the connection is down, the player holds up to 2,048 lines and sends them when it connects again; past them the oldest are dropped, and the log reads "N log lines dropped by the player".

1. Choose the player in **Player**. The list holds the connected players; with none, the tab reads "No player connected."
2. The lines appear with **Time**, **Level**, **Component** (the part of the player that wrote the line) and **Message**. The lines of LuxDroid, those of the app and of its output library, have the component `droid`.
3. **Level the player records** sets how much the player writes. **Apply** saves the level for that player and sends it at once; the player takes it again at every connection. A new player records at *Info*.

Until it connects, LuxPlayer records at the level of its [-d option](../luxplayer/other-options.md#log-d-and-f), and LuxDroid at *Debug*. LuxDroid keeps the last 512 lines it writes while no player runs, from the start of the app on, and sends them when the player connects.

## Diagnostic package

**Download the diagnostic package** saves a JSON file named `luxdsp-diagnostics-` followed by the date and time. It holds:

- the browser that made it and the time;
- the health and system information of the server, the settings, the players, the profiles and the FIR impulses;
- the level of the server log and its last 2,000 lines;
- the last 2,000 lines of the log of every connected player.

A part the server cannot read goes into the file as an error, and the rest is there all the same. Attach the file to a problem report: it shows the setup and what happened before the problem.
