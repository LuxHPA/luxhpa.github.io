# First start

The first time you open the admin of LuxDSP, at `http://<computer>:8790`, it opens on **LuxDSP first start**: three steps that connect LuxDSP to the music server, check the DSP engine and wait for the first player. **Next** opens once the step checks out, and **Back** returns to the previous one. The language of the admin can be chosen on these pages too.

From the home network the admin opens without a sign-in. Through the reverse proxy it first asks for the password and the code of the two-step verification on **Sign in to LuxDSP**: see [Access from outside](luxdsp/remote-access.md).

## With Roon

LuxDSP reaches Roon as a Squeezebox player. Before the first start, turn on the Squeezebox support of the Roon Core: in Roon, open **Settings**, the **Setup** tab, and choose **Yes** for **Enable Squeezebox Support**. Each player of LuxDSP then appears in the **Audio** tab of the Roon settings: turn it on there, and it becomes a zone of Roon. With the Roon **Control** of LuxDSP set, LuxDSP turns on a new player itself, once, and names its zone after the player; from then on, turning it off, on or renaming it in Roon is up to you.

## 1. Source

![The Source step of the first start](../assets/screenshots/setup-source.png)

1. Choose the music server: **LMS** or **Roon**.
2. Enter **Host (name or IP)**, the computer of the music server, and **SlimProto port**, 3483 by default. Choosing **LMS** fills in 127.0.0.1 and 3483, for an LMS on the same computer as LuxDSP.
3. **Check** tries the address from LuxDSP and answers "Source reachable in … ms", or "Source unreachable" with the cause.
4. Set **Control**, which is optional: it lets LuxDroid browse the library and keeps the volume of the devices in step with the music server.
5. **Save**.

**Next** opens when the saved address passed **Check**. The fields and the states of **Control** are described in [Settings → Source](../luxdsp/settings.md#source).

## 2. DSP engine

![The DSP engine step of the first start](../assets/screenshots/setup-engine.png)

The step shows what LuxDSP found when it checked sox_ng2: **SoX CPU** with its state and version, and **SoX Vulkan** with the GPU and the state of each Vulkan profile. **Next** opens when **SoX CPU** is *Ready*.

- **SoX CPU** *Unavailable* names what the engine lacks. On Windows, sox_ng2 needs the Visual C++ Redistributable: see [Windows](luxdsp/windows.md#prerequisite-visual-c-redistributable).
- **SoX Vulkan** tells whether the Vulkan profiles can run. LuxDSP plays on the CPU without them; what they need is in [Vulkan dependencies](luxdsp/vulkan.md).

The rows are described in [Settings → DSP engine](../luxdsp/settings.md#dsp-engine).

## 3. First player

![The First player step of the first start](../assets/screenshots/setup-player.png)

**Control address** is the address and port where LuxDSP waits for the players; `0.0.0.0` stands for all the interfaces of the computer. Start a player with the address of the computer of LuxDSP:

- [LuxPlayer](luxplayer/install.md) on a computer or a streamer: `luxplayer -w <address of LuxDSP> -I <player ID> -o <device>`;
- [LuxDroid](luxdroid.md) on an Android phone, with the address of LuxDSP in its first start.

**Connected players** reads *Waiting for a player…* until one connects, then lists the players by name. **Finish** closes the first start and opens [Players](../luxdsp/players.md), where you choose the output and the DSP profile of each player.
