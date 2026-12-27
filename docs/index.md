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
    <p class="lede">Play music from Lyrion Music Server or Roon on your DACs, with the upsampling, conversion and filters you choose.</p>
    <p class="licence">Free software, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0-or-later</a></p>
  </section>
  <section class="roles" id="products">
    <a class="role" href="#dsp">
      <img src="assets/home/icons/luxdsp.svg" alt="">
      <span class="role-name"><b>LuxDSP</b><span>The server</span></span>
      <span class="role-what">Receives music from Lyrion Music Server or Roon, processes it and streams it to your players.</span>
    </a>
    <a class="role" href="#players">
      <img src="assets/home/icons/luxplayer.svg" alt="">
      <span class="role-name"><b>LuxPlayer</b><span>The player</span></span>
      <span class="role-what">Plays through a DAC connected to a computer, streamer or Raspberry Pi.</span>
    </a>
    <a class="role" href="#droid">
      <img src="assets/home/icons/luxdroid.svg" alt="">
      <span class="role-name"><b>LuxDroid</b><span>Player and controller for Android</span></span>
      <span class="role-what">Plays on your phone or through a USB DAC connected to it, and controls your other players.</span>
    </a>
    <a class="role" href="#controller">
      <img src="assets/home/icons/luxcontroller.svg" alt="">
      <span class="role-name"><b>LuxController</b><span>The controller</span></span>
      <span class="role-what">Lets you browse your music and control your players from a web browser or from the Windows and macOS app. The app is also a player.</span>
    </a>
    <a class="role" href="#luxos">
      <img src="assets/home/icons/luxos.svg" alt="">
      <span class="role-name"><b>Lux OS</b><span>The all-in-one system</span></span>
      <span class="role-what">Turns a PC or Raspberry Pi into a music appliance with a media server, LuxDSP, LuxPlayer and LuxController.</span>
    </a>
    <p class="needs"><b>What you need:</b> LuxDSP and at least one player: LuxPlayer, LuxDroid or the LuxController app. Or install Lux OS and choose the services you want on a single machine.</p>
  </section>
  <section class="dsp" id="dsp">
    <div>
      <h2>LuxDSP</h2>
      <p class="say">The audio engine between your music server and your players. It handles upsampling, DSD conversion, equalization and FIR convolution, on the CPU or on a Vulkan GPU. Each player has its own output settings and DSP profile, which you set in a web browser.</p>
      <dl class="kv">
        <div><dt>Sources</dt><dd>PCM 44.1 to 768 kHz, DSD64 to DSD1024</dd></div>
        <div><dt>Output</dt><dd>Bit-perfect, or converted to PCM, DSD or Opus</dd></div>
        <div><dt>Filters</dt><dd>Equalizer, FIR convolution, equalizer curve, biquad, gain, delay, crossfeed; up to 64 per profile</dd></div>
        <div><dt>CPU</dt><dd>64-bit float, or double-double (about 106 bits)</dd></div>
        <div><dt>Vulkan GPU</dt><dd>32-bit float, 64-bit float or double-double</dd></div>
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
        <p>A command-line player for computers and streamers. It finds LuxDSP on the network, reports the sample rates and DSD formats your DAC supports, and plays through the DAC you select in LuxDSP. With hardware or fixed volume, the DAC receives exactly what LuxDSP sends.</p>
        <div class="cmd">luxplayer</div>
        <a class="more" href="luxplayer/install/">LuxPlayer guide</a>
      </div>
    </div>
  </section>
  <section class="panel" id="droid">
    <div class="panel-text">
      <h2>LuxDroid</h2>
      <p class="say">A player and remote control for Android. Browse and search your Lyrion Music Server or Roon library, manage the queue, and play on your phone or on any other player.</p>
      <dl class="kv">
        <div><dt>USB DAC</dt><dd>Custom bit-perfect USB driver</dd></div>
        <div><dt>Other outputs</dt><dd>Built-in DAC, Bluetooth and any other Android audio device, with a choice of nine Android drivers</dd></div>
        <div><dt>In the car</dt><dd>Android Auto, with browsing, voice search and playback controls</dd></div>
        <div><dt>LuxDSP</dt><dd>Output settings, profiles and signal path, right in the app</dd></div>
        <div><dt>Away from home</dt><dd>Remote access to LuxDSP, with Opus streaming over mobile data</dd></div>
      </dl>
      <a class="more first" href="luxdroid/home/">LuxDroid guide</a>
    </div>
    <div class="screens">
      <figure><img src="assets/home/luxdroid-home.jpg" alt="LuxDroid, Home"></figure>
      <figure class="lit"><img src="assets/home/luxdroid-signal-path.jpg" alt="LuxDroid, signal path"></figure>
      <figure><img src="assets/home/luxdroid-player.jpg" alt="LuxDroid, Player"></figure>
    </div>
  </section>
  <section class="panel" id="controller">
    <div class="panel-text">
      <h2>LuxController</h2>
      <p class="say">Your library and players on the big screen. Search, build playlists, manage the queue and control playback from a web browser or from the Windows and macOS app, which can also play on that computer.</p>
      <dl class="kv">
        <div><dt>Library</dt><dd>Lyrion Music Server or Roon, including streaming services and radio</dd></div>
        <div><dt>Players</dt><dd>Every player connected to LuxDSP, each with its own queue, volume and signal path</dd></div>
        <div><dt>Runs on</dt><dd>Windows, macOS, Linux, FreeBSD, Docker and Lux OS</dd></div>
        <div><dt>Where</dt><dd>At home, or away from home over a VPN</dd></div>
      </dl>
      <a class="more first" href="luxcontroller/install/">LuxController guide</a>
    </div>
    <figure class="shot"><img src="assets/screenshots/luxcontroller-home.png" alt="The Home page of LuxController"></figure>
  </section>
  <section class="panel" id="luxos">
    <div class="panel-text">
      <h2>Lux OS</h2>
      <p class="say">An operating system that turns a PC or Raspberry Pi into a music appliance: music storage, media server, LuxDSP, LuxController and LuxPlayer, all managed from a web browser.</p>
      <dl class="kv">
        <div><dt>Media server</dt><dd>Lyrion Music Server or, on a PC, Roon Server</dd></div>
        <div><dt>Music</dt><dd>Attached disks, a NAS or, on a PC, a ZFS archive that keeps playing if a disk fails</dd></div>
        <div><dt>Maintenance</dt><dd>Disk health monitoring, updates and scheduled backups</dd></div>
        <div><dt>Away from home</dt><dd>Remote access to LuxDSP</dd></div>
        <div><dt>Runs on</dt><dd>64-bit Intel and AMD PCs, virtual machines, Raspberry Pi 3, 4, 5 and Zero 2 W</dd></div>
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
