# Screen and recovery

A screen connected to the appliance shows its addresses. With a keyboard too, the **Recovery** menu repairs the network, opens SSH and restarts the PC when [Admin](overview.md#the-services) cannot be reached.

In a virtual machine the screen is the console of the hypervisor: see [Virtual machine](virtual-machine.md#install).

## The screen

![The screen of an appliance with LuxDSP and LMS](../assets/screenshots/luxos-console-screen.png)

It shows the name of the appliance and the address of each service, by name and with numbers. Use the numbers when a device does not find the name. For Roon the line reads **Roon app**, since Roon opens from there.

Screen and keyboard can be connected and removed at any time.

**Network not connected** means that the appliance has no address: check the Ethernet cable and the router, or the Wi-Fi, then [configure the network](#configure-the-network). The addresses come back by themselves.

![The screen without a network](../assets/screenshots/luxos-console-no-network.png)

## Recovery menu

1. Connect a keyboard and press **Alt+F2**.
2. Move with the arrows and press **Enter**. **Esc** closes a window.
3. **Alt+F1** goes back to the addresses.

![The Recovery menu](../assets/screenshots/luxos-console-menu.png)

| Item | What it does |
|---|---|
| **Configure network** | Opens the network tool, for a fixed address or for the Wi-Fi: see [below](#configure-the-network) |
| **Reset Ethernet to DHCP** | Brings Ethernet back to an automatic address |
| **Show addresses** | Shows the name and the address of each network card |
| **Restart Docker** | Restarts what the services run on. The music stops, and the services come back in less than a minute |
| **Enable SSH** | Turns the access by SSH on: see [below](#enable-ssh) |
| **Disable SSH** | Turns it off |
| **Reboot** | Restarts the PC |
| **Shut down** | Turns the PC off |

Items that interrupt something ask for a confirmation. The music, the settings and the services stay as they are.

**Which item to use**

- Admin does not open after a change of address: **Reset Ethernet to DHCP**.
- The screen shows an address and Admin does not open: **Restart Docker**, then **Reboot**.
- The router was replaced and the appliance had a fixed address: **Reset Ethernet to DHCP**.

### Reset Ethernet to DHCP

![The confirmation of the reset](../assets/screenshots/luxos-console-reset-ethernet.png)

Choose **Reset**. **Ethernet reset to DHCP** confirms it, and **Alt+F1** shows the new address after a few seconds. With **Ethernet reset failed** check the Ethernet cable, then try again after a **Reboot**.

## Configure the network

During the first setup the network is easier to set in its [Network step](first-setup.md#2-network). After it, the network is changed here.

**Configure network** opens *NetworkManager TUI*. Move with the arrows and with **Tab**, press **Enter** to choose, **Space** to tick a box. The keyboard has the American layout: on another keyboard some symbols are in a different place, so check what you type.

![The network tool](../assets/screenshots/luxos-console-network.png){ width="360" }

**Edit a connection** writes the settings, **Activate a connection** applies them. Leave **Set system hostname** alone: the name belongs to Lux OS, which sets it in the first setup.

### Fixed address on Ethernet

1. Choose **Edit a connection**. In the list, under **Ethernet**, choose the connection in use and then **Edit...**. When there are both **Ethernet** and **Ethernet (DHCP)**, the one in use has a `*` in **Activate a connection**.

    ![The list of the connections](../assets/screenshots/luxos-console-network-connections.png){ width="420" }

    `docker0`, under **Bridge**, serves the services: leave it as it is.

2. On **IPv4 CONFIGURATION** change **Automatic** to **Manual**, then choose **Show** on the same line.
3. Fill in the fields. Beside **Addresses** and **DNS servers** choose **Add...** to open the field:
    - **Addresses**: the address with its prefix, `192.168.1.50/24`;
    - **Gateway**: the address of the router, `192.168.1.1`;
    - **DNS servers**: usually the router too.

    ![A fixed address in the network tool](../assets/screenshots/luxos-console-network-static.png)

4. Go down to **OK** and press **Enter**, then **Back**.
5. Choose **Activate a connection**, choose the same connection and press **Deactivate**, then **Activate**: the new address becomes active.

    ![The active connection](../assets/screenshots/luxos-console-network-activate.png){ width="440" }

6. Choose **Back**, then **Quit**. **Alt+F1** shows the new address.

If the address is wrong or nothing answers, **Reset Ethernet to DHCP** brings Ethernet back to automatic.

### Wi-Fi

1. Choose **Activate a connection**. The networks in range are listed under **Wi-Fi**.
2. Choose your network and press **Activate**.
3. Write the password and choose **OK**. A `*` beside the network shows that it is connected.
4. Choose **Back**, then **Quit**. **Alt+F1** shows the address.

For a network that does not announce its name, or for a fixed address on the Wi-Fi:

1. Choose **Edit a connection**, then **Add**. Choose **Wi-Fi** and then **Create**.
2. Write the name of the network in **SSID**.
3. In **Security** choose **WPA & WPA2 Personal** or **WPA3 Personal**, and write the **Password**.
4. For a fixed address fill in **IPv4 CONFIGURATION** as for Ethernet.
5. Choose **OK**, then **Back**, and activate the connection in **Activate a connection**.

**Could not activate connection** shows the reason: nearly always the password, or a network too far away. If no Wi-Fi network appears, look for the card in the [requirements](requirements.md#network).

## Enable SSH

SSH gives a command line on the appliance, for those who know Linux. Daily use never needs it.

1. In **Recovery** choose **Enable SSH**.
2. Write a password of at least 8 characters, twice, then choose **Enable**. The American layout of the keyboard applies here too: with letters and digits alone the password is easier to type right.

    ![The password of SSH](../assets/screenshots/luxos-console-ssh.png)

3. **SSH is on** shows the commands to connect with. Type one of them in the terminal of your computer:

    ![The commands to connect](../assets/screenshots/luxos-console-ssh-on.png)

The user is `lux`, and its commands become those of the administrator with `sudo`. SSH answers the home network alone, and stays on after a restart until you turn it off with **Disable SSH**.

| Message | What to do |
|---|---|
| **At least 8 characters** | Write a longer password |
| **The passwords differ** | Write the same password in both fields |
| **SSH did not start** | Choose **Reboot**, then try again |

SSH can also be turned on from Admin, where a key can be used in place of the password: see [SSH](settings.md#ssh).
