---
template: "requirements.html"
title: "Requirements"
hide:
  - toc
---

# Requirements

These are the requirements for a PC. For a Raspberry Pi, see [Raspberry Pi](raspberry-pi.md).

<div id="lux-req" class="lux-req" hidden></div>

## Every PC

- A 64-bit Intel or AMD processor from 2013 or later
- Secure Boot turned off
- A disk of at least 32 GB, used only by Lux OS
- A free USB port for the installation stick

## Archive disks

- CMR disks of the same size
- Connected through SATA, NVMe or an HBA; RAID controllers must be in HBA or IT mode

## Graphics card

| Maker | Works with LuxDSP |
|---|---|
| NVIDIA | GeForce GTX 16, RTX 20 and later |
| AMD | Ryzen with integrated graphics, Radeon RX 400 and later |
| Intel | Integrated graphics from 6th generation Core onward, N100, Arc |

## Network

| | Supported | Not supported |
|---|---|---|
| Ethernet | Intel, Realtek, Broadcom, Marvell (Aquantia), Mellanox, Qualcomm; USB adapters | Realtek RTL8127 (10 Gbit/s) |
| Wi-Fi | Intel, including BE200 and BE201; Realtek, MediaTek, Qualcomm Atheros, recent Broadcom | Broadcom with the **b43** or **wl** driver, Intel PRO/Wireless 2100 and 2200, some Realtek USB adapters |
