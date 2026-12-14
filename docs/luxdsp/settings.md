# Settings

**Settings** connects LuxDSP to the music server, sets how the server processes audio and shows the state of the DSP engine. The address and port of the server and the reverse proxy of the remote access are set at installation, in [Configuration](../install/luxdsp/configuration.md).

![The Settings page with the source connected and its control on](../assets/screenshots/luxdsp-settings.png)

## Source

LuxDSP takes the music from the music server over SlimProto, the protocol of Squeezebox players: for each LuxPlayer or LuxDroid that connects, the server connects to the music server as a Squeezebox player.

1. Choose the music server: **LMS** or **Roon**.
2. Enter **Host (name or IP)**, the address of the computer that runs the music server, and **SlimProto port**, from 1 to 65535. On an empty form, choosing **LMS** fills in 127.0.0.1 and 3483, the defaults for an LMS on the same computer.
3. **Check** tries to reach the address from the server and answers "Source reachable in … ms", or "Source unreachable" with the cause:

    | Cause | Meaning |
    |---|---|
    | "The connection was refused." | The host answers, and nothing listens on that port. |
    | "The address cannot be reached." | The network has no route to the host. |
    | "No answer in time." | The host stays silent: it is off, or a firewall drops the connection. |
    | "The connection failed." | Another network error. |

4. Set **Control**, described below, and choose **Save**.

Saving the source reconnects every player to the music server ("Source saved, players reconnecting"), so the tracks in progress stop. When another browser saved the settings in the meantime, the save fails with "The settings changed on the server meanwhile: check the address and save again."

### Control

**Control** connects LuxDSP to the music server a second way, as a client of its interface:

- LuxDroid reads the library and the players of the music server through it and sends its commands.
- The volume set on the device of a player goes back to the music server, so the two stay in step.

Without the control, the player follows the volume of the music server one way, and LuxDroid has no library.

For **LMS** the control uses its web interface:

- **LMS web port**: the port of the LMS web interface, 9000 at first.
- **LMS user** and **LMS password**: the credentials of LMS when its password protection is on. Write both or neither. Once a password is stored the field reads *Set*: leave it empty to keep it, or write a new one.

For **Roon** the control talks to the Roon Core on the host of the source:

- **Read profiles** reads the profiles of the Core.
- **Roon profile** chooses the profile LuxDroid uses for the library, the searches and the plays.

Once the control is saved, **Control** shows its state:

- *Connected*: the control works.
- *The music server rejected the credentials*: correct **LMS user** and **LMS password**.
- *Music server unreachable*: the server cannot reach the interface of the music server; check the host and, for LMS, the web port.

## Processing

**Processing** sets how SoX processes the audio of every player. Its **Save** works once a source is saved.

!!! warning
    Saving **Processing** restarts the playback of every player, so the tracks in progress stop.

### Processing on

**Processing on** chooses where and in which arithmetic SoX computes the chain. The list always holds five entries; the server checks at startup which ones it can run, and the others read "… (unavailable)". The Vulkan entries need the Vulkan components described in [Vulkan](../install/luxdsp/vulkan.md).

- **CPU**: the chain runs on the CPU in 64-bit floating point, the arithmetic of SoX.
- **CPU reference (double-double)**: the chain runs on the CPU in double-double arithmetic, a pair of 64-bit numbers that carries about 106 bits. The rate conversion designs its filters in double-double too.
- **Vulkan · fast**: the FFT convolutions (FIR convolution and equalizer curve) and the rate conversion run on the GPU in 32-bit floating point, about 20 bits, with an error against the CPU chain around −120 dB. The other filters stay on the CPU.
- **Vulkan · precise**: the same, in 64-bit floating point where the GPU has it, and in pairs of 32-bit numbers on a GPU without it.
- **Vulkan · reference**: the same, in double-double arithmetic, pairs of 64-bit numbers. It needs a GPU with 64-bit floating point; the filters that stay on the CPU compute as in **CPU reference (double-double)**.

The entry decides the rate conversion qualities offered in [Output](output.md#sample-rate-conversion-quality), and the Vulkan entries let a player use the **SDM Vulkan, MASH-2 (GPU)** modulator. Among the GPUs fit for the entry, SoX takes a discrete one before an integrated one.

### Buffer, chains and threads

- **Buffer (samples)**: the size of the blocks SoX processes, from 32 to 1,073,741,824 samples across all channels. Empty leaves the *SoX default*, 8,192. A larger buffer makes SoX slower to stop or skip.
- **Concurrent processing chains**: how many streams play at the same time across all players, from 1 to 64, 4 at first. A player that starts a track while every chain is busy waits, and its card reads *waiting for a free stream*.
- **Multi-threaded**: SoX spreads the channels of most filters over several threads of the CPU. It gains most with a larger buffer, such as 131,072, and it is designed for one SoX at a time.

## Players

**Players** shows the timing of the players, set at installation (see [Configuration](../install/luxdsp/configuration.md)):

- **Heartbeat**: the time between two heartbeats the server sends to a player.
- **Player disconnected after**: the silence after which the server drops a player.
- **Connected players**: how many players are connected now.

## Remote access

**Remote access** shows whether the remote sign-in is open, and lists the devices signed in remotely. The password and the two-step verification are set on their rows, from the home network only. **Set** or **Change** on **Password** asks for the new password twice, and a change revokes every device; **Set**, **Reset** and **Remove** on **Two-step verification** act on the verification. See [Remote access](../install/luxdsp/remote-access.md).

## DSP engine

**DSP engine** shows what the server found when it checked SoX at startup.

- **SoX CPU**: **State** (*Ready* or *Unavailable*), **Version**, whether **CPU reference (double-double)** is available, **Verified effects** (the SoX effects the server verified) and **Readable formats** (the file formats SoX reads and writes). When the engine lacks something, "The engine cannot process audio: …" names it.
- **SoX Vulkan**: **State**, **GPU** (the device), **Vulkan API**, **FP64** (whether the GPU has 64-bit floating point) and one row for each Vulkan profile, *Available* or *Unavailable* with the reason.

**Check** runs the checks again. "Check passed, same result as at startup" means nothing changed. "Different result: restart LuxDSP to adopt it" means the engine or the GPU changed since startup, for example after installing a driver: the server keeps the result of its startup until it restarts.
