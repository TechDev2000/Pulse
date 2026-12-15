(function () {
  'use strict';

  var APK_FEED_URL = 'https://pastefy.app/3fFbHseT/raw';

  var DEFAULT_APK_URL =
    'https://github.com/TechDev2000/Config-update/releases/download/Pulse.v1.2/Pulse.v.1.2.apk';

  var FALLBACK_RELEASE = {
    appName: 'Pulse TV',
    packageName: 'com.aistudio.pulsetv.krmxvw',
    versionCode: 1,
    versionName: '1.2',
    minSupportedVersionCode: 1,
    downloadUrl: DEFAULT_APK_URL,
    fileSize: '32.99',
    releaseNotes: 'we have added more features',
    updatedAt: '2026-12-15T06:57:41Z',
    fileName: 'Pulse.v.1.2.apk',
  };

  var SUPPORTED_DEVICES = [
    {
      id: 'firestick',
      name: 'Amazon FireStick',
      shortName: 'FireStick',
      categoryLabel: 'Living Room HDMI Stick',
      installMethod: 'Direct APK Sideload (Downloader or Browser)',
      minRequirement: 'Fire OS 6.0 or newer',
      models: [
        'Fire TV Stick 4K Max (1st & 2nd Gen)',
        'Fire TV Stick 4K',
        'Fire TV Stick HD & Lite',
        'Fire TV Cube (2nd & 3rd Gen)',
      ],
      summary:
        'Designed specifically for the Fire TV remote. Browse live television with D-pad shortcuts, smooth remote navigation, and hardware-accelerated 1080p HD playback.',
      highlights: [
        'Quick sideload using the Downloader app or Silk Browser with the direct APK link',
        'Full Alexa voice search & Fire TV remote D-pad navigation',
        'Hardware H.265 / HEVC 1080p 60fps decoding with low memory footprint',
      ],
      setupSteps: [
        'Open Settings on your FireStick, choose My Fire TV -> Developer Options, and enable Apps from Unknown Sources (or allow Downloader).',
        'Install the free "Downloader" app from the Amazon Appstore.',
        'Open Downloader, paste the direct Pulse TV APK URL, and select Go.',
        'Select Install when prompted, open Pulse TV, and sign in with your Google (Gmail) account or email and password.',
      ],
      apkDirect: true,
    },
    {
      id: 'android-tv',
      name: 'Android TV & Google TV',
      shortName: 'Android TV',
      categoryLabel: 'Smart TVs & Set-Top Boxes',
      installMethod: 'Universal Android TV APK',
      minRequirement: 'Android TV 7.0+ / Google TV',
      models: [
        'Chromecast with Google TV (HD & 4K)',
        'NVIDIA Shield TV & Shield Pro',
        'Sony Bravia, TCL, Hisense & Philips Android TV',
        'Xiaomi TV Box S & Onn 4K Streaming Box',
      ],
      summary:
        'Native leanback interface built for big screens. Integrates seamlessly with Android TV home channels, Dolby Digital passthrough, and multi-view sports mode.',
      highlights: [
        'True 10-foot Leanback UI built for television screens',
        'Dolby Digital 5.1 & Atmos optical / HDMI-eARC passthrough',
        'Auto frame-rate matching for smooth 60fps live sports',
      ],
      setupSteps: [
        'Download the Pulse TV Universal APK directly on your browser or transfer it using "Send Files to TV".',
        'Alternatively, open the Downloader app from the Google Play Store and paste the direct Pulse TV APK URL.',
        'Enable "Install unknown apps" for your file manager or Downloader when prompted by Android TV.',
        'Launch Pulse TV from your Apps row and sign in with your Google (Gmail) account or email and password.',
      ],
      apkDirect: true,
    },
    {
      id: 'roku',
      name: 'Roku Devices & Roku TV',
      shortName: 'Roku',
      categoryLabel: 'Roku OS Streaming Players',
      installMethod: 'Companion Cast & Web Playlist Sync',
      minRequirement: 'Roku OS 11.0 or newer',
      models: [
        'Roku Streaming Stick 4K & 4K+',
        'Roku Ultra & Express 4K+',
        'TCL, Hisense, Sharp & Onn Roku TVs',
        'Roku Streambar',
      ],
      summary:
        'Roku devices run Roku OS rather than Android APKs. Stream Pulse TV on any Roku by connecting our Web Playlist Sync or casting directly from your Android phone or tablet.',
      highlights: [
        'Zero sideloading or developer mode required on Roku',
        'One-tap cast from Pulse TV on Android phones and tablets',
        'Supports M3U / HLS adaptive streams directly on Roku Media Player',
      ],
      setupSteps: [
        'Connect your Roku device and your Android phone or tablet to the same Wi-Fi network.',
        'Enable Screen Mirroring / Casting in Roku Settings -> System -> Screen Mirroring.',
        'Open Pulse TV on your Android phone or tablet (or add the Roku Web Cast channel from the Roku Channel Store).',
        'Tap the Cast icon on any live channel to send 1080p HLS playback straight to your Roku TV.',
      ],
      apkDirect: false,
    },
    {
      id: 'android-mobile',
      name: 'Android Phones & Tablets',
      shortName: 'Android Mobile',
      categoryLabel: 'Smartphones & Tablets',
      installMethod: 'Direct Android APK Download',
      minRequirement: 'Android 7.0 (Nougat) or newer',
      models: [
        'Samsung Galaxy S / A series & Galaxy Tab',
        'Google Pixel phones & Pixel Tablet',
        'OnePlus, Xiaomi, Motorola & Lenovo tablets',
        'Foldables & 5G Android handhelds',
      ],
      summary:
        'Take your full channel lineup anywhere. Built-in touch navigation, Picture-in-Picture multitasking, and adaptive bitrate for 4G/5G cellular connections.',
      highlights: [
        'Touch-friendly timeline scrubbing & swipe channel switching',
        'Picture-in-Picture floating player and background audio mode',
        'One-tap Cast to FireStick, Android TV, and Roku devices',
      ],
      setupSteps: [
        'Tap "Download Pulse TV APK" on your Android phone or tablet using Chrome or your preferred browser.',
        'Open the downloaded Pulse TV APK file from your Downloads notification.',
        'If prompted, tap Settings and allow "Install from this source" for your browser.',
        'Open Pulse TV, sign in with your Google (Gmail) account or email and password, and turn on Picture-in-Picture in Playback Settings.',
      ],
      apkDirect: true,
    },
  ];

  var currentRelease = Object.assign({}, FALLBACK_RELEASE);
  var selectedDeviceId = 'firestick';

  function eachNode(nodeList, callback) {
    if (!nodeList) return;
    Array.prototype.forEach.call(nodeList, callback);
  }

  function setHidden(el, shouldHide) {
    if (!el) return;
    if (shouldHide) {
      el.hidden = true;
      el.setAttribute('hidden', '');
    } else {
      el.hidden = false;
      el.removeAttribute('hidden');
    }
  }

  function extractFileName(url) {
    try {
      var cleanUrl = String(url || '').split('?')[0].split('#')[0];
      var parts = cleanUrl.split('/').filter(Boolean);
      var segment = parts.length ? parts[parts.length - 1] : '';
      return segment && segment.slice(-4).toLowerCase() === '.apk' ? segment : 'Pulse.v.1.2.apk';
    } catch (err) {
      return 'Pulse.v.1.2.apk';
    }
  }

  function formatReleaseDate(isoDate) {
    var parsed = new Date(isoDate);
    if (isNaN(parsed.getTime())) {
      return isoDate;
    }
    try {
      if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
        return new Intl.DateTimeFormat('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }).format(parsed);
      }
    } catch (err) {
      // Fallback below
    }
    return parsed.toDateString();
  }

  function renderReleaseInfo() {
    eachNode(document.querySelectorAll('[data-app-name]'), function (el) {
      el.textContent = currentRelease.appName;
    });
    eachNode(document.querySelectorAll('[data-app-name-upper]'), function (el) {
      el.textContent = currentRelease.appName.toUpperCase();
    });
    eachNode(document.querySelectorAll('[data-version-name]'), function (el) {
      el.textContent = currentRelease.versionName;
    });
    eachNode(document.querySelectorAll('[data-version-code]'), function (el) {
      el.textContent = String(currentRelease.versionCode);
    });
    eachNode(document.querySelectorAll('[data-file-size]'), function (el) {
      el.textContent = currentRelease.fileSize;
    });
    eachNode(document.querySelectorAll('[data-file-name]'), function (el) {
      el.textContent = currentRelease.fileName;
    });
    eachNode(document.querySelectorAll('[data-release-notes]'), function (el) {
      el.textContent = currentRelease.releaseNotes;
    });
    eachNode(document.querySelectorAll('[data-package-name]'), function (el) {
      el.textContent = currentRelease.packageName;
    });
    eachNode(document.querySelectorAll('[data-min-build]'), function (el) {
      el.textContent = String(currentRelease.minSupportedVersionCode);
    });
    eachNode(document.querySelectorAll('[data-updated-at]'), function (el) {
      el.textContent = formatReleaseDate(currentRelease.updatedAt);
    });
    eachNode(document.querySelectorAll('[data-download-link]'), function (el) {
      if (el.tagName === 'A') {
        el.setAttribute('href', currentRelease.downloadUrl);
        el.setAttribute('download', currentRelease.fileName);
      }
    });

    var urlCode = document.getElementById('direct-apk-url');
    if (urlCode) {
      urlCode.textContent = currentRelease.downloadUrl;
    }
  }

  function applyReleaseData(data) {
    if (!data || typeof data !== 'object') return;
    var resolvedUrl =
      (typeof data.downloadUrl === 'string' && data.downloadUrl.trim()) ||
      (typeof data.apkUrl === 'string' && data.apkUrl.trim()) ||
      FALLBACK_RELEASE.downloadUrl;

    currentRelease = {
      appName: data.appName || FALLBACK_RELEASE.appName,
      packageName: data.packageName || FALLBACK_RELEASE.packageName,
      versionCode:
        typeof data.versionCode === 'number'
          ? data.versionCode
          : FALLBACK_RELEASE.versionCode,
      versionName:
        data.latestVersion || data.versionName || FALLBACK_RELEASE.versionName,
      minSupportedVersionCode:
        typeof data.minSupportedVersionCode === 'number'
          ? data.minSupportedVersionCode
          : FALLBACK_RELEASE.minSupportedVersionCode,
      downloadUrl: resolvedUrl,
      fileSize: data.fileSize ? String(data.fileSize) : FALLBACK_RELEASE.fileSize,
      releaseNotes:
        data.releaseNotes || data.changelog || FALLBACK_RELEASE.releaseNotes,
      updatedAt: data.updatedAt || FALLBACK_RELEASE.updatedAt,
      fileName: extractFileName(resolvedUrl),
    };
    renderReleaseInfo();
  }

  function fetchReleaseJson(url, onSuccess, onError, onFinally) {
    if (typeof window.fetch === 'function') {
      window
        .fetch(url, { cache: 'no-store' })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }
          return response.text();
        })
        .then(function (text) {
          onSuccess(JSON.parse(text));
          onFinally();
        })
        .catch(function (err) {
          onError(err);
          onFinally();
        });
      return;
    }

    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            onSuccess(JSON.parse(xhr.responseText));
          } catch (parseErr) {
            onError(parseErr);
          }
        } else {
          onError(new Error('HTTP ' + xhr.status));
        }
        onFinally();
      };
      xhr.send();
    } catch (xhrErr) {
      onError(xhrErr);
      onFinally();
    }
  }

  function fetchApkRelease() {
    var refreshBtn = document.getElementById('refresh-release-btn');
    var refreshIcon = document.getElementById('refresh-icon');
    var errorEl = document.getElementById('release-error-msg');

    if (refreshBtn && 'disabled' in refreshBtn) {
      refreshBtn.disabled = true;
    }
    if (refreshIcon) {
      refreshIcon.classList.add('is-spinning');
    }
    if (errorEl) {
      setHidden(errorEl, true);
      errorEl.textContent = '';
    }

    fetchReleaseJson(
      APK_FEED_URL,
      function (data) {
        applyReleaseData(data);
      },
      function () {
        if (errorEl) {
          errorEl.textContent =
            'Showing cached release details while live feed is unreachable.';
          setHidden(errorEl, false);
        }
      },
      function () {
        if (refreshBtn && 'disabled' in refreshBtn) {
          refreshBtn.disabled = false;
        }
        if (refreshIcon) {
          refreshIcon.classList.remove('is-spinning');
        }
      }
    );
  }

  function createCheckSvg() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'highlight-check');

    var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '20 6 9 17 4 12');
    svg.appendChild(poly);
    return svg;
  }

  function findSelectedDevice() {
    for (var i = 0; i < SUPPORTED_DEVICES.length; i += 1) {
      if (SUPPORTED_DEVICES[i].id === selectedDeviceId) {
        return SUPPORTED_DEVICES[i];
      }
    }
    return SUPPORTED_DEVICES[0];
  }

  function renderDeviceSelection() {
    var activeDevice = findSelectedDevice();

    // Hardware showcase cards
    eachNode(document.querySelectorAll('[data-device-card]'), function (card) {
      var key = card.getAttribute('data-device-card');
      var isActive =
        (key === 'firestick' && activeDevice.id === 'firestick') ||
        (key === 'android-tv-roku' &&
          (activeDevice.id === 'android-tv' || activeDevice.id === 'roku')) ||
        (key === 'android-mobile' && activeDevice.id === 'android-mobile');
      if (isActive) {
        card.classList.add('is-active');
      } else {
        card.classList.remove('is-active');
      }
    });

    // Detail tabs
    var detailTabs = document.getElementById('device-detail-tabs');
    if (detailTabs) {
      detailTabs.innerHTML = '';
      SUPPORTED_DEVICES.forEach(function (device) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(device.id === activeDevice.id));
        btn.className = 'tab-btn' + (device.id === activeDevice.id ? ' is-active' : '');
        btn.textContent = device.name;
        btn.addEventListener('click', function () {
          selectedDeviceId = device.id;
          renderDeviceSelection();
        });
        detailTabs.appendChild(btn);
      });
    }

    // Detail content
    var metaEl = document.getElementById('device-meta');
    var titleEl = document.getElementById('device-title');
    var summaryEl = document.getElementById('device-summary');
    var highlightsEl = document.getElementById('device-highlights');
    var jumpBtn = document.getElementById('jump-to-setup-btn');
    var methodEl = document.getElementById('device-install-method');
    var modelsEl = document.getElementById('device-models');

    if (metaEl) {
      metaEl.textContent = activeDevice.categoryLabel + ' · ' + activeDevice.minRequirement;
    }
    if (titleEl) {
      titleEl.textContent = activeDevice.name;
    }
    if (summaryEl) {
      summaryEl.textContent = activeDevice.summary;
    }
    if (highlightsEl) {
      highlightsEl.innerHTML = '';
      activeDevice.highlights.forEach(function (item) {
        var row = document.createElement('div');
        row.className = 'highlight-row';
        row.appendChild(createCheckSvg());
        var span = document.createElement('span');
        span.textContent = item;
        row.appendChild(span);
        highlightsEl.appendChild(row);
      });
    }
    if (jumpBtn) {
      jumpBtn.textContent = activeDevice.apkDirect
        ? 'View ' + activeDevice.shortName + ' APK Setup'
        : 'View ' + activeDevice.shortName + ' Connection Steps';
    }
    if (methodEl) {
      methodEl.textContent = 'Method: ' + activeDevice.installMethod;
    }
    if (modelsEl) {
      modelsEl.innerHTML = '';
      activeDevice.models.forEach(function (model) {
        var li = document.createElement('li');
        li.textContent = model;
        modelsEl.appendChild(li);
      });
    }

    // Setup guide tabs
    var setupTabs = document.getElementById('setup-device-tabs');
    if (setupTabs) {
      setupTabs.innerHTML = '';
      SUPPORTED_DEVICES.forEach(function (device) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(device.id === activeDevice.id));
        btn.className = 'tab-btn' + (device.id === activeDevice.id ? ' is-active' : '');
        btn.textContent = device.shortName;
        btn.addEventListener('click', function () {
          selectedDeviceId = device.id;
          renderDeviceSelection();
        });
        setupTabs.appendChild(btn);
      });
    }

    // Setup steps
    var setupHeading = document.getElementById('setup-device-heading');
    var setupMethod = document.getElementById('setup-device-method');
    var setupList = document.getElementById('setup-steps-list');
    var setupMinOs = document.getElementById('setup-min-os');

    if (setupHeading) {
      setupHeading.textContent = activeDevice.name + ' Setup Guide';
    }
    if (setupMethod) {
      setupMethod.textContent = activeDevice.installMethod;
    }
    if (setupMinOs) {
      setupMinOs.textContent = activeDevice.minRequirement;
    }
    if (setupList) {
      setupList.innerHTML = '';
      activeDevice.setupSteps.forEach(function (step, index) {
        var row = document.createElement('div');
        row.className = 'setup-step-row';

        var num = document.createElement('span');
        num.className = 'setup-step-num tabular-nums';
        num.textContent = '0' + (index + 1) + '.';

        var text = document.createElement('p');
        text.className = 'setup-step-text';
        text.textContent = step;

        row.appendChild(num);
        row.appendChild(text);
        setupList.appendChild(row);
      });
    }
  }

  function copyTextWithFallback(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(onDone)
        .catch(function () {
          legacyCopy(text);
          onDone();
        });
      return;
    }
    legacyCopy(text);
    onDone();
  }

  function legacyCopy(text) {
    try {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch (err) {
      // Clipboard unavailable
    }
  }

  function initInteractions() {
    // Footer year
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Mobile menu drawer
    var menuBtn = document.getElementById('mobile-menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var iconMenu = document.getElementById('icon-menu');
    var iconClose = document.getElementById('icon-close');

    function setMenuOpen(open) {
      if (!menuBtn || !mobileNav || !iconMenu || !iconClose) return;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      setHidden(mobileNav, !open);
      setHidden(iconMenu, open);
      setHidden(iconClose, !open);
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });

      eachNode(mobileNav.querySelectorAll('a'), function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });
    }

    // Hardware showcase cards
    eachNode(document.querySelectorAll('[data-device-card]'), function (card) {
      card.addEventListener('click', function () {
        var key = card.getAttribute('data-device-card');
        if (key === 'firestick') {
          selectedDeviceId = 'firestick';
        } else if (key === 'android-tv-roku') {
          selectedDeviceId = selectedDeviceId === 'roku' ? 'roku' : 'android-tv';
        } else if (key === 'android-mobile') {
          selectedDeviceId = 'android-mobile';
        }
        renderDeviceSelection();
      });
    });

    // Jump to setup button
    var jumpBtn = document.getElementById('jump-to-setup-btn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', function () {
        var setupEl = document.getElementById('setup-guide');
        if (setupEl && typeof setupEl.scrollIntoView === 'function') {
          setupEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Main download feedback banner
    var mainDownloadBtn = document.getElementById('main-download-btn');
    var statusBanner = document.getElementById('download-status-banner');
    if (mainDownloadBtn && statusBanner) {
      mainDownloadBtn.addEventListener('click', function () {
        setHidden(statusBanner, false);
      });
    }

    // Copy direct APK URL button
    var copyUrlBtn = document.getElementById('copy-url-btn');
    var copyUrlLabel = document.getElementById('copy-url-label');
    if (copyUrlBtn && copyUrlLabel) {
      copyUrlBtn.addEventListener('click', function () {
        copyTextWithFallback(currentRelease.downloadUrl, function () {
          copyUrlLabel.textContent = 'Copied Link';
          window.setTimeout(function () {
            copyUrlLabel.textContent = 'Copy URL';
          }, 2000);
        });
      });
    }

    // Refresh button
    var refreshBtn = document.getElementById('refresh-release-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function () {
        fetchApkRelease();
      });
    }

    renderReleaseInfo();
    renderDeviceSelection();
    fetchApkRelease();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInteractions);
  } else {
    initInteractions();
  }
})();
