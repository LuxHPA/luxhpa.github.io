# Screen and recovery

## The screen

If you connect a screen to the PC or the Raspberry Pi, it shows the address of each service. **Starting** means that the service does not answer yet. Its address appears when it is ready.

On a Raspberry Pi, turn on the screen first. If it stays black, restart the Raspberry Pi.

![The screen of an appliance with LuxDSP and LMS](../assets/screenshots/luxos-console-screen.png)

If it shows **Network not connected**, [configure the network](#configure-the-network).

![The screen without a network](../assets/screenshots/luxos-console-no-network.png)

## Recovery menu

Connect a keyboard and press **Alt+F2** to open the menu. Press **Alt+F1** to go back to the addresses.

![The Recovery menu](../assets/screenshots/luxos-console-menu.png)

| Problem | Choose |
|---|---|
| Admin does not open after you changed the IP address or the router | **Reset Ethernet to DHCP** |
| The screen shows an address, but Admin does not open | **Restart Docker** (PC only), then **Reboot** |
| You need a fixed IP address or Wi-Fi | [**Configure network**](#configure-the-network) |

![The confirmation of the reset](../assets/screenshots/luxos-console-reset-ethernet.png)

## Configure the network

**Configure network** opens the network tool. Use the arrow keys and **Tab** to move, **Enter** to confirm and **Space** to select a box. The keyboard uses the US layout.

![The network tool](../assets/screenshots/luxos-console-network.png){ width="360" }

### Fixed IP address on Ethernet

1. In **Edit a connection**, choose the connection under **Ethernet**, then **Edit...**.

    ![The list of the connections](../assets/screenshots/luxos-console-network-connections.png){ width="420" }

2. Next to **IPv4 CONFIGURATION**, change **Automatic** to **Manual**, then choose **Show**.
3. Enter the IP address in **Addresses**, such as `192.168.1.50/24`. In **Gateway** and **DNS servers**, enter the IP address of your router.

    ![A fixed address in the network tool](../assets/screenshots/luxos-console-network-static.png)

4. Choose **OK**, then **Back**.
5. In **Activate a connection**, select the same connection and choose **Deactivate**, then **Activate**.

    ![The active connection](../assets/screenshots/luxos-console-network-activate.png){ width="440" }

### Wi-Fi

1. In **Activate a connection**, select your network under **Wi-Fi** and choose **Activate**.
2. Enter the password and choose **OK**.

For a hidden network or a fixed IP address:

1. In **Edit a connection**, choose **Add**, then **Wi-Fi**, then **Create**.
2. Fill in **SSID**, **Security** and **Password**. For a fixed IP address, also fill in **IPv4 CONFIGURATION**.
3. Choose **OK**, then activate the network in **Activate a connection**.

If no network appears, see the [supported cards](requirements.md#network).

## Enable SSH

1. Choose **Enable SSH** and enter a password of at least 8 characters twice.

    ![The password of SSH](../assets/screenshots/luxos-console-ssh.png)

2. On your computer, open a terminal and run one of the commands shown on the screen. The user name is `lux`.

    ![The commands to connect](../assets/screenshots/luxos-console-ssh-on.png)

To turn SSH off, choose **Disable SSH**.
