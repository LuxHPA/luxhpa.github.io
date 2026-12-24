# Virtual machine

[Download and check](installation-stick.md#1-download) the ISO. The machine needs a **bridged** network, UEFI with **Secure Boot off**, and the [requirements](requirements.md) of a PC.

## Proxmox VE

### Create the machine

1. In the storage of the ISO images open **ISO Images**, press **Upload** and choose the ISO.
2. Press **Create VM** and fill in the tabs:

    | Tab | Field | Value |
    |---|---|---|
    | **OS** | **ISO image** | `luxos-<version>.iso` |
    | **System** | **Machine** | `q35` |
    | | **BIOS** | `OVMF (UEFI)` |
    | | **Pre-Enroll keys** | **Off** |
    | | **SCSI Controller** | `VirtIO SCSI single` |
    | **Disks** | **Bus/Device** | `SCSI` |
    | | **Disk size (GiB)** | 64, or at least 32 |
    | **CPU** | **Type** | `host` |
    | **Memory** | **Minimum memory** | The same as **Memory** |
    | **Network** | **Bridge** | The bridge of the home network, usually `vmbr0` |

3. Press **Finish**.
4. In **Options** set **Start at boot** to **Yes**.

### Install

1. Press **Start** and open **Console**.

    ![The console of the virtual machine with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

2. Open `http://lux.local`, or the address with numbers, and [choose the disk](install.md#choose-the-disk).
3. Press **Restart**: the browser opens the [first setup](first-setup.md).
4. In **Hardware** open the CD/DVD drive and choose **Do not use any media**.

![The console of the virtual machine after the installation](../assets/screenshots/luxos-console-screen-new.png)

To open the [recovery menu](console.md#recovery-menu) press **Alt+F2** in the console, or from the shell of the host:

```bash
qm sendkey 100 alt-f2
```

| Problem | What to do |
|---|---|
| *Access Denied*, or back to the boot manager | Remove the EFI disk and add a new one with **Pre-Enroll keys** off |
| The installation starts again | In **Options → Boot Order** put the disk before the CD/DVD drive |
| **Network not connected**, or an address of another network | Check **Bridge** and VLAN of the network card |

### A USB DAC

1. In **Hardware** press **Add → USB Device**, choose **Use USB Vendor/Device ID** and the DAC.
2. Shut the machine down and start it again.

If the sound has interruptions, pass the whole USB controller, as for a [graphics card](#a-graphics-card).

### Disks for an archive

An [archive](archives.md) needs real disks. If the host already protects its storage, use a larger system disk or a network share for the music.

**The whole controller**: pass it as a PCI device, as for a [graphics card](#a-graphics-card).

**Single disks**, from the shell of the host:

1. Find their permanent names:

    ```bash
    lsblk -o NAME,SIZE,MODEL,SERIAL
    ls -l /dev/disk/by-id/
    ```

2. Add each disk, with a free `scsi` number and its serial number:

    ```bash
    qm set 100 -scsi1 /dev/disk/by-id/ata-WDC_WD40EFPX-68C6CN0_WD-WX42D83K1A7N,serial=WD-WX42D83K1A7N
    ```

3. Shut the machine down and start it again.

!!! warning
    The host must leave these disks unused: two systems writing on the same disk destroy its content.

### A graphics card

1. In the firmware of the host turn on **VT-d** (Intel), **IOMMU** or **AMD-Vi** (AMD).
2. Prepare the host as in [PCI Passthrough](https://pve.proxmox.com/wiki/PCI_Passthrough).
3. With the machine off press **Hardware → Add → PCI Device**, choose **Raw Device** and the card, turn on **All Functions** and **PCI-Express**, and keep **Primary GPU** off.

## VirtualBox

1. Press **New** and set:
    - **ISO Image**: `luxos-<version>.iso`
    - **OS**: Linux, Debian (64-bit)
    - **Install OS Using Unattended Installation**: off
    - **Disk Size**: 64 GB, or at least 32
    - **Use EFI**: on
2. In **Settings → System** check that **Enable Secure Boot** is off.
3. In **Settings → Network** set **Attached to** to the bridged mode, on the Ethernet card.
4. For a USB DAC, in **Settings → USB** choose **xHCI** and add a filter for the DAC.
5. Start the machine and [choose the disk](install.md#choose-the-disk).
6. At the end remove the ISO in the **Devices** menu, then press **Restart**.
