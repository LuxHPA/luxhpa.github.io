---
template: "home.html"
title: "Home"
hide:
  - navigation
  - toc
  - path
---

## What LuxHPA is

LuxHPA brings the music of Lyrion Music Server or Roon to your DACs, with the conversion and the correction you choose for each player.

![The signal chain: music server, LuxDSP, players, DACs](assets/signal-chain.svg){ .lux-chain }

## The components

**LuxDSP** is the server. It receives the stream of the music server, processes it with sox_ng2 on the CPU or on a Vulkan GPU, and delivers it to the players. You manage it from the browser: see the [LuxDSP guide](luxdsp/players.md).

**LuxPlayer** is the player for Linux, macOS, FreeBSD and Windows. It runs from the command line and plays on ALSA, CoreAudio, OSS, WASAPI, ASIO or stdout: see the [LuxPlayer guide](luxplayer/devices-and-outputs.md).

**LuxDroid** is the player and the remote for Android. It drives a USB DAC with its own driver, browses the library of the music server, and holds the queue and the playback commands: see the [LuxDroid guide](luxdroid/home.md).

## Download

<div class="lux-downloads" markdown="0">
  <section class="lux-download" data-repo="luxdsp">
    <h3>LuxDSP</h3>
    <p class="lux-release" data-release>Latest release</p>
    <div class="lux-buttons">
      <a class="md-button" data-os="any" href="install/luxdsp/lms-plugin/">LMS plugin</a>
      <a class="md-button" data-os="windows" data-asset="luxdsp-windows-x86_64.msi" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-x86_64.msi">Windows x64 · MSI</a>
      <a class="md-button" data-os="windows" data-asset="luxdsp-windows-arm64.msi" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-arm64.msi">Windows ARM64 · MSI</a>
      <a class="md-button" data-os="macos" data-asset="luxdsp-macos-arm64.dmg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-arm64.dmg">macOS Apple Silicon · DMG</a>
      <a class="md-button" data-os="macos" data-asset="luxdsp-macos-x86_64.dmg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-x86_64.dmg">macOS Intel · DMG</a>
      <a class="md-button" data-os="linux" data-asset="luxdsp-amd64.deb" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-amd64.deb">Linux x86_64 · deb</a>
      <a class="md-button" data-os="linux" data-asset="luxdsp-x86_64.rpm" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-x86_64.rpm">Linux x86_64 · rpm</a>
      <a class="md-button" data-os="linux" data-asset="luxdsp-arm64.deb" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-arm64.deb">Linux ARM64 · deb</a>
      <a class="md-button" data-os="linux" data-asset="luxdsp-aarch64.rpm" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-aarch64.rpm">Linux ARM64 · rpm</a>
      <a class="md-button" data-os="freebsd" data-asset="luxdsp-freebsd-x86_64.pkg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg">FreeBSD x86_64 · pkg</a>
      <a class="md-button" data-os="any" href="install/luxdsp/docker/">Docker</a>
    </div>
    <a class="lux-all-releases" href="https://github.com/LuxHPA/luxdsp/releases">All releases</a>
  </section>
  <section class="lux-download" data-repo="luxplayer">
    <h3>LuxPlayer</h3>
    <p class="lux-release" data-release>Latest release</p>
    <div class="lux-buttons">
      <a class="md-button" data-os="windows" data-asset="luxplayer-windows-x64.zip" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip">Windows x64 · zip</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-amd64.deb" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-amd64.deb">Linux x64 · deb</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-x86_64.rpm" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-x86_64.rpm">Linux x64 · rpm</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-linux-x64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-linux-x64.tar.gz">Linux x64 · tar.gz</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-arm64.deb" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-arm64.deb">Linux ARM64 · deb</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-aarch64.rpm" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-aarch64.rpm">Linux ARM64 · rpm</a>
      <a class="md-button" data-os="linux" data-asset="luxplayer-linux-arm64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-linux-arm64.tar.gz">Linux ARM64 · tar.gz</a>
      <a class="md-button" data-os="macos" data-asset="luxplayer-macos-arm64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz">macOS Apple Silicon · tar.gz</a>
      <a class="md-button" data-os="freebsd" data-asset="luxplayer-freebsd-x64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.tar.gz">FreeBSD x64 · tar.gz</a>
    </div>
    <a class="lux-all-releases" href="https://github.com/LuxHPA/luxplayer/releases">All releases</a>
  </section>
  <section class="lux-download" data-repo="luxdroid">
    <h3>LuxDroid</h3>
    <p class="lux-release" data-release>Latest release</p>
    <div class="lux-buttons">
      <a class="md-button" data-os="android" data-asset="luxdroid.apk" href="https://github.com/LuxHPA/luxdroid/releases/latest/download/luxdroid.apk">Android · APK</a>
    </div>
    <a class="lux-all-releases" href="https://github.com/LuxHPA/luxdroid/releases">All releases</a>
  </section>
</div>

## Quickstart

1. **Install LuxDSP** on a computer of your home network: [installation](install/index.md).
2. **Start LuxDSP for the first time**: choose the music server and check the DSP engine in [first start](install/first-start.md).
3. **Start a player**: [LuxPlayer](install/luxplayer/install.md) on a computer or a streamer, [LuxDroid](install/luxdroid.md) on an Android phone. The player appears in **Players**.
4. **Choose output and profile** for the player: [Output](luxdsp/output.md) sets the conversion, [Players](luxdsp/players.md#assign-a-dsp-profile) assigns a DSP profile.

---

[For developers](developers.md): the repositories of the suite, with their build instructions, the man pages of the two programs and the protocol specifications. LuxHPA is free software, released under the [GNU General Public License v3.0 or later](https://www.gnu.org/licenses/gpl-3.0.html).
