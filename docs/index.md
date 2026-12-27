---
template: "home.html"
title: "Home"
hide:
  - navigation
  - toc
  - path
---

<div class="lux-home md-grid" id="home">
  <svg class="lux-frame" id="frame" xmlns="http://www.w3.org/2000/svg"></svg>
  <section class="hero">
    <h1 class="title">Lux</h1>
    <p class="tagline">High Precision Audio</p>
    <p class="lede">A DSP server for Lyrion Music Server and Roon, bit-perfect players <em>for Windows, macOS, Linux, FreeBSD and Android,</em> a controller, and Lux OS, an appliance for PC and Raspberry Pi.</p>
    <p class="licence">Free software, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0-or-later</a></p>
  </section>
  <section class="dsp" id="dsp">
    <div>
      <h2>LuxDSP</h2>
      <p class="say">It sits between the music server and the players: upsampling, DSD conversion, equalizer and FIR convolution, on the CPU or on a GPU with Vulkan. Each player gets its own output and DSP profile, set from the browser.</p>
      <dl class="kv">
        <div><dt>Sources</dt><dd>PCM 44.1 to 768 kHz, DSD64 to DSD1024</dd></div>
        <div><dt>Output</dt><dd>Bit-perfect, or converted to PCM, DSD or Opus</dd></div>
        <div><dt>Filters</dt><dd>Equalizer, FIR convolution, equalizer curve, biquad, gain, delay, crossfeed; up to 64 per profile</dd></div>
        <div><dt>CPU</dt><dd>64-bit float, or double-double (about 106 bits)</dd></div>
        <div><dt>GPU with Vulkan</dt><dd>32-bit float, 64-bit float or double-double</dd></div>
      </dl>
      <span class="readout">PCM 44.1 kHz 16-bit → DSD256</span><a class="more" href="luxdsp/players/">LuxDSP guide</a>
    </div>
    <figure class="shot"><img src="assets/screenshots/luxdsp-profile-editor.png" alt="The profile editor of LuxDSP"></figure>
  </section>
  <section class="players" id="players">
    <div class="grid nodes">
      <div></div>
      <div class="os" data-node><b>Windows</b><span>WASAPI · ASIO</span></div>
      <div class="os" data-node><b>macOS</b><span>CoreAudio</span></div>
      <div class="os" data-node><b>Linux</b><span>ALSA</span></div>
      <div class="os" data-node><b>FreeBSD</b><span>OSS</span></div>
      <div class="os" data-node><b>Android</b><span>LuxDroid</span></div>
      <div class="os other"></div>
    </div>
    <div class="grid band">
      <div class="lp">
        <h2>LuxPlayer</h2>
        <p>Command-line player for computers and streamers. It finds LuxDSP on the network and plays on the DAC chosen in LuxDSP, declaring the rates and DSD formats the DAC takes. With hardware or fixed volume the samples reach the DAC unchanged.</p>
        <div class="cmd">luxplayer</div>
        <a class="more" href="luxplayer/install/">LuxPlayer guide</a>
      </div>
    </div>
  </section>
  <section class="panel" id="droid">
    <div class="panel-text">
      <h2>LuxDroid</h2>
      <p class="say">Player and remote for Android. It plays what LuxDSP sends and browses the library of Lyrion Music Server or Roon: search, queue and playback controls.</p>
      <dl class="kv">
        <div><dt>USB DAC</dt><dd>Custom USB bit-perfect driver</dd></div>
        <div><dt>Other outputs</dt><dd>Built-in DAC, Bluetooth and the other devices of Android, through nine Android drivers</dd></div>
        <div><dt>In the car</dt><dd>Android Auto: browse, search by voice, playback controls</dd></div>
        <div><dt>LuxDSP</dt><dd>Output, profiles and the signal path of the phone, inside the app</dd></div>
        <div><dt>Away from home</dt><dd>Remote access to LuxDSP, Opus on the mobile network</dd></div>
      </dl>
      <a class="more first" href="luxdroid/home/">LuxDroid guide</a>
    </div>
    <div class="screens">
      <figure><img src="assets/home/luxdroid-home.jpg" alt="LuxDroid, Home"></figure>
      <figure class="lit"><img src="assets/home/luxdroid-signal-path.jpg" alt="LuxDroid, signal path of the phone"></figure>
      <figure><img src="assets/home/luxdroid-player.jpg" alt="LuxDroid, Player"></figure>
    </div>
  </section>
  <section class="panel" id="controller">
    <div class="panel-text">
      <h2>LuxController</h2>
      <p class="say">The library and the players of LuxDSP in the browser, or in an app for Windows and macOS that also plays: search, queue, playlists and playback controls.</p>
      <a class="more first" href="luxcontroller/install/">LuxController guide</a>
    </div>
    <dl class="kv">
      <div><dt>Library</dt><dd>Lyrion Music Server or Roon, with its streaming services and radio</dd></div>
      <div><dt>Players</dt><dd>Every LuxPlayer and LuxDroid of LuxDSP, each with its queue, volume and signal path</dd></div>
      <div><dt>Runs on</dt><dd>Windows, macOS, Linux, FreeBSD, Docker and Lux OS</dd></div>
      <div><dt>Where</dt><dd>On the home network, or away from home through a VPN</dd></div>
    </dl>
  </section>
  <section class="panel" id="luxos">
    <div class="panel-text">
      <h2>Lux OS</h2>
      <p class="say">An operating system that turns a PC or a Raspberry Pi into a music appliance: music storage, media server, LuxDSP, LuxController and LuxPlayer, all managed from a browser.</p>
      <dl class="kv">
        <div><dt>Media server</dt><dd>Lyrion Music Server or, on a PC, Roon Server</dd></div>
        <div><dt>Music</dt><dd>Attached disks, a NAS or, on a PC, a ZFS archive that survives a failed disk</dd></div>
        <div><dt>Maintenance</dt><dd>Disk health, updates, scheduled backups</dd></div>
        <div><dt>Away from home</dt><dd>Remote access to LuxDSP</dd></div>
        <div><dt>Runs on</dt><dd>64-bit Intel or AMD PC, virtual machine, Raspberry Pi 3, 4, 5 and Zero 2 W</dd></div>
      </dl>
      <a class="more first" href="luxos/overview/">Lux OS guide</a>
    </div>
    <figure class="shot"><img src="assets/screenshots/luxos-status-page.png" alt="The Status page of Lux OS"></figure>
  </section>
  <section class="downloads" id="downloads">
    <div class="grid dhead">
      <h2>Download</h2><span>Windows</span><span>macOS</span><span>Linux</span><span>FreeBSD</span><span>Android</span><span>Any system</span>
    </div>
    <div class="grid lux-downloads" id="matrix">
      <section class="lux-download" data-repo="luxos">
        <div class="name"><h3>Lux OS</h3><p class="lux-release" data-release>Latest release</p><a class="lux-all-releases" href="https://github.com/LuxHPA/luxos/releases">All releases</a></div>
        <div class="lux-buttons">
          <a data-os="any" data-asset="luxos.iso" href="https://github.com/LuxHPA/luxos/releases/latest/download/luxos.iso">x86_64 · ISO</a>
          <a data-os="any" data-asset="luxos-rpi.img.xz" href="https://github.com/LuxHPA/luxos/releases/latest/download/luxos-rpi.img.xz">Raspberry Pi · IMG</a>
        </div>
      </section>
      <section class="lux-download" data-repo="luxdsp">
        <div class="name"><h3>LuxDSP</h3><p class="lux-release" data-release>Latest release</p><a class="lux-all-releases" href="https://github.com/LuxHPA/luxdsp/releases">All releases</a></div>
        <div class="lux-buttons">
          <a data-os="any" href="luxdsp/install/lms-plugin/">LMS plugin</a>
          <a data-os="windows" data-asset="luxdsp-windows-x86_64.msi" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-x86_64.msi">x64 · MSI</a>
          <a data-os="windows" data-asset="luxdsp-windows-arm64.msi" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-windows-arm64.msi">ARM64 · MSI</a>
          <a data-os="macos" data-asset="luxdsp-macos-arm64.dmg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-arm64.dmg">Apple Silicon · DMG</a>
          <a data-os="macos" data-asset="luxdsp-macos-x86_64.dmg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-macos-x86_64.dmg">Intel · DMG</a>
          <a data-os="macos" href="luxdsp/install/macos/#with-homebrew">Homebrew</a>
          <a data-os="linux" data-asset="luxdsp-amd64.deb" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-amd64.deb">x86_64 · deb</a>
          <a data-os="linux" data-asset="luxdsp-x86_64.rpm" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-x86_64.rpm">x86_64 · rpm</a>
          <a data-os="linux" data-asset="luxdsp-arm64.deb" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-arm64.deb">ARM64 · deb</a>
          <a data-os="linux" data-asset="luxdsp-aarch64.rpm" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-aarch64.rpm">ARM64 · rpm</a>
          <a data-os="freebsd" data-asset="luxdsp-freebsd-x86_64.pkg" href="https://github.com/LuxHPA/luxdsp/releases/latest/download/luxdsp-freebsd-x86_64.pkg">x86_64 · pkg</a>
          <a data-os="any" href="luxdsp/install/docker/">Docker</a>
        </div>
      </section>
      <section class="lux-download" data-repo="luxcontroller">
        <div class="name"><h3>LuxController</h3><p class="lux-release" data-release>Latest release</p><a class="lux-all-releases" href="https://github.com/LuxHPA/luxcontroller/releases">All releases</a></div>
        <div class="lux-buttons">
          <a data-os="windows" data-asset="luxcontroller-windows-x86_64.msi" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-x86_64.msi">x64 · MSI</a>
          <a data-os="windows" data-asset="luxcontroller-windows-arm64.msi" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-windows-arm64.msi">ARM64 · MSI</a>
          <a data-os="macos" data-asset="luxcontroller-macos-arm64.dmg" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-arm64.dmg">Apple Silicon · DMG</a>
          <a data-os="macos" data-asset="luxcontroller-macos-x86_64.dmg" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-macos-x86_64.dmg">Intel · DMG</a>
          <a data-os="macos" href="luxcontroller/install/#with-homebrew">Homebrew</a>
          <a data-os="linux" data-asset="luxcontroller-amd64.deb" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-amd64.deb">x86_64 · deb</a>
          <a data-os="linux" data-asset="luxcontroller-x86_64.rpm" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-x86_64.rpm">x86_64 · rpm</a>
          <a data-os="linux" data-asset="luxcontroller-arm64.deb" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-arm64.deb">ARM64 · deb</a>
          <a data-os="linux" data-asset="luxcontroller-aarch64.rpm" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-aarch64.rpm">ARM64 · rpm</a>
          <a data-os="freebsd" data-asset="luxcontroller-freebsd-x86_64.pkg" href="https://github.com/LuxHPA/luxcontroller/releases/latest/download/luxcontroller-freebsd-x86_64.pkg">x86_64 · pkg</a>
          <a data-os="any" href="luxcontroller/install/#with-compose">Docker</a>
        </div>
      </section>
      <section class="lux-download" data-repo="luxplayer">
        <div class="name"><h3>LuxPlayer</h3><p class="lux-release" data-release>Latest release</p><a class="lux-all-releases" href="https://github.com/LuxHPA/luxplayer/releases">All releases</a></div>
        <div class="lux-buttons">
          <a data-os="windows" data-asset="luxplayer-windows-x64.zip" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-x64.zip">x64 · zip</a>
          <a data-os="windows" data-asset="luxplayer-windows-arm64.zip" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-windows-arm64.zip">ARM64 · zip</a>
          <a data-os="linux" data-asset="luxplayer-amd64.deb" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-amd64.deb">x64 · deb</a>
          <a data-os="linux" data-asset="luxplayer-x86_64.rpm" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-x86_64.rpm">x64 · rpm</a>
          <a data-os="linux" data-asset="luxplayer-arm64.deb" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-arm64.deb">ARM64 · deb</a>
          <a data-os="linux" data-asset="luxplayer-aarch64.rpm" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-aarch64.rpm">ARM64 · rpm</a>
          <a data-os="macos" data-asset="luxplayer-macos-arm64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-arm64.tar.gz">Apple Silicon · tar.gz</a>
          <a data-os="macos" data-asset="luxplayer-macos-x64.tar.gz" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-macos-x64.tar.gz">Intel · tar.gz</a>
          <a data-os="macos" href="luxplayer/install/#with-homebrew">Homebrew</a>
          <a data-os="freebsd" data-asset="luxplayer-freebsd-x64.pkg" href="https://github.com/LuxHPA/luxplayer/releases/latest/download/luxplayer-freebsd-x64.pkg">x64 · pkg</a>
        </div>
      </section>
      <section class="lux-download" data-repo="luxdroid">
        <div class="name"><h3>LuxDroid</h3><p class="lux-release" data-release>Latest release</p><a class="lux-all-releases" href="https://github.com/LuxHPA/luxdroid/releases">All releases</a></div>
        <div class="lux-buttons">
          <a data-os="android" data-asset="luxdroid.apk" href="https://github.com/LuxHPA/luxdroid/releases/latest/download/luxdroid.apk">APK</a>
          <a data-os="android" href="luxdroid/install/#with-obtainium">Obtainium</a>
        </div>
      </section>
    </div>
  </section>
  <a class="devline" href="developers/"><b>For developers</b><span>Repositories, build instructions, man pages and protocol specifications</span></a>
</div>
