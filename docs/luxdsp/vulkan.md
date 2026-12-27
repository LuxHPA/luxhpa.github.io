# Vulkan dependencies

LuxDSP can use a GPU to process audio, through Vulkan. The three Vulkan options in [Processing on](settings.md#processing-on) run the FFT convolutions and the sample rate conversion on the GPU. They need two components on the computer running LuxDSP:

- The **Vulkan loader**, the library that finds the Vulkan drivers: `libvulkan.so.1` on Linux and FreeBSD, `libvulkan.1.dylib` on macOS, `vulkan-1.dll` on Windows.
- A **Vulkan driver** for the GPU.

LuxDSP processes audio on the CPU if these components are missing.

## Linux

The LuxDSP deb and rpm packages install the loader. Install the driver for your graphics card: Mesa for AMD, Intel and other GPUs, or the driver from the manufacturer, for example for NVIDIA. To install the loader and Mesa:

=== "Debian, Ubuntu"

    ```sh
    sudo apt install libvulkan1 mesa-vulkan-drivers
    ```

=== "Fedora"

    ```sh
    sudo dnf install vulkan-loader mesa-vulkan-drivers
    ```

## FreeBSD

The LuxDSP package installs the loader. Install the Mesa driver:

```sh
pkg install mesa-dri
```

## macOS

On macOS, Vulkan requires MoltenVK. Install it with [Homebrew](https://brew.sh):

```sh
brew install molten-vk
```

sox_ng2, the DSP engine, looks for the loader in its own folder, in the system library folders, and in `/opt/homebrew/lib` and `/usr/local/lib`, where Homebrew and the Vulkan SDK install it. If there is no loader, it uses the MoltenVK library, `libMoltenVK.dylib`.

## Windows

The graphics driver from AMD, Intel, NVIDIA or Qualcomm includes both the Vulkan driver and the loader, `vulkan-1.dll`. On Windows, the DSP engine also needs `vcomp140.dll`, even when it runs on the CPU: see [Visual C++ Redistributable](install/windows.md#prerequisite-visual-c-redistributable).

## Docker

The image includes the loader but no driver. To use Vulkan, give the container access to the host's GPU and its Vulkan driver.

## GPU requirements for each profile

| Profile | Arithmetic on the GPU | Requirements |
|---|---|---|
| **Vulkan · fast** | 32-bit floating point | Any Vulkan GPU |
| **Vulkan · precise** | 64-bit floating point if the GPU supports it, otherwise pairs of 32-bit numbers | Any Vulkan GPU |
| **Vulkan · reference** | Double-double (pairs of 64-bit numbers) | A GPU with 64-bit floating point (FP64) |

If the computer has more than one suitable GPU, a discrete GPU is used before an integrated one. The first start with a profile takes longer, because sox_ng2 compiles code for the GPU. It stores the result in `sox_ng2/vkfft-cache`, in the cache folder of the user running LuxDSP.

## Check the result

LuxDSP checks the engine at startup. In [Settings → DSP engine](settings.md#dsp-engine), **SoX Vulkan** shows the **State**, the **GPU**, its **Vulkan API** version, whether it has **FP64**, and whether each profile is *Available* or *Unavailable*, with the reason. You can choose the *Available* profiles in **Processing on**.

After you install a loader or a driver, click **Check**. If you see "Different result: restart LuxDSP to adopt it", restart LuxDSP to use the new component.
