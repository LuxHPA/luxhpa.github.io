// Calculator of the Requirements page of Lux OS. Three parts: DATA, every coefficient with its origin; the
// calculation, pure functions from the choices to the requirements, exported for Node; the page, which draws the
// choices and the results inside #lux-req.
(function () {
  "use strict";

  /** Every coefficient. Units: GB = 10^9 bytes, TB = 10^12 bytes. Sources read on 24 December 2026. Measured:
   *  on Lux OS the same day, in a virtual machine with 6 threads of a Core i5-13500 and an NVMe disk */
  var DATA = {
    layouts: {
      // Lux OS: panel/LuxOs.Panel/Setup/ApplianceLayout.cs, names of Localization/Strings.resx
      allInOne: { name: "All in one", server: true, dsp: true, player: true },
      serverOnly: { name: "Server only", server: true, dsp: true, player: false },
      dspOnly: { name: "DSP only", server: false, dsp: true, player: false },
      luxOnly: { name: "Lux only", server: false, dsp: true, player: true },
      playerOnly: { name: "Player only", server: false, dsp: false, player: true }
    },

    // MB per track of 4 minutes
    formats: {
      // Computed: 256 to 320 kbit/s
      lossy: { name: "MP3 or AAC", mb: 9 },
      // Community: average of users' FLAC libraries, 820 kbit/s (Hydrogenaudio)
      cd: { name: "CD quality", mb: 25 },
      // Estimate: 70% CD, 25% 24/96, 5% 24/192
      mixed: { name: "CD and hi-res mixed", mb: 50 },
      // Official: 24/96 FLAC at 3,129 kbit/s
      // https://www.qobuz.com/be-nl/magazine/story/Hi-Fi/Bancs-d-essai/Will-my-Internet-bandwidth-be179216/
      hires: { name: "Mostly hi-res", mb: 94 },
      // Computed: DSD64 stereo, 5,645 kbit/s
      dsd: { name: "Mostly DSD", mb: 169 }
    },

    music: { maxTb: 80, maxTracks: 2000000 },

    disks: {
      // Sizes on sale, in TB
      sizes: [1, 2, 3, 4, 6, 8, 10, 12, 16, 18, 20, 22, 24],
      // Estimate: the proposal adds disks up to this number, of up to this size, then larger disks, then more disks
      preferred: { disks: 6, tb: 12 },
      // Official: 1/32 of the pool kept free by ZFS, at most 128 GiB (spa_slop_shift, spa_max_slop)
      // https://raw.githubusercontent.com/openzfs/zfs/zfs-2.3.4/module/zfs/spa_misc.c
      slopShare: 1 / 32,
      slopMaxTb: 0.137,
      // Official: above 10% free https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Workload%20Tuning.html
      // and 80%, up to 90-95% for archives https://www.truenas.com/blog/zfs-80-percent-rule/
      planned: 0.8,
      limit: 0.9,
      // Estimate: share of an attached disk (ext4, NTFS, exFAT) that takes music
      plainShare: 0.95,
      // Official: 20 TB at 250 MB/s takes about 22 hours https://www.truenas.com/blog/raid-levels-explained/
      rebuildHoursPerTb: 1.1,
      // Community: rebuilds of an archive in use https://forums.truenas.com/t/resilver-time/43151
      rebuildInUse: 3,
      // Estimate: disks from this size on call for double parity. Reason: the same TrueNAS page
      largeTb: 8
    },

    // Lux OS: panel/LuxOs.Panel/Storage/ArchiveMode.cs. parity: the disks of parity, none when every disk holds a copy
    modes: {
      single: { name: "Single disk", zfs: "ZFS single disk", min: 1, max: 1, parity: 0, fail: function () { return 0; } },
      mirror: { name: "Mirror", zfs: "ZFS mirror", min: 2, max: 4, parity: 0, fail: function (disks) { return disks - 1; } },
      raidz1: { name: "Single parity", zfs: "RAIDZ1", min: 3, max: 12, parity: 1, fail: function () { return 1; } },
      raidz2: { name: "Double parity", zfs: "RAIDZ2", min: 4, max: 12, parity: 2, fail: function () { return 2; } }
    },

    // GB
    ram: {
      sizes: [2, 4, 8, 16, 32, 64, 128, 256],
      // Estimate: a total this far over a size stays on it
      tolerance: 1.05,
      // Estimate: room of the recommended size
      spare: 1,
      // Measured: system, Docker, Admin and Webserver at rest
      base: 0.56,
      // Measured: at rest, and what a stream adds while it plays; with DSD sources a stream takes more
      dspIdle: 0.1,
      dspPerPlayer: 0.15,
      dspPerDsdPlayer: 0.3,
      // Measured: while it plays
      luxPlayer: 0.08,
      // Measured from 5,000 to 100,000 tracks: at rest, and the largest peak of a scan, which changes from run to run
      lms: 0.14,
      lmsPerThousand: 0.0007,
      lmsScan: { base: 0.32, perThousand: 0.021, most: 1.36 },
      // Official: the Maximum database cache of LMS, meant for over 50,000 tracks https://lyrion.org/faq/scanning/
      lmsLarge: { tracks: 50000, gb: 0.5 },
      // Official: 4 GB of memory for the whole server up to about 100,000 tracks
      // https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas
      roonMin: { tracks: 100000, gb: 2.5 },
      // [tracks, GB]. Community: 107,000 and 145,000 tracks https://community.roonlabs.com/t/b1645-roon-2-65-ram-usage-feedback/317953
      // 129,000 https://community.roonlabs.com/t/b1648-roon-2-65-ram-usage-feedback/318494 ; over 1,000,000
      // https://community.roonlabs.com/t/consider-ram-upgrade-for-large-music-collection-1000k-tracks-ref-xd5bk4/299955
      // The other points are interpolated
      roon: [[10000, 2.5], [50000, 4], [100000, 6], [150000, 7], [250000, 9], [500000, 14], [1000000, 25]],
      // ZFS cache. Measured: it shrinks within seconds when a service asks for memory, down to 1/32 of the total.
      // zfs is an estimate, [music in TB up to, GB]: playback reads in sequence and gains little from it
      zfsMin: 0.25,
      zfs: [[4, 1], [20, 2], [Infinity, 4]],
      // Measured: every layout without LMS runs in 1 GB. The recommended is an estimate
      floor: { min: 2, rec: 4 },
      // Official: https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas
      floorRoon: 8,
      // Official: https://openzfs.github.io/openzfs-docs/Project%20and%20Community/FAQ.html
      // and https://www.truenas.com/docs/scale/25.10/gettingstarted/scalehardwareguide/
      floorArchive: 8
    },

    cpu: {
      // PassMark single-thread rating of the measuring machine, Core i5-13500: one second of its fast thread
      pointsPerThread: 3843,
      // Estimate: the share of the processor the load may take
      margins: { min: { single: 0.8, multi: 0.7 }, rec: { single: 0.6, multi: 0.5 } },
      // Classes by cores, family and year, as makers state requirements, each with the PassMark scores its slowest
      // members reach: Celeron J4105 and J4125, Core i5-6500T and N100, Core i5-8500T, Ryzen 5 5600U and Core i5-11400,
      // Core i5-12400. https://www.cpubenchmark.net/
      // penalty: estimate, processors without AVX2
      classes: [
        { name: "4 cores, entry level", family: "Celeron, Pentium or Athlon, from 2019", single: 1050, multi: 2400, penalty: 1.5 },
        { name: "4 cores, from 2017", family: "Intel N100, Core i3 or Ryzen 3", single: 1773, multi: 4762 },
        { name: "6 cores, from 2018", family: "Core i5 or Ryzen 5", single: 1995, multi: 7722 },
        { name: "6 cores, from 2021", family: "Desktop Core i5 or Ryzen 5", single: 2829, multi: 14757 },
        { name: "6 cores, from 2023", family: "Desktop Core i5 or Ryzen 5 7000", single: 3466, multi: 18840 }
      ],
      // Lowest class for the media server, [tracks up to, class]. Official: Core i3 Ivy Bridge or later
      // https://help.roonlabs.com/portal/en/kb/articles/faq-what-are-the-minimum-requirements ; the classes of the
      // larger libraries are an estimate
      lmsFloor: 0,
      // Estimate: the lowest class recommended. A scan of the library keeps one thread busy
      recFloor: 1,
      roonFloor: [[100000, 1], [250000, 2], [Infinity, 3]],
      // CPU seconds per second of music on one fast thread of the i5-13500. t: all threads; p: the busiest thread.
      // Measured: LMS while it plays, LuxPlayer at DSD256. Roon Server is an estimate
      server: { lms: 0.01, roon: 0.1 },
      luxPlayer: 0.09,
      // Measured on the processor, equalizer and FIR of 65,536 taps included, with one thread per stream. t adds the
      // LuxDSP server, measured up to DSD256. CPU reference is measured for pcm, fir and dsd256, in proportion to the
      // rate for the others. Vulkan is an estimate of what stays on the processor
      processing: {
        none: { cpu: { t: 0.03, p: 0.03 } },
        pcm: { cpu: { t: 0.05, p: 0.03 }, cpuReference: { t: 0.13, p: 0.1 }, vulkan: { t: 0.05, p: 0.03 }, vulkanReference: { t: 0.05, p: 0.03 } },
        fir: { cpu: { t: 0.07, p: 0.04 }, cpuReference: { t: 0.26, p: 0.23 }, vulkan: { t: 0.07, p: 0.04 }, vulkanReference: { t: 0.07, p: 0.04 } },
        dsd64: { cpu: { t: 0.14, p: 0.1 }, cpuReference: { t: 0.7, p: 0.66 }, vulkan: { t: 0.09, p: 0.05 }, vulkanReference: { t: 0.09, p: 0.05 } },
        dsd128: { cpu: { t: 0.23, p: 0.16 }, cpuReference: { t: 1.4, p: 1.33 }, vulkan: { t: 0.12, p: 0.05 }, vulkanReference: { t: 0.12, p: 0.05 } },
        dsd256: { cpu: { t: 0.39, p: 0.26 }, cpuReference: { t: 2.78, p: 2.65 }, vulkan: { t: 0.18, p: 0.05 }, vulkanReference: { t: 0.18, p: 0.05 } },
        dsd512: { cpu: { t: 0.77, p: 0.51 }, cpuReference: { t: 5.56, p: 5.3 }, vulkan: { t: 0.31, p: 0.05 }, vulkanReference: { t: 0.31, p: 0.05 } }
      },
      // Measured: what a DSD64 source adds to a stream
      dsdSource: 0.09,
      // Estimate: the Opus encoder, for each listener outside
      opus: 0.02
    },

    // GB
    systemDisk: {
      sizes: [32, 64, 128, 256, 512, 1000, 2000, 4000, 8000, 12000, 16000, 20000, 24000],
      // Lux OS: 1 + 256 + 64 MiB and two slots of 4 GiB (README.md)
      system: 9,
      // Measured: container images and LuxPlayer; Roon Server includes the programs it downloads
      images: { base: 0.5, dsp: 0.38, player: 0.04, lms: 0.34, roon: 0.62 },
      // Room for the update of Lux OS and of a service, and what ext4 reserves
      free: 5,
      // Community: 25 GB for 224,000 tracks https://community.roonlabs.com/t/roon-db-size-is-very-large-way-to-compress/119690
      roon: 2,
      roonPerThousand: 0.11,
      // Community: 156 MB of library for 58,000 tracks, 900 MB of artwork for 70,000 (forums.lyrion.org)
      lms: 0.2,
      lmsPerThousand: 0.015,
      // Lux OS: InstallerOptions.cs, and the estimate of twice the space in use as recommended
      floor: { min: 32, rec: 64 },
      // Official: https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas
      floorRoon: { min: 64, rec: 128 }
    },

    // GB
    backup: {
      // Estimate: settings of Lux OS, LuxDSP and LMS
      settings: 0.1,
      // Community: a backup went from 22 to 13 GB when Roon left the artwork out
      // https://community.roonlabs.com/t/shrunk-database-size-after-1-8-build-880-update/181892
      roonPerThousand: { min: 0.07, rec: 0.11 }
    },

    // Mbit/s
    network: {
      // Computed, exact: what LuxDSP sends for each format
      remote: {
        opus: { name: "Opus", mbps: 0.32 },
        cd: { name: "PCM 16-bit 44.1 kHz", mbps: 1.411 },
        hires96: { name: "PCM 24-bit 96 kHz", mbps: 4.608 },
        hires192: { name: "PCM 24-bit 192 kHz", mbps: 9.216 },
        dsd64: { name: "DSD64", mbps: 5.645 }
      },
      // Computed: 24-bit 192 kHz for PCM, the DSD rate otherwise
      home: { none: 11.29, pcm: 9.216, fir: 9.216, dsd64: 5.645, dsd128: 11.29, dsd256: 22.579, dsd512: 45.158 },
      // Estimate: room over the bitrate, the recommended for a line shared with the rest of the home
      margins: { min: 0.3, rec: 1 },
      // Estimate: the share of a 100 Mbit/s link to fill
      fastEthernet: 70
    }
  };

  // ---------------------------------------------------------------- choices

  var SOURCES = { archive: "Archive", disk: "Attached disk", share: "Network share", system: "System disk" };
  var PROCESSING = {
    none: "Bit-perfect", pcm: "Equalizer, PCM output", fir: "Long FIR, PCM output",
    dsd64: "DSD64 output", dsd128: "DSD128 output", dsd256: "DSD256 output", dsd512: "DSD512 output"
  };
  var ENGINES = {
    cpu: "CPU", cpuReference: "CPU reference (double-double)", vulkan: "Vulkan · fast or precise", vulkanReference: "Vulkan · reference"
  };

  /** Options of a list as an object of names, from an object of entries with a name */
  function names(entries) {
    var result = {};
    Object.keys(entries).forEach(function (key) { result[key] = entries[key].name; });
    return result;
  }

  /** The choices: default, and the options or the range that a value must respect */
  var FIELDS = {
    layout: { value: "allInOne", options: names(DATA.layouts) },
    server: { value: "lms", options: { lms: "LMS", roon: "Roon Server" } },
    unit: { value: "tb", options: { tb: "TB", tracks: "Tracks" } },
    amount: { value: 2, min: 0, max: DATA.music.maxTracks },
    format: { value: "mixed", options: names(DATA.formats) },
    growth: { value: 25, options: { 0: "None", 25: "25%", 50: "50%", 100: "100%" } },
    streaming: { value: 0, min: 0, max: DATA.music.maxTracks },
    source: { value: "archive", options: SOURCES },
    mode: { value: "mirror", options: names(DATA.modes) },
    // 0: as proposed
    disks: { value: 0, min: 0, max: 12 },
    size: { value: 0, min: 0, max: 24 },
    players: { value: 1, options: { 1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6" } },
    processing: { value: "pcm", options: PROCESSING },
    engine: { value: "cpu", options: ENGINES },
    remote: { value: "off", options: Object.assign({ off: "Off" }, names(DATA.network.remote)) },
    listeners: { value: 1, options: { 1: "1", 2: "2", 3: "3", 4: "4" } },
    backup: { value: "on", options: { on: "On", off: "Off" } },
    copies: { value: 4, min: 1, max: 30 }
  };

  /** Prefix of the choices in the address of the page, apart from the anchors of the headings */
  var HASH = "#setup:";

  // ------------------------------------------------------------ calculation

  /** The first of some ascending sizes that holds an amount, or null */
  function fit(sizes, amount) {
    for (var i = 0; i < sizes.length; i++) if (sizes[i] >= amount - 1e-9) return sizes[i];
    return null;
  }

  /** The second item of the first pair whose first item reaches an amount */
  function step(pairs, amount) {
    for (var i = 0; i < pairs.length; i++) if (amount <= pairs[i][0]) return pairs[i][1];
    return pairs[pairs.length - 1][1];
  }

  /** The sums of the two columns of some lines */
  function sums(lines) {
    return lines.reduce(function (total, line) { return { min: total.min + line.min, rec: total.rec + line.rec }; }, { min: 0, rec: 0 });
  }

  /** Linear interpolation over [x, y] points, flat before the first and on the last slope after the last */
  function interpolate(points, x) {
    if (x <= points[0][0]) return points[0][1];
    var i = 1;
    while (i < points.length - 1 && x > points[i][0]) i++;
    var a = points[i - 1], b = points[i];
    return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  }

  /** A full set of valid choices from a partial or foreign one */
  function normalize(choices) {
    var state = {};
    Object.keys(FIELDS).forEach(function (key) {
      var field = FIELDS[key], given = choices ? choices[key] : undefined;
      var value = typeof field.value === "number" ? (given === "" || given === null ? NaN : Number(given)) : given;
      if (field.options) {
        state[key] = Object.prototype.hasOwnProperty.call(field.options, String(value)) ? value : field.value;
      } else {
        state[key] = isFinite(value) ? Math.min(field.max, Math.max(field.min, value)) : field.value;
      }
    });
    if (state.unit === "tb") state.amount = Math.min(state.amount, DATA.music.maxTb);
    state.disks = Math.round(state.disks);
    state.copies = Math.round(state.copies);
    if (state.size && DATA.disks.sizes.indexOf(state.size) < 0) state.size = 0;
    return state;
  }

  /** The address part of some choices: those that differ from the defaults */
  function toHash(state) {
    return HASH + Object.keys(FIELDS).filter(function (key) {
      return state[key] !== FIELDS[key].value;
    }).map(function (key) { return key + "=" + state[key]; }).join("&");
  }

  /** The choices of an address part, or null when it holds none */
  function fromHash(hash) {
    if (hash.indexOf(HASH) !== 0) return null;
    var choices = {};
    hash.slice(HASH.length).split("&").forEach(function (pair) {
      var at = pair.indexOf("=");
      if (at > 0) choices[pair.slice(0, at)] = decodeURIComponent(pair.slice(at + 1));
    });
    return normalize(choices);
  }

  /** The disks whose space an archive gives to the music: of a parity, what records of 128 KiB in sectors of 4 KiB leave */
  function dataDisks(mode, disks) {
    var parity = DATA.modes[mode].parity;
    if (!parity) return 1;
    var sectors = Math.ceil((32 + parity * Math.ceil(32 / (disks - parity))) / (parity + 1)) * (parity + 1);
    return disks * Math.floor(512 * 32 / sectors) / 512;
  }

  /** The space of an archive for files, in TB; within 0.4% of the 48 archives measured */
  function usable(mode, disks, size) {
    var raw = size * dataDisks(mode, disks);
    return raw - Math.min(raw * DATA.disks.slopShare, DATA.disks.slopMaxTb);
  }

  /** The smallest disk with which an archive holds the music within a share of its space, or null */
  function archiveSize(mode, disks, music, share) {
    return DATA.disks.sizes.filter(function (size) { return usable(mode, disks, size) * share >= music - 1e-9; })[0] || null;
  }

  /** The disks proposed for a mode: the fewest within the preferred number and size, then beyond them; null when none fit */
  function propose(mode, need) {
    var spec = DATA.modes[mode], preferred = DATA.disks.preferred;
    // A mirror gains no space from more disks
    var most = spec.parity ? spec.max : spec.min;
    for (var disks = spec.min; disks <= most; disks++) {
      var size = archiveSize(mode, disks, need, DATA.disks.planned);
      if (size && (size <= preferred.tb || disks >= Math.min(preferred.disks, most))) return { disks: disks, size: size };
    }
    return null;
  }

  /** The archive of some choices: what each mode proposes and the disks in force */
  function computeArchive(state, tb, need) {
    var proposals = {};
    Object.keys(DATA.modes).forEach(function (mode) { proposals[mode] = propose(mode, need); });
    var mode = proposals[state.mode] ? state.mode : "raidz2";
    var spec = DATA.modes[mode], proposal = proposals[mode];
    var disks = state.disks >= spec.min && state.disks <= spec.max && mode === state.mode ? state.disks : proposal.disks;
    var largest = DATA.disks.sizes[DATA.disks.sizes.length - 1];
    var recSize = archiveSize(mode, disks, need, DATA.disks.planned);
    var size = mode === state.mode && state.size ? state.size : recSize || largest;
    var space = usable(mode, disks, size);
    return {
      proposals: proposals,
      mode: mode,
      disks: disks,
      size: size,
      usable: space,
      fail: spec.fail(disks),
      minSize: archiveSize(mode, disks, tb, DATA.disks.limit),
      // Disks larger than the proposal stay as the visitor chose them
      recSize: recSize && Math.max(recSize, size),
      state: space * DATA.disks.limit < tb - 1e-9 ? "small" : space * DATA.disks.planned < need - 1e-9 ? "tight" : "fits",
      rebuildHours: need / dataDisks(mode, disks) * DATA.disks.rebuildHoursPerTb
    };
  }

  /** The memory: its lines and its two sizes, in GB */
  function computeRam(c) {
    var ram = DATA.ram, lines = [];
    function add(label, min, rec) { lines.push({ label: label, min: min, rec: rec }); }
    add("System, Admin and Webserver", ram.base, ram.base);
    if (c.layout.dsp) {
      var dsp = ram.dspIdle + (c.dsdSource ? ram.dspPerDsdPlayer : ram.dspPerPlayer) * c.players;
      add("LuxDSP, " + plural(c.players, "player"), dsp, dsp);
    }
    if (c.layout.player) add("LuxPlayer", ram.luxPlayer, ram.luxPlayer);
    if (c.layout.server && c.roon) {
      add("Roon Server", c.tracks.min <= ram.roonMin.tracks ? ram.roonMin.gb : interpolate(ram.roon, c.tracks.min), interpolate(ram.roon, c.tracks.rec));
    } else if (c.layout.server) {
      var rest = function (kind) { return ram.lms + ram.lmsPerThousand * c.tracks[kind] / 1000; };
      var scan = function (kind) { return Math.min(ram.lmsScan.most, ram.lmsScan.base + ram.lmsScan.perThousand * c.tracks[kind] / 1000); };
      add("LMS", rest("min"), rest("rec") + (c.tracks.rec > ram.lmsLarge.tracks ? ram.lmsLarge.gb : 0));
      add("LMS scan, at its peak", scan("min"), scan("rec"));
    }
    if (c.archive) add("ZFS cache", ram.zfsMin, step(ram.zfs, c.need));
    add("Spare", 0, ram.spare);

    var floors = { min: ram.floor.min, rec: Math.max(ram.floor.rec, c.roon ? ram.floorRoon : 0, c.archive ? ram.floorArchive : 0) };
    var total = sums(lines);
    function size(kind) { return fit(ram.sizes, Math.max(floors[kind], total[kind] / ram.tolerance)); }
    return { lines: lines, total: total, floors: floors, min: size("min"), rec: size("rec") };
  }

  /** The processor: the points needed and the class that has them; class null when none of the list does */
  function computeCpu(c) {
    var cpu = DATA.cpu;
    var load = c.layout.dsp ? cpu.processing[c.processing][c.engine] : { t: 0, p: 0 };
    var source = c.dsdSource ? cpu.dsdSource : 0;
    var player = c.layout.player ? cpu.luxPlayer : 0;
    var opus = c.remote === "opus" ? cpu.opus * c.listeners : 0;
    var server = c.layout.server ? cpu.server[c.roon ? "roon" : "lms"] : 0;
    var result = {};
    ["min", "rec"].forEach(function (kind) {
      var floor = c.roon ? step(cpu.roonFloor, c.tracks[kind]) : cpu.lmsFloor;
      if (kind === "rec") floor = Math.max(floor, cpu.recFloor);
      var single = cpu.pointsPerThread * Math.max(load.p + source, server, player) / cpu.margins[kind].single;
      var multi = cpu.pointsPerThread * ((load.t + source) * c.players + opus + server + player) / cpu.margins[kind].multi;
      var chosen = null;
      cpu.classes.forEach(function (entry, index) {
        var penalty = entry.penalty || 1;
        if (chosen === null && index >= floor && entry.single >= single * penalty && entry.multi >= multi * penalty) chosen = index;
      });
      result[kind] = { single: single, multi: multi, floor: floor, index: chosen };
    });
    return result;
  }

  /** The system disk: its lines and its two sizes, in GB; a size is null when the music needs more than one disk */
  function computeSystemDisk(c) {
    var disk = DATA.systemDisk, floors = c.roon ? disk.floorRoon : disk.floor;
    var images = disk.images.base + (c.layout.dsp ? disk.images.dsp : 0) + (c.layout.player ? disk.images.player : 0) +
      (c.layout.server ? disk.images[c.roon ? "roon" : "lms"] : 0);
    var result = { lines: [], floors: floors };
    function add(label, amount) { result.lines.push({ label: label, min: amount("min"), rec: amount("rec") }); }
    add("Lux OS, two copies", function () { return disk.system; });
    add("Services", function () { return images; });
    if (c.roon) add("Roon database", function (kind) { return disk.roon + disk.roonPerThousand * c.tracks[kind] / 1000; });
    else if (c.layout.server) add("LMS library and artwork", function (kind) { return disk.lms + disk.lmsPerThousand * c.tracks[kind] / 1000; });
    add("Free space", function () { return disk.free; });
    // The recommended size leaves as much room again, music apart
    var used = result.lines.reduce(function (sum, line) { return sum + line.rec; }, 0);
    add("As much again", function (kind) { return kind === "min" ? 0 : used; });
    if (c.source === "system") add("Music", function (kind) { return (kind === "min" ? c.tb : c.need) * 1000 / DATA.disks.plainShare; });
    result.total = sums(result.lines);
    ["min", "rec"].forEach(function (kind) { result[kind] = fit(disk.sizes, Math.max(floors[kind], result.total[kind])); });
    return result;
  }

  /** The backups: the size of one and the space at the destination, in GB */
  function computeBackup(c) {
    var result = { copies: c.copies };
    ["min", "rec"].forEach(function (kind) {
      var file = DATA.backup.settings + (c.roon ? DATA.backup.roonPerThousand[kind] * c.tracks[kind] / 1000 : 0);
      result[kind] = { file: file, total: file * (c.copies + 1) };
    });
    return result;
  }

  /** The links: the traffic at home and the upload outside, in Mbit/s */
  function computeNetwork(c) {
    var net = DATA.network;
    // The LuxPlayer of the appliance plays without the network
    var away = c.layout.dsp ? Math.max(0, c.players - (c.layout.player ? 1 : 0)) : 0;
    var home = c.layout.dsp ? away * net.home[c.processing] : net.home.none;
    var reads = c.source === "share" || !c.layout.server && c.layout.dsp ? c.players * net.home.none : 0;
    function upload(margin) {
      var mbps = c.listeners * net.remote[c.remote].mbps * (1 + margin);
      return mbps < 1 ? Math.ceil(mbps * 2) / 2 : Math.ceil(mbps);
    }
    return {
      players: away, home: home, reads: reads, gigabit: home + reads > net.fastEthernet,
      upload: c.remote === "off" ? null : { min: upload(net.margins.min), rec: upload(net.margins.rec) }
    };
  }

  /**
   * The requirements of some choices.
   * @param {object} choices any subset of FIELDS
   * @returns {object} the choices in force and each requirement, in numbers
   */
  function compute(choices) {
    var state = normalize(choices), layout = DATA.layouts[state.layout];
    var perTb = 1e6 / DATA.formats[state.format].mb;
    var tb = !layout.server ? 0 : state.unit === "tb" ? state.amount : state.amount / perTb;
    // A library given in tracks can pass the largest size
    tb = Math.min(tb, DATA.music.maxTb);
    var own = tb * perTb;
    var roon = layout.server && state.server === "roon";
    var streaming = roon ? state.streaming : 0;
    var c = {
      state: state,
      layout: layout,
      roon: roon,
      tb: tb,
      ownTracks: own,
      // The minimum serves the library of today, the recommended the library once grown
      tracks: { min: own + streaming, rec: own * (1 + state.growth / 100) + streaming },
      need: tb * (1 + state.growth / 100),
      source: layout.server ? state.source : null,
      processing: state.processing,
      engine: state.processing === "none" ? "cpu" : state.engine,
      remote: layout.dsp ? state.remote : "off",
      listeners: state.listeners,
      copies: state.copies
    };
    // The listeners outside are players too
    c.players = layout.dsp ? Math.max(state.players, c.remote === "off" ? 1 : state.listeners) : 1;
    c.dsdSource = layout.server && layout.dsp && c.processing !== "none" && state.format === "dsd";
    c.vulkan = layout.dsp && c.engine.indexOf("vulkan") === 0;
    c.archive = c.source === "archive" ? computeArchive(state, tb, c.need) : null;
    c.ram = computeRam(c);
    c.cpu = computeCpu(c);
    c.systemDisk = computeSystemDisk(c);
    c.attached = c.source === "disk" ? { min: attached(tb), rec: attached(c.need) } : null;
    c.backup = state.backup === "on" ? computeBackup(c) : null;
    c.network = computeNetwork(c);
    return c;
  }

  /** The attached disks that hold some TB */
  function attached(tb) {
    var sizes = DATA.disks.sizes, largest = sizes[sizes.length - 1] * DATA.disks.plainShare;
    var disks = Math.max(1, Math.ceil(tb / largest));
    return { disks: disks, size: fit(sizes, tb / disks / DATA.disks.plainShare) };
  }

  // ------------------------------------------------------- numbers and words

  function count(number) { return Math.round(number).toLocaleString("en-US"); }
  function plural(number, word) { return number + " " + word + (number === 1 ? "" : "s"); }
  function decimals(number) { return number.toLocaleString("en-US", { maximumFractionDigits: number < 100 ? 1 : 0 }); }
  function gb(number) { return number >= 1000 ? decimals(number / 1000) + " TB" : decimals(number) + " GB"; }
  function tbText(number) { return number > 0 && number < 0.1 ? gb(number * 1000) : decimals(number) + " TB"; }
  function failures(disks) { return disks ? plural(disks, "disk") + " can fail" : "No disk can fail"; }
  function diskText(disks, size) { return disks + " × " + size + " TB"; }

  /** Space of a backup destination, rounded up to a number easy to read */
  function roundSpace(space) { return space < 10 ? Math.ceil(space) : Math.ceil(space / 5) * 5; }

  /** What the page writes of the requirements: rows with their two values and lines, and the notes */
  function describe(c) {
    var rows = [], notes = [];
    function row(key, label, min, rec, lines) { rows.push({ key: key, label: label, min: min, rec: rec, lines: lines }); }

    var classes = DATA.cpu.classes;
    function processor(kind) {
      var index = c.cpu[kind].index;
      return index === null ? { value: "High-end desktop", detail: "More than a desktop Core i5 of 2023" } : { value: classes[index].name, detail: classes[index].family };
    }
    function offer(kind) {
      var entry = classes[c.cpu[kind].index];
      return entry ? count(entry.single) + " / " + count(entry.multi) : "–";
    }
    var cpuLines = [
      { label: "One thread, points needed", min: count(c.cpu.min.single), rec: count(c.cpu.rec.single) },
      { label: "All threads, points needed", min: count(c.cpu.min.multi), rec: count(c.cpu.rec.multi) },
      { label: "Slowest of this class, one / all", min: offer("min"), rec: offer("rec"), total: true }
    ];
    if (c.roon) cpuLines.push({ label: "Lowest for Roon Server", min: classes[c.cpu.min.floor].name, rec: classes[c.cpu.rec.floor].name });
    row("cpu", "Processor", processor("min"), processor("rec"), cpuLines);
    if (c.cpu.min.index === null) notes.push(["warn", PROCESSING[c.processing] + " on " + ENGINES[c.engine] + ": too heavy to play in real time"]);
    else if (c.cpu.rec.index === null) notes.push(["warn", "Processor with little room to spare"]);

    /** The lines of a sum in GB, with its total and its floors */
    function sumLines(sum) {
      function amount(number) { return number ? gb(number) : "–"; }
      return sum.lines.map(function (line) { return { label: line.label, min: amount(line.min), rec: amount(line.rec) }; }).concat([
        { label: "Total", min: gb(sum.total.min), rec: gb(sum.total.rec), total: true },
        { label: "Never under", min: gb(sum.floors.min), rec: gb(sum.floors.rec) }
      ]);
    }
    var ramLines = sumLines(c.ram);
    if (c.layout.server) ramLines.unshift({ label: "Tracks in the library", min: count(c.tracks.min), rec: count(c.tracks.rec) });
    row("ram", "Memory", { value: gb(c.ram.min) }, { value: gb(c.ram.rec) }, ramLines);

    var disk = c.systemDisk;
    var largest = DATA.systemDisk.sizes[DATA.systemDisk.sizes.length - 1];
    function systemSize(size) { return size ? { value: gb(size), detail: c.roon ? "SSD" : undefined } : { value: "Over " + gb(largest) }; }
    var recDisk = systemSize(disk.rec);
    if (disk.rec) recDisk.detail = "SSD";
    row("system", "System disk", systemSize(disk.min), recDisk, sumLines(disk));
    if (!disk.min || !disk.rec) notes.push(["warn", "Too much music for the system disk: keep it in an archive"]);

    if (c.archive) {
      var a = c.archive, name = DATA.modes[a.mode].name;
      row("disks", "Music disks",
        a.minSize ? { value: diskText(a.disks, a.minSize), detail: name } : { value: "More disks" },
        a.recSize ? { value: diskText(a.disks, a.recSize), detail: name } : { value: "More disks" },
        [
          { label: "Music, with growth", min: tbText(c.tb), rec: tbText(c.need) },
          { label: "Space of the archive", min: a.minSize ? tbText(usable(a.mode, a.disks, a.minSize)) : "–", rec: a.recSize ? tbText(usable(a.mode, a.disks, a.recSize)) : "–" },
          { label: "Filled up to", min: DATA.disks.limit * 100 + "%", rec: DATA.disks.planned * 100 + "%" },
          { label: "Disks that can fail", min: String(a.fail), rec: String(a.fail) }
        ].concat(a.fail ? [{ label: "Rebuild of a disk", min: "–", rec: hours(a.rebuildHours) + " to " + hours(a.rebuildHours * DATA.disks.rebuildInUse) }] : []));
      notes.push(["info", "CMR disks of equal size, on SATA or an HBA"]);
      if (a.mode === "single") notes.push(["warn", "One copy of the music: keep another elsewhere"]);
      if (a.mode === "raidz1" && Math.max(a.size, a.recSize || 0) >= DATA.disks.largeTb) notes.push(["warn", "Disks of " + DATA.disks.largeTb + " TB or more: prefer Double parity"]);
    } else if (c.attached) {
      row("disks", "Music disks",
        { value: diskText(c.attached.min.disks, c.attached.min.size) }, { value: diskText(c.attached.rec.disks, c.attached.rec.size) },
        [{ label: "Music, with growth", min: tbText(c.tb), rec: tbText(c.need) }, { label: "Filled up to", min: DATA.disks.plainShare * 100 + "%", rec: DATA.disks.plainShare * 100 + "%" }]);
      notes.push(["warn", "One copy of the music: keep another elsewhere"]);
    }

    if (c.layout.dsp) {
      if (c.vulkan) {
        var reference = c.engine === "vulkanReference";
        var discrete = { value: "GeForce GTX 16, RTX 20", detail: "or later" };
        var integrated = reference
          ? { value: "Graphics of the processor", detail: "Ryzen, Intel 6th to 9th gen, Core Ultra" }
          : { value: "Graphics of the processor", detail: "Ryzen, Intel 6th gen or later" };
        row("gpu", "Graphics card", integrated, isDsd(c) ? discrete : integrated, [
          { label: "Interface", min: "Vulkan", rec: "Vulkan" },
          { label: "64-bit floating point", min: reference ? "Required" : "–", rec: reference ? "Required" : "–" },
          { label: "Modulator", min: isDsd(c) ? "MASH-2" : "–", rec: isDsd(c) ? "MASH-2" : "–" }
        ]);
        if (isDsd(c)) notes.push(["info", "DSD on the graphics of a processor: not measured"]);
      } else {
        row("gpu", "Graphics card", { value: "Not needed" }, { value: "Not needed" }, [{ label: "Processing on", min: "CPU", rec: "CPU" }]);
      }
    }

    var net = c.network, cable = { value: "Gigabit cable" };
    var least = net.gigabit ? cable : c.roon ? { value: "100 Mbit/s cable" } : { value: "100 Mbit/s cable", detail: "or Wi-Fi" };
    var netLines = [];
    if (c.layout.dsp && !net.players) netLines.push({ label: "To other players", min: "–", rec: "–" });
    else if (c.layout.dsp) netLines.push({ label: "To " + plural(net.players, "other player"), min: decimals(net.home) + " Mbit/s", rec: decimals(net.home) + " Mbit/s" });
    else netLines.push({ label: "Music from LuxDSP", min: decimals(net.home) + " Mbit/s", rec: decimals(net.home) + " Mbit/s" });
    if (net.reads) netLines.push({ label: c.source === "share" ? "Music from the share" : "Music from the media server", min: decimals(net.reads) + " Mbit/s", rec: decimals(net.reads) + " Mbit/s" });
    row("network", "Home network", least, cable, netLines);
    if (c.roon) notes.push(["info", "Roon Server on a cable"]);

    if (net.upload) {
      var format = DATA.network.remote[c.remote], margins = DATA.network.margins;
      row("upload", "Internet upload", { value: decimals(net.upload.min) + " Mbit/s" }, { value: decimals(net.upload.rec) + " Mbit/s" }, [
        { label: format.name + ", " + plural(c.listeners, "listener"), min: decimals(format.mbps * c.listeners) + " Mbit/s", rec: decimals(format.mbps * c.listeners) + " Mbit/s" },
        { label: "Margin", min: margins.min * 100 + "%", rec: margins.rec * 100 + "%" }
      ]);
      notes.push(["info", "Public IP address and port 443 open on the router"]);
    }

    if (c.backup) {
      var b = c.backup;
      row("backup", "Backup destination", { value: gb(roundSpace(b.min.total)) }, { value: gb(roundSpace(b.rec.total)) }, [
        { label: "One backup", min: gb(b.min.file), rec: gb(b.rec.file) },
        { label: "Backups kept, and the new one", min: "× " + (b.copies + 1), rec: "× " + (b.copies + 1) }
      ]);
      if (c.layout.server) notes.push(["info", "The backup leaves the music out"]);
    }
    return { rows: rows, notes: notes };
  }

  function isDsd(c) { return c.processing.indexOf("dsd") === 0; }
  function hours(number) { return number < 1 ? "1 h" : Math.round(number) + " h"; }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      DATA: DATA, FIELDS: FIELDS, normalize: normalize, toHash: toHash, fromHash: fromHash, usable: usable,
      compute: compute, describe: describe
    };
    return;
  }

  // --------------------------------------------------------------- the page

  /** An element with its attributes and children; a string child is text */
  function el(tag, attributes, children) {
    var element = document.createElement(tag);
    Object.keys(attributes || {}).forEach(function (name) {
      if (attributes[name] !== undefined && attributes[name] !== false) element.setAttribute(name, attributes[name] === true ? "" : attributes[name]);
    });
    (children || []).forEach(function (child) { element.append(child); });
    return element;
  }

  function setUp() {
    var root = document.getElementById("lux-req");
    if (!root) return;
    var state = fromHash(location.hash) || normalize({});
    var controls = {}, shown = [], announceTimer = null;

    /** Applies some choices, keeps them in the address and draws the page */
    function change(choices) {
      state = normalize(Object.assign({}, state, choices));
      history.replaceState(history.state, "", toHash(state));
      update();
    }

    /** A box whose visibility follows the choices */
    function when(test, element) {
      shown.push([element, test]);
      return element;
    }

    /** A radio group; a choice can carry a second line */
    function radios(key, label, details, extra) {
      var field = FIELDS[key], inputs = {};
      var list = el("div", { class: "lux-req-options" + (details ? " lux-req-cards" : "") }, Object.keys(field.options).map(function (option) {
        var input = el("input", { type: "radio", name: "lux-req-" + key, value: option });
        input.addEventListener("change", function () {
          var choices = {};
          choices[key] = option;
          change(Object.assign(choices, extra));
        });
        inputs[option] = input;
        return el("label", {}, [input, el("span", {}, [el("b", {}, [field.options[option]])].concat(details ? [details(option)] : []))]);
      }));
      controls[key] = function (c) {
        var current = String(key === "mode" && c.archive ? c.archive.mode : state[key]);
        Object.keys(inputs).forEach(function (option) { inputs[option].checked = option === current; });
      };
      controls[key].inputs = inputs;
      return el("fieldset", { class: "lux-req-field" }, [el("legend", {}, [label]), list]);
    }

    function select(key, label, options, value) {
      var input = el("select", { id: "lux-req-" + key });
      function fill(entries) {
        input.replaceChildren.apply(input, entries.map(function (entry) { return el("option", { value: entry[0] }, [entry[1]]); }));
      }
      if (typeof options !== "function") fill(Object.keys(options).map(function (option) { return [option, options[option]]; }));
      input.addEventListener("change", function () {
        var choices = {};
        choices[key] = input.value;
        // The size proposed follows the number of disks
        if (key === "disks") choices.size = 0;
        change(choices);
      });
      controls[key] = function (c) {
        if (typeof options === "function") {
          if (!c.archive) return;
          fill(options(c));
        }
        input.value = value ? value(c) : state[key];
      };
      return el("div", { class: "lux-req-field" }, [el("label", { for: input.id }, [label]), input]);
    }

    /** A number field: what it writes in the choices, and what it shows of them */
    function number(id, label, unit, attributes, write, read) {
      var input = el("input", Object.assign({ id: "lux-req-" + id, type: "number", min: 0, inputmode: "decimal", autocomplete: "off" }, attributes));
      // The text being typed stays as it is until the field is left
      var typing = false;
      input.addEventListener("input", function () {
        typing = true;
        if (input.value !== "" && input.validity.valid) change(write(Number(input.value)));
      });
      input.addEventListener("blur", function () {
        if (!typing) return;
        typing = false;
        change(input.value === "" ? {} : write(Number(input.value)));
      });
      controls[id] = function (c) { if (!typing) input.value = read(c); };
      return el("div", { class: "lux-req-field" }, [
        el("label", { for: input.id }, [label]), el("div", { class: "lux-req-number" }, [input].concat(unit ? [el("span", { "aria-hidden": "true" }, [unit])] : []))
      ]);
    }

    function group(title, children) {
      return el("fieldset", { class: "lux-req-group" }, [el("legend", {}, [title])].concat(children));
    }

    // Choices
    var modeDetails = {};
    var meter = el("div", { class: "lux-req-meter" }, [el("i", {}), el("i", {})]);
    var archiveState = el("p", { class: "lux-req-state" });
    var hasServer = function (c) { return c.layout.server; };
    var hasDsp = function (c) { return c.layout.dsp; };
    var form = el("form", { class: "lux-req-form", "aria-label": "Choices" }, [
      group("What it runs", [
        radios("layout", "Layout", function (key) {
          var layout = DATA.layouts[key];
          return el("small", {}, [[layout.server && "Media server", layout.dsp && "LuxDSP", layout.player && "LuxPlayer"].filter(Boolean).join(" · ")]);
        }),
        when(hasServer, radios("server", "Media server"))
      ]),
      when(hasServer, group("The music", [
        el("div", { class: "lux-req-row" }, [
          number("tb", "Size", "TB", { max: DATA.music.maxTb, step: "any" },
            function (value) { return { unit: "tb", amount: value }; }, function (c) { return Math.round(c.tb * 100) / 100; }),
          number("tracks", "Tracks", "", { max: DATA.music.maxTracks, step: 1, inputmode: "numeric" },
            function (value) { return { unit: "tracks", amount: Math.round(value) }; }, function (c) { return Math.round(c.ownTracks); })
        ]),
        select("format", "Main format", FIELDS.format.options),
        radios("growth", "Growth to plan for"),
        when(function (c) { return c.roon; }, number("streaming", "Tracks added from streaming services", "", { max: DATA.music.maxTracks, step: 1, inputmode: "numeric" },
          function (value) { return { streaming: Math.round(value) }; }, function () { return state.streaming; }))
      ])),
      when(hasServer, group("Where the music is kept", [
        radios("source", "Place"),
        when(function (c) { return c.archive; }, el("div", { class: "lux-req-archive" }, [
          radios("mode", "Mode", function (key) { return (modeDetails[key] = el("small", {})); }, { disks: 0, size: 0 }),
          el("div", { class: "lux-req-row" }, [
            select("disks", "Number of disks", function (c) {
              var mode = DATA.modes[c.archive.mode], list = [];
              for (var disks = mode.min; disks <= mode.max; disks++) list.push([disks, String(disks)]);
              return list;
            }, function (c) { return c.archive.disks; }),
            select("size", "Size of each", function (c) {
              return DATA.disks.sizes.map(function (size) {
                var small = usable(c.archive.mode, c.archive.disks, size) * DATA.disks.limit < c.tb - 1e-9;
                return [size, size + " TB" + (small ? " · too small" : "")];
              });
            }, function (c) { return c.archive.size; })
          ]),
          meter, archiveState
        ]))
      ])),
      when(hasDsp, group("Sound processing", [
        el("div", { class: "lux-req-row long" }, [
          select("processing", "Processing", PROCESSING),
          when(function (c) { return c.processing !== "none"; }, select("engine", "Processing on", ENGINES))
        ]),
        radios("players", "Players at the same time")
      ])),
      when(hasDsp, group("Remote access", [
        select("remote", "Format outside the home", FIELDS.remote.options),
        when(function (c) { return c.remote !== "off"; }, radios("listeners", "Listeners outside at the same time"))
      ])),
      group("Backup", [
        el("div", { class: "lux-req-row" }, [
          radios("backup", "Scheduled backup"),
          when(function (c) { return c.backup; }, number("copies", "Backups kept", "", { min: FIELDS.copies.min, max: FIELDS.copies.max, step: 1, inputmode: "numeric" },
            function (value) { return { copies: value }; }, function () { return state.copies; }))
        ])
      ])
    ]);
    form.addEventListener("submit", function (event) { event.preventDefault(); });

    // Results
    var rows = {}, list = el("div", { class: "lux-req-rows" }), notes = el("ul", { class: "lux-req-notes" });
    var live = el("p", { class: "lux-req-live", "aria-live": "polite" });
    var copy = el("button", { type: "button" }, ["Copy link"]), reset = el("button", { type: "button" }, ["Reset"]);
    copy.addEventListener("click", function () {
      history.replaceState(history.state, "", toHash(state));
      navigator.clipboard.writeText(location.href).then(function () {
        copy.textContent = "Copied";
        setTimeout(function () { copy.textContent = "Copy link"; }, 2000);
      }, function () { copy.textContent = "Not copied"; });
    });
    reset.addEventListener("click", function () { change(normalize({})); });
    var results = el("section", { class: "lux-req-results", id: "lux-req-results", tabindex: "-1", "aria-label": "Requirements" }, [
      el("div", { class: "lux-req-head", "aria-hidden": "true" }, [el("span", {}, ["Minimum"]), el("span", {}, ["Recommended"])]),
      list, notes, live, el("div", { class: "lux-req-actions" }, [copy, reset])
    ]);

    /** A value of a row, named for screen readers */
    function valueBox(name, value) {
      return el("span", { class: "lux-req-value" }, [
        el("span", { class: "lux-req-sr" }, [name + ": "]), el("b", {}, [value.value])
      ].concat(value.detail ? [el("small", {}, [value.detail])] : []));
    }

    /** Draws a row in its place, keeping it open or closed */
    function drawRow(entry) {
      var row = rows[entry.key];
      if (!row) {
        row = rows[entry.key] = { button: el("button", { type: "button", "aria-expanded": "false", "aria-controls": "lux-req-lines-" + entry.key }) };
        row.lines = el("div", { class: "lux-req-lines", id: "lux-req-lines-" + entry.key, hidden: true });
        row.box = el("div", { class: "lux-req-result" }, [row.button, row.lines]);
        row.button.addEventListener("click", function () {
          row.lines.hidden = !row.lines.hidden;
          row.button.setAttribute("aria-expanded", String(!row.lines.hidden));
        });
      }
      row.button.replaceChildren(el("span", { class: "lux-req-name" }, [entry.label]), valueBox("Minimum", entry.min), valueBox("Recommended", entry.rec));
      row.lines.replaceChildren(el("table", {}, [
        el("thead", { class: "lux-req-sr" }, [el("tr", {}, ["Part", "Minimum", "Recommended"].map(function (title) { return el("th", { scope: "col" }, [title]); }))]),
        el("tbody", {}, entry.lines.map(function (line) {
          return el("tr", { class: line.total ? "total" : undefined }, [el("th", { scope: "row" }, [line.label]), el("td", {}, [line.min]), el("td", {}, [line.rec])]);
        }))
      ]));
      return row.box;
    }

    // Phone: the main values at the bottom while the results are out of sight
    var bar = el("a", { class: "lux-req-bar", href: "#lux-req-results" });
    bar.addEventListener("click", function (event) {
      event.preventDefault();
      results.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      results.focus({ preventScroll: true });
    });
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("away", entries[entries.length - 1].isIntersecting);
    }, { rootMargin: "0px 0px -120px 0px" }).observe(results);

    /** The requirements in words, for a screen reader */
    function spoken(rows) {
      return rows.map(function (entry) { return entry.label + ": minimum " + entry.min.value + ", recommended " + entry.rec.value; }).join("; ");
    }

    function update() {
      var c = compute(state), text = describe(c);
      shown.forEach(function (entry) { entry[0].hidden = !entry[1](c); });
      Object.keys(controls).forEach(function (key) { controls[key](c); });

      if (c.archive) {
        var a = c.archive;
        Object.keys(DATA.modes).forEach(function (mode) {
          var proposal = a.proposals[mode], spec = DATA.modes[mode];
          controls.mode.inputs[mode].disabled = !proposal;
          var facts = proposal
            ? [spec.zfs, diskText(proposal.disks, proposal.size), tbText(usable(mode, proposal.disks, proposal.size)) + " usable", failures(spec.fail(proposal.disks))]
            : [spec.zfs, "too much music for this mode"];
          modeDetails[mode].replaceChildren.apply(modeDetails[mode], facts.map(function (fact) { return el("span", {}, [fact]); }));
        });
        var full = Math.min(1, c.tb / a.usable), grown = Math.min(1 - full, (c.need - c.tb) / a.usable);
        meter.children[0].style.width = full * 100 + "%";
        meter.children[1].style.width = grown * 100 + "%";
        archiveState.className = "lux-req-state " + a.state;
        archiveState.replaceChildren(
          el("b", {}, [{ fits: "Room for the growth", tight: "Fits today, tight with the growth", small: "Too small" }[a.state]]),
          el("span", {}, [tbText(a.usable) + " usable"]),
          el("span", {}, [failures(a.fail)]));
      }

      list.replaceChildren.apply(list, text.rows.map(drawRow));
      notes.replaceChildren.apply(notes, text.notes.map(function (note) { return el("li", { class: note[0] }, [note[1]]); }));
      notes.hidden = text.notes.length === 0;
      var brief = text.rows.filter(function (entry) { return ["cpu", "ram", "system", "disks"].indexOf(entry.key) >= 0; });
      bar.replaceChildren.apply(bar, [el("span", {}, ["", "Min", "Rec"].map(function (title) { return el("small", {}, [title]); }))].concat(brief.map(function (entry) {
        return el("span", {}, [el("small", {}, [entry.label]), el("b", {}, [entry.min.value]), el("b", {}, [entry.rec.value])]);
      })));
      bar.setAttribute("aria-label", spoken(brief));
      clearTimeout(announceTimer);
      announceTimer = setTimeout(function () {
        live.textContent = spoken(text.rows) + ".";
      }, 800);
    }

    window.addEventListener("hashchange", function () {
      var choices = fromHash(location.hash);
      if (!choices) return;
      state = choices;
      update();
      root.scrollIntoView();
    });

    // The typical setups of the page load in the calculator
    document.querySelectorAll("a[data-setup]").forEach(function (link) { link.setAttribute("href", link.dataset.setup); });

    root.append(form, results, bar);
    root.hidden = false;
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setUp);
  else setUp();
})();
