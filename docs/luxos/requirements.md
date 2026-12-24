---
template: "requirements.html"
title: "Requirements"
hide:
  - toc
---

# Requirements

<div id="lux-req" class="lux-req" hidden></div>

## Every PC

- 64-bit Intel or AMD processor, from about 2013 on
- Secure Boot off
- System disk of 32 GB or more, for Lux OS alone
- A free USB port for the installation stick

## Disks of an archive

- CMR disks of equal size
- SATA, NVMe or an HBA; a RAID controller in HBA or IT mode

## Graphics card

| Maker | Works with LuxDSP |
|---|---|
| NVIDIA | GeForce GTX 16, RTX 20 and later |
| AMD | Ryzen with graphics, Radeon RX 400 and later |
| Intel | Graphics of the 6th generation Core and later, N100, Arc |

## Network

| | Supported | Not supported |
|---|---|---|
| Ethernet | Intel, Realtek, Broadcom, Marvell (Aquantia), Mellanox, Qualcomm; USB adapters | Realtek RTL8127 (10 Gbit/s) |
| Wi-Fi | Intel, up to BE200 and BE201; Realtek, MediaTek, Qualcomm Atheros, recent Broadcom | Broadcom with the **b43** or **wl** driver, Intel PRO/Wireless 2100 and 2200, some Realtek USB adapters |
