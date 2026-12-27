# For developers

Each component of Lux High Precision Audio lives in its own repository under [github.com/LuxHPA](https://github.com/LuxHPA). The repositories build side by side: clone them in the same folder. Each one holds its build instructions in `README.md`. LuxDSP, LuxController and LuxPlayer have a man page, also in the release packages; luxprotocol and luxroonbroker hold the specifications of the protocols they implement.

| Repository | Content | Documentation |
|---|---|---|
| [luxdsp](https://github.com/LuxHPA/luxdsp) | The LuxDSP server, its web admin, the LMS plugin and the packages | [luxdsp(8)](https://github.com/LuxHPA/luxdsp/blob/master/docs/luxdsp.pdf) |
| [luxcontroller](https://github.com/LuxHPA/luxcontroller) | LuxController, the web controller, and its packages | [luxcontroller(8)](https://github.com/LuxHPA/luxcontroller/blob/master/docs/luxcontroller.pdf) |
| [luxplayer](https://github.com/LuxHPA/luxplayer) | LuxPlayer, the command-line player, and its service files | [luxplayer(1)](https://github.com/LuxHPA/luxplayer/blob/master/docs/luxplayer.pdf) |
| [luxdroid](https://github.com/LuxHPA/luxdroid) | LuxDroid, the Android app | |
| [luxos](https://github.com/LuxHPA/luxos) | Lux OS, the appliance: the system image, its installer and LuxAdmin | |
| [luxprotocol](https://github.com/LuxHPA/luxprotocol) | The protocol between LuxDSP and the players, with its full specification | [PROTOCOL.md](https://github.com/LuxHPA/luxprotocol/blob/master/docs/PROTOCOL.md) |
| [luxoutput](https://github.com/LuxHPA/luxoutput) | The audio output library in Rust, with its C interface, the .NET binding and the Android drivers | |
| [luxapi](https://github.com/LuxHPA/luxapi) | The types of the HTTP API and of the live hub, shared by LuxDSP, its admin, LuxController and LuxDroid | |
| [luxslimproto](https://github.com/LuxHPA/luxslimproto) | The SlimProto messages LuxDSP uses to receive the stream of the music server | |
| [luxroonbroker](https://github.com/LuxHPA/luxroonbroker) | The Roon library: discovery and remoting session with the Roon Core | [ROON_PROTOCOL.md](https://github.com/LuxHPA/luxroonbroker/blob/master/docs/ROON_PROTOCOL.md) |
| [luxdesign](https://github.com/LuxHPA/luxdesign) | The design system: tokens, fonts, icons and the brand mark | |

Contributions follow [CONTRIBUTING.md](https://github.com/LuxHPA/.github/blob/main/CONTRIBUTING.md).

## License

Every repository is released under the GNU General Public License v3.0 or later. luxroonbroker also keeps the MIT license of the project it derives from, in `LICENSE.roon-api-reverse-engineering`.
