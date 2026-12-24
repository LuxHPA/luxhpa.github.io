# Troubleshooting

Find the symptom, then follow the link to the procedure. Two places tell most of what is wrong: [Alerts](settings.md#alerts) in Admin, and the [screen of the PC](console.md), which works without the network too.

## Installation

| What happens | What to do |
|---|---|
| The PC does not start from the stick | Choose the stick in the boot menu of the PC and turn Secure Boot off: [Start from the stick](install.md#start-from-the-stick) |
| *Network not connected* | Connect the Ethernet cable and wait for the address. Without Ethernet, write the Wi-Fi network on the stick: [Network file](installation-stick.md#network-file) |
| *network.txt, line …* | That line of the file is wrong; the message says how to write it. Nothing was erased. Correct it on a computer: [Network file](installation-stick.md#network-file) |
| *No disks*, or a disk is missing | Check its cables. If the disks are behind a RAID controller, set it to HBA or IT mode: [Music disks](requirements.md#music-disks) |
| *Smaller than …* on a disk | It is too small for the system: [System disk](requirements.md#system-disk) |
| *… does not match its SHA-256: the stick is damaged* | Write the [stick](installation-stick.md) again, or use another one |
| *… the disk is faulty* | The system disk does not read back what was written. Use another disk |
| *Connection to the stick lost* | The browser has lost the PC being installed. Check that it is on and connected to the network: the page comes back by itself |
| After the installation the installer opens again | Take the stick out and restart: [Restart](install.md#restart) |

## The address does not open

First look at the [screen of the PC](console.md): it shows the name and the IP address.

| What happens | What to do |
|---|---|
| `lux.local` does not open | After the first setup the name is the one you chose, such as `lux-living-room.local` |
| The name does not open, on Windows or Android above all | Use the IP address, such as `http://192.168.1.50`. Names ending in `.local` do not work on every device or network |
| The browser warns, or looks for an `https` page | Type the address with `http://` in front |
| The screen of the PC shows no address | Check the Ethernet cable and the router. If you had set an address by hand, choose **Reset Ethernet to DHCP** in the [recovery menu](console.md#recovery-menu) |
| The address is right and nothing opens | The computer or the phone must be on the same network as the appliance: guest Wi-Fi and VPNs keep them apart |
| *Connection to Lux OS lost* | The PC is off, restarting or without network. The page comes back by itself; otherwise reload it |

## First setup

| What happens | What to do |
|---|---|
| **Network** stays on **Applying…** after a change of address | The appliance is already at the new address: open the link next to **New address**, or the address on the [screen of the PC](console.md) |
| *Network not changed* with a Wi-Fi network | Usually the password is wrong: type it again. For WPA3 and hidden networks, see [Network](first-setup.md#2-network) |
| *No disks available* in **Music** | Every disk is in use, or the PC does not see it. Check the cables, then the [Music disks](requirements.md#music-disks) |
| *Check not completed* on the graphics card | [Graphics card](first-setup.md#7-graphics-card). LuxDSP also works on the processor |
| An installation stops with a reason | The services come from the internet: check the connection, then **Try again**. It goes on from that step |

## Admin and the services

| What happens | What to do |
|---|---|
| *Docker unreachable*, or services in the **Unknown** state | On the screen of the PC, open the [recovery menu](console.md#recovery-menu) with Alt+F2 and choose **Restart Docker**. If it does not help, restart the PC |
| **Not reachable** next to **Available** | The versions could not be read: check the internet connection, then **Check for updates** |
| **Install** is off on a media server | The other one is installed: [Change the media server](services.md#change-the-media-server) |
| *… not updated* | The previous version goes on working. Read the reason and try again: [Update](services.md#update) |
| The upload of an update is refused | [Upload an update file](updates.md#upload-an-update-file) |
| After an update the version is still the old one | The new one has not started yet, or the PC went back: [When the new version does not work](updates.md#when-the-new-version-does-not-work) |

## Music

| What happens | What to do |
|---|---|
| A disk is not in **Volume** | Its file system is not accepted, or it is already in use: [Attached storage](music.md#attached-storage) |
| A source shows **—** in place of its space | The disk or the NAS was missing at the start. Connect it or turn it on, then restart the PC |
| *The server does not answer*, *Wrong user or password*, *The share is not on the server* | [Network share](music.md#network-share) |
| The home share does not open | Use the IP address, and type the user and password set in Admin: [Open it](music.md#open-it) |
| New albums do not appear | They have to be inside the folder of a source, and the media server has to scan: [New music in the media server](music.md#new-music-in-the-media-server) |
| The system disk fills up | Look for music kept in the folder `system-disk` of the share, and move it into an archive or another disk: [Copy the music](music.md#copy-the-music) |
| An archive is **Not protected** | [Replace a disk](archives.md#replace-a-disk) |
| An archive is **Unavailable** | [Archive unavailable](archives.md#archive-unavailable) |

## Listening

| What happens | What to do |
|---|---|
| The player of the PC does not play | It has to be activated in LuxDSP: [Activate the player](listen.md#activate-the-player) |
| The DAC appears several times in the list of devices | Try the first entry, then the others: [Activate the player](listen.md#activate-the-player) |
| LuxDSP reads **Source: disconnected** with Roon | Roon is not set up yet: [Roon](listen.md#roon) |
| The music stops at the same time every week or day | It is the backup, which stops the services: change its **Time** in [Backup](backup.md#destination) |
| No sound, dropouts or messages in LuxDSP | [LuxDSP → Troubleshooting](../luxdsp/troubleshooting.md) |
| LuxDroid does not connect or does not play | [LuxDroid → Troubleshooting](../luxdroid/troubleshooting.md) |

## Backup and restore

| What happens | What to do |
|---|---|
| *Destination not reachable*, or a failed backup | [Make a backup](backup.md#make-a-backup) |
| *No backups found* | [If something goes wrong](backup.md#if-something-goes-wrong) |

## Remote access

Every case is in [Remote access → What can go wrong](remote-access.md#what-can-go-wrong).

## Something forgotten

| What | What to do |
|---|---|
| The name or address of the appliance | They are on the [screen of the PC](console.md) |
| A password for Admin | There is none: Admin opens to anyone on the home network, and only there |
| The password of the home share | **Manage** in [Home share](music.md#home-share) sets a new one |
| The password of SSH | [Turn SSH off and on again](settings.md#ssh) with a new one |
| The password or the authenticator of LuxDSP | Set them again from home, which does not ask for them: [LuxDSP → Remote access](../luxdsp/remote-access.md#luxdsp) |

## Still not working

On the screen of the PC, the [recovery menu](console.md#recovery-menu) restarts Docker, resets the network and turns SSH on. A PC that does not recover can be [installed again](install.md): the music disks are left alone, and a [backup](backup.md#restore) brings back the rest.
