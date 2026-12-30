# Settings

In **Settings** you connect LuxDSP to your music server, choose how audio is processed and check the DSP engine. The address and port of LuxDSP and the reverse proxy for remote access are startup settings: see [Configuration](configuration.md).

![The Settings page with the source connected and its control on](../assets/screenshots/luxdsp-settings.png)

## Source

LuxDSP receives music from your music server over SlimProto, the Squeezebox protocol. Each LuxPlayer or LuxDroid that connects to LuxDSP appears on the music server as a Squeezebox player. With Roon, you can choose RAAT as the [connection](#connection).

1. Choose your music server: **LMS** or **Roon**.
2. For Roon, choose the [**Connection**](#connection).
3. In **Host (name or IP)**, enter the name or address of the computer running the music server. If you choose **LMS** while this field is empty, LuxDSP fills in 127.0.0.1, for LMS on the same computer.
4. In **SlimProto port**, enter a port from 1 to 65535. If the field is empty, choosing a music server fills in 3483.
5. Click **Check** to test the connection. The result is "Source reachable in … ms", or "Source unreachable" with the cause:

    | Cause | Meaning |
    |---|---|
    | "The connection was refused." | The computer answers, but nothing is listening on that port. |
    | "The address cannot be reached." | There is no network route to the computer. |
    | "No response in time." | The computer is off, or a firewall is blocking the connection. |
    | "The connection failed." | Another network error occurred. |

6. Set [**Control**](#control) and click **Save**.

!!! warning
    Saving the source reconnects every player to the music server and stops the tracks that are playing.

If someone changed the settings in another browser in the meantime, LuxDSP shows "The settings have changed on the server: check the address and save again."

### Connection

**Connection** sets how LuxDSP receives music from Roon, for all players:

- **SlimProto**: the players appear in Roon as Squeezebox devices. It requires [Squeezebox support](first-start.md#with-roon) in Roon.
- **RAAT**: the players appear in Roon as audio devices that accept PCM up to 768 kHz and DSD. Grouping zones in Roon is not supported.

To use RAAT:

1. Update LuxDroid and LuxController to the latest version.
2. Make sure that LuxDSP and the Roon Core are on the same local network.
3. On Linux, if the computer running LuxDSP has an active firewall, allow connections from the Roon Core. Replace `192.168.1.20` with its IP address:

    === "firewalld (Fedora)"

        ```sh
        sudo firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="192.168.1.20" accept'
        sudo firewall-cmd --reload
        ```

    === "ufw (Ubuntu)"

        ```sh
        sudo ufw allow from 192.168.1.20
        ```

4. In **Host (name or IP)**, enter the name or IPv4 address of the Roon Core.
5. Choose **RAAT** and click **Save**.
6. [Enable the players in Roon](first-start.md#with-roon).

The first time you use a connection, each player appears in Roon as a new device with its own zone. Set up the zone again in Roon.

### Control

**Control** gives LuxDSP access to the library and the players of your music server.

- LuxDroid and LuxController need it to browse your library and control your players.
- When you change the volume on a device, the music server is updated. If **Control** is not set, the volume is only sent from the music server to the player.

For **LMS**, fill in:

- **LMS web port**: the port of the LMS web interface, 9000 by default.
- **LMS user** and **LMS password**: your LMS credentials, if password protection is on in LMS. Enter both or neither. If a password is already saved, the field shows *Set*: leave it empty to keep that password, or enter a new one.

For **Roon**, LuxDSP connects to the Roon Core on the host you entered as the source:

1. Click **Read profiles** to load the profiles from the Roon Core.
2. In **Roon profile**, choose the profile that LuxDroid and LuxController use to browse, search and play.

After you save, **Control** shows its state:

- *Connected*: the control is working.
- *The music server rejected the credentials*: correct **LMS user** and **LMS password**.
- *Music server unreachable*: check the host and, for LMS, the web port.

## Processing

These settings apply to every player. You can save them once you have saved a source.

!!! warning
    Saving **Processing** restarts playback on every player and stops the tracks that are playing.

### Processing on

**Processing on** sets where SoX processes the audio and with what precision. LuxDSP checks at startup which options the computer can run and marks the others "… (unavailable)". The Vulkan options need the components listed in [Vulkan dependencies](vulkan.md).

- **CPU**: processes on the CPU in 64-bit floating point.
- **CPU reference (double-double)**: processes on the CPU in double-double arithmetic, which uses pairs of 64-bit numbers for about 106 bits of precision. The sample rate conversion filters are also designed in double-double.
- **Vulkan · fast**: runs the FFT convolutions (FIR convolution and equalizer curve) and the sample rate conversion on the GPU in 32-bit floating point, with about 20 bits of precision. The difference from CPU processing is around −120 dB. The other filters run on the CPU.
- **Vulkan · precise**: runs the same filters on the GPU in 64-bit floating point. If the GPU does not support it, pairs of 32-bit numbers are used.
- **Vulkan · reference**: runs the same filters on the GPU in double-double arithmetic. The other filters run on the CPU as in **CPU reference (double-double)**. This option needs a GPU with 64-bit floating point.

This choice determines which [sample rate conversion qualities](output.md#sample-rate-conversion-quality) are available. The Vulkan options also make the **SDM Vulkan, MASH-2 (GPU)** modulator available. If the computer has more than one suitable GPU, SoX uses a discrete GPU before an integrated one.

### Buffer, chains and threads

- **Buffer (samples)**: the size of the blocks SoX processes, from 32 to 1,073,741,824 samples across all channels. Leave it empty for the *SoX default*, 8,192. With a larger buffer, SoX takes longer to stop or skip.
- **Concurrent processing chains**: how many streams can play at the same time across all players, from 1 to 64. The default is 4. If all chains are busy, the next player waits and its card shows *waiting for a free stream*.
- **Multi-threaded**: processes the channels of most filters in parallel on several CPU threads. It is most effective with a larger buffer, such as 131,072, and with one stream playing at a time.

## Players

This section shows the player connection settings. To change the first two, see [Configuration](configuration.md).

- **Heartbeat**: how often LuxDSP sends a heartbeat to each player.
- **Connection lost after**: how long a player can be silent before LuxDSP closes its connection. The player then has 60 seconds to resume its session: see [Connection and reconnection](../luxplayer/other-options.md#connection-and-reconnection).
- **Connected players**: the number of players currently connected.

## Remote access

Set the **Password** and **Two-step verification** from your home network. **Remote sign-in** shows whether signing in from outside is open or closed. After too many wrong passwords or codes it closes, and **Reopen** opens it again. Under **Signed-in devices**, use **Revoke** to sign out one device or **Revoke all** to sign out all of them. See [Remote access](remote-access.md).

## DSP engine

This section shows the result of the check LuxDSP runs on SoX at startup.

- **SoX CPU** shows:
    - **State**: *Ready* or *Unavailable*. If something is missing, "The engine cannot process audio: …" shows what it is.
    - **Version**.
    - Whether **CPU reference (double-double)** is available.
    - **Verified effects**: the SoX effects that passed the check.
    - **Readable formats**: the file formats SoX can read and write.
- **SoX Vulkan** shows the **State**, the **GPU**, the **Vulkan API** version, **FP64** (whether the GPU supports 64-bit floating point), and whether each Vulkan profile is *Available* or *Unavailable*, with the reason.

Click **Check** to run the check again, for example after installing a driver:

- "Check passed, same result as at startup": nothing has changed.
- "Different result: restart LuxDSP to use it": the engine or the GPU has changed. Restart LuxDSP to use it.
