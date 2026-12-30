/**
 * Articulate Storyline Modern Player Engine — 12. Sınıf Görsel Sanatlar
 *  - Real HTMLAudioElement narration synced to Play/Pause, Seekbar, Replay, Volume, Speed, Captions
 *  - Hierarchical Left Sidebar Tree (Giriş .. Öğrenme Akışı 1 .. Öğrenme Akışı 2 .. Tebrikler) + Ara (Search)
 *  - Activity completion locks (Sahne 04, Sahne 10, Sahne 13) + Tebrikler gate (Sahne 14 -> 15)
 *  - Activity slides always reset from scratch on revisit or Replay
 *  - EBA-ready SCORM 1.2 / 2004 resume-on-incomplete & restart-on-completed
 */
(function () {
  "use strict";

  const SPEED_OPTIONS = [
    { value: 2, label: "2" },
    { value: 1.75, label: "1.75" },
    { value: 1.5, label: "1.5" },
    { value: 1.25, label: "1.25" },
    { value: 1, label: "Normal" },
    { value: 0.75, label: "0.75" },
    { value: 0.5, label: "0.5" },
    { value: 0.25, label: "0.25" }
  ];

  const CHECKMARK_SVG =
    '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path fill="currentColor" d="M6.2 11.4L2.9 8.1l1.1-1.1 2.2 2.2 5.7-5.7L13 4.6z"></path></svg>';

  const CARET_SVG =
    '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">' +
    '<polygon fill="currentColor" points="1.5,3 8.5,3 5,7.2"></polygon></svg>';

  const SPEED_CHECK_SVG =
    '<svg class="speed-check" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path d="M6.2 11.4L2.9 8.1l1.1-1.1 2.2 2.2 5.7-5.7L13 4.6z"></path></svg>';

  const LOCK_SVG =
    '<svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path fill="currentColor" d="M12 7h-1V5a3 3 0 0 0-6 0v2H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM6.5 5a1.5 1.5 0 0 1 3 0v2h-3V5z"></path></svg>';

  const config = window.COURSE_CONFIG;
  const audioEl = document.getElementById("narration-audio");

  const dom = {
    body: document.body,
    courseTitle: document.getElementById("course-title"),
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    outlineTab: document.getElementById("outline-tab"),
    searchTab: document.getElementById("search-tab"),
    outlinePanel: document.getElementById("outline-panel"),
    searchPanel: document.getElementById("search-panel"),
    searchInput: document.getElementById("sidebar-search-input"),
    searchResults: document.getElementById("search-results"),
    outlineContent: document.getElementById("outline-content"),
    hamburger: document.getElementById("hamburger"),
    slideContainer: document.getElementById("slide-container"),
    slideStage: document.getElementById("slide-stage"),
    captionOverlay: document.getElementById("caption-overlay"),
    captionText: document.getElementById("caption-text"),
    playPause: document.getElementById("play-pause"),
    iconPause: document.getElementById("icon-pause"),
    iconPlay: document.getElementById("icon-play"),
    seek: document.getElementById("seek"),
    seekFill: document.getElementById("seek-fill"),
    seekHoverTooltip: document.getElementById("seek-hover-tooltip"),
    reset: document.getElementById("reset"),
    volumeWrapper: document.getElementById("volume-wrapper"),
    volumeBtn: document.getElementById("volume"),
    volumePopover: document.getElementById("volume-popover"),
    volumeSliderArea: document.getElementById("volume-slider-area"),
    volumeTrack: document.getElementById("volume-track"),
    volumeProgress: document.getElementById("volume-progress"),
    volumeDot: document.getElementById("volume-dot"),
    volumeRange: document.getElementById("volume-range"),
    iconVolHigh: document.getElementById("icon-vol-high"),
    iconVolLow: document.getElementById("icon-vol-low"),
    iconVolMute: document.getElementById("icon-vol-mute"),
    captionsBtn: document.getElementById("captions"),
    speedWrapper: document.getElementById("speed-wrapper"),
    speedBtn: document.getElementById("playback-speed"),
    speedPopover: document.getElementById("speed-popover"),
    speedOptions: document.getElementById("speed-options"),
    settingsWrapper: document.getElementById("settings-wrapper"),
    settingsBtn: document.getElementById("settings-toggle"),
    settingsPopover: document.getElementById("settings-popover"),
    settingZoomFit: document.getElementById("setting-zoom-fit"),
    settingA11yText: document.getElementById("setting-a11y-text"),
    settingShortcuts: document.getElementById("setting-shortcuts"),
    fullscreenBtn: document.getElementById("full-screen-toggle"),
    iconFsEnter: document.getElementById("icon-fs-enter"),
    iconFsExit: document.getElementById("icon-fs-exit"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    audioUnlockPill: document.getElementById("audio-unlock-pill"),
    startOverlay: document.getElementById("start-overlay"),
    startOverlayHeading: document.getElementById("start-overlay-heading"),
    startOverlayBtn: document.getElementById("start-overlay-btn"),
    announcer: document.getElementById("a11y-announcer")
  };

  const state = {
    currentIndex: 0,
    visited: new Set(),
    completedActivities: new Set(),
    rootExpanded: true,
    groupExpanded: { ak1: true, ak2: true },
    sidebarOpen: false,
    isPlaying: false,
    audioUnlocked: false,
    audioHasError: false,
    pendingSeekTime: null,
    elapsed: 0,
    rafId: null,
    lastFrameTs: null,
    isSeeking: false,
    volume: 8,
    lastNonZeroVolume: 8,
    muted: false,
    captionsEnabled: false,
    playbackRate: 1,
    volumePopoverOpen: false,
    speedPopoverOpen: false,
    settingsPopoverOpen: false,
    zoomToFit: false,
    accessibleText: true,
    keyboardShortcuts: true
  };

  let activeSceneController = null;
  let activeMediaEl = audioEl;
  let hasAutoAdvanced = false;
  let volumeHoverTimer = null;
  let audioCtx = null;
  let mediaGainNode = null;
  let audioSourceAttached = false;
  let lastFocusBeforeModal = null;
  let announceTimer = null;
  let pausedForTabReturn = false;

  /* ========================================================================
     V3 Background Preload & Image.decode() Memory Cache Engine
     - Silently downloads & decodes next-slide images, audio & video in background
     - Keeps decoded bitmaps warm in memory for zero-latency EBA transitions
     ======================================================================== */
  const SHARED_UI_IMAGES = [
    "assets/ui/BANNER-SANDARTLAMA-12.webp",
    "assets/ui/buton12_geri.webp",
    "assets/ui/buton12_ileri.webp",
    "assets/ui/12_secenek_DOGRU_100.webp",
    "assets/ui/12_degerlendirme_12_1.webp",
    "assets/ui/12_degerlendirme_12_2.webp"
  ];
  const MAX_DECODED_IMAGES = 80;
  const MAX_AUDIO_BLOBS = 6;
  const decodedImageCache = new Map(); // url -> { img, decoded, promise }
  const preloadedAudioCache = new Map(); // url -> { el, blobUrl, ready, promise }
  const preloadedVideoCache = new Map(); // url -> { el, ready }
  const warmedSlides = new Set();
  const slideAssetsMemo = new Map();
  let preloadDelayTimer = null;
  let preloadIdleHandle = null;
  let preloadSeq = 0;

  const IMG_PATH_RE = /^assets\/(?:images|ui)\/.+\.(?:webp|png|jpe?g|svg)$/i;
  const AUDIO_PATH_RE = /^assets\/audio\/.+\.(?:wav|mp3|ogg)$/i;
  const VIDEO_PATH_RE = /^assets\/video\/.+\.(?:mp4|webm)$/i;

  function collectSlideAssets(slide) {
    if (!slide) return { images: [], audios: [], videos: [] };
    if (slideAssetsMemo.has(slide.id)) return slideAssetsMemo.get(slide.id);

    const images = new Set();
    const audios = new Set();
    const videos = new Set();

    function walk(val, key) {
      if (!val) return;
      if (key === "captions" || key === "imageSources") return;
      if (typeof val === "string") {
        const s = val.trim();
        if (IMG_PATH_RE.test(s)) images.add(s);
        else if (AUDIO_PATH_RE.test(s)) audios.add(s);
        else if (VIDEO_PATH_RE.test(s)) videos.add(s);
        return;
      }
      if (Array.isArray(val)) {
        for (let i = 0; i < val.length; i++) walk(val[i], "");
        return;
      }
      if (typeof val === "object") {
        const keys = Object.keys(val);
        for (let i = 0; i < keys.length; i++) {
          walk(val[keys[i]], keys[i]);
        }
      }
    }

    walk(slide, "");
    const res = {
      images: Array.from(images),
      audios: Array.from(audios),
      videos: Array.from(videos)
    };
    slideAssetsMemo.set(slide.id, res);
    return res;
  }

  function touchImageCacheEntry(url, entry) {
    decodedImageCache.delete(url);
    decodedImageCache.set(url, entry);
    if (decodedImageCache.size > MAX_DECODED_IMAGES) {
      const oldestKey = decodedImageCache.keys().next().value;
      if (oldestKey && SHARED_UI_IMAGES.indexOf(oldestKey) === -1) {
        decodedImageCache.delete(oldestKey);
      }
    }
  }

  function preloadAndDecodeImage(url) {
    if (!url) return Promise.resolve();
    const existing = decodedImageCache.get(url);
    if (existing) {
      touchImageCacheEntry(url, existing);
      return existing.promise;
    }

    const img = new Image();
    img.decoding = "async";
    const entry = { img: img, decoded: false, promise: null };

    entry.promise = new Promise(function (resolve) {
      let settled = false;
      function done(ok) {
        if (settled) return;
        settled = true;
        if (ok && img.naturalWidth > 0) entry.decoded = true;
        resolve(entry);
      }

      img.onload = function () {
        if (typeof img.decode === "function") {
          img.decode().then(function () { done(true); }).catch(function () { done(true); });
        } else {
          done(true);
        }
      };
      img.onerror = function () { done(false); };
      img.src = url;

      // If browser already cached the resource synchronously
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === "function") {
          img.decode().then(function () { done(true); }).catch(function () { done(true); });
        } else {
          done(true);
        }
      }
    });

    touchImageCacheEntry(url, entry);
    return entry.promise;
  }

  function evictOldAudioBlobs(protectedUrl) {
    let blobCount = 0;
    preloadedAudioCache.forEach(function (v) { if (v.blobUrl) blobCount++; });
    if (blobCount <= MAX_AUDIO_BLOBS) return;
    for (const [k, v] of preloadedAudioCache.entries()) {
      if (blobCount <= MAX_AUDIO_BLOBS) break;
      if (!v.blobUrl || k === protectedUrl) continue;
      if (audioEl && audioEl.src === v.blobUrl) continue;
      try { URL.revokeObjectURL(v.blobUrl); } catch (_) {}
      v.blobUrl = null;
      blobCount--;
    }
  }

  function preloadAudioFile(url) {
    if (!url) return Promise.resolve();
    const existing = preloadedAudioCache.get(url);
    if (existing) return existing.promise;

    const entry = { el: null, blobUrl: null, ready: false, promise: null };
    const isHttp = window.location && /^https?:$/i.test(window.location.protocol);

    if (isHttp && typeof window.fetch === "function") {
      entry.promise = window.fetch(url, { cache: "force-cache" })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.blob();
        })
        .then(function (blob) {
          entry.blobUrl = URL.createObjectURL(blob);
          entry.ready = true;
          evictOldAudioBlobs(url);
          return entry;
        })
        .catch(function () {
          // Fallback to hidden <audio preload="auto">
          return new Promise(function (resolve) {
            try {
              const a = new Audio();
              a.preload = "auto";
              a.muted = true;
              const finish = function () { entry.ready = true; resolve(entry); };
              a.addEventListener("canplaythrough", finish, { once: true });
              a.addEventListener("loadeddata", finish, { once: true });
              a.addEventListener("error", function () { resolve(entry); }, { once: true });
              a.src = url;
              a.load();
              entry.el = a;
            } catch (_) {
              resolve(entry);
            }
          });
        });
    } else {
      entry.promise = new Promise(function (resolve) {
        try {
          const a = new Audio();
          a.preload = "auto";
          a.muted = true;
          const finish = function () { entry.ready = true; resolve(entry); };
          a.addEventListener("canplaythrough", finish, { once: true });
          a.addEventListener("loadeddata", finish, { once: true });
          a.addEventListener("error", function () { resolve(entry); }, { once: true });
          a.src = url;
          a.load();
          entry.el = a;
        } catch (_) {
          resolve(entry);
        }
      });
    }

    preloadedAudioCache.set(url, entry);
    return entry.promise;
  }

  function preloadVideoFile(url) {
    if (!url || preloadedVideoCache.has(url)) return Promise.resolve();
    const entry = { el: null, ready: false };
    preloadedVideoCache.set(url, entry);
    return new Promise(function (resolve) {
      try {
        const v = document.createElement("video");
        v.preload = "auto";
        v.muted = true;
        v.playsInline = true;
        const finish = function () { entry.ready = true; resolve(entry); };
        v.addEventListener("canplaythrough", finish, { once: true });
        v.addEventListener("loadeddata", finish, { once: true });
        v.addEventListener("error", function () { resolve(entry); }, { once: true });
        v.src = url;
        v.load();
        entry.el = v;
      } catch (_) {
        resolve(entry);
      }
    });
  }

  function preloadSlideResources(slide, opts) {
    if (!slide) return Promise.resolve();
    const o = opts || {};
    const assets = collectSlideAssets(slide);
    const jobs = [];

    assets.images.forEach(function (src) {
      jobs.push(preloadAndDecodeImage(src));
    });
    if (o.includeAudio !== false) {
      assets.audios.forEach(function (src) {
        jobs.push(preloadAudioFile(src));
      });
    }
    if (o.includeVideo !== false) {
      assets.videos.forEach(function (src) {
        jobs.push(preloadVideoFile(src));
      });
    }

    return Promise.all(jobs).then(function () {
      warmedSlides.add(slide.id);
    });
  }

  function cancelScheduledPreload() {
    if (preloadDelayTimer) {
      clearTimeout(preloadDelayTimer);
      preloadDelayTimer = null;
    }
    if (preloadIdleHandle !== null) {
      if (typeof window.cancelIdleCallback === "function") {
        try { window.cancelIdleCallback(preloadIdleHandle); } catch (_) {}
      } else {
        clearTimeout(preloadIdleHandle);
      }
      preloadIdleHandle = null;
    }
  }

  function scheduleSlidePreload(currentIndex) {
    cancelScheduledPreload();
    const seq = ++preloadSeq;

    // 1) Immediately ensure shared UI + all images of current slide (later stages/hub tabs) are decoded
    SHARED_UI_IMAGES.forEach(preloadAndDecodeImage);
    const curSlide = config.slides[currentIndex];
    if (curSlide) {
      preloadSlideResources(curSlide, { includeAudio: false, includeVideo: false });
    }

    // 2) After a short grace period so current media gets full bandwidth, preload & decode NEXT slide
    const nextSlide = config.slides[currentIndex + 1];
    const nextNextSlide = config.slides[currentIndex + 2];
    if (!nextSlide) return;

    const runNextPreload = function () {
      if (seq !== preloadSeq) return;
      preloadSlideResources(nextSlide, { includeAudio: true, includeVideo: true }).then(function () {
        if (seq !== preloadSeq || !nextNextSlide) return;
        // 3) Once next slide is completely warm, lightly pre-decode images of slide +2
        preloadSlideResources(nextNextSlide, { includeAudio: false, includeVideo: false });
      });
    };

    preloadDelayTimer = setTimeout(function () {
      preloadDelayTimer = null;
      if (seq !== preloadSeq) return;
      if (typeof window.requestIdleCallback === "function") {
        preloadIdleHandle = window.requestIdleCallback(function () {
          preloadIdleHandle = null;
          runNextPreload();
        }, { timeout: 900 });
      } else {
        preloadIdleHandle = setTimeout(function () {
          preloadIdleHandle = null;
          runNextPreload();
        }, 120);
      }
    }, 220);
  }

  Object.defineProperty(window, "__PRELOAD_STATUS__", {
    configurable: true,
    get: function () {
      let decodedCount = 0;
      const decodedUrls = [];
      decodedImageCache.forEach(function (v, k) {
        if (v.decoded) {
          decodedCount++;
          decodedUrls.push(k);
        }
      });
      let readyAudioCount = 0;
      const audioUrls = [];
      preloadedAudioCache.forEach(function (v, k) {
        if (v.ready) {
          readyAudioCount++;
          audioUrls.push(k);
        }
      });
      return {
        totalImageEntries: decodedImageCache.size,
        decodedImages: decodedCount,
        decodedUrls: decodedUrls,
        preloadedAudio: readyAudioCount,
        audioUrls: audioUrls,
        preloadedVideos: preloadedVideoCache.size,
        slidesWarmed: Array.from(warmedSlides)
      };
    }
  });

  let announceClearTimer = null;
  function announce(msg) {
    if (!dom.announcer || !msg) return;
    dom.announcer.textContent = "";
    if (announceTimer) clearTimeout(announceTimer);
    if (announceClearTimer) clearTimeout(announceClearTimer);
    announceTimer = setTimeout(function () {
      dom.announcer.textContent = String(msg);
      announceClearTimer = setTimeout(function () {
        if (dom.announcer) dom.announcer.textContent = "";
      }, 2200);
    }, 35);
  }
  const nativeVolumeReadOnly = (function () {
    try {
      const probe = document.createElement("audio");
      probe.volume = 0.5;
      return Math.abs(probe.volume - 0.5) > 0.05;
    } catch (_) {
      return false;
    }
  })();

  function ensureMediaGain() {
    if (!nativeVolumeReadOnly || audioSourceAttached) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      if (!audioCtx) audioCtx = new Ctx();
      const src = audioCtx.createMediaElementSource(audioEl);
      mediaGainNode = audioCtx.createGain();
      src.connect(mediaGainNode);
      mediaGainNode.connect(audioCtx.destination);
      audioSourceAttached = true;
    } catch (_) {}
  }

  function resumeAudioCtxIfNeeded() {
    if (audioCtx && audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (_) {}
    }
  }

  /* ========================================================================
     Helpers & SFX
     ======================================================================== */

  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const mins = Math.floor(safe / 60);
    const rem = safe % 60;
    return mins + ":" + (rem < 10 ? "0" : "") + rem;
  }

  function currentSlide() {
    return config.slides[state.currentIndex] || config.slides[0];
  }

  function setSvgVisible(el, visible) {
    if (!el) return;
    if (visible) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "");
  }

  function playSfx(type) {
    if (state.muted || state.volume <= 0) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const gLvl = Math.max(0.02, (state.volume / 10) * 0.13);
      function tone(freq, off, dur, wave) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = wave || "sine";
        osc.frequency.setValueAtTime(freq, now + off);
        g.gain.setValueAtTime(0.0001, now + off);
        g.gain.exponentialRampToValueAtTime(gLvl, now + off + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + off);
        osc.stop(now + off + dur + 0.02);
      }
      if (type === "correct") { tone(587.33, 0, 0.12); tone(880, 0.08, 0.16); }
      else if (type === "wrong") { tone(220, 0, 0.12, "triangle"); tone(175, 0.09, 0.15, "triangle"); }
      else if (type === "complete") { tone(523.25, 0, 0.13); tone(659.25, 0.1, 0.13); tone(783.99, 0.2, 0.15); tone(1046.5, 0.3, 0.28); }
    } catch (_) {}
  }

  function spawnParticles(x, y, baseColor, count) {
    const total = count || 12;
    const palette = [baseColor || "#1e6b66", "#4fa39e", "#f59e0b", "#16a34a"];
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("span");
      dot.className = "fx-particle";
      const ang = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 44;
      dot.style.left = x - 4 + "px";
      dot.style.top = y - 4 + "px";
      dot.style.backgroundColor = palette[i % palette.length];
      dot.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      dot.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      document.body.appendChild(dot);
      setTimeout(function () { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 720);
    }
  }

  /* ========================================================================
     Completion & Locking Rules
     ======================================================================== */

  function areAllTrackedSlidesDone() {
    return config.slides.every(function (s) {
      if (s.id === "s14" || s.id === "s15") return true;
      return state.visited.has(s.id);
    });
  }

  function isSlideLocked(slide) {
    if (!slide) return false;
    if (slide.lockedUntilAllDone) {
      return !areAllTrackedSlidesDone();
    }
    return false;
  }

  function isCurrentSlideNextLocked() {
    const s = currentSlide();
    if (s.requiresCompletion && !s.allowNextBeforeComplete && !state.completedActivities.has(s.id)) return true;
    const nextSlide = config.slides[state.currentIndex + 1];
    if (nextSlide && isSlideLocked(nextSlide)) return true;
    return false;
  }

  function markSlideComplete(slideId) {
    state.completedActivities.add(slideId);
    state.visited.add(slideId);
    updateOutlineStates();
    syncNextBtnLock(false);
    syncToScorm();
  }

  /* ========================================================================
     Hierarchical Left Sidebar Tree & Search Tab
     ======================================================================== */

  function renderOutline() {
    dom.outlineContent.innerHTML = "";

    const rootBtn = document.createElement("button");
    rootBtn.type = "button";
    rootBtn.className = "outline-scene-btn";
    rootBtn.setAttribute("aria-expanded", String(state.rootExpanded));
    rootBtn.innerHTML = '<span class="outline-scene-caret" aria-hidden="true">' + CARET_SVG + '</span><span class="outline-item-label"></span>';
    rootBtn.querySelector(".outline-item-label").textContent = config.sceneTitle;

    const rootList = document.createElement("ul");
    rootList.className = "outline-list";
    rootList.hidden = !state.rootExpanded;

    rootBtn.addEventListener("click", function () {
      state.rootExpanded = !state.rootExpanded;
      rootBtn.setAttribute("aria-expanded", String(state.rootExpanded));
      rootList.hidden = !state.rootExpanded;
    });

    const renderedGroups = {};

    config.slides.forEach(function (slide, idx) {
      if (slide.hideInMenu) return;
      if (slide.group) {
        if (!renderedGroups[slide.group]) {
          const gCfg = config.menuGroups.find(function (g) { return g.id === slide.group; });
          const gLi = document.createElement("li");
          const gBtn = document.createElement("button");
          gBtn.type = "button";
          gBtn.className = "outline-group-btn";
          gBtn.setAttribute("aria-expanded", String(Boolean(state.groupExpanded[slide.group])));
          gBtn.innerHTML = '<span class="outline-scene-caret" aria-hidden="true">' + CARET_SVG + '</span><span class="outline-item-label"></span>';
          gBtn.querySelector(".outline-item-label").textContent = gCfg ? gCfg.title : slide.group;

          const subUl = document.createElement("ul");
          subUl.className = "outline-list";
          subUl.hidden = !state.groupExpanded[slide.group];

          gBtn.addEventListener("click", function () {
            state.groupExpanded[slide.group] = !state.groupExpanded[slide.group];
            gBtn.setAttribute("aria-expanded", String(state.groupExpanded[slide.group]));
            subUl.hidden = !state.groupExpanded[slide.group];
          });

          gLi.appendChild(gBtn);
          gLi.appendChild(subUl);
          rootList.appendChild(gLi);
          renderedGroups[slide.group] = subUl;
        }
        renderedGroups[slide.group].appendChild(createOutlineItem(slide, idx, true));
      } else {
        rootList.appendChild(createOutlineItem(slide, idx, false));
      }
    });

    dom.outlineContent.appendChild(rootBtn);
    dom.outlineContent.appendChild(rootList);
    updateOutlineStates();
  }

  function createOutlineItem(slide, idx, isChild) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "outline-item-row" + (isChild ? " is-child" : "");
    btn.dataset.index = String(idx);
    btn.title = slide.menuTitle;

    const lbl = document.createElement("span");
    lbl.className = "outline-item-label";
    lbl.textContent = slide.menuTitle;

    const chk = document.createElement("span");
    chk.className = "outline-visited-icon";
    chk.setAttribute("aria-hidden", "true");
    chk.innerHTML = CHECKMARK_SVG;

    const lck = document.createElement("span");
    lck.className = "outline-lock-icon";
    lck.setAttribute("aria-hidden", "true");
    lck.innerHTML = LOCK_SVG;
    lck.hidden = true;

    btn.appendChild(lbl);
    btn.appendChild(chk);
    btn.appendChild(lck);

    btn.addEventListener("click", function () {
      if (isSlideLocked(slide)) {
        playSfx("wrong");
        announce(slide.menuTitle + " sahnesi henüz kilitli. Önceki sahneleri tamamlamanız gerekir.");
        return;
      }
      goToSlide(idx, { autoPlay: true });
      if (window.innerWidth <= 600) setSidebarOpen(false);
    });

    li.appendChild(btn);
    return li;
  }

  function updateOutlineStates() {
    const activeSlide = currentSlide();
    const fallbackMenuSlideId = activeSlide && activeSlide.hideInMenu ? "s14" : null;
    dom.outlineContent.querySelectorAll(".outline-item-row").forEach(function (row) {
      const idx = Number(row.dataset.index);
      const slide = config.slides[idx];
      const selected = idx === state.currentIndex || (fallbackMenuSlideId && slide.id === fallbackMenuSlideId);
      const viewed = state.visited.has(slide.id);
      const locked = isSlideLocked(slide);

      row.classList.toggle("is-selected", selected);
      row.classList.toggle("is-viewed", viewed);
      row.classList.toggle("is-locked", locked);
      row.setAttribute("aria-disabled", String(locked));
      if (selected) row.setAttribute("aria-current", "page");
      else row.removeAttribute("aria-current");
      const statusSuffix = locked ? ", Kilitli" : (viewed ? ", Tamamlandı" : "");
      row.setAttribute("aria-label", slide.menuTitle + statusSuffix);
      const lk = row.querySelector(".outline-lock-icon");
      if (lk) lk.hidden = !locked;
    });
  }

  function initSidebarTabsAndSearch() {
    if (!dom.searchTab || !dom.searchPanel || !dom.searchInput) return;
    function switchTab(mode) {
      const isMenu = mode === "menu";
      dom.outlineTab.classList.toggle("is-active", isMenu);
      dom.searchTab.classList.toggle("is-active", !isMenu);
      dom.outlineTab.setAttribute("aria-selected", String(isMenu));
      dom.searchTab.setAttribute("aria-selected", String(!isMenu));
      dom.outlinePanel.hidden = !isMenu;
      dom.searchPanel.hidden = isMenu;
      if (!isMenu) {
        dom.searchInput.focus();
        renderSearchResults(dom.searchInput.value);
      }
    }

    dom.outlineTab.addEventListener("click", function () { switchTab("menu"); });
    dom.searchTab.addEventListener("click", function () { switchTab("search"); });
    dom.searchInput.addEventListener("input", function () { renderSearchResults(dom.searchInput.value); });
  }

  function renderSearchResults(query) {
    const q = (query || "").trim().toLowerCase();
    dom.searchResults.innerHTML = "";
    config.slides.forEach(function (s, idx) {
      if (s.hideInMenu) return;
      const capText = (s.captions || []).map(function (c) { return c.text; }).join(" ");
      const hay = (s.menuTitle + " " + s.bannerTitle + " " + capText).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;

      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-btn";
      btn.innerHTML = '<span class="search-result-title"></span><span class="search-result-snippet"></span>';
      btn.querySelector(".search-result-title").textContent = s.pageNumber + ". " + s.menuTitle;
      btn.querySelector(".search-result-snippet").textContent = capText.slice(0, 75);
      btn.addEventListener("click", function () {
        if (!isSlideLocked(s)) goToSlide(idx, { autoPlay: true });
      });
      li.appendChild(btn);
      dom.searchResults.appendChild(li);
    });
  }

  function setSidebarOpen(open) {
    state.sidebarOpen = open;
    dom.body.classList.toggle("sidebar-open", open);
    dom.body.classList.toggle("sidebar-closed", !open);
    dom.hamburger.setAttribute("aria-expanded", String(open));
    const overlayVisible = Boolean(dom.startOverlay && !dom.startOverlay.hidden);
    if (dom.sidebar) {
      const hiddenFromA11y = !open || overlayVisible;
      dom.sidebar.setAttribute("aria-hidden", String(hiddenFromA11y));
      dom.sidebar.inert = hiddenFromA11y;
    }
  }

  function syncViewportHeight() {
    const vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    if (vh && vh > 200) {
      document.documentElement.style.setProperty("--app-vh", Math.round(vh) + "px");
    }
  }

  let wasPhone = window.innerWidth <= 600;
  function syncResponsiveMode() {
    syncViewportHeight();
    const isPhone = window.innerWidth <= 600;
    dom.body.classList.toggle("floating-sidebar", isPhone);
    if (isPhone && !wasPhone && state.sidebarOpen) setSidebarOpen(false);
    else setSidebarOpen(state.sidebarOpen);
    wasPhone = isPhone;
  }

  /* ========================================================================
     Slide Stage Rendering
     ======================================================================== */

  function syncNextBtnLock() {
    const nextBtn = document.getElementById("stage-next-btn");
    if (!nextBtn) return;
    const locked = isCurrentSlideNextLocked();
    nextBtn.classList.toggle("is-locked", locked);
    nextBtn.classList.remove("is-just-unlocked");
    nextBtn.setAttribute("aria-disabled", String(locked));
    nextBtn.title = locked ? "Devam etmek için bu sahneyi tamamlayınız" : "İleri";
  }

  function renderStage(opts) {
    const renderOpts = opts || {};
    if (activeSceneController && activeSceneController.destroy) {
      activeSceneController.destroy();
    }
    activeSceneController = null;
    activeMediaEl = audioEl;

    const slide = currentSlide();
    const isFirst = state.currentIndex <= 0;
    const isLast = state.currentIndex >= config.slides.length - 1;

    // Re-trigger subtle fade transition unless instantTransition (matching reference Intro -> Objectives cut)
    if (renderOpts.instantTransition) {
      dom.slideStage.style.animation = "none";
    } else {
      dom.slideStage.style.animation = "none";
      void dom.slideStage.offsetWidth;
      dom.slideStage.style.animation = "";
    }
    dom.slideStage.innerHTML = "";

    // Master 12. Sınıf Banner (except Intro & Congrats)
    if (!slide.hideBanner) {
      const bWrap = document.createElement("div");
      bWrap.className = "stage-banner-wrap";
      bWrap.innerHTML =
        '<img class="stage-banner-img" src="assets/ui/BANNER-SANDARTLAMA-12.webp" alt="" aria-hidden="true" loading="eager" decoding="sync" />' +
        '<h2 class="stage-banner-title' + (slide.bannerTitle.length > 28 ? " is-long" : "") + '" tabindex="-1"></h2>' +
        '<span class="stage-page-badge"><span class="sr-only">Sayfa </span><span class="stage-page-num"></span></span>';
      bWrap.querySelector(".stage-banner-title").textContent = slide.bannerTitle;
      bWrap.querySelector(".stage-page-num").textContent = String(slide.pageNumber);
      dom.slideStage.appendChild(bWrap);
    }

    // Delegate interactive body to SceneRenderers
    const renderer = window.SceneRenderers && window.SceneRenderers[slide.type];
    if (renderer) {
      activeSceneController = renderer(slide, dom.slideStage, {
        advanceSlide: advanceSlide,
        previousSlide: previousSlide,
        goToSlideById: function (id) {
          const idx = config.slides.findIndex(function (s) { return s.id === id; });
          if (idx >= 0) goToSlide(idx, { autoPlay: true });
        },
        getSlides: function () { return config.slides; },
        isSlideVisited: function (id) { return state.visited.has(id); },
        markSlideComplete: markSlideComplete,
        restartCourse: function () {
          state.visited.clear();
          state.completedActivities.clear();
          goToSlide(0, { autoPlay: true });
        },
        seekTo: function (sec) {
          seekToSeconds(sec);
          if (!state.isPlaying) startPlayback();
        },
        seekOnly: function (sec) {
          seekToSeconds(sec);
        },
        setSegmentWindow: function (start, end) {
          if (typeof start === "number" && typeof end === "number" && end > start) {
            state.segmentWindow = { start: start, end: end };
          } else {
            state.segmentWindow = null;
          }
          updateSeekbarUI();
        },
        pause: function () {
          pausedForTabReturn = false;
          pausePlayback();
        },
        pauseForExternalLink: function () {
          pauseForTabReturn();
        },
        play: function () {
          pausedForTabReturn = false;
          startPlayback();
        },
        registerMediaElement: function (mediaEl) {
          if (!mediaEl) return;
          activeMediaEl = mediaEl;
          bindMediaEvents(mediaEl);
        },
        isPlaying: function () { return state.isPlaying; },
        getVolume: function () { return state.muted ? 0 : state.volume / 10; },
        isMuted: function () { return state.muted || state.volume <= 0; },
        getPlaybackRate: function () { return state.playbackRate; },
        playSfx: playSfx,
        spawnParticles: spawnParticles,
        openLightbox: openLightbox,
        announce: announce
      });
    }

    // Bottom-right 12. Sınıf Brushstroke Prev / Next Buttons (hidden when slide.hideNav is true)
    if (!slide.hideNav && !isFirst && slide.type !== "congrats") {
      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.id = "stage-prev-btn";
      prevBtn.className = "stage-nav-btn stage-nav-prev";
      prevBtn.setAttribute("aria-label", "Geri");
      prevBtn.title = "Geri";
      prevBtn.innerHTML = '<img src="assets/ui/buton12_geri.webp" alt="" aria-hidden="true" draggable="false" loading="eager" decoding="sync" />';
      prevBtn.addEventListener("click", previousSlide);
      dom.slideStage.appendChild(prevBtn);
    }

    if (!slide.hideNav && !isLast && slide.type !== "completion-dashboard") {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.id = "stage-next-btn";
      nextBtn.className = "stage-nav-btn stage-nav-next";
      nextBtn.setAttribute("aria-label", "İleri");
      nextBtn.title = "İleri";
      nextBtn.innerHTML = '<img src="assets/ui/buton12_ileri.webp" alt="" aria-hidden="true" draggable="false" loading="eager" decoding="sync" />';
      nextBtn.addEventListener("click", advanceSlide);
      dom.slideStage.appendChild(nextBtn);
      syncNextBtnLock(false);
    }
  }

  function advanceSlide() {
    if (isCurrentSlideNextLocked()) {
      const nb = document.getElementById("stage-next-btn");
      if (nb) {
        nb.classList.remove("is-locked-shake");
        void nb.offsetWidth;
        nb.classList.add("is-locked-shake");
      }
      playSfx("wrong");
      announce("Devam etmek için önce bu sahnedeki etkinliği tamamlamanız gerekir.");
      return;
    }
    if (state.currentIndex < config.slides.length - 1) {
      goToSlide(state.currentIndex + 1, { autoPlay: true });
    }
  }

  function previousSlide() {
    if (state.currentIndex > 0) {
      goToSlide(state.currentIndex - 1, { autoPlay: true });
    }
  }

  function goToSlide(index, options) {
    const opts = options || {};
    const clamped = Math.max(0, Math.min(config.slides.length - 1, index));
    const target = config.slides[clamped];
    if (isSlideLocked(target) && !opts.bypassLock) return;

    state.currentIndex = clamped;

    // Expand parent group automatically in sidebar
    if (target.group && !state.groupExpanded[target.group]) {
      state.groupExpanded[target.group] = true;
      renderOutline();
    }

    // Mark normal content slides visited; required activity slides wait until completed
    if (!target.requiresCompletion || state.completedActivities.has(target.id)) {
      state.visited.add(target.id);
    }

    hideStartOverlay();
    pausedForTabReturn = false;
    hasAutoAdvanced = false;
    state.segmentWindow = null;
    state.elapsed = 0;
    state.pendingSeekTime = null;
    try { audioEl.pause(); } catch (_) {}
    renderStage(opts);
    loadSlideMedia(target);
    if (activeSceneController && activeSceneController.onTimeUpdate) {
      activeSceneController.onTimeUpdate(0);
    }
    updateOutlineStates();
    updateSeekbarUI();
    updateCaptionsButtonVisibility();
    updateActiveCaption();

    if (opts.autoPlay !== false && config.autoPlay) startPlayback();
    else pausePlayback();

    if (!opts.suppressFocus && !(dom.startOverlay && !dom.startOverlay.hidden)) {
      focusActiveSlideHeading();
    }
    scheduleSlidePreload(clamped);
    syncToScorm();
  }

  function focusActiveSlideHeading() {
    const h2 = dom.slideStage && dom.slideStage.querySelector("h2[tabindex='-1'], h2");
    if (h2) {
      if (!h2.hasAttribute("tabindex")) h2.setAttribute("tabindex", "-1");
      try { h2.focus({ preventScroll: true }); } catch (_) { try { h2.focus(); } catch (__) {} }
    } else if (dom.slideContainer) {
      try { dom.slideContainer.focus({ preventScroll: true }); } catch (_) { try { dom.slideContainer.focus(); } catch (__) {} }
    }
  }

  /* ========================================================================
     Synchronized Media (<audio> / <video>) + Timeline Playback Engine
     ======================================================================== */

  function showStartOverlay() {
    if (dom.startOverlay) {
      dom.startOverlay.hidden = false;
      if (dom.sidebar) {
        dom.sidebar.setAttribute("aria-hidden", "true");
        dom.sidebar.inert = true;
      }
      const primary = document.getElementById("primary-area");
      if (primary) {
        primary.setAttribute("aria-hidden", "true");
        primary.inert = true;
      }
      if (dom.startOverlayBtn) {
        setTimeout(function () { try { dom.startOverlayBtn.focus(); } catch (_) {} }, 50);
      }
    }
  }

  function hideStartOverlay(focusSlide) {
    if (dom.startOverlay) {
      const wasOpen = !dom.startOverlay.hidden;
      dom.startOverlay.hidden = true;
      const primary = document.getElementById("primary-area");
      if (primary) {
        primary.removeAttribute("aria-hidden");
        primary.inert = false;
      }
      if (dom.sidebar) {
        const closed = !state.sidebarOpen;
        dom.sidebar.setAttribute("aria-hidden", String(closed));
        dom.sidebar.inert = closed;
      }
      if (wasOpen && focusSlide !== false) {
        setTimeout(focusActiveSlideHeading, 40);
      }
    }
  }

  function hasSlideMedia() {
    const s = currentSlide();
    if (s.type === "completion-dashboard" && areAllTrackedSlidesDone()) return false;
    return Boolean((s.video || s.audio) && !state.audioHasError);
  }

  function handleSlideMediaEnded() {
    if (state.isSeeking) return;
    const slide = currentSlide();
    state.elapsed = getSlideDuration();
    updateSeekbarUI();
    updateActiveCaption();
    if (activeSceneController && activeSceneController.onTimeUpdate) {
      activeSceneController.onTimeUpdate(state.elapsed);
    }
    if (slide.autoAdvanceOnEnd && !hasAutoAdvanced && state.currentIndex < config.slides.length - 1) {
      hasAutoAdvanced = true;
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      goToSlide(state.currentIndex + 1, {
        autoPlay: true,
        instantTransition: Boolean(slide.instantTransitionOut)
      });
      return;
    }
    pausePlayback();
  }

  function bindMediaEvents(mediaEl) {
    if (!mediaEl || mediaEl.dataset.playerBound === "1") return;
    mediaEl.dataset.playerBound = "1";
    mediaEl.addEventListener("loadedmetadata", function () {
      if (mediaEl !== activeMediaEl) return;
      if (state.pendingSeekTime !== null) {
        try { mediaEl.currentTime = state.pendingSeekTime; } catch (_) {}
        state.pendingSeekTime = null;
      }
      updateSeekbarUI();
    });
    mediaEl.addEventListener("error", function () {
      if (mediaEl !== activeMediaEl) return;
      state.audioHasError = true;
    });
    mediaEl.addEventListener("ended", function () {
      if (mediaEl !== activeMediaEl) return;
      handleSlideMediaEnded();
    });
  }

  function loadSlideMedia(slide) {
    dom.audioUnlockPill.hidden = true;
    state.audioHasError = false;
    try {
      if (slide.video && activeMediaEl && activeMediaEl !== audioEl) {
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
        activeMediaEl.playbackRate = state.playbackRate;
        activeMediaEl.muted = state.muted;
        activeMediaEl.volume = state.muted ? 0 : state.volume / 10;
      } else {
        activeMediaEl = audioEl;
        audioEl.pause();
        const skipDashWarningAudio = slide.type === "completion-dashboard" && areAllTrackedSlidesDone();
        if (slide.audio && !skipDashWarningAudio) {
          const cachedAudio = preloadedAudioCache.get(slide.audio);
          audioEl.src = (cachedAudio && cachedAudio.blobUrl) ? cachedAudio.blobUrl : slide.audio;
          audioEl.playbackRate = state.playbackRate;
          audioEl.muted = state.muted;
          audioEl.volume = state.muted ? 0 : state.volume / 10;
          audioEl.load();
        } else {
          audioEl.removeAttribute("src");
          audioEl.load();
        }
      }
    } catch (_) {}
  }

  function getSlideDuration() {
    if (hasSlideMedia() && activeMediaEl && Number.isFinite(activeMediaEl.duration) && activeMediaEl.duration > 0.5) {
      return activeMediaEl.duration;
    }
    return Math.max(1, currentSlide().duration || 10);
  }

  function getWindowBounds() {
    const full = getSlideDuration();
    if (state.segmentWindow) {
      const s = Math.max(0, Math.min(full, state.segmentWindow.start));
      const e = Math.max(s + 0.2, Math.min(full, state.segmentWindow.end));
      return { start: s, end: e, dur: e - s };
    }
    return { start: 0, end: full, dur: full };
  }

  function tick(ts) {
    if (!state.isPlaying) return;
    if (state.lastFrameTs === null) state.lastFrameTs = ts;
    const dt = ((ts - state.lastFrameTs) / 1000) * state.playbackRate;
    state.lastFrameTs = ts;

    const dur = getSlideDuration();
    const useMediaClock = hasSlideMedia() && activeMediaEl;

    if (!state.isSeeking) {
      if (useMediaClock) {
        if (!activeMediaEl.paused && Number.isFinite(activeMediaEl.currentTime)) {
          state.elapsed = activeMediaEl.currentTime;
        } else if (activeMediaEl.ended) {
          state.elapsed = dur;
        }
      } else {
        state.elapsed = Math.min(dur, state.elapsed + dt);
      }
      updateSeekbarUI();
      updateActiveCaption();
      if (activeSceneController && activeSceneController.onTimeUpdate) {
        activeSceneController.onTimeUpdate(state.elapsed);
      }
      if (!state.isPlaying) return;
    }

    const wb = getWindowBounds();
    if (state.segmentWindow && state.elapsed >= wb.end - 0.04) {
      pausePlayback();
      return;
    }

    if (state.elapsed >= dur - 0.04) {
      handleSlideMediaEnded();
      return;
    }

    state.rafId = window.requestAnimationFrame(tick);
  }

  function startPlayback() {
    const wb = getWindowBounds();
    if (state.elapsed >= wb.end - 0.1 || state.elapsed < wb.start - 0.1) {
      state.elapsed = wb.start;
      hasAutoAdvanced = false;
      if (hasSlideMedia() && activeMediaEl) {
        try {
          if (activeMediaEl.readyState >= 1) activeMediaEl.currentTime = wb.start;
          else state.pendingSeekTime = wb.start;
        } catch (_) {}
      }
    }
    state.isPlaying = true;
    state.lastFrameTs = null;
    updatePlayPauseUI();

    if (hasSlideMedia() && activeMediaEl) {
      ensureMediaGain();
      resumeAudioCtxIfNeeded();
      activeMediaEl.playbackRate = state.playbackRate;
      activeMediaEl.muted = state.muted;
      activeMediaEl.volume = state.muted ? 0 : state.volume / 10;
      if (mediaGainNode) {
        mediaGainNode.gain.value = state.muted ? 0 : state.volume / 10;
      }
      if (Math.abs((activeMediaEl.currentTime || 0) - state.elapsed) > 0.25) {
        try {
          if (activeMediaEl.readyState >= 1) activeMediaEl.currentTime = state.elapsed;
          else state.pendingSeekTime = state.elapsed;
        } catch (_) {}
      }
      const playPromise = activeMediaEl.play();
      if (playPromise && playPromise.then) {
        playPromise.then(function () {
          state.audioUnlocked = true;
          hideStartOverlay();
          dom.audioUnlockPill.hidden = true;
        }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          if (err && err.name === "NotAllowedError") {
            // Browser blocked autoplay before user gesture: pause at 0:00 and show Articulate Start Overlay
            state.isPlaying = false;
            if (state.rafId) {
              window.cancelAnimationFrame(state.rafId);
              state.rafId = null;
            }
            updatePlayPauseUI();
            showStartOverlay();
          } else {
            dom.audioUnlockPill.hidden = false;
          }
        });
      }
    }

    if (state.rafId) window.cancelAnimationFrame(state.rafId);
    state.rafId = window.requestAnimationFrame(tick);
    if (activeSceneController && activeSceneController.onPlayStateChange) {
      activeSceneController.onPlayStateChange(true, state.elapsed);
    }
  }

  function pausePlayback() {
    state.isPlaying = false;
    state.lastFrameTs = null;
    try { if (activeMediaEl) activeMediaEl.pause(); } catch (_) {}
    try { audioEl.pause(); } catch (_) {}
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    updatePlayPauseUI();
    if (activeSceneController && activeSceneController.onPlayStateChange) {
      activeSceneController.onPlayStateChange(false, state.elapsed);
    }
  }

  function pauseForTabReturn() {
    if (!state.isPlaying) return;
    if (dom.startOverlay && !dom.startOverlay.hidden) return;
    pausedForTabReturn = true;
    pausePlayback();
  }

  function resumeFromTabReturn() {
    if (!pausedForTabReturn) return;
    if (document.hidden) return;
    if (dom.startOverlay && !dom.startOverlay.hidden) {
      pausedForTabReturn = false;
      return;
    }
    pausedForTabReturn = false;
    const wb = getWindowBounds();
    if (state.elapsed < wb.end - 0.12) {
      startPlayback();
    }
  }

  function togglePlayPause() {
    hideStartOverlay();
    pausedForTabReturn = false;
    dom.audioUnlockPill.hidden = true;
    if (state.isPlaying) pausePlayback();
    else startPlayback();
  }

  function replaySlide() {
    hideStartOverlay();
    pausedForTabReturn = false;
    hasAutoAdvanced = false;
    const wb = getWindowBounds();
    state.elapsed = wb.start;
    state.pendingSeekTime = wb.start;
    if (hasSlideMedia() && activeMediaEl) {
      try {
        if (activeMediaEl.readyState >= 1) {
          activeMediaEl.currentTime = wb.start;
          state.pendingSeekTime = null;
        }
      } catch (_) {}
    }
    if (currentSlide().resetOnRevisit) {
      renderStage();
    }
    if (activeSceneController && activeSceneController.onTimeUpdate) {
      activeSceneController.onTimeUpdate(wb.start);
    }
    updateSeekbarUI();
    updateActiveCaption();
    startPlayback();
  }

  function seekToSeconds(sec) {
    const dur = getSlideDuration();
    state.elapsed = Math.max(0, Math.min(dur, sec));
    if (hasSlideMedia() && activeMediaEl) {
      try {
        if (activeMediaEl.readyState >= 1) {
          activeMediaEl.currentTime = state.elapsed;
          state.pendingSeekTime = null;
        } else {
          state.pendingSeekTime = state.elapsed;
        }
      } catch (_) {}
    }
    updateSeekbarUI();
    updateActiveCaption();
    if (activeSceneController && activeSceneController.onTimeUpdate) {
      activeSceneController.onTimeUpdate(state.elapsed);
    }
  }

  function updatePlayPauseUI() {
    setSvgVisible(dom.iconPause, state.isPlaying);
    setSvgVisible(dom.iconPlay, !state.isPlaying);
    const label = state.isPlaying ? "Duraklat (Ctrl+Alt+P)" : "Oynat (Ctrl+Alt+P)";
    dom.playPause.setAttribute("aria-label", label);
    dom.playPause.setAttribute("aria-pressed", String(!state.isPlaying));
    dom.playPause.setAttribute("data-tooltip", label);
  }

  /* ========================================================================
     Seekbar, Volume, Captions, Speed, Fullscreen, Lightbox
     ======================================================================== */

  function updateSeekbarUI() {
    const wb = getWindowBounds();
    const rel = Math.max(0, Math.min(wb.dur, state.elapsed - wb.start));
    const pct = Math.max(0, Math.min(100, (rel / wb.dur) * 100));
    dom.seekFill.style.width = pct.toFixed(3) + "%";
    dom.seek.setAttribute("aria-valuenow", String(Math.round(pct)));
    dom.seek.setAttribute("aria-valuetext", formatTime(rel) + " / " + formatTime(wb.dur) + " oynatıcı");
  }

  function initSeekbarEvents() {
    function ratioFromEvent(e) {
      const r = dom.seek.getBoundingClientRect();
      return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    }
    function updateHover(e) {
      const ratio = ratioFromEvent(e);
      const wb = getWindowBounds();
      dom.seekHoverTooltip.textContent = formatTime(ratio * wb.dur) + " / " + formatTime(wb.dur);
      dom.seekHoverTooltip.style.left = (ratio * 100).toFixed(2) + "%";
    }
    dom.seek.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      state.isSeeking = true;
      dom.seek.classList.add("is-dragging");
      dom.seek.setPointerCapture(e.pointerId);
      const wb = getWindowBounds();
      seekToSeconds(wb.start + ratioFromEvent(e) * wb.dur);
      updateHover(e);
    });
    dom.seek.addEventListener("pointermove", function (e) {
      updateHover(e);
      if (state.isSeeking) {
        const wb = getWindowBounds();
        seekToSeconds(wb.start + ratioFromEvent(e) * wb.dur);
      }
    });
    function endSeek(e) {
      if (!state.isSeeking) return;
      state.isSeeking = false;
      dom.seek.classList.remove("is-dragging");
      try { dom.seek.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    dom.seek.addEventListener("pointerup", endSeek);
    dom.seek.addEventListener("pointercancel", endSeek);
    dom.seek.addEventListener("keydown", function (e) {
      const wb = getWindowBounds();
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(wb.end, state.elapsed + 5);
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(wb.start, state.elapsed - 5);
      else if (e.key === "PageUp") next = Math.min(wb.end, state.elapsed + 10);
      else if (e.key === "PageDown") next = Math.max(wb.start, state.elapsed - 10);
      else if (e.key === "Home") next = wb.start;
      else if (e.key === "End") next = wb.end;
      if (next !== null) {
        e.preventDefault();
        e.stopPropagation();
        seekToSeconds(next);
        announce("Zaman: " + formatTime(Math.max(0, next - wb.start)) + " / " + formatTime(wb.dur));
      }
    });
  }

  function setVolumePopover(open) {
    state.volumePopoverOpen = open;
    dom.volumePopover.hidden = !open;
    dom.volumeBtn.classList.toggle("is-open", open);
    dom.volumeBtn.setAttribute("aria-expanded", String(open));
    if (open) setSpeedPopover(false);
  }

  function updateVolumeUI() {
    const eff = state.muted ? 0 : state.volume;
    const pct = (eff / 10) * 100;
    dom.volumeRange.value = String(eff);
    dom.volumeRange.setAttribute("aria-valuenow", String(eff));
    dom.volumeRange.setAttribute("aria-valuetext", eff === 0 ? "Sessiz" : "%" + (eff * 10));
    dom.volumeProgress.style.height = pct + "%";
    dom.volumeDot.style.bottom = pct + "%";
    audioEl.muted = eff === 0;
    audioEl.volume = eff / 10;
    if (mediaGainNode) {
      mediaGainNode.gain.value = eff / 10;
    }
    if (activeMediaEl && activeMediaEl !== audioEl) {
      activeMediaEl.muted = eff === 0;
      activeMediaEl.volume = eff / 10;
    }
    if (activeSceneController && activeSceneController.onVolumeChange) {
      activeSceneController.onVolumeChange(eff / 10, eff === 0, state.playbackRate);
    }

    setSvgVisible(dom.iconVolMute, eff === 0);
    setSvgVisible(dom.iconVolLow, eff > 0 && eff <= 5);
    setSvgVisible(dom.iconVolHigh, eff > 5);

    const lbl = eff === 0 ? "Sesi Aç (Ctrl+Alt+M)" : "Sesi Kapat (Ctrl+Alt+M)";
    dom.volumeBtn.setAttribute("aria-label", lbl);
    dom.volumeBtn.setAttribute("data-tooltip", lbl);
  }

  function initVolumeEvents() {
    let lastPointerType = "mouse";
    let isDraggingVolume = false;

    function isTouchLike() {
      if (lastPointerType === "touch" || lastPointerType === "pen") return true;
      return Boolean(window.matchMedia && window.matchMedia("(hover: none)").matches);
    }

    function applyVolumeFromClientY(clientY) {
      const rect = (dom.volumeTrack || dom.volumeSliderArea).getBoundingClientRect();
      if (!rect || rect.height <= 0) return;
      const ratio = Math.max(0, Math.min(1, (rect.bottom - clientY) / rect.height));
      const v = Math.round(ratio * 10);
      state.volume = v;
      state.muted = v === 0;
      if (v > 0) state.lastNonZeroVolume = v;
      ensureMediaGain();
      resumeAudioCtxIfNeeded();
      updateVolumeUI();
    }

    dom.volumeWrapper.addEventListener("mouseenter", function () {
      if (isTouchLike()) return;
      clearTimeout(volumeHoverTimer);
      setVolumePopover(true);
    });
    dom.volumeWrapper.addEventListener("mouseleave", function () {
      if (isTouchLike() || isDraggingVolume) return;
      volumeHoverTimer = setTimeout(function () {
        setVolumePopover(false);
      }, 180);
    });

    dom.volumeBtn.addEventListener("pointerdown", function (e) {
      lastPointerType = e.pointerType || "mouse";
    });

    dom.volumeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      ensureMediaGain();
      resumeAudioCtxIfNeeded();
      if (isTouchLike()) {
        if (!state.volumePopoverOpen) {
          setVolumePopover(true);
          return;
        }
        // Second tap on volume icon while slider is open toggles mute/unmute
        if (state.muted || state.volume === 0) {
          state.muted = false;
          state.volume = state.lastNonZeroVolume > 0 ? state.lastNonZeroVolume : 8;
        } else {
          state.lastNonZeroVolume = state.volume;
          state.muted = true;
        }
        updateVolumeUI();
        syncToScorm();
        return;
      }

      if (state.muted || state.volume === 0) {
        state.muted = false;
        state.volume = state.lastNonZeroVolume > 0 ? state.lastNonZeroVolume : 8;
      } else {
        state.lastNonZeroVolume = state.volume;
        state.muted = true;
      }
      updateVolumeUI();
      syncToScorm();
    });

    if (dom.volumeSliderArea) {
      dom.volumeSliderArea.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        e.stopPropagation();
        lastPointerType = e.pointerType || lastPointerType;
        isDraggingVolume = true;
        try { dom.volumeSliderArea.setPointerCapture(e.pointerId); } catch (_) {}
        applyVolumeFromClientY(e.clientY);
      });
      dom.volumeSliderArea.addEventListener("pointermove", function (e) {
        if (!isDraggingVolume) return;
        e.preventDefault();
        applyVolumeFromClientY(e.clientY);
      });
      function endVolumeDrag(e) {
        if (!isDraggingVolume) return;
        isDraggingVolume = false;
        try { dom.volumeSliderArea.releasePointerCapture(e.pointerId); } catch (_) {}
        syncToScorm();
      }
      dom.volumeSliderArea.addEventListener("pointerup", endVolumeDrag);
      dom.volumeSliderArea.addEventListener("pointercancel", endVolumeDrag);
    }

    dom.volumeRange.addEventListener("input", function () {
      const v = Number(dom.volumeRange.value);
      state.volume = v;
      state.muted = v === 0;
      if (v > 0) state.lastNonZeroVolume = v;
      updateVolumeUI();
    });
    dom.volumeRange.addEventListener("change", syncToScorm);
  }

  function updateCaptionsButtonVisibility() {
    const cues = currentSlide().captions || [];
    const hasCaptions = cues.length > 0;
    dom.captionsBtn.hidden = !hasCaptions;
    if (!hasCaptions) dom.captionOverlay.hidden = true;
  }

  function updateActiveCaption() {
    const cues = currentSlide().captions || [];
    if (!state.captionsEnabled || cues.length === 0) {
      dom.captionOverlay.hidden = true;
      return;
    }
    const active = cues.find(function (c) { return state.elapsed >= c.start && state.elapsed <= c.end; });
    if (active && active.text) {
      dom.captionText.textContent = active.text;
      dom.captionOverlay.hidden = false;
    } else {
      dom.captionOverlay.hidden = true;
    }
  }

  function toggleCaptions() {
    const cues = currentSlide().captions || [];
    if (cues.length === 0) return;
    state.captionsEnabled = !state.captionsEnabled;
    dom.captionsBtn.setAttribute("aria-pressed", String(state.captionsEnabled));
    const lbl = state.captionsEnabled ? "Başlıkları gizle (Ctrl+Alt+C)" : "Başlıkları göster (Ctrl+Alt+C)";
    dom.captionsBtn.setAttribute("aria-label", lbl);
    dom.captionsBtn.setAttribute("data-tooltip", lbl);
    updateActiveCaption();
    syncToScorm();
  }

  function renderSpeedMenu() {
    dom.speedOptions.innerHTML = "";
    SPEED_OPTIONS.forEach(function (opt) {
      const li = document.createElement("li");
      li.setAttribute("role", "none");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "speed-option-btn";
      btn.setAttribute("role", "menuitemradio");
      btn.setAttribute("aria-checked", String(opt.value === state.playbackRate));
      btn.dataset.speed = String(opt.value);
      btn.innerHTML = SPEED_CHECK_SVG + "<span>" + opt.label + "</span>";
      btn.addEventListener("click", function () {
        state.playbackRate = opt.value;
        audioEl.playbackRate = opt.value;
        if (activeMediaEl && activeMediaEl !== audioEl) activeMediaEl.playbackRate = opt.value;
        if (activeSceneController && activeSceneController.onVolumeChange) {
          activeSceneController.onVolumeChange(state.muted ? 0 : state.volume / 10, state.muted || state.volume <= 0, state.playbackRate);
        }
        updateSpeedUI();
        setSpeedPopover(false);
        announce("Oynatma hızı: " + opt.label);
        try { dom.speedBtn.focus(); } catch (_) {}
        syncToScorm();
      });
      li.appendChild(btn);
      dom.speedOptions.appendChild(li);
    });
    updateSpeedUI();
  }

  function updateSpeedUI() {
    dom.speedOptions.querySelectorAll(".speed-option-btn").forEach(function (b) {
      const selected = Number(b.dataset.speed) === state.playbackRate;
      b.classList.toggle("is-selected", selected);
      b.setAttribute("aria-checked", String(selected));
    });
  }

  function setSpeedPopover(open) {
    state.speedPopoverOpen = open;
    dom.speedPopover.hidden = !open;
    dom.speedBtn.classList.toggle("is-open", open);
    dom.speedBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      const sel = dom.speedOptions.querySelector(".speed-option-btn.is-selected") || dom.speedOptions.querySelector(".speed-option-btn");
      if (sel) setTimeout(function () { try { sel.focus(); } catch (_) {} }, 20);
    }
  }

  function updateSettingsUI() {
    dom.body.classList.toggle("zoom-to-fit-on", Boolean(state.zoomToFit));
    dom.body.classList.toggle("accessible-text-on", Boolean(state.accessibleText));
    if (dom.settingZoomFit) {
      dom.settingZoomFit.classList.toggle("is-on", Boolean(state.zoomToFit));
      dom.settingZoomFit.setAttribute("aria-checked", String(Boolean(state.zoomToFit)));
    }
    if (dom.settingA11yText) {
      dom.settingA11yText.classList.toggle("is-on", Boolean(state.accessibleText));
      dom.settingA11yText.setAttribute("aria-checked", String(Boolean(state.accessibleText)));
    }
    if (dom.settingShortcuts) {
      dom.settingShortcuts.classList.toggle("is-on", Boolean(state.keyboardShortcuts));
      dom.settingShortcuts.setAttribute("aria-checked", String(Boolean(state.keyboardShortcuts)));
    }
  }

  function setSettingsPopover(open) {
    if (!dom.settingsPopover || !dom.settingsBtn) return;
    state.settingsPopoverOpen = Boolean(open);
    dom.settingsPopover.hidden = !state.settingsPopoverOpen;
    dom.settingsBtn.classList.toggle("is-open", state.settingsPopoverOpen);
    dom.settingsBtn.setAttribute("aria-expanded", String(state.settingsPopoverOpen));
    if (state.settingsPopoverOpen && dom.settingZoomFit) {
      setTimeout(function () { try { dom.settingZoomFit.focus(); } catch (_) {} }, 20);
    }
  }

  function updateFullscreenUI() {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    setSvgVisible(dom.iconFsEnter, !isFs);
    setSvgVisible(dom.iconFsExit, isFs);
    const lbl = isFs ? "Tam ekrandan çık (Ctrl+Alt+F)" : "Tam ekrana gir (Ctrl+Alt+F)";
    dom.fullscreenBtn.setAttribute("aria-label", lbl);
    dom.fullscreenBtn.setAttribute("data-tooltip", lbl);
  }

  function toggleFullscreen() {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (!isFs) {
      const req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (req) req.call(document.documentElement).catch(function () {});
    } else {
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) ex.call(document).catch(function () {});
    }
  }

  function openLightbox(src, caption, altText) {
    lastFocusBeforeModal = document.activeElement;
    dom.lightboxImg.src = src;
    dom.lightboxImg.alt = altText || caption || "Büyütülmüş görsel";
    dom.lightboxCaption.textContent = caption || "";
    dom.lightboxModal.hidden = false;
    if (dom.lightboxClose) {
      setTimeout(function () { try { dom.lightboxClose.focus(); } catch (_) {} }, 20);
    }
  }

  function closeLightbox() {
    if (dom.lightboxModal.hidden) return;
    dom.lightboxModal.hidden = true;
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === "function") {
      try { lastFocusBeforeModal.focus(); } catch (_) {}
    }
    lastFocusBeforeModal = null;
  }

  /* ========================================================================
     SCORM Sync & Boot (EBA Resume vs Restart-on-Completed)
     ======================================================================== */

  function syncToScorm() {
    if (!window.ScormBridge) return;
    const total = config.slides.length;
    const progressPct = Math.round((state.visited.size / total) * 100);
    const isCompleted = state.visited.has("s15") || progressPct >= 100;

    const payload = {
      i: state.currentIndex,
      v: Array.from(state.visited),
      act: Array.from(state.completedActivities),
      vol: state.volume,
      m: state.muted ? 1 : 0,
      cc: state.captionsEnabled ? 1 : 0,
      spd: state.playbackRate,
      ztf: state.zoomToFit ? 1 : 0,
      atx: state.accessibleText ? 1 : 0,
      kbs: state.keyboardShortcuts ? 1 : 0,
      done: isCompleted ? 1 : 0
    };

    window.ScormBridge.saveProgress({
      location: currentSlide().id,
      suspendData: JSON.stringify(payload),
      scorePercent: progressPct,
      completed: isCompleted,
      completionStatus: "completed"
    });
  }

  function applyPrefs(saved) {
    if (!saved) return;
    if (typeof saved.vol === "number") state.volume = saved.vol;
    if (saved.m === 1) state.muted = true;
    if (saved.cc === 1) {
      state.captionsEnabled = true;
      dom.captionsBtn.setAttribute("aria-pressed", "true");
    }
    if (typeof saved.spd === "number") state.playbackRate = saved.spd;
    if (typeof saved.ztf === "number") state.zoomToFit = saved.ztf === 1;
    if (typeof saved.atx === "number") state.accessibleText = saved.atx === 1;
    if (typeof saved.kbs === "number") state.keyboardShortcuts = saved.kbs === 1;
    updateVolumeUI();
    updateSpeedUI();
    updateSettingsUI();
  }

  function boot() {
    document.title = config.courseTitle;
    dom.courseTitle.textContent = config.courseTitle;
    if (dom.startOverlayHeading) dom.startOverlayHeading.textContent = config.courseTitle;

    let savedProgress = null;
    if (window.ScormBridge) {
      window.ScormBridge.init({ debug: Boolean(config.scorm && config.scorm.debug) });
      savedProgress = window.ScormBridge.loadProgress();
    }

    renderOutline();
    renderSpeedMenu();
    initSidebarTabsAndSearch();
    initSeekbarEvents();
    initVolumeEvents();
    updateVolumeUI();
    updateSettingsUI();
    updateFullscreenUI();
    syncResponsiveMode();

    dom.hamburger.addEventListener("click", function () { setSidebarOpen(!state.sidebarOpen); });
    dom.sidebarBackdrop.addEventListener("click", function () { setSidebarOpen(false); });
    dom.playPause.addEventListener("click", togglePlayPause);
    dom.reset.addEventListener("click", replaySlide);
    dom.captionsBtn.addEventListener("click", toggleCaptions);
    dom.fullscreenBtn.addEventListener("click", toggleFullscreen);
    dom.speedBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!state.speedPopoverOpen) {
        setVolumePopover(false);
        setSettingsPopover(false);
      }
      setSpeedPopover(!state.speedPopoverOpen);
    });
    if (dom.settingsBtn) {
      dom.settingsBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!state.settingsPopoverOpen) {
          setVolumePopover(false);
          setSpeedPopover(false);
        }
        setSettingsPopover(!state.settingsPopoverOpen);
      });
    }
    if (dom.settingZoomFit) {
      dom.settingZoomFit.addEventListener("click", function () {
        state.zoomToFit = !state.zoomToFit;
        updateSettingsUI();
        syncToScorm();
      });
    }
    if (dom.settingA11yText) {
      dom.settingA11yText.addEventListener("click", function () {
        state.accessibleText = !state.accessibleText;
        updateSettingsUI();
        syncToScorm();
      });
    }
    if (dom.settingShortcuts) {
      dom.settingShortcuts.addEventListener("click", function () {
        state.keyboardShortcuts = !state.keyboardShortcuts;
        updateSettingsUI();
        syncToScorm();
      });
    }
    dom.lightboxClose.addEventListener("click", closeLightbox);
    dom.lightboxModal.addEventListener("click", function (e) { if (e.target === dom.lightboxModal) closeLightbox(); });
    dom.audioUnlockPill.addEventListener("click", function () {
      dom.audioUnlockPill.hidden = true;
      hideStartOverlay();
      state.audioUnlocked = true;
      startPlayback();
    });
    function launchFromOverlay() {
      hideStartOverlay();
      state.audioUnlocked = true;
      startPlayback();
    }
    if (dom.startOverlayBtn) {
      dom.startOverlayBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        launchFromOverlay();
      });
    }
    if (dom.startOverlay) {
      dom.startOverlay.addEventListener("click", launchFromOverlay);
    }

    document.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    }, true);
    document.addEventListener("dragstart", function (e) {
      if (e.target && (e.target.tagName === "IMG" || e.target.tagName === "VIDEO" || (e.target.closest && e.target.closest(".art-media-wrap, .lightbox-content, .park-canvas-box")))) {
        e.preventDefault();
      }
    }, true);
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".info-marker-link")) {
        pauseForTabReturn();
      }
      if (state.speedPopoverOpen && !dom.speedWrapper.contains(e.target)) setSpeedPopover(false);
      if (state.volumePopoverOpen && !dom.volumeWrapper.contains(e.target)) setVolumePopover(false);
      if (state.settingsPopoverOpen && dom.settingsWrapper && !dom.settingsWrapper.contains(e.target)) setSettingsPopover(false);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        pauseForTabReturn();
      } else {
        resumeFromTabReturn();
      }
    });
    window.addEventListener("focus", function () {
      resumeFromTabReturn();
    });
    window.addEventListener("pageshow", function () {
      resumeFromTabReturn();
    });
    document.addEventListener("fullscreenchange", updateFullscreenUI);
    window.addEventListener("resize", syncResponsiveMode);
    window.addEventListener("orientationchange", syncResponsiveMode);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncViewportHeight);
    }

    bindMediaEvents(audioEl);

    window.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key && e.key.toLowerCase() === "s") {
        e.preventDefault();
        return;
      }
      if (e.key === "Escape") {
        const hadSpeed = state.speedPopoverOpen;
        const hadVol = state.volumePopoverOpen;
        const hadSettings = state.settingsPopoverOpen;
        closeLightbox();
        setSpeedPopover(false);
        setVolumePopover(false);
        setSettingsPopover(false);
        if (hadSpeed) try { dom.speedBtn.focus(); } catch (_) {}
        else if (hadVol) try { dom.volumeBtn.focus(); } catch (_) {}
        else if (hadSettings && dom.settingsBtn) try { dom.settingsBtn.focus(); } catch (_) {}
        return;
      }
      if (!state.keyboardShortcuts) return;
      if (e.ctrlKey && e.altKey) {
        const k = e.key.toLowerCase();
        if (k === "p") { e.preventDefault(); togglePlayPause(); }
        else if (k === "r") { e.preventDefault(); replaySlide(); }
        else if (k === "m") { e.preventDefault(); dom.volumeBtn.click(); }
        else if (k === "c") { e.preventDefault(); toggleCaptions(); }
        else if (k === "f") { e.preventDefault(); toggleFullscreen(); }
        return;
      }
      if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement === dom.seek || document.activeElement.getAttribute("role") === "slider" || document.activeElement.getAttribute("role") === "tab" || document.activeElement.getAttribute("role") === "radio")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); advanceSlide(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); previousSlide(); }
    });

    // EBA Resume-on-incomplete vs Restart-on-completed
    let parsed = null;
    if (savedProgress && savedProgress.suspendData) {
      try { parsed = JSON.parse(savedProgress.suspendData); } catch (_) {}
    }
    const wasCompleted = Boolean((savedProgress && savedProgress.isCompleted) || (parsed && parsed.done === 1));

    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || "");
    const forceStartOverlay = isMobileUA || /[?&]previewStart=1\b/.test(window.location.search);

    const slideParamMatch = window.location.search.match(/[?&]slide=([a-zA-Z0-9_-]+)/);
    const requestedSlideIdx = slideParamMatch
      ? config.slides.findIndex(function (s) { return s.id === slideParamMatch[1]; })
      : -1;

    if (requestedSlideIdx >= 0) {
      applyPrefs(parsed);
      goToSlide(requestedSlideIdx, { autoPlay: !forceStartOverlay, bypassLock: true });
    } else if (config.restartWhenCompleted && wasCompleted) {
      applyPrefs(parsed);
      state.visited.clear();
      state.completedActivities.clear();
      goToSlide(0, { autoPlay: !forceStartOverlay });
    } else if (parsed && (parsed.i > 0 || (parsed.v && parsed.v.length > 1))) {
      applyPrefs(parsed);
      (parsed.v || []).forEach(function (id) { state.visited.add(id); });
      (parsed.act || []).forEach(function (id) { state.completedActivities.add(id); });
      goToSlide(parsed.i || 0, { autoPlay: !forceStartOverlay });
    } else {
      goToSlide(0, { autoPlay: !forceStartOverlay });
    }

    if (forceStartOverlay) {
      showStartOverlay();
    }

    function onUnload() {
      syncToScorm();
      if (window.ScormBridge) window.ScormBridge.terminate();
    }
    window.addEventListener("beforeunload", onUnload);
    window.addEventListener("pagehide", onUnload);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
