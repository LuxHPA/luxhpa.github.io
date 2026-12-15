// Download boxes of the home page. Each button with data-asset links in the page to the fixed address of that
// asset in the latest release. The script moves the buttons of the visitor's system first, and the GitHub API
// gives the version and date of the latest release of each repository and disables the buttons whose asset that
// release lacks.
(function () {
  "use strict";

  /** GitHub organization of the repositories */
  var OWNER = "LuxHPA";

  /** Key prefix of the API answers kept in sessionStorage */
  var CACHE_PREFIX = "lux-release-";

  /** How long a kept API answer stays valid, in milliseconds: 10 minutes, as GitHub Pages keeps the page */
  var CACHE_TTL = 10 * 60 * 1000;

  /**
   * The system of the visitor, as the data-os value of the buttons.
   * @returns {string|null} android, windows, macos, freebsd, linux, or null when unknown
   */
  function visitorOs() {
    var agent = navigator.userAgent;
    if (/Android/i.test(agent)) return "android";
    if (/Windows/i.test(agent)) return "windows";
    if (/Macintosh|Mac OS X/i.test(agent)) return "macos";
    if (/FreeBSD/i.test(agent)) return "freebsd";
    if (/Linux|X11/i.test(agent)) return "linux";
    return null;
  }

  /**
   * The latest release of a repository: from sessionStorage when read less than CACHE_TTL ago, otherwise from
   * the GitHub API.
   * @param {string} repo repository name
   * @returns {Promise<object>} tag_name, published_at, the asset names and read_at, the time of the API read
   */
  function latestRelease(repo) {
    var key = CACHE_PREFIX + repo;
    var cached = null;
    try {
      cached = JSON.parse(window.sessionStorage.getItem(key));
    } catch (e) {
      cached = null;
    }
    if (cached && typeof cached.read_at === "number" && Date.now() - cached.read_at < CACHE_TTL) {
      return Promise.resolve(cached);
    }
    return fetch("https://api.github.com/repos/" + OWNER + "/" + repo + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json" }
    }).then(function (response) {
      if (!response.ok) throw new Error("GitHub API " + response.status);
      return response.json();
    }).then(function (release) {
      var kept = {
        tag_name: release.tag_name,
        published_at: release.published_at,
        assets: (release.assets || []).map(function (asset) { return asset.name; }),
        read_at: Date.now()
      };
      try {
        window.sessionStorage.setItem(key, JSON.stringify(kept));
      } catch (e) {
        // Storage full or blocked: the answer serves this page only
      }
      return kept;
    });
  }

  /**
   * Fills one download box with its release.
   * @param {HTMLElement} box the box, with data-repo
   * @param {object} release tag_name, published_at, assets
   */
  function fillBox(box, release) {
    var label = box.querySelector("[data-release]");
    if (label && release.tag_name) {
      var date = release.published_at ? new Date(release.published_at) : null;
      label.textContent = "Version " + release.tag_name +
        (date && !isNaN(date) ? " · " + date.toISOString().slice(0, 10) : "");
    }
    box.querySelectorAll("a[data-asset]").forEach(function (button) {
      if (release.assets.indexOf(button.getAttribute("data-asset")) < 0) {
        button.setAttribute("aria-disabled", "true");
        button.setAttribute("tabindex", "-1");
        button.removeAttribute("href");
      }
    });
  }

  /**
   * Orders the buttons for the visitor and fills each box from the API.
   */
  function setUp() {
    var boxes = document.querySelectorAll(".lux-download[data-repo]");
    var os = visitorOs();
    boxes.forEach(function (box) {
      var repo = box.getAttribute("data-repo");
      var list = box.querySelector(".lux-buttons");
      if (os && list) {
        // Moves the visitor's buttons first, keeping their order
        var own = Array.prototype.filter.call(list.children, function (button) {
          return button.getAttribute("data-os") === os;
        });
        own.reverse().forEach(function (button) {
          list.insertBefore(button, list.firstChild);
          button.classList.add("md-button--primary");
        });
      }
      latestRelease(repo).then(function (release) {
        fillBox(box, release);
      }).catch(function () {
        // The fixed links stay as they are
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setUp);
  } else {
    setUp();
  }
})();
