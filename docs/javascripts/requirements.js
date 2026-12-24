// Calculator of the Requirements page of Lux OS. Three parts: DATA, every coefficient with its origin; the
// calculation, pure functions from the choices to the requirements, exported for Node; the page, which draws the
// choices and the results inside #lux-req.
(function () {
  "use strict";

  /** Every coefficient. Units: GB = 10^9 bytes, TB = 10^12 bytes. Sources read on 24 December 2026. Measured:
   *  on Lux OS the same day, in a virtual machine with 6 threads of a Core i5-13500 and an NVMe disk */
  var DATA = {
    // Estimate: FLAC, 70% CD quality, 25% 24/96, 5% 24/192, tracks of 4 minutes
    music: { maxTb: 80, tracksPerTb: 20000 },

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
      plainShare: 0.95
    },

    // Lux OS: panel/LuxOs.Panel/Storage/ArchiveMode.cs. parity: the disks of parity, none when every disk holds a copy
    modes: {
      mirror: { name: "Mirror", min: 2, max: 2, parity: 0 },
      raidz1: { name: "Single parity", min: 3, max: 12, parity: 1 },
      raidz2: { name: "Double parity", min: 4, max: 12, parity: 2 },
      single: { name: "Single disk", min: 1, max: 1, parity: 0 }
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
      // Measured: at rest, and what a stream adds while it plays
      dspIdle: 0.1,
      dspPerPlayer: 0.15,
      // Measured: while it plays
      luxPlayer: 0.08,
      // Measured from 5,000 to 100,000 tracks: at rest, and the largest peak of a scan, which changes from run to run
      lms: 0.14,
      lmsPerThousand: 0.0007,
      lmsScan: { base: 0.32, perThousand: 0.021, most: 1.36 },
      // Official: the Maximum database cache of LMS, meant for over 50,000 tracks https://lyrion.org/faq/scanning/
      lmsLarge: { tracks: 50000, gb: 0.5 },
      // Roon Server, up to some tracks. Official: 4 GB up to about 100,000 tracks, 8 GB recommended
      // https://help.roonlabs.com/portal/en/kb/articles/roon-server-on-nas
      roon: { tracks: 100000, min: 4, rec: 8 },
      // Above them, [tracks, GB in use]. Community: 107,000 and 145,000 tracks
      // https://community.roonlabs.com/t/b1645-roon-2-65-ram-usage-feedback/317953
      // 129,000 https://community.roonlabs.com/t/b1648-roon-2-65-ram-usage-feedback/318494 ; over 1,000,000
      // https://community.roonlabs.com/t/consider-ram-upgrade-for-large-music-collection-1000k-tracks-ref-xd5bk4/299955
      // The other points are interpolated
      roonLarge: [[100000, 6], [150000, 7], [250000, 9], [500000, 14], [1000000, 25]],
      // Community: what the nightly tasks add, 7 to 8 GB in place of 5 (the first of the pages above)
      roonNight: 2,
      // Estimate: what an archive takes, and what each TB of its space adds
      zfs: 4,
      zfsPerTb: 0.5,
      // Measured: every set of services without LMS runs in 1 GB. The recommended is an estimate
      floor: { min: 2, rec: 4 }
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
      // LuxDSP server, measured up to DSD256. gpu is an estimate of what stays on the processor
      processing: {
        none: { cpu: { t: 0.03, p: 0.03 } },
        pcm: { cpu: { t: 0.05, p: 0.03 }, gpu: { t: 0.05, p: 0.03 } },
        fir: { cpu: { t: 0.07, p: 0.04 }, gpu: { t: 0.07, p: 0.04 } },
        dsd64: { cpu: { t: 0.14, p: 0.1 }, gpu: { t: 0.09, p: 0.05 } },
        dsd128: { cpu: { t: 0.23, p: 0.16 }, gpu: { t: 0.12, p: 0.05 } },
        dsd256: { cpu: { t: 0.39, p: 0.26 }, gpu: { t: 0.18, p: 0.05 } },
        dsd512: { cpu: { t: 0.77, p: 0.51 }, gpu: { t: 0.31, p: 0.05 } }
      }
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

    // Mbit/s
    network: {
      // Computed: 24-bit 192 kHz for PCM, the DSD rate otherwise
      home: { none: 11.29, pcm: 9.216, fir: 9.216, dsd64: 5.645, dsd128: 11.29, dsd256: 22.579, dsd512: 45.158 },
      // Estimate: the share of a 100 Mbit/s link to fill
      fastEthernet: 70
    }
  };

  // ---------------------------------------------------------------- choices

  var PLACES = Object.assign(names(DATA.modes), { disk: "Attached disk", share: "NAS", system: "System disk" });
  var OUTPUTS = { none: "Bit-perfect", pcm: "PCM", fir: "PCM, long FIR", dsd64: "DSD64", dsd128: "DSD128", dsd256: "DSD256", dsd512: "DSD512" };

  /** Options of a list as an object of names, from an object of entries with a name */
  function names(entries) {
    var result = {};
    Object.keys(entries).forEach(function (key) { result[key] = entries[key].name; });
    return result;
  }

  /** The choices: default, and the options or the range that a value must respect */
  var FIELDS = {
    dsp: { value: "yes", options: { yes: "LuxDSP", no: "No" } },
    player: { value: "yes", options: { yes: "LuxPlayer", no: "No" } },
    server: { value: "lms", options: { lms: "LMS", roon: "Roon Server", none: "None" } },
    amount: { value: 2, min: 0, max: DATA.music.maxTb },
    place: { value: "mirror", options: PLACES },
    players: { value: 1, options: { 1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6" } },
    processing: { value: "pcm", options: OUTPUTS },
    engine: { value: "cpu", options: { cpu: "Processor", gpu: "Graphics card" } }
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
  function propose(mode, tb) {
    var spec = DATA.modes[mode], preferred = DATA.disks.preferred;
    for (var disks = spec.min; disks <= spec.max; disks++) {
      var size = archiveSize(mode, disks, tb, DATA.disks.planned);
      if (size && (size <= preferred.tb || disks >= Math.min(preferred.disks, spec.max))) return { disks: disks, size: size };
    }
    return null;
  }

  /** The archive of some choices: the disks proposed, of a size for the minimum and one for the recommended */
  function computeArchive(mode, tb) {
    var disks = propose(mode, tb);
    return { mode: mode, disks: disks.disks, min: archiveSize(mode, disks.disks, tb, DATA.disks.limit), rec: disks.size };
  }

  /** The memory: its two sums and its two sizes, in GB */
  function computeRam(c) {
    var ram = DATA.ram, total = { min: ram.base, rec: ram.base };
    function add(min, rec) { total.min += min; total.rec += rec; }
    if (c.services.dsp) {
      var dsp = ram.dspIdle + ram.dspPerPlayer * c.players;
      add(dsp, dsp);
    }
    if (c.services.player) add(ram.luxPlayer, ram.luxPlayer);
    if (c.services.server && c.roon) {
      var large = c.tracks > ram.roon.tracks ? interpolate(ram.roonLarge, c.tracks) : 0;
      add(large || ram.roon.min, large ? large + ram.roonNight : ram.roon.rec);
    } else if (c.services.server) {
      var lms = ram.lms + ram.lmsPerThousand * c.tracks / 1000;
      var scan = Math.min(ram.lmsScan.most, ram.lmsScan.base + ram.lmsScan.perThousand * c.tracks / 1000);
      add(lms + scan, lms + scan + (c.tracks > ram.lmsLarge.tracks ? ram.lmsLarge.gb : 0));
    }
    if (c.archive) {
      var a = c.archive;
      var zfs = function (size) { return ram.zfs + ram.zfsPerTb * usable(a.mode, a.disks, size); };
      add(zfs(a.min), zfs(a.rec));
    }
    add(0, ram.spare);

    function size(kind) { return fit(ram.sizes, Math.max(ram.floor[kind], total[kind] / ram.tolerance)); }
    return { total: total, min: size("min"), rec: size("rec") };
  }

  /** The processor: the class that has the points needed, null when none of the list does */
  function computeCpu(c) {
    var cpu = DATA.cpu;
    var load = c.services.dsp ? cpu.processing[c.processing][c.engine] : { t: 0, p: 0 };
    var player = c.services.player ? cpu.luxPlayer : 0;
    var server = c.services.server ? cpu.server[c.roon ? "roon" : "lms"] : 0;
    var result = {};
    ["min", "rec"].forEach(function (kind) {
      var floor = c.roon ? step(cpu.roonFloor, c.tracks) : cpu.lmsFloor;
      if (kind === "rec") floor = Math.max(floor, cpu.recFloor);
      var single = cpu.pointsPerThread * Math.max(load.p, server, player) / cpu.margins[kind].single;
      var multi = cpu.pointsPerThread * (load.t * c.players + server + player) / cpu.margins[kind].multi;
      var chosen = null;
      cpu.classes.forEach(function (entry, index) {
        var penalty = entry.penalty || 1;
        if (chosen === null && index >= floor && entry.single >= single * penalty && entry.multi >= multi * penalty) chosen = index;
      });
      result[kind] = { index: chosen };
    });
    return result;
  }

  /** The system disk: its two sizes, in GB; a size is null when the music needs more than one disk */
  function computeSystemDisk(c) {
    var disk = DATA.systemDisk, floors = c.roon ? disk.floorRoon : disk.floor;
    var images = disk.images.base + (c.services.dsp ? disk.images.dsp : 0) + (c.services.player ? disk.images.player : 0) +
      (c.services.server ? disk.images[c.roon ? "roon" : "lms"] : 0);
    var result = {};
    ["min", "rec"].forEach(function (kind) {
      var used = disk.system + images + disk.free;
      if (c.roon) used += disk.roon + disk.roonPerThousand * c.tracks / 1000;
      else if (c.services.server) used += disk.lms + disk.lmsPerThousand * c.tracks / 1000;
      // The recommended size leaves as much room again, music apart
      if (kind === "rec") used *= 2;
      if (c.place === "system") used += c.tb * 1000 / DATA.disks.plainShare;
      result[kind] = fit(disk.sizes, Math.max(floors[kind], used));
    });
    return result;
  }

  /** The traffic at home, in Mbit/s */
  function computeNetwork(c) {
    var net = DATA.network;
    // The LuxPlayer of the appliance plays without the network
    var away = c.services.dsp ? Math.max(0, c.players - (c.services.player ? 1 : 0)) : 0;
    var home = c.services.dsp ? away * net.home[c.processing] : net.home.none;
    var reads = c.place === "share" || !c.services.server && c.services.dsp ? c.players * net.home.none : 0;
    return { home: home, reads: reads, gigabit: home + reads > net.fastEthernet };
  }

  /**
   * The requirements of some choices.
   * @param {object} choices any subset of FIELDS
   * @returns {object} the choices in force and each requirement, in numbers
   */
  function compute(choices) {
    var state = normalize(choices);
    var services = { server: state.server !== "none", dsp: state.dsp === "yes", player: state.player === "yes" };
    var tb = services.server ? state.amount : 0;
    var c = {
      services: services,
      roon: state.server === "roon",
      tb: tb,
      tracks: tb * DATA.music.tracksPerTb,
      place: services.server ? state.place : null,
      processing: state.processing,
      engine: state.processing === "none" ? "cpu" : state.engine,
      players: services.dsp ? Number(state.players) : 1
    };
    if (DATA.modes[c.place]) {
      // A library too large for the mode goes to Double parity
      if (!propose(c.place, tb)) c.place = "raidz2";
      c.archive = computeArchive(c.place, tb);
    }
    c.ram = computeRam(c);
    c.cpu = computeCpu(c);
    c.systemDisk = computeSystemDisk(c);
    c.attached = c.place === "disk" ? attached(tb) : null;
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

  function decimals(number) { return number.toLocaleString("en-US", { maximumFractionDigits: number < 100 ? 1 : 0 }); }
  function gb(number) { return number >= 1000 ? decimals(number / 1000) + " TB" : decimals(number) + " GB"; }
  function diskText(disks, size) { return disks + " × " + size + " TB"; }

  /** What the page writes of the requirements: rows with their two values */
  function describe(c) {
    var rows = [];
    function row(key, label, min, rec) { rows.push({ key: key, label: label, min: min, rec: rec }); }

    var classes = DATA.cpu.classes;
    function processor(kind) {
      var index = c.cpu[kind].index;
      return index === null ? { value: "High-end desktop" } : { value: classes[index].name, detail: classes[index].family };
    }
    row("cpu", "Processor", processor("min"), processor("rec"));
    row("ram", "Memory", { value: gb(c.ram.min) }, { value: gb(c.ram.rec) });

    var disk = c.systemDisk;
    var largest = DATA.systemDisk.sizes[DATA.systemDisk.sizes.length - 1];
    function systemSize(size) { return size ? { value: gb(size), detail: c.roon ? "SSD" : undefined } : { value: "Over " + gb(largest) }; }
    var recDisk = systemSize(disk.rec);
    if (disk.rec) recDisk.detail = "SSD";
    row("system", "System disk", systemSize(disk.min), recDisk);
    if (c.archive) {
      var a = c.archive;
      row("disks", "Music disks", { value: diskText(a.disks, a.min), detail: "CMR" }, { value: diskText(a.disks, a.rec), detail: "CMR" });
    } else if (c.attached) {
      var one = { value: diskText(c.attached.disks, c.attached.size) };
      row("disks", "Music disks", one, one);
    }

    if (c.services.dsp) {
      var integrated = { value: "Graphics of the processor", detail: "Ryzen, Intel 6th gen or later" };
      var discrete = { value: "GeForce GTX 16, RTX 20", detail: "or later" };
      var none = { value: "Not needed" };
      var gpu = c.engine === "gpu";
      row("gpu", "Graphics card", gpu ? integrated : none, !gpu ? none : c.processing.indexOf("dsd") === 0 ? discrete : integrated);
    }

    var net = c.network, gigabit = { value: "1 Gbit/s Ethernet" };
    var least = net.gigabit ? gigabit : c.roon ? { value: "100 Mbit/s Ethernet" } : { value: "100 Mbit/s Ethernet", detail: "or Wi-Fi" };
    row("network", "Home network", least, gigabit);
    return rows;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      DATA: DATA, FIELDS: FIELDS, normalize: normalize, toHash: toHash, fromHash: fromHash, usable: usable, propose: propose,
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

    function radios(key, label) {
      var field = FIELDS[key], inputs = {};
      var list = el("div", { class: "lux-req-options" }, Object.keys(field.options).map(function (option) {
        var input = el("input", { type: "radio", name: "lux-req-" + key, value: option });
        input.addEventListener("change", function () {
          var choices = {};
          choices[key] = option;
          change(choices);
        });
        inputs[option] = input;
        return el("label", {}, [input, el("span", {}, [el("b", {}, [field.options[option]])])]);
      }));
      controls[key] = function (c) {
        var current = String(key === "place" && c.place || state[key]);
        Object.keys(inputs).forEach(function (option) { 
          inputs[option].checked = option === current;
          if (key === "place" && DATA.modes[option]) inputs[option].disabled = !propose(option, c.tb);
        });
      };
      return el("fieldset", { class: "lux-req-field" }, [el("legend", {}, [label]), list]);
    }

    /** The services as in the first setup: each on or off, and one media server at most */
    function services() {
      var entries = [["dsp", "yes", "no", "DSP"], ["player", "yes", "no", "Player"], ["server", "lms", "none", "Media server"], ["server", "roon", "none", "Media server"]];
      return el("div", { class: "lux-req-options lux-req-cards" }, entries.map(function (entry) {
        var input = el("input", { type: "checkbox", name: "lux-req-service", value: entry[0] + "-" + entry[1] });
        input.addEventListener("change", function () {
          var choices = {};
          choices[entry[0]] = input.checked ? entry[1] : entry[2];
          change(choices);
        });
        controls[input.value] = function () { input.checked = state[entry[0]] === entry[1]; };
        return el("label", {}, [input, el("span", {}, [el("b", {}, [FIELDS[entry[0]].options[entry[1]]]), el("small", {}, [entry[3]])])]);
      }));
    }

    function select(key, label) {
      var options = FIELDS[key].options;
      var input = el("select", { id: "lux-req-" + key }, Object.keys(options).map(function (option) { return el("option", { value: option }, [options[option]]); }));
      input.addEventListener("change", function () {
        var choices = {};
        choices[key] = input.value;
        change(choices);
      });
      controls[key] = function () { input.value = state[key]; };
      return el("div", { class: "lux-req-field" }, [el("label", { for: input.id }, [label]), input]);
    }

    function number(key, label, unit) {
      var field = FIELDS[key];
      var input = el("input", { id: "lux-req-" + key, type: "number", min: field.min, max: field.max, step: "any", inputmode: "decimal", autocomplete: "off" });
      // The text being typed stays as it is until the field is left
      var typing = false;
      function write() {
        var choices = {};
        choices[key] = input.value === "" ? state[key] : Number(input.value);
        change(choices);
      }
      input.addEventListener("input", function () {
        typing = true;
        if (input.value !== "" && input.validity.valid) write();
      });
      input.addEventListener("blur", function () {
        if (!typing) return;
        typing = false;
        write();
      });
      controls[key] = function () { if (!typing) input.value = state[key]; };
      return el("div", { class: "lux-req-field" }, [
        el("label", { for: input.id }, [label]), el("div", { class: "lux-req-number" }, [input, el("span", { "aria-hidden": "true" }, [unit])])
      ]);
    }

    function group(title, children) {
      return el("fieldset", { class: "lux-req-group" }, [el("legend", {}, [title])].concat(children));
    }

    // Choices
    var hasServer = function (c) { return c.services.server; };
    var hasDsp = function (c) { return c.services.dsp; };
    var form = el("form", { class: "lux-req-form", "aria-label": "Choices" }, [
      group("What it runs", [
        services()
      ]),
      when(hasServer, group("The music", [
        number("amount", "Size", "TB"),
        radios("place", "Kept on")
      ])),
      when(hasDsp, group("The sound", [
        el("div", { class: "lux-req-row" }, [
          select("processing", "Output"),
          when(function (c) { return c.processing !== "none"; }, select("engine", "Processing on"))
        ]),
        radios("players", "Players at the same time")
      ]))
    ]);
    form.addEventListener("submit", function (event) { event.preventDefault(); });

    // Results
    var list = el("div", { class: "lux-req-rows" });
    var live = el("p", { class: "lux-req-live", "aria-live": "polite" });
    var reset = el("button", { type: "button", class: "lux-req-reset" }, ["Reset"]);
    reset.addEventListener("click", function () { change(normalize({})); });
    var results = el("section", { class: "lux-req-results", id: "lux-req-results", tabindex: "-1", "aria-label": "Requirements" }, [
      el("div", { class: "lux-req-head", "aria-hidden": "true" }, [el("span", {}, ["Minimum"]), el("span", {}, ["Recommended"])]),
      list, live, reset
    ]);

    /** A value of a row, named for screen readers */
    function valueBox(name, value) {
      return el("span", { class: "lux-req-value" }, [
        el("span", { class: "lux-req-sr" }, [name + ": "]), el("b", {}, [value.value])
      ].concat(value.detail ? [el("small", {}, [value.detail])] : []));
    }

    function drawRow(entry) {
      return el("div", { class: "lux-req-result" }, [
        el("span", { class: "lux-req-name" }, [entry.label]), valueBox("Minimum", entry.min), valueBox("Recommended", entry.rec)
      ]);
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
      var c = compute(state), rows = describe(c);
      shown.forEach(function (entry) { entry[0].hidden = !entry[1](c); });
      Object.keys(controls).forEach(function (key) { controls[key](c); });

      list.replaceChildren.apply(list, rows.map(drawRow));
      var brief = rows.filter(function (entry) { return ["cpu", "ram", "system", "disks"].indexOf(entry.key) >= 0; });
      bar.replaceChildren.apply(bar, [el("span", {}, ["", "Min", "Rec"].map(function (title) { return el("small", {}, [title]); }))].concat(brief.map(function (entry) {
        return el("span", {}, [el("small", {}, [entry.label]), el("b", {}, [entry.min.value]), el("b", {}, [entry.rec.value])]);
      })));
      bar.setAttribute("aria-label", spoken(brief));
      clearTimeout(announceTimer);
      announceTimer = setTimeout(function () {
        live.textContent = spoken(rows) + ".";
      }, 800);
    }

    window.addEventListener("hashchange", function () {
      var choices = fromHash(location.hash);
      if (!choices) return;
      state = choices;
      update();
      root.scrollIntoView();
    });

    root.append(form, results, bar);
    root.hidden = false;
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setUp);
  else setUp();
})();
