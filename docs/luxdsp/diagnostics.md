# Diagnostics

**Diagnostics** shows the log of the server and the log of each connected player, sets how much they record and gathers everything into one file to send along with a problem report.

![The server log with lines at several levels](../assets/screenshots/luxdsp-diagnostics.png)

The page reads the logs again every 1.5 seconds. **Pause** stops the reading, so the lines stay still while you read them; **Resume** starts it again.

## Server log

**Server log** lists the most recent lines of the server, the newest at the end, with **Time**, **Level**, **Origin** (the part of the server that wrote the line, and the player it concerns) and **Message**.

Three filters narrow the list:

- **Lowest level shown**: *Error*, *Warning*, *Info*, *Debug* or *Trace*; the list shows that level and the more severe ones.
- **Player**: the lines about one player, or **All**.
- **Text**: the lines whose origin or message contain the text.

The server keeps its last 2,000 lines in memory, each message up to 2,048 bytes; the page holds the last 1,000 it read. The line "Last … lines · server keeps …" gives both numbers.

### Level the server records

**Level the server records** sets how much the server writes to its log: *Error* records only the errors; each level below adds more detail, down to *Trace*. Choose the level and **Apply**. The level takes effect at once, is saved, and holds after a restart of the server. The libraries the server uses record only their errors at any level.

The level can also come from the `LUXDSP_LOG_LEVEL` variable, set at installation (see [Configuration](../install/luxdsp/configuration.md)). While the variable sets it, the field reads *Set when the server started*; **Apply** replaces it until the server restarts, and at the next start the variable applies again.

With the `LUXDSP_LOG_FILE` variable the server also writes its log to that file. Past 5 MiB the file moves to the same name with `.1` appended and a new file starts, so the log takes at most 10 MiB on disk.

## Player log

**Player log** reads the log of a connected player.

1. Choose the player in **Player**. The list holds the connected players; with none, the tab reads "No player connected."
2. The lines appear with **Time**, **Level**, **Component** (the part of the player that wrote the line) and **Message**.
3. **Level the player records** sets how much the player writes: *Warning*, *Info*, *Debug* or *Trace*. **Apply** sends it to the player, and the field shows it once the player confirms.

The player keeps its log in its own memory; LuxDSP asks for it at every reading. "The player has too many pending log requests." means 64 requests are waiting for an answer from the player: it is busy or its connection is slow, and the next readings catch up once it answers.

## Diagnostic package

**Download the diagnostic package** saves a JSON file named `luxdsp-diagnostics-` followed by the date and time. It holds:

- the browser that made it and the time;
- the health and system information of the server, the settings, the players, the profiles and the FIR impulses;
- the level of the server log and its last 2,000 lines;
- the last 1,000 lines of the log of every connected player.

A part the server cannot read goes into the file as an error, and the rest is there all the same. Attach the file to a problem report: it shows the setup and what happened before the problem.
