# Virtual machine

These steps are for Proxmox VE. The [requirements](requirements.md) are the same as for a PC. [Download the ISO](installation-stick.md#1-download) first.

## Create the machine

1. In the storage that holds your ISO images, open **ISO Images**, click **Upload** and select the ISO.
2. Click **Create VM** and fill in the tabs:

    | Tab | Field | Value |
    |---|---|---|
    | **OS** | **ISO image** | `luxos-<version>.iso` |
    | **System** | **Machine** | `q35` |
    | | **BIOS** | `OVMF (UEFI)` |
    | | **Pre-Enroll keys** | **Off** |
    | | **SCSI Controller** | `VirtIO SCSI single` |
    | **Disks** | **Bus/Device** | `SCSI` |
    | | **Disk size (GiB)** | 64 (at least 32) |
    | **CPU** | **Type** | `host` |
    | **Memory** | **Minimum memory** | Same as **Memory** |
    | **Network** | **Bridge** | The bridge connected to your home network, usually `vmbr0` |

3. Click **Finish**.
4. In **Options**, set **Start at boot** to **Yes**.

## Install

1. Click **Start** and open **Console**.

    ![The console of the virtual machine with the addresses of the installation page](../assets/screenshots/luxos-stick-screen.png)

2. Open `http://lux.local` or the IP address shown in the console, and [choose the disk](install.md#choose-the-disk).
3. Click **Restart**. The [first setup](first-setup.md) opens in the browser.
4. In **Hardware**, open the CD/DVD drive and select **Do not use any media**.

![The console of the virtual machine after the installation](../assets/screenshots/luxos-console-screen-new.png)

To open the [recovery menu](console.md#recovery-menu), press **Alt+F2** in the console, or run this command on the host, replacing `100` with the ID of your virtual machine:

```bash
qm sendkey 100 alt-f2
```

| Problem | What to do |
|---|---|
| *Access Denied*, or the boot manager opens again | Remove the EFI disk and add a new one with **Pre-Enroll keys** off |
| The installation starts again | In **Options → Boot Order**, move the disk above the CD/DVD drive |
| **Network not connected**, or an address from another network | Check the **Bridge** and the VLAN of the network card |

## USB DAC

1. In **Hardware**, click **Add → USB Device**, select **Use USB Vendor/Device ID** and choose the DAC.
2. Shut down the virtual machine and start it again.

If the sound drops out, pass through the entire USB controller, following the steps for a [graphics card](#graphics-card).

## Disks for an archive

An [archive](archives.md) needs physical disks. If the storage of the host is already redundant, use a larger system disk or a network share for the music instead.

**To pass through the entire controller**, follow the steps for a [graphics card](#graphics-card).

**To pass through single disks**, run these commands on the host:

1. Find the permanent names of the disks:

    ```bash
    lsblk -o NAME,SIZE,MODEL,SERIAL
    ls -l /dev/disk/by-id/
    ```

2. Add each disk, using an unused `scsi` number, its permanent name and its serial number:

    ```bash
    qm set 100 -scsi1 /dev/disk/by-id/ata-WDC_WD40EFPX-68C6CN0_WD-WX42D83K1A7N,serial=WD-WX42D83K1A7N
    ```

3. Shut down the virtual machine and start it again.

!!! warning
    Do not use these disks on the host. Two systems writing to the same disk will destroy its data.

## Graphics card

1. In the BIOS settings of the host, turn on **VT-d** (Intel) or **IOMMU** / **AMD-Vi** (AMD).
2. Prepare the host by following the Proxmox guide to [PCI Passthrough](https://pve.proxmox.com/wiki/PCI_Passthrough).
3. With the virtual machine shut down, click **Hardware → Add → PCI Device**.
4. Select **Raw Device** and choose the card. Turn on **All Functions** and **PCI-Express**, and leave **Primary GPU** off.
