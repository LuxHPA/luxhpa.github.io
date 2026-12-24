# Screen and recovery

## The screen

A screen connected to the PC shows the address of each service.

![The screen of an appliance with LuxDSP and LMS](../assets/screenshots/luxos-console-screen.png)

With **Network not connected**, check the Ethernet cable and the router, then [configure the network](#configure-the-network).

![The screen without a network](../assets/screenshots/luxos-console-no-network.png)

## Recovery menu

With a keyboard, **Alt+F2** opens the menu and **Alt+F1** goes back to the addresses.

![The Recovery menu](../assets/screenshots/luxos-console-menu.png)

| Problem | Item |
|---|---|
| Admin does not open after a change of address, or with a new router | **Reset Ethernet to DHCP** |
| The screen shows an address and Admin does not open | **Restart Docker**, then **Reboot** |
| Fixed address or Wi-Fi | [**Configure network**](#configure-the-network) |

![The confirmation of the reset](../assets/screenshots/luxos-console-reset-ethernet.png)

## Configure the network

**Configure network** opens the network tool. Arrows and **Tab** move, **Enter** chooses, **Space** ticks. The keyboard has the American layout.

![The network tool](../assets/screenshots/luxos-console-network.png){ width="360" }

### Fixed address on Ethernet

1. In **Edit a connection** choose the connection under **Ethernet**, then **Edit...**.

    ![The list of the connections](../assets/screenshots/luxos-console-network-connections.png){ width="420" }

2. On **IPv4 CONFIGURATION** change **Automatic** to **Manual**, then choose **Show**.
3. Write **Addresses**, such as `192.168.1.50/24`, **Gateway** and **DNS servers**, usually the address of the router.

    ![A fixed address in the network tool](../assets/screenshots/luxos-console-network-static.png)

4. Choose **OK**, then **Back**.
5. In **Activate a connection** choose the same connection, **Deactivate**, then **Activate**.

    ![The active connection](../assets/screenshots/luxos-console-network-activate.png){ width="440" }

### Wi-Fi

1. In **Activate a connection** choose your network under **Wi-Fi** and press **Activate**.
2. Write the password and choose **OK**.

For a hidden network or a fixed address:

1. In **Edit a connection** choose **Add**, **Wi-Fi**, **Create**.
2. Write **SSID**, **Security** and **Password**, and **IPv4 CONFIGURATION** for a fixed address.
3. Choose **OK**, then activate it in **Activate a connection**.

If no network appears, see the [supported cards](requirements.md#network).

## Enable SSH

1. Choose **Enable SSH** and write a password of at least 8 characters, twice.

    ![The password of SSH](../assets/screenshots/luxos-console-ssh.png)

2. Type one of the commands shown in the terminal of your computer. The user is `lux`.

    ![The commands to connect](../assets/screenshots/luxos-console-ssh-on.png)

**Disable SSH** turns it off.
