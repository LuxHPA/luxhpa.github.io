---
template: "requirements.html"
title: "Requirements"
hide:
  - toc
---

# Requirements

Lux OS turns a 64-bit PC into a music appliance. What the PC needs depends on what it runs, on the size of the library and on where the music is kept: choose below, and the requirements follow each choice.

<div id="lux-req" class="lux-req" hidden></div>

**Minimum** serves the library of today. **Recommended** adds the growth you plan for and leaves room to spare. Open a requirement to see what makes it up. **Copy link** copies the address of this page with your choices in it.

## Typical setups

Choose a setup to load it in the calculator.

<!-- typical setups: written by tests/table.js -->

| Setup | | Processor | Memory | System disk | Music disks |
|---|---|---|---|---|---|
| <a href="#lux-req" data-setup="#setup:layout=playerOnly">LuxPlayer alone, music from another server</a> | Minimum<br>Recommended | 4&nbsp;cores,&nbsp;entry&nbsp;level<br>4&nbsp;cores,&nbsp;from&nbsp;2017 | 2&nbsp;GB<br>4&nbsp;GB | 32&nbsp;GB<br>64&nbsp;GB | – |
| <a href="#lux-req" data-setup="#setup:amount=1&amp;format=cd&amp;source=disk">LMS and LuxPlayer, 1 TB of CD-quality music on an attached disk</a> | Minimum<br>Recommended | 4&nbsp;cores,&nbsp;entry&nbsp;level<br>4&nbsp;cores,&nbsp;from&nbsp;2017 | 4&nbsp;GB<br>4&nbsp;GB | 32&nbsp;GB<br>64&nbsp;GB | 1&nbsp;×&nbsp;2&nbsp;TB<br>1&nbsp;×&nbsp;2&nbsp;TB |
| <a href="#lux-req" data-setup="#setup:server=roon">Roon Server and LuxPlayer, 2 TB of CD and hi-res in a mirror</a> | Minimum<br>Recommended | 4&nbsp;cores,&nbsp;from&nbsp;2017<br>4&nbsp;cores,&nbsp;from&nbsp;2017 | 4&nbsp;GB<br>8&nbsp;GB | 64&nbsp;GB<br>128&nbsp;GB | 2&nbsp;×&nbsp;3&nbsp;TB<br>2&nbsp;×&nbsp;4&nbsp;TB |
| <a href="#lux-req" data-setup="#setup:layout=serverOnly&amp;server=roon&amp;amount=8&amp;mode=raidz2&amp;players=3&amp;processing=dsd128">Roon Server, 8 TB in double parity, 3 players with DSD128 output</a> | Minimum<br>Recommended | 6&nbsp;cores,&nbsp;from&nbsp;2018<br>6&nbsp;cores,&nbsp;from&nbsp;2018 | 16&nbsp;GB<br>16&nbsp;GB | 64&nbsp;GB<br>128&nbsp;GB | 4&nbsp;×&nbsp;6&nbsp;TB<br>4&nbsp;×&nbsp;8&nbsp;TB |

<!-- end of typical setups -->

## What every appliance needs

- **A 64-bit Intel or AMD PC**, from about 2013 on, that starts from BIOS or 64-bit UEFI.
- **Secure Boot turned off** in the firmware of the PC.
- **A system disk of 32 GB or more.** The installation erases the whole disk, and the disk serves Lux OS alone.
- **A free USB port** for the installation stick.
- **A supported network card**, see [Network](#network).

Lux OS has the Linux kernel 6.12, released in November 2024. A PC with a processor, a network card or a graphics card newer than that can lack its driver.

ECC memory and a UPS are good to have. OpenZFS [recommends ECC highly and does not require it](https://openzfs.github.io/openzfs-docs/Project%20and%20Community/FAQ.html).

## Memory

The memory is the sum of what runs, measured on Lux OS: the system with Admin and Webserver, LuxDSP with each player, LuxPlayer, LMS and the cache of the archive. The figures for Roon Server come from Roon and its users. The recommended size adds 1 GB to spare. The result is the next size on sale; a total up to 5% over a size stays on that size.

### An archive and its cache

An archive uses ZFS, which keeps recently read data in memory. This cache [takes most of the free memory](https://raw.githubusercontent.com/openzfs/zfs/zfs-2.3.4/module/os/linux/zfs/arc_os.c) and gives it back when a service asks for it, so a PC with an archive shows little free memory even at rest.

The size of the archive in TB weighs little on the memory:

- OpenZFS asks for [at least 2 GB, and 8 GB or more for the best performance](https://openzfs.github.io/openzfs-docs/Project%20and%20Community/FAQ.html), whatever the TB.
- TrueNAS counts disks: [8 GB up to eight, then 1 GB for each further disk](https://www.truenas.com/docs/scale/25.10/gettingstarted/scalehardwareguide/).
- The figure of 1 GB for each TB is a [rule of thumb of Proxmox](https://pve.proxmox.com/wiki/ZFS_on_Linux), a system for virtual machines, which by default limits the same cache to 10% of the memory.

Music is read in sequence, one track after the other, and a disk delivers it many times faster than it plays. The cache helps while you browse and while the library is scanned. For the minimum the calculator counts 0.25 GB: on a PC with 4 GB the cache shrank to 0.7 GB within two seconds when a program asked for memory. For the recommended it counts 1 GB up to 4 TB of music, 2 GB up to 20 TB and 4 GB above, and at least 8 GB in all for a PC with an archive. Lux OS leaves deduplication, the feature of ZFS that needs a lot of memory, off.

### Roon Server and the library

Roon asks for [4 GB of memory, generally enough up to about 100,000 tracks, and recommends 8 GB or more](https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas). The tracks added from streaming services count as much as the files.

Users report about [5 GB in use with 107,000 tracks, and 7 to 8 GB during the nightly tasks](https://community.roonlabs.com/t/b1645-roon-2-65-ram-usage-feedback/317953), [6.5 GB with 129,000](https://community.roonlabs.com/t/b1648-roon-2-65-ram-usage-feedback/318494) and [about 25 GB with over a million](https://community.roonlabs.com/t/consider-ram-upgrade-for-large-music-collection-1000k-tracks-ref-xd5bk4/299955). The calculator follows these figures for the recommended size.

### LMS and the library

LMS takes about 0.2 GB at rest. The scan of the library is what asks for memory, up to 1.4 GB more:

| Library | Peak of the scan, up to | Time of a full scan |
|---|---|---|
| 5,000 tracks | 0.5 GB | 10 seconds |
| 20,000 tracks | 0.75 GB | 30 seconds |
| 50,000 tracks | 1.4 GB | 1 minute and a half |
| 100,000 tracks | 1.4 GB | 3 minutes |

The times are those of a Core i5 of 2023 with the music on an NVMe SSD; hard disks and network shares take longer. With 50,000 tracks and too little memory, 1.5 GB in all, the scan stopped halfway and the music with it.

Above 50,000 tracks the recommended size adds 0.5 GB for the [**Maximum** setting of **Database Memory Config**](https://lyrion.org/faq/scanning/), which LMS means for libraries of that size.

## Processor

The calculator gives the number of cores, the Intel and AMD families and the year from which they are fast enough. Any other processor serves as well when its [PassMark](https://www.cpubenchmark.net/) scores reach the points shown under **Processor**: the score of one thread, since a conversion to DSD runs mostly on one, and the score of all threads, which the players share.

One player, equalizer and long FIR filter included, takes this share of one core of a Core i5-13500, a desktop processor of 2023. At 100% the music no longer plays in real time:

| Output | One core in use |
|---|---|
| PCM up to 192 kHz | 4% |
| DSD64 | 10% |
| DSD128 | 16% |
| DSD256 | 26% |
| DSD512 | 51% |

- **DSD output** is measured with the [modulator filter](../luxdsp/output.md#modulator-filter) **Default for the rate**. Each player adds its own load.
- **DSD files** with the equalizer or a conversion add about 10% for DSD64 files.
- **CPU reference (double-double)** is about ten times heavier: DSD256 output is out of reach even for that processor.
- **Trellis search** with an order 8 modulator plays DSD64 on that processor with multithreading on. DSD128 and above are out of reach.
- **The scan of a library** keeps one core busy, so the calculator recommends at least a processor with 4 cores from 2017.
- **Roon Server** asks for a [Core i3 of the Ivy Bridge generation or later](https://help.roonlabs.com/portal/en/kb/articles/faq-what-are-the-minimum-requirements). For libraries over 250,000 tracks the calculator names a faster processor, a size that Roon [does not test](https://community.roonlabs.com/t/consider-ram-upgrade-for-large-music-collection-1000k-tracks-ref-xd5bk4/299955).

## Graphics card

LuxDSP runs on the processor, and a graphics card is optional. It helps with DSD output to several players and at high rates. The Vulkan entries of [Processing on](../luxdsp/settings.md#processing-on) need one of these:

| Maker | Works | With **Vulkan · reference** |
|---|---|---|
| NVIDIA | GeForce GTX 16, RTX 20 and later ([Turing or newer](https://docs.nvidia.com/datacenter/tesla/driver-installation-guide/610/kernel-modules.html)) | The same |
| AMD | Ryzen with graphics, Radeon RX 400 and later | The same |
| Intel | Graphics of the 6th generation Core and later, N100, Arc | 6th to 9th generation, Core Ultra, Arc B |

**Vulkan · reference** computes with 64-bit floating point, which the [Intel graphics of the 11th to 14th generation, of the N100 and of the Arc A cards lack](https://raw.githubusercontent.com/chaotic-cx/mesa-mirror/mesa-25.0.7/src/intel/dev/intel_device_info.c).

With a GeForce GTX 900, GTX 10 or older, LuxDSP runs on the processor.

## System disk

Lux OS takes 9 GB, two copies of the system included, so that an update can fall back to the previous one. The rest holds the services and their data.

- **Roon Server** keeps a database that reaches [25 GB with 224,000 tracks](https://community.roonlabs.com/t/roon-db-size-is-very-large-way-to-compress/119690). Roon [strongly recommends an SSD](https://help.roonlabs.com/portal/en/kb/articles/installing-the-roon-server-via-docker) and finds [64 GB enough, 128 or 256 GB better](https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas).
- **LMS** keeps its library and the resized covers, about 1.5 GB for 100,000 tracks. It scans faster with [its cache on an SSD](https://lyrion.org/faq/scanning/).

An SSD sold as 120, 240 or 480 GB serves as well as one of 128, 256 or 512 GB.

## Music disks

The size of the disks in an archive follows its mode:

| Mode | Disks | Space | Disks that can fail |
|---|---|---|---|
| **Single disk** | 1 | One disk | None |
| **Mirror** (ZFS mirror) | 2 or more | One disk | All but one |
| **Single parity** (RAIDZ1) | 3 or more | All but one | 1 |
| **Double parity** (RAIDZ2) | 4 or more | All but two | 2 |

From the space of the disks the calculator takes the parity, the part that [ZFS keeps for itself](https://raw.githubusercontent.com/openzfs/zfs/zfs-2.3.4/module/zfs/spa_misc.c), 1/32 up to 128 GiB, and the room to leave free. It plans to fill the archive to 80%, with a limit of 90%: OpenZFS asks to [keep more than 10% free](https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Workload%20Tuning.html), and TrueNAS finds [90% reasonable for archives of large files](https://www.truenas.com/blog/zfs-80-percent-rule/).

- **Equal sizes.** The smallest disk sets the share that every other disk gives.
- **CMR disks.** OpenZFS [advises against drive-managed SMR](https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Hardware.html), a recording technique that slows down when a disk is rebuilt. The data sheet of the disk states which it uses.
- **SATA, NVMe or an HBA.** OpenZFS [rules out hardware RAID controllers](https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Hardware.html). A controller that has an HBA or IT mode works in that mode.
- **No USB disks in an archive.** OpenZFS [counts them as unreliable](https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Hardware.html). A USB disk serves well as an attached disk or as the backup destination.
- **Double parity for large disks.** Writing 20 TB takes [about 22 hours](https://www.truenas.com/blog/raid-levels-explained/), longer while the archive is in use, and with Single parity a second failure in that time loses the archive. The calculator suggests Double parity from disks of 8 TB.

A mirror or parity protects from a broken disk. Deleted files and a lost PC need a copy of the music elsewhere: the [backup](#backup) of Lux OS leaves the music out.

## Network

At home a Gigabit cable carries any format and shortens the copy of the music: 1 TB takes about two and a half hours, and ten times as long at 100 Mbit/s. Roon wants [the server always on a cable](https://help.roonlabs.com/portal/en/kb/articles/networking-best-practices), as well as the storage it reads from.

| | Supported |
|---|---|
| Cable | Intel, Realtek, Broadcom, Marvell (Aquantia), Mellanox, Qualcomm and the other makers with a driver in Linux 6.12; USB adapters |
| Wi-Fi | Intel, up to the [BE200 and BE201](https://www.intel.com/content/www/us/en/support/articles/000005511/wireless.html); Realtek, MediaTek, Qualcomm Atheros and recent Broadcom |

These cards do not work: the Realtek RTL8127 at 10 Gbit/s, the Broadcom Wi-Fi cards that need the **b43** or **wl** driver, the Intel PRO/Wireless 2100 and 2200, and some Realtek USB Wi-Fi adapters.

### Remote access

Away from home, the upload speed of your internet connection sets the format. LuxDSP sends each listener the sound already converted, at the bitrate of the output format, and the calculator adds 30% for the minimum and doubles it for the recommended speed, which leaves room for the other uses of the line:

| Format | Bitrate | Minimum upload, one listener | Recommended |
|---|---|---|---|
| Opus | up to 0.32 Mbit/s | 0.5 Mbit/s | 1 Mbit/s |
| PCM 16-bit 44.1 kHz | 1.4 Mbit/s | 2 Mbit/s | 3 Mbit/s |
| PCM 24-bit 96 kHz | 4.6 Mbit/s | 6 Mbit/s | 10 Mbit/s |
| PCM 24-bit 192 kHz | 9.2 Mbit/s | 12 Mbit/s | 19 Mbit/s |
| DSD64 | 5.6 Mbit/s | 8 Mbit/s | 12 Mbit/s |

Remote access needs a public IP address and port 443 open on the router towards the appliance. A router whose own internet address is between 100.64.0.0 and 100.127.255.255 shares its public address with other customers (CGNAT): ask the provider for a public one.

## Backup

A backup holds the settings of the appliance and the data of its services, without the music. Roon Server makes nearly all of its size: 7 to 11 GB for each 100,000 tracks. The destination, a USB disk, a network share or an archive, needs room for the backups kept and for one more, since the new backup is written before the oldest is deleted.
