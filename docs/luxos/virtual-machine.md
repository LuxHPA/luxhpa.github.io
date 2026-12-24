# Virtual machine

Lux OS also runs in a virtual machine, which must appear on the home network as a computer of its own. This page creates the machine on Proxmox VE, with a DAC, disks and a graphics card passed to it, or on VirtualBox to try Lux OS on a computer.

## What the virtual machine needs

| Part | Choice |
|---|---|
| Firmware | UEFI with Secure Boot off, or BIOS |
| System disk | 32 GB or more, for Lux OS alone |
| Processor and memory | Those of the [requirements](requirements.md) for the services you choose, for the machine alone: the host needs its own |
| Network | Bridged to the home network |
| Music | A network share, a virtual disk or [whole disks](#disks-for-an-archive) |

**Why a bridged network.** With a bridge the machine receives its address from the home router, like a PC. `lux.local`, the players that look for LuxDSP and the Roon app all search on the network they are connected to: behind the private network of a hypervisor (NAT) they find nothing, and the pages, which answer the home network, stay out of reach of the other devices.

Download the ISO and [check it](installation-stick.md#2-check-the-download). In a virtual machine the ISO is attached as a CD, so the stick and its network file are not needed: the machine takes its address from the router, and a fixed address is set in the [first setup](first-setup.md#2-network).

## Proxmox VE

### Create the machine

1. Select the storage for the ISO images, open **ISO Images**, press **Upload** and choose `luxos-<version>.iso`.
2. Press **Create VM** and fill in the tabs:

    | Tab | Field | Value |
    |---|---|---|
    | **General** | **Name** | For example `lux-os` |
    | **OS** | **ISO image** | `luxos-<version>.iso` |
    | | **Type**, **Version** | `Linux`, the most recent kernel |
    | **System** | **Machine** | `q35` |
    | | **BIOS** | `OVMF (UEFI)` |
    | | **Add EFI Disk** | On, with its **EFI Storage** |
    | | **Pre-Enroll keys** | **Off** |
    | | **SCSI Controller** | `VirtIO SCSI single` |
    | | **Qemu Agent** | Off |
    | **Disks** | **Bus/Device** | `SCSI` |
    | | **Disk size (GiB)** | 64, or at least 32 |
    | | **Discard** | On, when the storage is an SSD |
    | **CPU** | **Cores** | From the requirements |
    | | **Type** | `host` |
    | **Memory** | **Memory (MiB)** | From the requirements: 8192 for 8 GB |
    | **Network** | **Bridge** | The bridge of the home network, usually `vmbr0` |
    | | **Model** | `VirtIO (paravirtualized)` |

3. On **Confirm** press **Finish**.
4. In **Options** of the machine set **Start at boot** to **Yes**, so that the music comes back with the host.

**Pre-Enroll keys** loads the keys that [turn Secure Boot on](https://pve.proxmox.com/pve-docs/chapter-qm.html#qm_bios_and_uefi), and Lux OS starts only with Secure Boot off. For a machine that already has them, remove its EFI disk in **Hardware** and add a new one with **Pre-Enroll keys** off.

The type `host` gives the machine all the instructions of the processor, which the sound processing uses.

**Memory.** Keep **Minimum memory** equal to **Memory**: with a lower value the host can [take memory back](https://pve.proxmox.com/pve-docs/chapter-qm.html#qm_memory) while the services run. The [requirements](requirements.md#memory) tell how much an archive adds.

### Install

1. Press **Start** and open **Console**. The empty disk is skipped and the machine starts from the ISO:

    ![The console of the virtual machine with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

2. On a computer of the home network open `http://lux.local`, or the address with numbers.
3. Install as on a PC, from [Choose the disk](install.md#choose-the-disk). A disk of the machine shows the connection **Virtio** or **Other** and a model such as `QEMU HARDDISK`: recognise it by its size.
4. Press **Restart**. The machine starts from its disk, and the browser opens the [first setup](first-setup.md).
5. In **Hardware** open the CD/DVD drive and choose **Do not use any media**.

The console now shows the screen of Lux OS:

![The console of the virtual machine after the installation](../assets/screenshots/luxos-console-screen-new.png)

To open [Recovery](console.md#recovery-menu) in the console press **Alt+F2**. When the computer keeps that key for itself, send it from the shell of the host, with the number of your machine:

```bash
qm sendkey 100 alt-f2
```

| What you see | What to do |
|---|---|
| The console shows *Access Denied* or returns to the boot manager | **Pre-Enroll keys** was on: replace the EFI disk as above |
| The installation starts again after **Restart** | In **Options > Boot Order** put the disk before the CD/DVD drive |
| **Network not connected** | Check the **Bridge** and the VLAN of the network card in **Hardware** |
| The address is of another network, and the browser does not reach it | The bridge is not that of the home network: change it |

### A USB DAC

1. Connect the DAC to the host and switch it on.
2. In **Hardware** of the machine press **Add > USB Device**.
3. Choose **Use USB Vendor/Device ID** and the DAC: the machine finds it in whatever port it is. With two DACs of the same model choose **Use USB Port**.
4. Shut the machine down and start it again.

LuxPlayer lists the DAC when you [activate the player](listen.md#activate-the-player). While the machine runs, the DAC belongs to it alone. If the sound has interruptions, pass the whole USB controller as a PCI device, with the steps of the [graphics card](#a-graphics-card): every device connected to that controller then goes to the machine.

### Disks for an archive

An [archive](archives.md) protects the music by writing it on several disks, watching their health and repairing what it finds damaged. For that it needs real disks. Three arrangements take the protection away:

- **Virtual disks on the same physical disk** give an archive that shows several disks and dies with one.
- **Virtual disks on a ZFS storage of the host** put ZFS on ZFS: the host and the machine both do the same work and both keep a cache in memory. When the host already protects the disks, make the system disk of the machine large enough for the music and choose **Music folder of the system disk** in the first setup, or keep the music on a network share.
- **A hardware RAID controller** hides the disks: OpenZFS [advises against it](https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Hardware.html#hardware-raid-controllers).

There are two ways to give the machine real disks.

**The whole controller**, when the disks hang on one that the host does not use, for example a SATA or SAS card: pass it as a PCI device, with the steps of the [graphics card](#a-graphics-card). Lux OS sees the disks as on a PC, with their serial numbers and health.

**Single disks**, from the shell of the host:

1. Check that the host does not use the disks: no storage of Proxmox, no mounted partition.
2. Find their permanent names. Take those with the model and the serial number, without `-part` at the end:

    ```bash
    lsblk -o NAME,SIZE,MODEL,SERIAL
    ls -l /dev/disk/by-id/
    ```

3. Add each disk to the machine, here number 100, with a free `scsi` number and its serial number, which Lux OS then shows:

    ```bash
    qm set 100 -scsi1 /dev/disk/by-id/ata-WDC_WD40EFPX-68C6CN0_WD-WX42D83K1A7N,serial=WD-WX42D83K1A7N
    ```

4. Shut the machine down and start it again: the disks appear in the [Music step](first-setup.md#5-music) of the first setup, or in [Music](music.md#new-storage).

!!! warning
    Use the names of `/dev/disk/by-id/`: `/dev/sdb` can become another disk at the next start of the host. A disk given to the machine must stay unused by the host, since two systems writing on the same disk destroy its content.

With single disks the machine speaks to a virtual controller, so [Status](status.md) can lack their health: watch it on the host.

### A graphics card

LuxDSP can process the sound on a graphics card. [Which cards serve](requirements.md#graphics-card) is in the requirements. The card, once passed, belongs to the machine alone.

1. In the firmware of the host turn on the virtualization of devices: **VT-d** on Intel, **IOMMU** or **AMD-Vi** on AMD.
2. Prepare the host as [PCI Passthrough](https://pve.proxmox.com/wiki/PCI_Passthrough) describes for your version of Proxmox VE, so that the host leaves the card free.
3. With the machine shut down press **Hardware > Add > PCI Device**, choose **Raw Device** and the card, and turn on **All Functions** and **PCI-Express**. Leave **Primary GPU** off, so that the console goes on working.
4. Start the machine. The card appears in the [Graphics card step](first-setup.md#7-graphics-card) of the first setup.

## VirtualBox

VirtualBox is suited to trying Lux OS on a computer with an Intel or AMD processor. The appliance runs while the computer is on and the machine is open.

1. Press **New** and fill in:
    - **Name**: for example `Lux OS`;
    - **ISO Image**: `luxos-<version>.iso`;
    - **OS**: Linux, Debian (64-bit);
    - **Install OS Using Unattended Installation**: off;
    - memory and processors from the [requirements](requirements.md);
    - **Disk Size**: 64 GB, or at least 32;
    - **Use EFI**: on.
2. In **Settings > System** check that **Enable Secure Boot** is off.
3. In **Settings > Network** set **Attached to** to the bridged mode and choose the network card of the computer, preferably the one with the cable: over Wi-Fi the bridge [has limits](https://www.virtualbox.org/manual/topics/networkingdetails.html) that depend on the system and on the card.
4. For a USB DAC, in **Settings > USB** turn on **Enable USB Controller**, choose **xHCI** and add a filter for the DAC.
5. Start the machine and follow [Choose the disk](install.md#choose-the-disk). When the installation asks to remove the stick, remove the ISO from the optical drive in the **Devices** menu, then press **Restart**.

If `http://lux.local` does not open, use the address with numbers on the screen of the machine. An address that starts with `10.0.2.` means that the network is still in NAT mode: repeat step 3.
