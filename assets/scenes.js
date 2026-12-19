/**
 * 12. Sınıf Görsel Sanatlar — Çok Figürlü Kompozisyon Çizimi
 * Tüm 15 sahnenin etkileşimli bileşen ve animasyon motoru.
 */
(function (global) {
  "use strict";

  const PALETTE_ICON_SVG =
    '<svg class="palette-bullet" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="currentColor" d="M12 2C6.49 2 2 6.03 2 11c0 3.04 2.13 5.5 5 5.5h1.5c.83 0 1.5.67 1.5 1.5 0 .39-.15.74-.39 1.01-.23.26-.38.61-.38.99 0 .83.67 1.5 1.5 1.5H12c5.51 0 10-4.03 10-9S17.51 2 12 2zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5S18.33 11 17.5 11z"/>' +
    "</svg>";

  const SVG_NS = "http://www.w3.org/2000/svg";
  let fxIdSeq = 1;

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function appendArrowGroup(svg, x1, y1, x2, y2, cls, delaySec) {
    const g = svgEl("g", { class: cls || "fx-arrow-grp" });
    if (delaySec) g.style.setProperty("--fx-delay", delaySec + "s");

    const line = svgEl("line", {
      x1: x1, y1: y1, x2: x2, y2: y2,
      pathLength: 100,
      class: "fx-draw-line"
    });
    g.appendChild(line);

    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 4.2;
    const spread = 0.46;
    const ax1 = x2 - hl * Math.cos(ang - spread);
    const ay1 = y2 - hl * Math.sin(ang - spread);
    const ax2 = x2 - hl * Math.cos(ang + spread);
    const ay2 = y2 - hl * Math.sin(ang + spread);
    const head = svgEl("polyline", {
      points: ax1.toFixed(2) + "," + ay1.toFixed(2) + " " + x2 + "," + y2 + " " + ax2.toFixed(2) + "," + ay2.toFixed(2),
      class: "fx-arrow-head"
    });
    g.appendChild(head);
    svg.appendChild(g);
  }

  function buildArtFxLayer(overlay, timedHighlights) {
    const layer = document.createElement("div");
    layer.className = "art-fx-layer";

    if (overlay && typeof overlay.revealAt === "number") {
      layer.dataset.revealAt = String(overlay.revealAt);
      layer.classList.add("is-awaiting-reveal");
    }

    if (overlay) {
      if (overlay.type === "sheen") {
        const sheen = document.createElement("div");
        sheen.className = "fx-sheen-bar";
        layer.appendChild(sheen);
      } else if (overlay.type === "light-rays") {
        const rays = document.createElement("div");
        rays.className = "fx-light-rays";
        layer.appendChild(rays);
      } else if (overlay.type === "planes" && overlay.bands) {
        overlay.bands.forEach(function (b, idx) {
          const band = document.createElement("div");
          band.className = "fx-plane-band fx-plane-" + idx;
          band.style.top = b.y + "%";
          band.style.height = b.h + "%";
          band.style.setProperty("--plane-idx", String(idx));
          const tag = document.createElement("span");
          tag.className = "fx-plane-tag";
          tag.textContent = b.label;
          band.appendChild(tag);
          layer.appendChild(band);
        });
      } else {
        const svg = svgEl("svg", {
          class: "art-fx-svg",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none"
        });

        if (overlay.type === "triangle" && overlay.points) {
          const poly = svgEl("polygon", {
            points: overlay.points,
            pathLength: 100,
            class: "fx-geo-shape fx-draw-poly"
          });
          svg.appendChild(poly);
          overlay.points.trim().split(/\s+/).forEach(function (pt, idx) {
            const xy = pt.split(",");
            if (xy.length === 2) {
              const dot = svgEl("circle", {
                cx: xy[0], cy: xy[1], r: 1.8,
                class: "fx-vertex-dot"
              });
              dot.style.setProperty("--fx-delay", (0.35 + idx * 0.5) + "s");
              svg.appendChild(dot);
            }
          });
        } else if (overlay.type === "circle") {
          const ell = svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            pathLength: 100,
            class: "fx-geo-shape fx-draw-circle"
          });
          svg.appendChild(ell);
          const dash = svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            class: "fx-orbit-dash",
            "vector-effect": "non-scaling-stroke"
          });
          svg.appendChild(dash);
        } else if (overlay.type === "diagonal") {
          appendArrowGroup(svg, overlay.x1, overlay.y1, overlay.x2, overlay.y2, "fx-arrow-grp fx-diag-arrow", 0.25);
        } else if (overlay.type === "gaze-arrows" && overlay.arrows) {
          overlay.arrows.forEach(function (a, i) {
            appendArrowGroup(svg, a.x1, a.y1, a.x2, a.y2, "fx-arrow-grp fx-gaze-arrow", 0.35 + i * 0.85);
          });
        } else if (overlay.type === "rhythm") {
          if (overlay.wavePath) {
            const p = svgEl("path", {
              d: overlay.wavePath,
              pathLength: 100,
              class: "fx-rhythm-wave"
            });
            svg.appendChild(p);
          }
          (overlay.beats || []).forEach(function (bt, i) {
            const c = svgEl("circle", {
              cx: bt.cx, cy: bt.cy, r: bt.r || 5,
              class: "fx-rhythm-beat",
              "vector-effect": "non-scaling-stroke"
            });
            c.style.setProperty("--fx-delay", (i * 0.58) + "s");
            svg.appendChild(c);
          });
        } else if (overlay.type === "overlap" && overlay.groups) {
          overlay.groups.forEach(function (grp, i) {
            const ell = svgEl("ellipse", {
              cx: grp.cx, cy: grp.cy, rx: grp.rx, ry: grp.ry,
              class: "fx-overlap-ring " + (grp.layer === "front" ? "is-front" : "is-back"),
              "vector-effect": "non-scaling-stroke"
            });
            ell.style.setProperty("--fx-delay", (i * 0.72) + "s");
            svg.appendChild(ell);
          });
        } else if (overlay.type === "perspective") {
          (overlay.lines || []).forEach(function (ln, i) {
            const line = svgEl("line", {
              x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3],
              pathLength: 100,
              class: "fx-persp-line"
            });
            line.style.setProperty("--fx-delay", (0.25 + i * 0.42) + "s");
            svg.appendChild(line);
          });
          const vp = svgEl("circle", {
            cx: overlay.vx, cy: overlay.vy, r: 2.2,
            class: "fx-vp-dot"
          });
          svg.appendChild(vp);
          (overlay.bars || []).forEach(function (bar, bi) {
            const bl = svgEl("line", {
              x1: bar.x, y1: bar.y1, x2: bar.x, y2: bar.y2,
              class: "fx-scale-bar",
              "vector-effect": "non-scaling-stroke"
            });
            bl.style.setProperty("--fx-delay", (0.9 + bi * 0.65) + "s");
            svg.appendChild(bl);
          });
        } else if (overlay.type === "atmosphere" && overlay.from && overlay.to) {
          appendArrowGroup(svg, overlay.from.x, overlay.from.y, overlay.to.x, overlay.to.y, "fx-arrow-grp fx-atmo-arrow", 0.25);
          const lbl1 = document.createElement("span");
          lbl1.className = "fx-callout-pill is-static";
          lbl1.style.left = overlay.from.x + "%";
          lbl1.style.top = Math.min(88, overlay.from.y + 8) + "%";
          lbl1.textContent = overlay.from.label;
          const lbl2 = document.createElement("span");
          lbl2.className = "fx-callout-pill is-static is-soft";
          lbl2.style.left = overlay.to.x + "%";
          lbl2.style.top = Math.max(12, overlay.to.y - 10) + "%";
          lbl2.textContent = overlay.to.label;
          layer.appendChild(lbl1);
          layer.appendChild(lbl2);
        } else if (overlay.type === "focal-halo") {
          const mId = "fx-mask-" + (fxIdSeq++);
          const defs = svgEl("defs");
          const mask = svgEl("mask", { id: mId });
          mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "white" }));
          mask.appendChild(svgEl("ellipse", { cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry, fill: "black" }));
          defs.appendChild(mask);
          svg.appendChild(defs);
          svg.appendChild(svgEl("rect", {
            x: 0, y: 0, width: 100, height: 100,
            fill: "rgba(0, 20, 22, 0.34)",
            mask: "url(#" + mId + ")",
            class: "fx-focal-dim"
          }));
          svg.appendChild(svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            class: "fx-focal-ring",
            "vector-effect": "non-scaling-stroke"
          }));
        } else if (overlay.type === "scan-boxes" && overlay.boxes) {
          overlay.boxes.forEach(function (bx, i) {
            const r = svgEl("rect", {
              x: bx.x, y: bx.y, width: bx.w, height: bx.h, rx: 2.5,
              class: "fx-scan-box",
              "vector-effect": "non-scaling-stroke"
            });
            r.style.setProperty("--fx-delay", (i * 1.1) + "s");
            r.style.setProperty("--fx-total", (overlay.boxes.length * 1.1) + "s");
            svg.appendChild(r);
          });
        }

        layer.appendChild(svg);
      }
    }

    if (timedHighlights && timedHighlights.length) {
      timedHighlights.forEach(function (cue) {
        const cueWrap = document.createElement("div");
        cueWrap.className = "art-timed-cue";
        cueWrap.dataset.start = String(cue.start);
        cueWrap.dataset.end = String(cue.end);

        const svg = svgEl("svg", {
          class: "art-fx-svg",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none"
        });

        if (cue.dim) {
          const mId = "fx-tmask-" + (fxIdSeq++);
          const defs = svgEl("defs");
          const mask = svgEl("mask", { id: mId });
          mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "white" }));
          (cue.shapes || []).forEach(function (sh) {
            if (sh.kind === "ellipse") {
              mask.appendChild(svgEl("ellipse", { cx: sh.cx, cy: sh.cy, rx: sh.rx, ry: sh.ry, fill: "black" }));
            } else if (sh.kind === "rect") {
              mask.appendChild(svgEl("rect", { x: sh.x, y: sh.y, width: sh.w, height: sh.h, rx: sh.rx || 3, fill: "black" }));
            }
          });
          defs.appendChild(mask);
          svg.appendChild(defs);
          svg.appendChild(svgEl("rect", {
            x: 0, y: 0, width: 100, height: 100,
            fill: "rgba(0, 22, 24, 0.42)",
            mask: "url(#" + mId + ")"
          }));
        }

        (cue.shapes || []).forEach(function (sh, si) {
          if (sh.kind === "ellipse") {
            const el = svgEl("ellipse", {
              cx: sh.cx, cy: sh.cy, rx: sh.rx, ry: sh.ry,
              class: "fx-spot-ring",
              "vector-effect": "non-scaling-stroke"
            });
            el.style.setProperty("--fx-delay", (si * 0.14) + "s");
            svg.appendChild(el);
          } else if (sh.kind === "rect") {
            const el = svgEl("rect", {
              x: sh.x, y: sh.y, width: sh.w, height: sh.h, rx: sh.rx || 3,
              class: "fx-spot-ring",
              "vector-effect": "non-scaling-stroke"
            });
            el.style.setProperty("--fx-delay", (si * 0.14) + "s");
            svg.appendChild(el);
          } else if (sh.kind === "arrow") {
            appendArrowGroup(svg, sh.x1, sh.y1, sh.x2, sh.y2, "fx-arrow-grp fx-spot-arrow", 0.12 + si * 0.16);
          }
        });

        cueWrap.appendChild(svg);

        if (cue.label) {
          const pill = document.createElement("span");
          pill.className = "fx-callout-pill";
          if (cue.labelPos) {
            pill.style.left = cue.labelPos.x + "%";
            pill.style.top = cue.labelPos.y + "%";
          }
          pill.textContent = cue.label;
          cueWrap.appendChild(pill);
        }

        layer.appendChild(cueWrap);
      });
    }

    return layer;
  }

  function syncTimedOverlays(rootEl, sec) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".art-timed-cue").forEach(function (el) {
      const s = parseFloat(el.dataset.start || "0");
      const e = parseFloat(el.dataset.end || "999");
      el.classList.toggle("is-active", sec >= s && sec < e);
    });
    rootEl.querySelectorAll(".art-fx-layer[data-reveal-at]").forEach(function (el) {
      const r = parseFloat(el.dataset.revealAt || "0");
      const shown = sec >= r;
      el.classList.toggle("is-awaiting-reveal", !shown);
      el.classList.toggle("is-revealed", shown);
    });
  }

  function getAltText(src, explicitAlt, fallbackCaption) {
    if (explicitAlt && String(explicitAlt).trim()) return String(explicitAlt).trim();
    const map = global.COURSE_CONFIG && global.COURSE_CONFIG.imageAlts;
    if (src && map && map[src]) return map[src];
    return fallbackCaption ? String(fallbackCaption).trim() : "";
  }

  function createArtFrame(opts, ctx) {
    const hasCaption = Boolean(opts.showCaption && opts.caption);
    const normBadge = (opts.badge || "").trim().toLowerCase();
    const normCap = (opts.caption || "").trim().toLowerCase();
    const showBadge = Boolean(opts.badge && !(hasCaption && normBadge === normCap));

    const frame = document.createElement("div");
    frame.className =
      "art-frame" +
      (opts.contain ? " is-contain" : "") +
      (hasCaption ? " has-caption" : "") +
      (opts.zoomable !== false ? " is-zoomable" : "");
    if (opts.extraClass) frame.classList.add(opts.extraClass);

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "art-media-wrap";

    const img = document.createElement("img");
    img.className = "art-main-img";
    img.src = opts.src;
    img.alt = getAltText(opts.src, opts.alt, opts.caption || opts.badge);
    img.draggable = false;
    if (opts.objectPosition) {
      img.style.objectPosition = opts.objectPosition;
    }

    if (opts.contain) {
      const syncAspect = function () {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ar = String(img.naturalWidth / img.naturalHeight);
          frame.style.setProperty("--img-ar", ar);
          mediaWrap.style.setProperty("--img-ar", ar);
        }
      };
      img.addEventListener("load", syncAspect);
      if (img.complete && img.naturalWidth > 0) syncAspect();
    }

    mediaWrap.appendChild(img);

    if (opts.overlay || (opts.timedHighlights && opts.timedHighlights.length)) {
      mediaWrap.appendChild(buildArtFxLayer(opts.overlay, opts.timedHighlights));
    }

    if (showBadge) {
      const badge = document.createElement("span");
      badge.className = "art-badge";
      badge.textContent = opts.badge;
      mediaWrap.appendChild(badge);
    }

    if (opts.credit) {
      const markerWrap = document.createElement("div");
      markerWrap.className = "info-marker-wrap";

      const label = document.createElement("div");
      label.className = "info-marker-label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = opts.credit;

      const infoBtn = document.createElement("button");
      infoBtn.type = "button";
      infoBtn.className = "info-marker-btn";
      infoBtn.textContent = "i";
      infoBtn.setAttribute("aria-label", "Görsel künye ve kaynak bilgisi");
      infoBtn.setAttribute("aria-expanded", "false");
      infoBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = markerWrap.classList.toggle("is-open");
        infoBtn.setAttribute("aria-expanded", String(open));
        label.setAttribute("aria-hidden", String(!open));
        if (open && ctx && ctx.announce) ctx.announce("Kaynak bilgisi: " + opts.credit);
      });

      markerWrap.appendChild(label);
      markerWrap.appendChild(infoBtn);
      mediaWrap.appendChild(markerWrap);
    }

    if (opts.zoomable !== false && ctx && ctx.openLightbox) {
      mediaWrap.addEventListener("click", function () {
        ctx.openLightbox(opts.src, opts.credit || opts.caption || "", img.alt);
      });
    }

    frame.appendChild(mediaWrap);

    if (hasCaption) {
      const cap = document.createElement("p");
      cap.className = opts.captionClass || "art-caption";
      cap.textContent = opts.caption;
      frame.appendChild(cap);
    }

    return frame;
  }

  function createImgButton(imgSrc, alt, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "img-action-btn";
    btn.setAttribute("aria-label", alt);
    btn.title = alt;
    btn.innerHTML = '<img src="' + imgSrc + '" alt="" aria-hidden="true" draggable="false" />';
    if (onClick) btn.addEventListener("click", onClick);
    return btn;
  }

  /* ========================================================================
     1. INTRO (Sahne 01 — Full-Bleed 16:9 Intro MP4 Video)
     Matches Articulate reference: edge-to-edge video, no banner, no Next/Prev,
     auto-advances directly to Sahne 02 (Öğrenecekleriniz) upon ending.
     ======================================================================== */
  function renderIntro(slide, host, ctx) {
    const d = slide.data || {};
    const wrap = document.createElement("div");
    wrap.className = "intro-video-scene";

    const video = document.createElement("video");
    video.id = "intro-stage-video";
    video.className = "intro-stage-video";
    video.src = slide.video || d.videoSrc || "";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.controls = false;
    video.setAttribute("aria-label", "12. Sınıf Görsel Sanatlar, Çok Figürlü Kompozisyon Çizimi giriş videosu");

    const srDesc = document.createElement("p");
    srDesc.className = "sr-only";
    srDesc.textContent = "12. Sınıf Görsel Sanatlar dersi Çok Figürlü Kompozisyon Çizimi giriş jenerik videosu oynatılıyor. Video tamamlandığında Öğrenecekleriniz sahnesine otomatik geçiş yapılır.";

    wrap.appendChild(video);
    wrap.appendChild(srDesc);
    host.appendChild(wrap);

    if (ctx && ctx.registerMediaElement) {
      ctx.registerMediaElement(video);
    }

    return {
      destroy: function () {
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_) {}
      }
    };
  }

  /* ========================================================================
     2. ÖĞRENECEKLERİNİZ (Sahne 02 — Strictly Synced to Narration Timeline)
     ======================================================================== */
  function renderObjectives(slide, host, ctx) {
    const d = slide.data;
    const body = document.createElement("div");
    body.className = "scene-body";

    const grid = document.createElement("div");
    grid.className = "objectives-grid";

    const left = document.createElement("div");
    const lead = document.createElement("p");
    lead.className = "objectives-lead";
    lead.textContent = d.lead;
    left.appendChild(lead);

    const ul = document.createElement("ul");
    ul.className = "objectives-list";
    const itemEls = d.bullets.map(function (b) {
      const li = document.createElement("li");
      li.className = "objectives-item";
      li.innerHTML = PALETTE_ICON_SVG + "<span></span>";
      li.querySelector("span").textContent = b.text;
      ul.appendChild(li);
      return { el: li, revealAt: b.revealAt };
    });
    left.appendChild(ul);

    const right = document.createElement("div");
    right.className = "objectives-right";
    const hero = createArtFrame({
      src: d.heroImage.src,
      alt: d.heroImage.alt,
      credit: d.heroImage.credit,
      extraClass: "objectives-hero-frame"
    }, ctx);

    const startBtn = createImgButton("assets/ui/buton12_baslamak_icin.png", "Başlamak için tıklayınız", function () {
      ctx.advanceSlide();
    });
    startBtn.classList.add("objectives-start-btn");

    right.appendChild(hero);
    right.appendChild(startBtn);

    grid.appendChild(left);
    grid.appendChild(right);
    body.appendChild(grid);
    host.appendChild(body);

    const ctaAt = typeof d.ctaHighlightAt === "number" ? d.ctaHighlightAt : 31;

    return {
      onTimeUpdate: function (sec) {
        itemEls.forEach(function (item) {
          item.el.classList.toggle("is-revealed", sec >= item.revealAt);
        });
        startBtn.classList.toggle("is-cta-ready", sec >= ctaAt);
      }
    };
  }

  /* ========================================================================
     3 & 7. PURE TIMELINE GALLERY (Sahne 03 Hatırlatma & Sahne 07 Yöntem/Araçlar)
     Zero numbered section tabs — progresses smoothly along seekbar timeline!
     ======================================================================== */
  function renderTimelineGallery(slide, host, ctx) {
    const stages = slide.data.stages || [];
    let activeIdx = -1;
    let seqCardEls = [];
    let pulseCardEls = [];
    let swapStageEl = null;
    let swapAtTime = 0;

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    const headerWrap = document.createElement("div");
    headerWrap.className = "timeline-story-head";
    const sub = document.createElement("h3");
    sub.className = "chapter-subtitle";
    const desc = document.createElement("p");
    desc.className = "chapter-desc";
    const chipsRow = document.createElement("div");
    chipsRow.className = "timeline-chips-row";
    headerWrap.appendChild(sub);
    headerWrap.appendChild(desc);
    headerWrap.appendChild(chipsRow);

    const stageSlot = document.createElement("div");
    stageSlot.className = "timeline-stage-slot";

    body.appendChild(headerWrap);
    body.appendChild(stageSlot);
    host.appendChild(body);

    function syncStageDynamics(sec) {
      if (seqCardEls.length) {
        seqCardEls.forEach(function (item) {
          item.el.classList.toggle("is-entered", sec >= item.revealAt);
        });
      }
      if (pulseCardEls.length) {
        pulseCardEls.forEach(function (item) {
          item.el.classList.toggle("is-spoken-pulse", sec >= item.start && sec < item.end);
        });
      }
      if (swapStageEl) {
        swapStageEl.classList.toggle("is-swapped", sec >= swapAtTime);
      }
      syncTimedOverlays(stageSlot, sec);
    }

    function showStage(idx, sec) {
      activeIdx = idx;
      seqCardEls = [];
      pulseCardEls = [];
      swapStageEl = null;
      swapAtTime = 0;
      const st = stages[idx];
      if (!st) return;

      const hasHeader = Boolean(st.subtitle || st.text || (st.chips && st.chips.length));
      headerWrap.hidden = !hasHeader;

      if (hasHeader) {
        headerWrap.classList.remove("is-animating");
        void headerWrap.offsetWidth;
        headerWrap.classList.add("is-animating");
      }

      sub.textContent = st.subtitle || "";
      sub.hidden = !st.subtitle;
      desc.textContent = st.text || "";
      desc.hidden = !st.text;

      chipsRow.innerHTML = "";
      if (st.chips && st.chips.length) {
        chipsRow.hidden = false;
        st.chips.forEach(function (label, ci) {
          const chip = document.createElement("span");
          chip.className = "timeline-info-chip";
          chip.style.setProperty("--delay", 80 + ci * 120 + "ms");
          chip.textContent = label;
          chipsRow.appendChild(chip);
        });
      } else {
        chipsRow.hidden = true;
      }

      stageSlot.innerHTML = "";

      if (st.mode === "compare-groups") {
        const split = document.createElement("div");
        split.className = "compare-groups-layout";

        [st.leftGroup, st.rightGroup].forEach(function (grp, gi) {
          const panel = document.createElement("div");
          panel.className = "compare-group-panel" + (gi === 1 ? " is-accent" : "");
          panel.style.setProperty("--delay", gi * 180 + "ms");

          const badge = document.createElement("div");
          badge.className = "compare-group-badge";
          badge.textContent = grp.badge;
          panel.appendChild(badge);

          const row = document.createElement("div");
          row.className = "gallery-row cols-" + Math.min(2, grp.images.length);
          grp.images.forEach(function (im) {
            const card = document.createElement("div");
            card.className = "gallery-card";
            card.appendChild(createArtFrame({ src: im.src, caption: im.caption, showCaption: true, credit: im.credit, contain: true }, ctx));
            row.appendChild(card);
          });
          panel.appendChild(row);
          split.appendChild(panel);
        });

        stageSlot.appendChild(split);
      } else if (st.mode === "slide-sequence") {
        const imgs = st.images || [];
        const gallery = document.createElement("div");
        gallery.className = "gallery-row cols-" + Math.min(4, Math.max(1, imgs.length)) + " slide-seq-row";
        imgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card slide-seq-card";
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: true,
            credit: im.credit,
            contain: true
          }, ctx));
          gallery.appendChild(card);
          seqCardEls.push({ el: card, revealAt: typeof im.revealAt === "number" ? im.revealAt : ii * 1.8 });
        });
        stageSlot.appendChild(gallery);
        syncStageDynamics(sec);
      } else if (st.mode === "swap-groups") {
        const sw = document.createElement("div");
        sw.className = "swap-stage" + (st.swapStyle === "slide" ? " is-slide-swap" : "");

        const layer1 = document.createElement("div");
        layer1.className = "swap-layer swap-layer-first";
        const firstImgs = st.firstImages || [];
        const g1 = document.createElement("div");
        g1.className = "gallery-row cols-" + Math.min(4, Math.max(1, firstImgs.length));
        firstImgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", ii * 120 + "ms");
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: true,
            credit: im.credit,
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          g1.appendChild(card);
          if (typeof im.pulseStart === "number") {
            pulseCardEls.push({ el: card, start: im.pulseStart, end: im.pulseEnd || im.pulseStart + 1.4 });
          }
        });
        layer1.appendChild(g1);

        const layer2 = document.createElement("div");
        layer2.className = "swap-layer swap-layer-second";
        const secondImgs = st.secondImages || [];
        const g2 = document.createElement("div");
        g2.className = "gallery-row cols-" + Math.min(4, Math.max(1, secondImgs.length));
        secondImgs.forEach(function (im) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.animation = "none";
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: true,
            credit: im.credit,
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          g2.appendChild(card);
        });
        layer2.appendChild(g2);

        sw.appendChild(layer1);
        sw.appendChild(layer2);
        stageSlot.appendChild(sw);

        swapStageEl = sw;
        swapAtTime = typeof st.swapAt === "number" ? st.swapAt : 10.0;
        syncStageDynamics(sec);
      } else {
        const imgs = st.images || [];
        const gallery = document.createElement("div");
        gallery.className = "gallery-row cols-" + Math.min(4, Math.max(1, imgs.length));
        imgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", ii * 110 + "ms");
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: true,
            credit: im.credit,
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          gallery.appendChild(card);
        });
        stageSlot.appendChild(gallery);
        syncStageDynamics(sec);
      }
    }

    showStage(0, 0);

    return {
      onTimeUpdate: function (sec) {
        let target = 0;
        for (let i = 0; i < stages.length; i++) {
          if (sec >= stages[i].startTime) target = i;
        }
        if (target !== activeIdx) showStage(target, sec);
        else syncStageDynamics(sec);
      }
    };
  }

  /* ========================================================================
     4. VISUAL QUIZ (Sahne 04: Ön Değerlendirme — Always resets on revisit)
     ======================================================================== */
  function renderQuiz(slide, host, ctx) {
    const questions = slide.data.questions;
    let qIdx = 0;
    let selectedOpt = null;
    let solvedCurrent = false;

    const body = document.createElement("div");
    body.className = "scene-body";
    host.appendChild(body);

    function drawQuestion() {
      const q = questions[qIdx];
      selectedOpt = null;
      solvedCurrent = false;
      body.innerHTML = "";

      const layout = document.createElement("div");
      layout.className = "quiz-layout";

      const left = document.createElement("div");
      left.className = "quiz-visual-col";
      left.appendChild(createArtFrame({ src: q.image.src, caption: q.image.caption, showCaption: true, credit: q.image.credit, contain: true }, ctx));

      const right = document.createElement("div");
      right.className = "quiz-q-col";

      const topPart = document.createElement("div");
      const badge = document.createElement("span");
      badge.className = "quiz-step-badge";
      badge.textContent = "Soru " + (qIdx + 1) + " / " + questions.length;

      const prompt = document.createElement("p");
      prompt.className = "quiz-prompt";
      prompt.tabIndex = -1;
      prompt.textContent = q.prompt;

      const optList = document.createElement("div");
      optList.className = "quiz-options";
      optList.setAttribute("role", "radiogroup");
      optList.setAttribute("aria-label", "Soru " + (qIdx + 1) + " seçenekleri");

      const optBtns = q.options.map(function (opt) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", "false");
        btn.dataset.optId = opt.id;
        btn.innerHTML = '<span class="quiz-opt-letter" aria-hidden="true">' + opt.id + '</span><span></span>';
        btn.querySelector("span:last-child").textContent = opt.text;
        btn.setAttribute("aria-label", opt.id + " seçeneği: " + opt.text);
        btn.addEventListener("click", function () {
          if (solvedCurrent) return;
          selectedOpt = opt.id;
          optBtns.forEach(function (b) {
            const isSel = b.dataset.optId === opt.id;
            b.classList.remove("is-wrong");
            b.classList.toggle("is-selected", isSel);
            b.setAttribute("aria-checked", String(isSel));
          });
          checkBtn.disabled = false;
        });
        optList.appendChild(btn);
        return btn;
      });

      topPart.appendChild(badge);
      topPart.appendChild(prompt);
      topPart.appendChild(optList);

      const footer = document.createElement("div");
      footer.className = "quiz-footer";

      const feedback = document.createElement("div");
      feedback.className = "quiz-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      feedback.hidden = true;

      const btnSlot = document.createElement("div");

      const checkBtn = createImgButton("assets/ui/buton12_kontrol_et.png", "Kontrol Et", function () {
        if (!selectedOpt || solvedCurrent) return;
        const chosenBtn = optBtns.find(function (b) { return b.dataset.optId === selectedOpt; });
        if (selectedOpt === q.correct) {
          solvedCurrent = true;
          chosenBtn.classList.remove("is-selected");
          chosenBtn.classList.add("is-correct");
          feedback.hidden = false;
          feedback.className = "quiz-feedback is-ok";
          feedback.textContent = q.feedbackCorrect;
          if (ctx.announce) ctx.announce(q.feedbackCorrect);
          ctx.playSfx("correct");
          const r = chosenBtn.getBoundingClientRect();
          ctx.spawnParticles(r.left + r.width / 2, r.top + r.height / 2, "#1e6b66", 12);

          btnSlot.innerHTML = "";
          if (qIdx < questions.length - 1) {
            const nextQBtn = createImgButton("assets/ui/buton12_devam_et.png", "Sonraki Soru", function () {
              qIdx++;
              drawQuestion();
              const np = body.querySelector(".quiz-prompt");
              if (np) try { np.focus(); } catch (_) {}
            });
            btnSlot.appendChild(nextQBtn);
            try { nextQBtn.focus(); } catch (_) {}
          } else {
            ctx.markSlideComplete(slide.id);
            ctx.playSfx("complete");
            const contBtn = createImgButton("assets/ui/buton12_devam_et.png", "Devam Et", function () {
              ctx.advanceSlide();
            });
            btnSlot.appendChild(contBtn);
            try { contBtn.focus(); } catch (_) {}
          }
        } else {
          chosenBtn.classList.add("is-wrong");
          feedback.hidden = false;
          feedback.className = "quiz-feedback is-err";
          feedback.textContent = q.feedbackWrong;
          if (ctx.announce) ctx.announce(q.feedbackWrong);
          ctx.playSfx("wrong");
        }
      });
      checkBtn.disabled = true;
      btnSlot.appendChild(checkBtn);

      footer.appendChild(feedback);
      footer.appendChild(btnSlot);

      right.appendChild(topPart);
      right.appendChild(footer);

      layout.appendChild(left);
      layout.appendChild(right);
      body.appendChild(layout);
    }

    drawQuestion();
    return {};
  }

  /* ========================================================================
     5. REFLECTION GALLERY (Sahne 05: Bağlantı Kurma — 3-Phase Timeline Sync)
     Phase 0 (0-20.5s): 4 daily-life scenes appear sequentially as named
     Phase 1 (20.5-33.8s): "Ufaklıklar!" enters, then slides out sideways at
       24.8s as the first 4 reference photos enter one-by-one side-by-side
     Phase 2 (33.8s+): Remaining 2 reference photos side-by-side + 3 questions
     ======================================================================== */
  function renderReflection(slide, host, ctx) {
    const d = slide.data;
    let activePhase = -1;
    let dailyStageEl = null;
    let dailyCardEls = [];
    let detailCueEls = [];
    let obsHeroWrap = null;
    let obsRowEl = null;
    let obsCardEls = [];

    const body = document.createElement("div");
    body.className = "scene-body";
    host.appendChild(body);

    function renderPhase0(sec) {
      body.innerHTML = "";
      dailyStageEl = null;
      dailyCardEls = [];
      detailCueEls = [];
      obsHeroWrap = null;
      obsRowEl = null;
      obsCardEls = [];

      const stage = document.createElement("div");
      stage.className = "daily-phase-stage";
      dailyStageEl = stage;

      const grid = document.createElement("div");
      grid.className = "gallery-row cols-4 daily-reveal-grid";

      (d.dailyScenes || []).forEach(function (sc) {
        const card = document.createElement("div");
        card.className = "gallery-card daily-reveal-card";
        card.appendChild(createArtFrame({ src: sc.src, caption: sc.label, showCaption: true, credit: sc.credit, objectPosition: sc.objectPosition }, ctx));
        grid.appendChild(card);
        dailyCardEls.push({ el: card, revealAt: sc.revealAt });
      });

      stage.appendChild(grid);

      if (d.dailyDetailCues && d.dailyDetailCues.length) {
        const detLayer = document.createElement("div");
        detLayer.className = "daily-detail-layer";
        d.dailyDetailCues.forEach(function (cue) {
          const pop = document.createElement("div");
          pop.className = "daily-detail-pop";
          pop.style.left = (cue.leftPct || 50) + "%";
          const cueAlt = getAltText(cue.src, cue.alt, cue.label);
          pop.innerHTML =
            '<img src="' + cue.src + '" alt="" draggable="false" />' +
            '<span class="daily-detail-tag"></span>';
          pop.querySelector("img").alt = cueAlt;
          pop.querySelector(".daily-detail-tag").textContent = cue.label;
          detLayer.appendChild(pop);
          detailCueEls.push({ el: pop, start: cue.start, end: cue.end });
        });
        stage.appendChild(detLayer);
      }

      body.appendChild(stage);
      syncDailyCards(sec);
    }

    function syncDailyCards(sec) {
      dailyCardEls.forEach(function (item) {
        item.el.classList.toggle("is-revealed", sec >= item.revealAt);
      });
      let anyDetailActive = false;
      detailCueEls.forEach(function (item) {
        const active = sec >= item.start && sec < item.end;
        item.el.classList.toggle("is-active", active);
        if (active) anyDetailActive = true;
      });
      if (dailyStageEl) {
        dailyStageEl.classList.toggle("has-active-detail", anyDetailActive);
      }
    }

    function renderPhase1(sec) {
      body.innerHTML = "";
      dailyCardEls = [];
      detailCueEls = [];
      obsCardEls = [];

      const obs = d.observationArt;
      const stage = document.createElement("div");
      stage.className = "obs-stage";

      // Layer A: Charles Émile Jacque "Ufaklıklar!" — slides out sideways at observationExitAt
      obsHeroWrap = document.createElement("div");
      obsHeroWrap.className = "obs-hero-wrap";
      const heroCard = document.createElement("div");
      heroCard.className = "gallery-card obs-hero-card";
      heroCard.appendChild(createArtFrame({ src: obs.src, caption: obs.label, showCaption: true, credit: obs.credit, contain: true }, ctx));
      obsHeroWrap.appendChild(heroCard);

      // Layer B: First 4 photos from "eksik olan görseller" entering sequentially side-by-side (vertical oval cards)
      obsRowEl = document.createElement("div");
      obsRowEl.className = "gallery-row cols-4 obs-seq-row";
      (d.obsRowImages || []).forEach(function (im) {
        const card = document.createElement("div");
        card.className = "gallery-card obs-seq-card";
        card.appendChild(createArtFrame({ src: im.src, caption: im.label, showCaption: true, credit: im.credit }, ctx));
        obsRowEl.appendChild(card);
        obsCardEls.push({ el: card, revealAt: im.revealAt });
      });

      stage.appendChild(obsHeroWrap);
      stage.appendChild(obsRowEl);
      body.appendChild(stage);
      syncPhase1(sec);
    }

    function syncPhase1(sec) {
      const exitAt = typeof d.observationExitAt === "number" ? d.observationExitAt : 24.8;
      const exited = sec >= exitAt;
      if (obsHeroWrap) obsHeroWrap.classList.toggle("is-sliding-out", exited);
      if (obsRowEl) obsRowEl.classList.toggle("is-active", exited);
      obsCardEls.forEach(function (item) {
        item.el.classList.toggle("is-entered", sec >= item.revealAt);
      });
    }

    function renderPhase2() {
      body.innerHTML = "";
      dailyCardEls = [];
      detailCueEls = [];
      obsHeroWrap = null;
      obsRowEl = null;
      obsCardEls = [];

      const wrap = document.createElement("div");
      wrap.className = "review-two-layout";

      const imgRow = document.createElement("div");
      imgRow.className = "gallery-row cols-2 review-two-row";
      (d.reviewImages || []).forEach(function (item, idx) {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.style.setProperty("--delay", idx * 140 + "ms");
        card.appendChild(createArtFrame({ src: item.src, caption: item.label, showCaption: true, credit: item.credit, contain: true }, ctx));
        imgRow.appendChild(card);
      });

      const qRow = document.createElement("div");
      qRow.className = "review-questions-row";
      d.questions.forEach(function (item, qi) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "reflect-card review-q-card";
        card.setAttribute("aria-expanded", "false");
        card.style.setProperty("--delay", 100 + qi * 90 + "ms");
        card.innerHTML =
          '<div class="reflect-q"><span></span><span aria-hidden="true">+</span></div>' +
          '<div class="reflect-tip" hidden></div>';
        card.querySelector(".reflect-q span:first-child").textContent = item.q;
        card.querySelector(".reflect-tip").textContent = item.tip;
        card.addEventListener("click", function () {
          const open = card.classList.toggle("is-open");
          card.setAttribute("aria-expanded", String(open));
          card.querySelector(".reflect-tip").hidden = !open;
          card.querySelector(".reflect-q span:last-child").textContent = open ? "−" : "+";
          if (open && ctx.announce) ctx.announce(item.tip);
        });
        qRow.appendChild(card);
      });

      wrap.appendChild(imgRow);
      wrap.appendChild(qRow);
      body.appendChild(wrap);
    }

    function applyPhase(sec) {
      let targetPhase = 0;
      if (sec >= d.questionsAt) targetPhase = 2;
      else if (sec >= d.observationAt) targetPhase = 1;

      if (targetPhase !== activePhase) {
        activePhase = targetPhase;
        if (activePhase === 0) renderPhase0(sec);
        else if (activePhase === 1) renderPhase1(sec);
        else renderPhase2();
      } else if (activePhase === 0) {
        syncDailyCards(sec);
      } else if (activePhase === 1) {
        syncPhase1(sec);
      }
    }

    applyPhase(0);
    return {
      onTimeUpdate: applyPhase
    };
  }

  /* ========================================================================
     6. MASTERPIECES (Sahne 06: Çok Figürlü Kompozisyon — Pure Timeline Sync)
     ======================================================================== */
  function renderMasterpieces(slide, host, ctx) {
    const d = slide.data;
    let activeArtIdx = -1;

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    if (d.eyTitle) {
      const head = document.createElement("div");
      head.className = "timeline-story-head is-animating";
      const h3 = document.createElement("h3");
      h3.className = "chapter-subtitle ey-heading";
      h3.textContent = d.eyTitle;
      head.appendChild(h3);
      body.appendChild(head);
    }

    const mainSlot = document.createElement("div");
    mainSlot.className = "master-single-stage";

    function selectArt(idx, sec) {
      activeArtIdx = idx;
      const art = d.artworks[idx];
      mainSlot.innerHTML = "";
      const f = createArtFrame({
        src: art.src,
        caption: art.artist + " — " + art.title,
        showCaption: true,
        credit: art.credit,
        overlay: art.overlay,
        timedHighlights: art.timedHighlights,
        contain: true,
        extraClass: "master-art-animate"
      }, ctx);
      f.style.width = "100%";
      f.style.height = "100%";
      mainSlot.appendChild(f);
      syncTimedOverlays(mainSlot, sec || 0);
    }

    body.appendChild(mainSlot);
    host.appendChild(body);

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < d.artworks.length; i++) {
        if (sec >= d.artworks[i].startTime) t = i;
      }
      if (t !== activeArtIdx) selectArt(t, sec);
      else syncTimedOverlays(mainSlot, sec);
    }

    syncTime(0);
    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     8 & 9. TABS GALLERY (Sahne 08 İlkeler & Sahne 09 Derinlik)
     Clickable unnumbered headings per scenario ("başlıklara tıklayınız"),
     bidirectionally synced with narration timeline!
     Supports both top pill bar and left vertical sidebar (`layout: "left-sidebar"`).
     ======================================================================== */
  function renderTabsGallery(slide, host, ctx) {
    const tabs = slide.data.tabs;
    const isLeftSidebar = slide.data && slide.data.layout === "left-sidebar";
    let activeIdx = -1;

    const body = document.createElement("div");
    body.className = "scene-body";

    const tabBar = document.createElement("div");
    tabBar.className = isLeftSidebar ? "tabs-sidebar-col" : "chapter-tabs";
    tabBar.setAttribute("role", "tablist");
    tabBar.setAttribute("aria-label", slide.bannerTitle || "Konu başlıkları");
    if (isLeftSidebar) tabBar.setAttribute("aria-orientation", "vertical");

    const desc = document.createElement("p");
    desc.className = "chapter-desc";

    const gallery = document.createElement("div");
    gallery.setAttribute("role", "tabpanel");

    const tabBtns = tabs.map(function (t, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isLeftSidebar ? "tabs-side-btn" : "chapter-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      if (isLeftSidebar) {
        btn.innerHTML = '<span class="tabs-side-label"></span><span class="tabs-side-arrow" aria-hidden="true">›</span>';
        btn.querySelector(".tabs-side-label").textContent = t.title;
      } else {
        btn.textContent = t.title;
      }
      btn.addEventListener("click", function () {
        const targetSec = typeof t.startTime === "number" ? t.startTime + 0.05 : 0;
        selectTab(idx, targetSec);
        if (ctx.seekTo && typeof t.startTime === "number") ctx.seekTo(targetSec);
      });
      btn.addEventListener("keydown", function (e) {
        let nextIdx = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          tabBtns[nextIdx].focus();
          tabBtns[nextIdx].click();
        }
      });
      tabBar.appendChild(btn);
      return btn;
    });

    if (isLeftSidebar) {
      const layout = document.createElement("div");
      layout.className = "tabs-sidebar-layout";
      const contentCol = document.createElement("div");
      contentCol.className = "tabs-content-col";
      contentCol.appendChild(desc);
      contentCol.appendChild(gallery);
      layout.appendChild(tabBar);
      layout.appendChild(contentCol);
      body.appendChild(layout);
    } else {
      body.appendChild(tabBar);
      body.appendChild(desc);
      body.appendChild(gallery);
    }
    host.appendChild(body);

    function selectTab(idx, sec) {
      activeIdx = idx;
      const t = tabs[idx];
      tabBtns.forEach(function (b, i) {
        b.classList.toggle("is-active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
      });
      gallery.setAttribute("aria-label", t.title + " örnek görselleri");
      desc.textContent = t.desc || "";
      desc.hidden = !t.desc;
      gallery.className = "gallery-row cols-" + Math.min(4, t.artworks.length);
      gallery.innerHTML = "";
      t.artworks.forEach(function (art, ai) {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.style.setProperty("--delay", ai * 100 + "ms");
        card.appendChild(createArtFrame({
          src: art.src,
          badge: art.badge,
          caption: art.caption,
          showCaption: true,
          credit: art.credit,
          overlay: art.overlay,
          timedHighlights: art.timedHighlights,
          contain: true
        }, ctx));
        gallery.appendChild(card);
      });
      syncTimedOverlays(gallery, typeof sec === "number" ? sec : (t.startTime || 0));
    }

    selectTab(0, 0);

    return {
      onTimeUpdate: function (sec) {
        let target = 0;
        for (let i = 0; i < tabs.length; i++) {
          if (sec >= tabs[i].startTime) target = i;
        }
        if (target !== activeIdx) selectTab(target, sec);
        else syncTimedOverlays(gallery, sec);
      }
    };
  }

  /* ========================================================================
     10. SIRA SİZDE 1 — PARK KOMPOZİSYON OLUŞTURMA (Sürükle-Bırak)
     Always starts fresh on revisit; cross-fades to completed artwork on 7/7!
     ======================================================================== */
  function renderParkDnd(slide, host, ctx) {
    const d = slide.data;
    const placed = {};
    let selectedPieceId = null;
    let activeCleanup = null;

    const body = document.createElement("div");
    body.className = "scene-body";

    const wrap = document.createElement("div");
    wrap.className = "park-dnd-wrap";

    // Left Canvas Column
    const canvasCol = document.createElement("div");
    canvasCol.className = "park-canvas-col";

    const stageBox = document.createElement("div");
    stageBox.className = "park-stage-box";
    stageBox.setAttribute("role", "region");
    stageBox.setAttribute("aria-label", "Park kompozisyonu yerleştirme alanı");
    stageBox.innerHTML =
      '<img class="park-bg-img" src="' + d.emptyBg + '" alt="" />' +
      '<img class="park-complete-img" src="' + d.completeBg + '" alt="" aria-hidden="true" />';
    stageBox.querySelector(".park-bg-img").alt = getAltText(d.emptyBg, null, "Boş park meydanı");
    stageBox.querySelector(".park-complete-img").alt = getAltText(d.completeBg, null, "Tamamlanmış çok figürlü park kompozisyonu");

    // (i) credit marker on canvas
    const markerWrap = document.createElement("div");
    markerWrap.className = "info-marker-wrap";
    markerWrap.style.zIndex = "18";
    markerWrap.innerHTML =
      '<div class="info-marker-label" aria-hidden="true">' + d.credit + '</div>' +
      '<button type="button" class="info-marker-btn" aria-label="Görsel künye ve kaynak bilgisi" aria-expanded="false">i</button>';
    const parkInfoBtn = markerWrap.querySelector("button");
    const parkInfoLbl = markerWrap.querySelector(".info-marker-label");
    parkInfoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = markerWrap.classList.toggle("is-open");
      parkInfoBtn.setAttribute("aria-expanded", String(open));
      parkInfoLbl.setAttribute("aria-hidden", String(!open));
      if (open && ctx.announce) ctx.announce("Kaynak bilgisi: " + d.credit);
    });
    stageBox.appendChild(markerWrap);

    const zoneEls = {};
    function getZoneBaseLabel(piece) {
      return piece.zoneLabel || (piece.category + " hedef alanı");
    }
    d.pieces.forEach(function (piece) {
      const z = document.createElement("div");
      z.className = "park-drop-zone";
      z.dataset.pieceId = piece.id;
      z.style.left = piece.target.left + "%";
      z.style.top = piece.target.top + "%";
      z.style.width = piece.target.width + "%";
      z.style.height = piece.target.height + "%";
      z.style.zIndex = String(piece.target.zIndex);
      z.setAttribute("role", "button");
      z.setAttribute("tabindex", "0");
      z.setAttribute("aria-label", getZoneBaseLabel(piece) + " — Boş");

      function activateZone() {
        if (placed[piece.id]) return;
        if (!selectedPieceId) {
          setStatus("Önce sağdaki listeden yerleştirmek istediğiniz parçayı seçiniz.", "");
          return;
        }
        const r = z.getBoundingClientRect();
        attemptPlace(selectedPieceId, piece.id, r.left + r.width / 2, r.top + r.height / 2, true);
      }

      z.addEventListener("click", activateZone);
      z.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateZone();
        }
      });

      stageBox.appendChild(z);
      zoneEls[piece.id] = z;
    });

    const statusBar = document.createElement("div");
    statusBar.className = "park-status-bar";
    statusBar.setAttribute("role", "status");
    statusBar.setAttribute("aria-live", "polite");
    statusBar.textContent = d.instruction;

    canvasCol.appendChild(stageBox);
    canvasCol.appendChild(statusBar);

    // Right Draggable Palette Column
    const palCol = document.createElement("div");
    palCol.className = "park-palette-col";

    const palHead = document.createElement("div");
    palHead.className = "park-palette-head";
    const counterSpan = document.createElement("span");
    const retryMini = document.createElement("button");
    retryMini.type = "button";
    retryMini.className = "chapter-pill";
    retryMini.style.padding = "0.4cqh 0.9cqw";
    retryMini.style.fontSize = "1.45cqh";
    retryMini.textContent = "Sıfırla";
    palHead.appendChild(counterSpan);
    palHead.appendChild(retryMini);

    const gridSlot = document.createElement("div");
    palCol.appendChild(palHead);
    palCol.appendChild(gridSlot);

    wrap.appendChild(canvasCol);
    wrap.appendChild(palCol);
    body.appendChild(wrap);
    host.appendChild(body);

    function setStatus(msg, cls) {
      statusBar.className = "park-status-bar" + (cls ? " " + cls : "");
      statusBar.textContent = msg;
      if (ctx.announce && msg) ctx.announce(msg);
    }

    function placedCount() {
      return Object.keys(placed).length;
    }

    function findHoveredTarget(x, y) {
      // Check unplaced zones; prefer smallest area if overlapping (e.g., girls_sit over bench)
      let best = null;
      let bestArea = Infinity;
      d.pieces.forEach(function (p) {
        if (placed[p.id]) return;
        const r = zoneEls[p.id].getBoundingClientRect();
        if (x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12) {
          const area = r.width * r.height;
          if (area < bestArea) {
            bestArea = area;
            best = p.id;
          }
        }
      });
      return best;
    }

    function clearHovers() {
      Object.keys(zoneEls).forEach(function (k) {
        zoneEls[k].classList.remove("is-drag-over");
      });
    }

    function attemptPlace(draggedId, targetZoneId, dropX, dropY, viaKeyboard) {
      const piece = d.pieces.find(function (p) { return p.id === draggedId; });
      if (!piece || placed[draggedId]) return;

      if (piece.requires && !placed[piece.requires]) {
        ctx.playSfx("wrong");
        setStatus(piece.hint, "is-err");
        shakeCard(draggedId);
        return;
      }

      if (draggedId === targetZoneId) {
        placed[draggedId] = true;
        selectedPieceId = null;
        const z = zoneEls[draggedId];
        z.classList.add("is-placed");
        z.setAttribute("aria-label", getZoneBaseLabel(piece) + " — Yerleştirildi: " + piece.label);
        z.setAttribute("tabindex", "-1");
        z.innerHTML = '<img class="park-placed-sprite" src="' + piece.src + '" alt="" />' ;
        z.querySelector("img").alt = getAltText(piece.src, null, piece.label);
        ctx.spawnParticles(dropX, dropY, "#1e6b66", 14);

        const doneAll = placedCount() >= d.pieces.length;
        if (doneAll) {
          stageBox.classList.add("is-completed");
          const compImg = stageBox.querySelector(".park-complete-img");
          if (compImg) compImg.removeAttribute("aria-hidden");
          ctx.playSfx("complete");
          ctx.spawnParticles(dropX, dropY, "#16a34a", 24);
          setStatus("Tebrikler! Tüm mekân elemanları ve figürler dengeli bir bütün oluşturdu. İleri düğmesi etkinleşti.", "is-ok");
          ctx.markSlideComplete(slide.id);
        } else {
          ctx.playSfx("correct");
          setStatus("Harika! " + piece.label + " (" + piece.category + ") doğru plana yerleşti. Kalan parça: " + (d.pieces.length - placedCount()) + ".", "is-ok");
        }
        renderPalette(false);
        if (viaKeyboard) {
          if (doneAll) {
            const nb = document.getElementById("stage-next-btn");
            if (nb) setTimeout(function () { try { nb.focus(); } catch (_) {} }, 60);
          } else {
            const nextCard = gridSlot.querySelector(".park-piece-card");
            if (nextCard) setTimeout(function () { try { nextCard.focus(); } catch (_) {} }, 40);
          }
        }
      } else {
        ctx.playSfx("wrong");
        setStatus("Yanlış plan! " + piece.hint, "is-err");
        shakeCard(draggedId);
      }
    }

    function shakeCard(pieceId) {
      const el = gridSlot.querySelector('.park-piece-card[data-piece-id="' + pieceId + '"]');
      if (!el) return;
      el.classList.remove("is-wrong");
      void el.offsetWidth;
      el.classList.add("is-wrong");
      setTimeout(function () { el.classList.remove("is-wrong"); }, 450);
    }

    function toggleSelectPiece(piece) {
      selectedPieceId = selectedPieceId === piece.id ? null : piece.id;
      gridSlot.querySelectorAll(".park-piece-card").forEach(function (c) {
        const isSel = c.dataset.pieceId === selectedPieceId;
        c.classList.toggle("is-selected", isSel);
        c.setAttribute("aria-pressed", String(isSel));
      });
      if (selectedPieceId) {
        setStatus(piece.label + " seçildi — yerleştirmek istediğiniz hedef alana tıklayın veya Tab tuşuyla hedef alana gidip Enter tuşuna basın.", "");
      } else {
        setStatus(piece.label + " seçimi kaldırıldı.", "");
      }
    }

    function attachDrag(card, piece) {
      let skipNextClick = false;
      card.addEventListener("click", function () {
        if (skipNextClick) {
          skipNextClick = false;
          return;
        }
        toggleSelectPiece(piece);
      });
      card.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        let lastX = startX;
        let dragging = false;
        let ghost = null;
        let curZone = null;

        function begin(ev) {
          dragging = true;
          selectedPieceId = null;
          card.classList.add("is-dragging");
          ghost = document.createElement("div");
          ghost.className = "park-drag-ghost";
          ghost.innerHTML = '<img src="' + piece.src + '" alt="" aria-hidden="true" />';
          ghost.style.left = ev.clientX + "px";
          ghost.style.top = ev.clientY + "px";
          ghost.style.transform = "translate(-50%, -50%) scale(1.12)";
          document.body.appendChild(ghost);
        }

        function onMove(ev) {
          if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4) begin(ev);
          if (!dragging || !ghost) return;
          const vx = ev.clientX - lastX;
          lastX = ev.clientX;
          const tilt = Math.max(-12, Math.min(12, vx * 0.85));
          ghost.style.left = ev.clientX + "px";
          ghost.style.top = ev.clientY + "px";
          ghost.style.transform = "translate(-50%, -50%) scale(1.12) rotate(" + tilt.toFixed(1) + "deg)";

          const hov = findHoveredTarget(ev.clientX, ev.clientY);
          if (hov !== curZone) {
            clearHovers();
            if (hov) zoneEls[hov].classList.add("is-drag-over");
            curZone = hov;
          }
        }

        function cleanup() {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", cleanup);
          clearHovers();
          card.classList.remove("is-dragging");
          if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
          ghost = null;
          activeCleanup = null;
        }

        function onUp(ev) {
          const wasDrag = dragging;
          const dropTarget = wasDrag ? findHoveredTarget(ev.clientX, ev.clientY) : null;
          cleanup();
          skipNextClick = true;
          setTimeout(function () { skipNextClick = false; }, 120);
          if (!wasDrag) {
            toggleSelectPiece(piece);
            return;
          }
          if (dropTarget) attemptPlace(piece.id, dropTarget, ev.clientX, ev.clientY, false);
        }

        activeCleanup = cleanup;
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", cleanup);
      });
    }

    function renderPalette(animate) {
      counterSpan.textContent = "Parçalar (" + placedCount() + "/" + d.pieces.length + ")";
      const rem = d.pieces.filter(function (p) { return !placed[p.id]; });
      gridSlot.innerHTML = "";

      if (rem.length === 0) {
        const box = document.createElement("div");
        box.className = "park-done-box";
        box.innerHTML =
          '<img class="done-check" src="assets/ui/12_secenek_DOGRU_100.png" alt="" aria-hidden="true" />' +
          "<p>Kompozisyon tamamlandı! İleri butonuna tıklayarak devam edebilirsiniz.</p>";
        gridSlot.appendChild(box);
        return;
      }

      const grid = document.createElement("div");
      grid.className = "park-pieces-grid";
      rem.forEach(function (p, i) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "park-piece-card";
        card.dataset.pieceId = p.id;
        card.setAttribute("aria-pressed", String(selectedPieceId === p.id));
        card.setAttribute("aria-label", p.label + " — " + p.category + " (" + getAltText(p.src, null, p.label) + ")");
        if (animate) card.style.setProperty("--delay", 120 + i * 65 + "ms");
        else { card.style.animation = "none"; card.style.opacity = "1"; }
        card.innerHTML =
          '<img class="park-piece-thumb" src="' + p.src + '" alt="" aria-hidden="true" />' +
          '<span class="park-piece-name">' + p.label + '</span>';
        attachDrag(card, p);
        grid.appendChild(card);
      });
      gridSlot.appendChild(grid);
    }

    retryMini.addEventListener("click", function () {
      Object.keys(placed).forEach(function (k) { delete placed[k]; });
      selectedPieceId = null;
      stageBox.classList.remove("is-completed");
      const compImg = stageBox.querySelector(".park-complete-img");
      if (compImg) compImg.setAttribute("aria-hidden", "true");
      d.pieces.forEach(function (p) {
        const z = zoneEls[p.id];
        z.classList.remove("is-placed");
        z.setAttribute("tabindex", "0");
        z.setAttribute("aria-label", getZoneBaseLabel(p) + " — Boş");
        z.innerHTML = "";
      });
      setStatus(d.instruction, "");
      renderPalette(true);
    });

    renderPalette(true);
    return {
      destroy: function () {
        if (activeCleanup) activeCleanup();
      }
    };
  }

  /* ========================================================================
     11. STUDIO STEPS (Sahne 11: Eskizden Taslağa — Pure Timeline Walkthrough)
     Zero bottom numbered pills! Progresses automatically along audio timeline
     with timed green checkmark highlights & smooth visual transitions.
     ======================================================================== */
  function renderStudioSteps(slide, host, ctx) {
    const steps = slide.data.steps;
    let activeIdx = -1;
    let isPickedState = false;
    let showAlt = false;

    const body = document.createElement("div");
    body.className = "scene-body";

    const wrap = document.createElement("div");
    wrap.className = "studio-wrap studio-wrap-full";

    const main = document.createElement("div");
    main.className = "studio-main studio-main-solo";

    const visualPanel = document.createElement("div");
    visualPanel.className = "studio-visual-panel";

    main.appendChild(visualPanel);
    wrap.appendChild(main);
    body.appendChild(wrap);
    host.appendChild(body);

    function drawStepContent(st, picked, sec) {
      visualPanel.innerHTML = "";

      if (st.mode === "choice-grid") {
        const g = document.createElement("div");
        g.className = "studio-choice-grid" + (picked ? " has-pick" : "");
        st.choices.forEach(function (ch) {
          const card = document.createElement("div");
          card.className = "studio-choice-card" + (picked && ch.selected ? " is-picked" : "");
          card.innerHTML =
            '<img class="bg" src="' + ch.src + '" alt="" />' +
            '<span class="studio-choice-label">' + ch.label + '</span>' +
            (picked && ch.selected ? '<img class="studio-picked-tick" src="assets/ui/12_secenek_DOGRU_100.png" alt="Seçilen konu" />' : "");
          card.querySelector("img.bg").alt = getAltText(ch.src, ch.alt, ch.label);
          g.appendChild(card);
        });
        visualPanel.appendChild(g);
      } else {
        const src = (st.mode === "method-choice" && picked && st.pickedImage) ? st.pickedImage : st.image;
        const frame = createArtFrame({
          src: src,
          caption: st.title,
          credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
          overlay: st.overlay,
          timedHighlights: st.timedHighlights,
          contain: true,
          extraClass: "studio-art-animate"
        }, ctx);
        frame.style.flex = "1 1 auto";
        frame.style.height = "100%";
        if (st.mode === "method-choice" && picked) {
          const tick = document.createElement("img");
          tick.className = "studio-picked-tick";
          tick.src = "assets/ui/12_secenek_DOGRU_100.png";
          tick.alt = "Tonal Yöntem Seçildi";
          (frame.querySelector(".art-media-wrap") || frame).appendChild(tick);
        }
        visualPanel.appendChild(frame);
      }
      syncTimedOverlays(visualPanel, sec || 0);
    }

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < steps.length; i++) {
        if (sec >= steps[i].startTime) t = i;
      }
      const st = steps[t];
      const shouldPick = typeof st.pickAt === "number" ? sec >= st.pickAt : false;

      if (t !== activeIdx || shouldPick !== isPickedState) {
        activeIdx = t;
        isPickedState = shouldPick;
        drawStepContent(st, isPickedState, sec);
      } else {
        syncTimedOverlays(visualPanel, sec);
      }
    }

    syncTime(0);

    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     12. SIRA SİZDE 2 — Pure Timeline Studio Brief + Interactive Slider
     Zero numbered 1.2.3.4. tabs! Progresses seamlessly along audio timeline.
     ======================================================================== */
  function renderStudioBrief(slide, host, ctx) {
    const stages = slide.data.stages || [];
    let activeIdx = -1;
    let sceneCardRefs = [];

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    const headerWrap = document.createElement("div");
    headerWrap.className = "timeline-story-head";
    const sub = document.createElement("h3");
    sub.className = "chapter-subtitle";
    const desc = document.createElement("p");
    desc.className = "chapter-desc";
    headerWrap.appendChild(sub);
    headerWrap.appendChild(desc);

    const contentSlot = document.createElement("div");
    contentSlot.className = "timeline-stage-slot";

    body.appendChild(headerWrap);
    body.appendChild(contentSlot);
    host.appendChild(body);

    function showStage(idx, sec) {
      activeIdx = idx;
      sceneCardRefs = [];
      const st = stages[idx];
      if (!st) return;

      const hasHeader = Boolean(st.subtitle || st.text);
      headerWrap.hidden = !hasHeader;
      if (hasHeader) {
        headerWrap.classList.remove("is-animating");
        void headerWrap.offsetWidth;
        headerWrap.classList.add("is-animating");
      }

      sub.textContent = st.subtitle || "";
      sub.hidden = !st.subtitle;
      desc.textContent = st.text || "";
      desc.hidden = !st.text;
      contentSlot.innerHTML = "";

      if (st.scenes) {
        const g = document.createElement("div");
        g.className = "gallery-row cols-2x2";
        st.scenes.forEach(function (sc) {
          const c = document.createElement("div");
          c.className = "gallery-card brief-scene-card";
          c.appendChild(createArtFrame({ src: sc.src, badge: sc.label, contain: true, credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
          g.appendChild(c);
          sceneCardRefs.push({ el: c, highlightAt: sc.highlightAt || 0 });
        });
        contentSlot.appendChild(g);
        syncSceneHighlights(sec);
      } else if (st.image) {
        const row = document.createElement("div");
        row.className = "gallery-row cols-1";
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.appendChild(createArtFrame({ src: st.image, contain: true, credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
        row.appendChild(card);
        contentSlot.appendChild(row);
      } else if (st.leftImage && st.rightImage) {
        // Interactive Before/After Comparison Slider (exact 16:9 aspect stage — zero cropping)
        const stage = document.createElement("div");
        stage.className = "compare-slider-stage";
        const box = document.createElement("div");
        box.className = "compare-slider-box";
        box.innerHTML =
          '<img class="compare-img-base" src="' + st.rightImage + '" alt="" />' +
          '<div class="compare-clip"><img class="compare-img-top" src="' + st.leftImage + '" alt="" /></div>' +
          '<span class="compare-tag left">' + st.leftLabel + '</span>' +
          '<span class="compare-tag right">' + st.rightLabel + '</span>' +
          '<div class="compare-handle" role="slider" tabindex="0" aria-label="Çizgisel ve tonal anlatım karşılaştırma sürgüsü" aria-valuemin="5" aria-valuemax="95" aria-valuenow="50" aria-valuetext="%50 çizgisel, %50 tonal"><span class="compare-knob" aria-hidden="true">↔</span></div>';
        box.querySelector(".compare-img-base").alt = getAltText(st.rightImage, null, st.rightLabel);
        box.querySelector(".compare-img-top").alt = getAltText(st.leftImage, null, st.leftLabel);
        const clip = box.querySelector(".compare-clip");
        const handle = box.querySelector(".compare-handle");
        let curPct = 50;

        function setPct(p) {
          const clamped = Math.round(Math.max(5, Math.min(95, p)));
          curPct = clamped;
          clip.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
          handle.style.left = clamped + "%";
          handle.setAttribute("aria-valuenow", String(clamped));
          handle.setAttribute("aria-valuetext", "%" + clamped + " " + st.leftLabel + ", %" + (100 - clamped) + " " + st.rightLabel);
        }
        function updateFromX(clientX) {
          const r = box.getBoundingClientRect();
          setPct(((clientX - r.left) / r.width) * 100);
        }
        handle.addEventListener("keydown", function (e) {
          let next = null;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = curPct - 10;
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = curPct + 10;
          else if (e.key === "Home") next = 5;
          else if (e.key === "End") next = 95;
          if (next !== null) {
            e.preventDefault();
            e.stopPropagation();
            setPct(next);
            if (ctx.announce) ctx.announce(handle.getAttribute("aria-valuetext"));
          }
        });
        box.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          updateFromX(e.clientX);
          function move(ev) { updateFromX(ev.clientX); }
          function up() { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); }
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        });
        stage.appendChild(box);
        contentSlot.appendChild(stage);
      } else if (st.images) {
        const g = document.createElement("div");
        g.className = "gallery-row cols-" + Math.min(2, Math.max(1, st.images.length));
        st.images.forEach(function (im, ii) {
          const c = document.createElement("div");
          c.className = "gallery-card";
          c.style.setProperty("--delay", ii * 140 + "ms");
          c.appendChild(createArtFrame({ src: im.src, caption: im.caption, showCaption: true, contain: true, credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
          g.appendChild(c);
        });
        contentSlot.appendChild(g);
      }
    }

    function syncSceneHighlights(sec) {
      sceneCardRefs.forEach(function (ref, i) {
        const nextAt = sceneCardRefs[i + 1] ? sceneCardRefs[i + 1].highlightAt : 29.8;
        ref.el.classList.toggle("is-spoken-focus", sec >= ref.highlightAt && sec < nextAt + 0.4);
      });
    }

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < stages.length; i++) {
        if (sec >= stages[i].startTime) t = i;
      }
      if (t !== activeIdx) showStage(t, sec);
      else if (sceneCardRefs.length) syncSceneHighlights(sec);
    }

    syncTime(0);

    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     13. ÖZ DEĞERLENDİRME (Sahne 13 — 12_degerlendirme_12_2.png + DOGRU_100)
     ======================================================================== */
  function renderSelfEval(slide, host, ctx) {
    const d = slide.data;
    const answers = {};

    const body = document.createElement("div");
    body.className = "scene-body";

    const wrap = document.createElement("div");
    wrap.className = "eval-wrap";

    const headRow = document.createElement("div");
    headRow.className = "eval-head-row";
    if (d.instruction) {
      const instr = document.createElement("p");
      instr.className = "eval-instr";
      instr.textContent = d.instruction;
      headRow.appendChild(instr);
    }
    const colHead = document.createElement("div");
    colHead.className = "eval-col-headers";
    d.columns.forEach(function (c) {
      const sp = document.createElement("span");
      sp.textContent = c;
      colHead.appendChild(sp);
    });
    headRow.appendChild(colHead);
    wrap.appendChild(headRow);

    d.statements.forEach(function (stmt, rIdx) {
      const row = document.createElement("div");
      row.className = "eval-row";
      row.style.setProperty("--delay", 80 + rIdx * 80 + "ms");

      const txt = document.createElement("div");
      txt.className = "eval-statement";
      txt.textContent = stmt;

      const radios = document.createElement("div");
      radios.className = "eval-radios";
      radios.setAttribute("role", "radiogroup");
      radios.setAttribute("aria-label", stmt);

      const rowBtns = d.columns.map(function (colName, cIdx) {
        const rb = document.createElement("button");
        rb.type = "button";
        rb.className = "eval-radio-btn";
        rb.setAttribute("role", "radio");
        rb.setAttribute("aria-checked", "false");
        rb.setAttribute("aria-label", stmt + " — " + colName);
        rb.innerHTML = '<img src="assets/ui/12_secenek_DOGRU_100.png" alt="" aria-hidden="true" />';
        rb.addEventListener("click", function () {
          answers[rIdx] = cIdx;
          rowBtns.forEach(function (b, bi) {
            const checked = bi === cIdx;
            b.classList.toggle("is-checked", checked);
            b.setAttribute("aria-checked", String(checked));
          });
          ctx.playSfx("correct");
          if (Object.keys(answers).length >= d.statements.length) {
            ctx.markSlideComplete(slide.id);
            continueBtn.disabled = false;
            if (ctx.announce) ctx.announce("Tüm öz değerlendirme maddeleri işaretlendi. Devam Et düğmesi etkinleşti.");
          } else if (ctx.announce) {
            ctx.announce(colName + " seçildi.");
          }
        });
        radios.appendChild(rb);
        return rb;
      });

      row.appendChild(txt);
      row.appendChild(radios);
      wrap.appendChild(row);
    });

    const footer = document.createElement("div");
    footer.className = "eval-footer";

    const continueBtn = createImgButton("assets/ui/buton12_devam_et.png", "Devam Et", function () {
      ctx.advanceSlide();
    });
    continueBtn.disabled = true;

    footer.appendChild(continueBtn);
    wrap.appendChild(footer);

    body.appendChild(wrap);
    host.appendChild(body);
    return {};
  }

  /* ========================================================================
     14. SAHNELERİN TAMAMLANMA DURUMU (Sahne 14)
     ======================================================================== */
  function renderCompletionDashboard(slide, host, ctx) {
    const d = slide.data;
    const body = document.createElement("div");
    body.className = "scene-body";

    const wrap = document.createElement("div");
    wrap.className = "dash-wrap";

    const grid = document.createElement("div");
    grid.className = "dash-grid";

    // List all slides except Sahne 14 & Sahne 15 (i.e., the 13 content/activity scenes)
    const trackedSlides = ctx.getSlides().filter(function (s) {
      return s.id !== "s14" && s.id !== "s15";
    });

    let allDone = true;
    trackedSlides.forEach(function (s) {
      const done = ctx.isSlideVisited(s.id);
      if (!done) allDone = false;

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "dash-pill";
      pill.title = done ? s.menuTitle + " (Tamamlandı)" : s.menuTitle + " (Tamamlamak için tıklayın)";
      pill.setAttribute("aria-label", s.pageNumber + ". " + s.menuTitle + " — " + (done ? "Tamamlandı" : "Tamamlanmadı, tamamlamak için tıklayın"));
      pill.innerHTML =
        '<span class="dash-pill-label"></span>' +
        '<span class="dash-status-dot ' + (done ? "is-done" : "is-todo") + '" aria-hidden="true">' + (done ? "✓" : "✕") + '</span>';
      pill.querySelector(".dash-pill-label").textContent = s.pageNumber + ". " + s.menuTitle;
      pill.addEventListener("click", function () {
        ctx.goToSlideById(s.id);
      });
      grid.appendChild(pill);
    });

    const footer = document.createElement("div");
    footer.className = "dash-footer";
    const msg = document.createElement("p");
    msg.className = "dash-msg";
    msg.textContent = allDone ? d.completeMsg : d.incompleteMsg;

    const finishBtn = createImgButton("assets/ui/buton12_etkinligi_bitir.png", "Etkinliği Bitir", function () {
      if (!allDone) return;
      ctx.goToSlideById("s15");
    });
    finishBtn.disabled = !allDone;

    footer.appendChild(msg);
    footer.appendChild(finishBtn);

    wrap.appendChild(grid);
    wrap.appendChild(footer);
    body.appendChild(wrap);
    host.appendChild(body);
    return {};
  }

  /* ========================================================================
     15. TEBRİKLER (Sahne 15 — 2-Part Articulate Reference + EBA Video Outro)
     Part 1 (0.0s–5.0s): Solid #DFF2FC sky-blue canvas, deep navy (#000555)
       "Tebrikler!" & "Etkinliği tamamladınız." upward fly-ins + #042869
       hollow checkmark ring + scene_15.wav voiceover.
     Part 2 (5.0s–10.57s): Instant hard cut to full-bleed #FFFFFF EBA logo
       outro video (outro_eba.mp4) with synchronized Play/Pause/Seek/Volume.
     ======================================================================== */
  function renderCongrats(slide, host, ctx) {
    const d = slide.data || {};
    const part1End = typeof d.part1Duration === "number" ? d.part1Duration : 5.0;
    const audioStart = typeof d.audioStart === "number" ? d.audioStart : 0.35;

    const wrap = document.createElement("div");
    wrap.className = "congrats-outro-stage";

    // Part 1: Articulate Reference Tebrikler Screen (#DFF2FC)
    const part1 = document.createElement("div");
    part1.className = "congrats-part1";
    part1.setAttribute("role", "region");
    part1.setAttribute("aria-label", "Tebrikler, etkinliği tamamladınız");
    part1.innerHTML =
      '<h2 class="congrats-p1-title"></h2>' +
      '<div class="congrats-p1-check" aria-hidden="true">' +
        '<svg viewBox="0 0 450 450" class="congrats-p1-check-svg">' +
          '<circle cx="225" cy="225" r="203" fill="none" stroke="#042869" stroke-width="26" />' +
          '<path d="M116 232 L192 308 L340 156" fill="none" stroke="#042869" stroke-width="28" stroke-linecap="square" stroke-linejoin="miter" />' +
        '</svg>' +
      '</div>' +
      '<p class="congrats-p1-sub"></p>';

    const titleEl = part1.querySelector(".congrats-p1-title");
    const checkEl = part1.querySelector(".congrats-p1-check");
    const subEl = part1.querySelector(".congrats-p1-sub");
    titleEl.textContent = d.headline || "Tebrikler!";
    subEl.textContent = d.subline || "Etkinliği tamamladınız.";

    // Part 2: EBA Outro Video on Solid White (#FFFFFF)
    const part2 = document.createElement("div");
    part2.className = "congrats-part2";
    part2.hidden = true;

    const video = document.createElement("video");
    video.className = "congrats-eba-video";
    video.src = d.videoSrc || "assets/video/outro_eba.mp4";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.controls = false;
    video.setAttribute("aria-label", "EBA logosu bitiş animasyonu");
    part2.appendChild(video);

    wrap.appendChild(part1);
    wrap.appendChild(part2);
    host.appendChild(wrap);

    // Part 1 narration audio (scene_15.wav)
    const voice = d.audioSrc ? new Audio(d.audioSrc) : null;
    if (voice) {
      voice.preload = "auto";
    }

    let lastSec = 0;
    let activePart = 1;
    let destroyed = false;

    function applyMediaSettings(vol, muted, rate) {
      const v = typeof vol === "number" ? Math.max(0, Math.min(1, vol)) : (ctx.getVolume ? ctx.getVolume() : 0.8);
      const m = typeof muted === "boolean" ? muted : (ctx.isMuted ? ctx.isMuted() : false);
      const r = typeof rate === "number" ? rate : (ctx.getPlaybackRate ? ctx.getPlaybackRate() : 1);
      if (voice) {
        voice.volume = m ? 0 : v;
        voice.muted = m;
        voice.playbackRate = r;
      }
      video.volume = m ? 0 : v;
      video.muted = m;
      video.playbackRate = r;
    }

    applyMediaSettings();

    function syncAt(sec, forceSeek) {
      if (destroyed) return;
      lastSec = sec;
      const playing = ctx.isPlaying ? ctx.isPlaying() : false;

      if (sec < part1End) {
        if (activePart !== 1) {
          activePart = 1;
          part1.hidden = false;
          part2.hidden = true;
          try { video.pause(); } catch (_) {}
        }

        titleEl.classList.toggle("is-in", sec >= 0.25);
        subEl.classList.toggle("is-in", sec >= 0.75);
        checkEl.classList.toggle("is-in", sec >= 1.5);

        if (voice) {
          const voiceDur = Number.isFinite(voice.duration) && voice.duration > 0.2 ? voice.duration : 3.35;
          const voiceOffset = sec - audioStart;
          if (voiceOffset >= 0 && voiceOffset < voiceDur - 0.04) {
            if (forceSeek || Math.abs((voice.currentTime || 0) - voiceOffset) > 0.35) {
              try {
                if (voice.readyState >= 1) voice.currentTime = Math.max(0, voiceOffset);
              } catch (_) {}
            }
            if (playing && voice.paused) {
              voice.play().catch(function () {});
            } else if (!playing && !voice.paused) {
              try { voice.pause(); } catch (_) {}
            }
          } else {
            if (!voice.paused) {
              try { voice.pause(); } catch (_) {}
            }
            if (voiceOffset < 0 && voice.readyState >= 1 && voice.currentTime > 0.05) {
              try { voice.currentTime = 0; } catch (_) {}
            }
          }
        }
      } else {
        if (activePart !== 2) {
          activePart = 2;
          part1.hidden = true;
          part2.hidden = false;
          if (ctx.announce) ctx.announce("EBA logosu bitiş animasyonu oynatılıyor.");
          if (voice) {
            try { voice.pause(); } catch (_) {}
          }
        }

        const vDur = Number.isFinite(video.duration) && video.duration > 0.2 ? video.duration : 5.568;
        const vOffset = Math.max(0, Math.min(vDur - 0.02, sec - part1End));
        if (forceSeek || !playing || Math.abs((video.currentTime || 0) - vOffset) > 0.35) {
          try {
            if (video.readyState >= 1) video.currentTime = vOffset;
          } catch (_) {}
        }
        if (playing && sec < part1End + vDur - 0.04) {
          if (video.paused) {
            video.play().catch(function () {});
          }
        } else if (!video.paused) {
          try { video.pause(); } catch (_) {}
        }
      }
    }

    video.addEventListener("loadedmetadata", function () {
      if (!destroyed && activePart === 2) syncAt(lastSec, true);
    });
    if (voice) {
      voice.addEventListener("loadedmetadata", function () {
        if (!destroyed && activePart === 1) syncAt(lastSec, true);
      });
    }

    syncAt(0, true);

    return {
      onTimeUpdate: function (sec) {
        syncAt(sec, false);
      },
      onPlayStateChange: function () {
        syncAt(lastSec, true);
      },
      onVolumeChange: function (vol, muted, rate) {
        applyMediaSettings(vol, muted, rate);
      },
      destroy: function () {
        destroyed = true;
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_) {}
        if (voice) {
          try {
            voice.pause();
            voice.removeAttribute("src");
            voice.load();
          } catch (_) {}
        }
      }
    };
  }

  global.SceneRenderers = {
    intro: renderIntro,
    objectives: renderObjectives,
    "timeline-gallery": renderTimelineGallery,
    quiz: renderQuiz,
    reflection: renderReflection,
    masterpieces: renderMasterpieces,
    "methods-tools": renderTabsGallery,
    "tabs-gallery": renderTabsGallery,
    "park-composition-dnd": renderParkDnd,
    "studio-steps": renderStudioSteps,
    "studio-brief": renderStudioBrief,
    "self-eval": renderSelfEval,
    "completion-dashboard": renderCompletionDashboard,
    congrats: renderCongrats
  };
})(window);
