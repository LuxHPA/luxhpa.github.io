# Vulkan dependencies

The DSP engine of LuxDSP is sox_ng2. It runs every chain on the CPU, and the three Vulkan entries of [Processing on](../../luxdsp/settings.md#processing-on) move the FFT convolutions and the rate conversion to a GPU through Vulkan. For them sox_ng2 needs two things on the computer of LuxDSP:

- the **Vulkan loader**, the library that finds the Vulkan drivers: `libvulkan.so.1` on Linux and FreeBSD, `libvulkan.1.dylib` on macOS, `vulkan-1.dll` on Windows;
- a **Vulkan driver** for the GPU.

sox_ng2 loads the loader only when a Vulkan profile asks for a device, so LuxDSP starts and plays on the CPU on a computer without them. It looks for the loader first in its own folder, then where the system looks for libraries.

## Linux

The deb and rpm packages of LuxDSP install the loader. The driver comes from Mesa, for AMD, Intel and other GPUs, or from the vendor of the graphics card, as the NVIDIA driver does:

=== "Debian, Ubuntu"

    ```sh
    sudo apt install libvulkan1 mesa-vulkan-drivers
    ```

=== "Fedora"

    ```sh
    sudo dnf install vulkan-loader mesa-vulkan-drivers
    ```

## FreeBSD

The FreeBSD package of LuxDSP installs the loader. The Mesa driver comes from a package:

```sh
pkg install mesa-dri
```

## macOS

Vulkan on macOS runs through MoltenVK, which translates it to Metal. Install it with [Homebrew](https://brew.sh):

```sh
brew install molten-vk
```

On macOS sox_ng2 also looks for the loader in `/opt/homebrew/lib` and `/usr/local/lib`, where Homebrew and the Vulkan SDK install it, and takes MoltenVK's own library, `libMoltenVK.dylib`, as the loader when it finds no other.

## Windows

The driver of the graphics card, from AMD, Intel, NVIDIA or Qualcomm, installs the loader `vulkan-1.dll` with the Vulkan driver. sox_ng2 on Windows also needs `vcomp140.dll`, for the CPU too: see [Visual C++ Redistributable](windows.md#prerequisite-visual-c-redistributable).

## Docker

The image carries the loader and no driver. The Vulkan engine finds a device when the container receives the GPU of the host and its Vulkan driver.

## What each profile asks of the GPU

| Profile | Arithmetic on the GPU | Needs |
|---|---|---|
| **Vulkan · fast** | 32-bit floating point | Any Vulkan GPU |
| **Vulkan · precise** | 64-bit floating point where the GPU has it, pairs of 32-bit numbers elsewhere | Any Vulkan GPU |
| **Vulkan · reference** | Double-double, pairs of 64-bit numbers | A GPU with 64-bit floating point (FP64) |

Among the GPUs fit for the profile, sox_ng2 takes a discrete one before an integrated one. The kernels it compiles for the GPU stay in a cache of the user that runs LuxDSP, `sox_ng2/vkfft-cache` in its cache folder, so later starts skip the compilation.

## Check the result

LuxDSP checks the engine at startup. [Settings → DSP engine](../../luxdsp/settings.md#dsp-engine) shows under **SoX Vulkan** the **State**, the **GPU** found, its **Vulkan API** version, whether it has **FP64**, and for each profile *Available* or *Unavailable* with the reason. The profiles marked *Available* are the Vulkan entries of **Processing on** that LuxDSP can run.

After installing a loader or a driver, **Check** runs the checks again; "Different result: restart LuxDSP to adopt it" means the server sees the change and takes it at its next start.
