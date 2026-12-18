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

  function createArtFrame(opts, ctx) {
    const hasCaption = Boolean(opts.showCaption && opts.caption);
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
    img.alt = opts.alt || opts.caption || "";
    img.draggable = false;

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

    if (opts.badge) {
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
      label.textContent = opts.credit;

      const infoBtn = document.createElement("button");
      infoBtn.type = "button";
      infoBtn.className = "info-marker-btn";
      infoBtn.textContent = "i";
      infoBtn.setAttribute("aria-label", "Görsel künye ve kaynak bilgisi");
      infoBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        markerWrap.classList.toggle("is-open");
      });

      markerWrap.appendChild(label);
      markerWrap.appendChild(infoBtn);
      mediaWrap.appendChild(markerWrap);
    }

    if (opts.zoomable !== false && ctx && ctx.openLightbox) {
      mediaWrap.addEventListener("click", function () {
        ctx.openLightbox(opts.src, opts.credit || opts.caption || "");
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
    btn.innerHTML = '<img src="' + imgSrc + '" alt="' + alt + '" draggable="false" />';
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

    wrap.appendChild(video);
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
      if (swapStageEl) {
        swapStageEl.classList.toggle("is-swapped", sec >= swapAtTime);
      }
    }

    function showStage(idx, sec) {
      activeIdx = idx;
      seqCardEls = [];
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
        sw.className = "swap-stage";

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
            contain: true
          }, ctx));
          g1.appendChild(card);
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
            contain: true
          }, ctx));
          gallery.appendChild(card);
        });
        stageSlot.appendChild(gallery);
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
      prompt.textContent = q.prompt;

      const optList = document.createElement("div");
      optList.className = "quiz-options";

      const optBtns = q.options.map(function (opt) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt-btn";
        btn.dataset.optId = opt.id;
        btn.innerHTML = '<span class="quiz-opt-letter">' + opt.id + '</span><span></span>';
        btn.querySelector("span:last-child").textContent = opt.text;
        btn.addEventListener("click", function () {
          if (solvedCurrent) return;
          selectedOpt = opt.id;
          optBtns.forEach(function (b) {
            b.classList.remove("is-wrong");
            b.classList.toggle("is-selected", b.dataset.optId === opt.id);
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
          ctx.playSfx("correct");
          const r = chosenBtn.getBoundingClientRect();
          ctx.spawnParticles(r.left + r.width / 2, r.top + r.height / 2, "#1e6b66", 12);

          btnSlot.innerHTML = "";
          if (qIdx < questions.length - 1) {
            btnSlot.appendChild(createImgButton("assets/ui/buton12_devam_et.png", "Sonraki Soru", function () {
              qIdx++;
              drawQuestion();
            }));
          } else {
            ctx.markSlideComplete(slide.id);
            ctx.playSfx("complete");
            btnSlot.appendChild(createImgButton("assets/ui/buton12_devam_et.png", "Devam Et", function () {
              ctx.advanceSlide();
            }));
          }
        } else {
          chosenBtn.classList.add("is-wrong");
          feedback.hidden = false;
          feedback.className = "quiz-feedback is-err";
          feedback.textContent = q.feedbackWrong;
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
    let dailyCardEls = [];
    let obsHeroWrap = null;
    let obsRowEl = null;
    let obsCardEls = [];

    const body = document.createElement("div");
    body.className = "scene-body";
    host.appendChild(body);

    function renderPhase0(sec) {
      body.innerHTML = "";
      dailyCardEls = [];
      obsHeroWrap = null;
      obsRowEl = null;
      obsCardEls = [];

      const grid = document.createElement("div");
      grid.className = "gallery-row cols-4 daily-reveal-grid";

      (d.dailyScenes || []).forEach(function (sc) {
        const card = document.createElement("div");
        card.className = "gallery-card daily-reveal-card";
        card.appendChild(createArtFrame({ src: sc.src, badge: sc.label, caption: sc.label, showCaption: true, credit: sc.credit }, ctx));
        grid.appendChild(card);
        dailyCardEls.push({ el: card, revealAt: sc.revealAt });
      });

      body.appendChild(grid);
      syncDailyCards(sec);
    }

    function syncDailyCards(sec) {
      dailyCardEls.forEach(function (item) {
        item.el.classList.toggle("is-revealed", sec >= item.revealAt);
      });
    }

    function renderPhase1(sec) {
      body.innerHTML = "";
      dailyCardEls = [];
      obsCardEls = [];

      const obs = d.observationArt;
      const stage = document.createElement("div");
      stage.className = "obs-stage";

      // Layer A: Charles Émile Jacque "Ufaklıklar!" — slides out sideways at observationExitAt
      obsHeroWrap = document.createElement("div");
      obsHeroWrap.className = "obs-hero-wrap";
      const heroCard = document.createElement("div");
      heroCard.className = "gallery-card obs-hero-card";
      heroCard.appendChild(createArtFrame({ src: obs.src, badge: obs.label, caption: obs.label, showCaption: true, credit: obs.credit, contain: true }, ctx));
      obsHeroWrap.appendChild(heroCard);

      // Layer B: First 4 photos from "eksik olan görseller" entering sequentially side-by-side (vertical oval cards)
      obsRowEl = document.createElement("div");
      obsRowEl.className = "gallery-row cols-4 obs-seq-row";
      (d.obsRowImages || []).forEach(function (im) {
        const card = document.createElement("div");
        card.className = "gallery-card obs-seq-card";
        card.appendChild(createArtFrame({ src: im.src, badge: im.label, caption: im.label, showCaption: true, credit: im.credit }, ctx));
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
        card.appendChild(createArtFrame({ src: item.src, badge: item.label, credit: item.credit, contain: true }, ctx));
        imgRow.appendChild(card);
      });

      const qRow = document.createElement("div");
      qRow.className = "review-questions-row";
      d.questions.forEach(function (item, qi) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "reflect-card review-q-card";
        card.style.setProperty("--delay", 100 + qi * 90 + "ms");
        card.innerHTML =
          '<div class="reflect-q"><span></span><span>+</span></div>' +
          '<div class="reflect-tip" hidden></div>';
        card.querySelector(".reflect-q span:first-child").textContent = item.q;
        card.querySelector(".reflect-tip").textContent = item.tip;
        card.addEventListener("click", function () {
          const open = card.classList.toggle("is-open");
          card.querySelector(".reflect-tip").hidden = !open;
          card.querySelector(".reflect-q span:last-child").textContent = open ? "−" : "+";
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

    function selectArt(idx) {
      activeArtIdx = idx;
      const art = d.artworks[idx];
      mainSlot.innerHTML = "";
      const f = createArtFrame({
        src: art.src,
        caption: art.artist + " — " + art.title,
        showCaption: true,
        credit: art.credit,
        contain: true,
        extraClass: "master-art-animate"
      }, ctx);
      f.style.width = "100%";
      f.style.height = "100%";
      mainSlot.appendChild(f);
    }

    body.appendChild(mainSlot);
    host.appendChild(body);

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < d.artworks.length; i++) {
        if (sec >= d.artworks[i].startTime) t = i;
      }
      if (t !== activeArtIdx) selectArt(t);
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

    const desc = document.createElement("p");
    desc.className = "chapter-desc";

    const gallery = document.createElement("div");

    const tabBtns = tabs.map(function (t, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isLeftSidebar ? "tabs-side-btn" : "chapter-pill";
      if (isLeftSidebar) {
        btn.innerHTML = '<span class="tabs-side-label"></span><span class="tabs-side-arrow" aria-hidden="true">›</span>';
        btn.querySelector(".tabs-side-label").textContent = t.title;
      } else {
        btn.textContent = t.title;
      }
      btn.addEventListener("click", function () {
        selectTab(idx);
        if (ctx.seekTo && typeof t.startTime === "number") ctx.seekTo(t.startTime + 0.05);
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

    function selectTab(idx) {
      activeIdx = idx;
      const t = tabs[idx];
      tabBtns.forEach(function (b, i) { b.classList.toggle("is-active", i === idx); });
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
          contain: true
        }, ctx));
        gallery.appendChild(card);
      });
    }

    selectTab(0);

    return {
      onTimeUpdate: function (sec) {
        let target = 0;
        for (let i = 0; i < tabs.length; i++) {
          if (sec >= tabs[i].startTime) target = i;
        }
        if (target !== activeIdx) selectTab(target);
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
    stageBox.innerHTML =
      '<img class="park-bg-img" src="' + d.emptyBg + '" alt="Boş park meydanı" />' +
      '<img class="park-complete-img" src="' + d.completeBg + '" alt="Tamamlanmış çok figürlü park kompozisyonu" />';

    // (i) credit marker on canvas
    const markerWrap = document.createElement("div");
    markerWrap.className = "info-marker-wrap";
    markerWrap.style.zIndex = "18";
    markerWrap.innerHTML =
      '<div class="info-marker-label">' + d.credit + '</div>' +
      '<button type="button" class="info-marker-btn" aria-label="Görsel bilgisi">i</button>';
    markerWrap.querySelector("button").addEventListener("click", function (e) {
      e.stopPropagation();
      markerWrap.classList.toggle("is-open");
    });
    stageBox.appendChild(markerWrap);

    const zoneEls = {};
    d.pieces.forEach(function (piece) {
      const z = document.createElement("div");
      z.className = "park-drop-zone";
      z.dataset.pieceId = piece.id;
      z.style.left = piece.target.left + "%";
      z.style.top = piece.target.top + "%";
      z.style.width = piece.target.width + "%";
      z.style.height = piece.target.height + "%";
      z.style.zIndex = String(piece.target.zIndex);
      z.innerHTML = '<span class="park-zone-tag">' + piece.label + '</span>';

      z.addEventListener("click", function () {
        if (!selectedPieceId || placed[piece.id]) return;
        const r = z.getBoundingClientRect();
        attemptPlace(selectedPieceId, piece.id, r.left + r.width / 2, r.top + r.height / 2);
      });

      stageBox.appendChild(z);
      zoneEls[piece.id] = z;
    });

    const statusBar = document.createElement("div");
    statusBar.className = "park-status-bar";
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

    function attemptPlace(draggedId, targetZoneId, dropX, dropY) {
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
        z.innerHTML = '<img class="park-placed-sprite" src="' + piece.src + '" alt="' + piece.label + '" />';
        ctx.spawnParticles(dropX, dropY, "#1e6b66", 14);

        const doneAll = placedCount() >= d.pieces.length;
        if (doneAll) {
          stageBox.classList.add("is-completed");
          ctx.playSfx("complete");
          ctx.spawnParticles(dropX, dropY, "#16a34a", 24);
          setStatus("Tebrikler! Tüm mekân elemanları ve figürler dengeli bir bütün oluşturdu.", "is-ok");
          ctx.markSlideComplete(slide.id);
        } else {
          ctx.playSfx("correct");
          setStatus("Harika! " + piece.label + " (" + piece.category + ") doğru plana yerleşti.", "is-ok");
        }
        renderPalette(false);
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

    function attachDrag(card, piece) {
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
          ghost.innerHTML = '<img src="' + piece.src + '" alt="" />';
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
          if (!wasDrag) {
            selectedPieceId = selectedPieceId === piece.id ? null : piece.id;
            gridSlot.querySelectorAll(".park-piece-card").forEach(function (c) {
              c.classList.toggle("is-selected", c.dataset.pieceId === selectedPieceId);
            });
            if (selectedPieceId) {
              setStatus(piece.label + " seçildi — yerleştirmek istediğiniz hedef alana tıklayın.", "");
            }
            return;
          }
          if (dropTarget) attemptPlace(piece.id, dropTarget, ev.clientX, ev.clientY);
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
          '<img class="done-check" src="assets/ui/12_secenek_DOGRU_100.png" alt="Tamamlandı" />' +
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
        if (animate) card.style.setProperty("--delay", 120 + i * 65 + "ms");
        else { card.style.animation = "none"; card.style.opacity = "1"; }
        card.innerHTML =
          '<img class="park-piece-thumb" src="' + p.src + '" alt="' + p.label + '" />' +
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
      d.pieces.forEach(function (p) {
        const z = zoneEls[p.id];
        z.classList.remove("is-placed");
        z.innerHTML = '<span class="park-zone-tag">' + p.label + '</span>';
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

    function drawStepContent(st, picked) {
      visualPanel.innerHTML = "";

      if (st.mode === "choice-grid") {
        const g = document.createElement("div");
        g.className = "studio-choice-grid" + (picked ? " has-pick" : "");
        st.choices.forEach(function (ch) {
          const card = document.createElement("div");
          card.className = "studio-choice-card" + (picked && ch.selected ? " is-picked" : "");
          card.innerHTML =
            '<img class="bg" src="' + ch.src + '" alt="' + ch.label + '" />' +
            '<span class="studio-choice-label">' + ch.label + '</span>' +
            (picked && ch.selected ? '<img class="studio-picked-tick" src="assets/ui/12_secenek_DOGRU_100.png" alt="Seçildi" />' : "");
          g.appendChild(card);
        });
        visualPanel.appendChild(g);
      } else {
        const baseSrc = (st.mode === "method-choice" && picked && st.pickedImage) ? st.pickedImage : st.image;
        const src = (showAlt && st.altImage) ? st.altImage : baseSrc;
        const frame = createArtFrame({
          src: src,
          caption: st.title,
          credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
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

      if (st.altImage) {
        const tbtn = document.createElement("button");
        tbtn.type = "button";
        tbtn.className = "studio-toggle-btn studio-toggle-solo" + (showAlt ? " is-on" : "");
        tbtn.textContent = showAlt ? "Analiz Görünümüne Dön" : (st.altLabel || "Alternatif Görünüm");
        tbtn.addEventListener("click", function () {
          showAlt = !showAlt;
          drawStepContent(st, isPickedState);
        });
        visualPanel.appendChild(tbtn);
      }
    }

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < steps.length; i++) {
        if (sec >= steps[i].startTime) t = i;
      }
      const st = steps[t];
      const shouldPick = typeof st.pickAt === "number" ? sec >= st.pickAt : false;

      if (t !== activeIdx || shouldPick !== isPickedState) {
        if (t !== activeIdx) showAlt = false;
        activeIdx = t;
        isPickedState = shouldPick;
        drawStepContent(st, isPickedState);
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
          '<img class="compare-img-base" src="' + st.rightImage + '" alt="' + st.rightLabel + '" />' +
          '<div class="compare-clip"><img class="compare-img-top" src="' + st.leftImage + '" alt="' + st.leftLabel + '" /></div>' +
          '<span class="compare-tag left">' + st.leftLabel + '</span>' +
          '<span class="compare-tag right">' + st.rightLabel + '</span>' +
          '<div class="compare-handle"><span class="compare-knob">↔</span></div>';
        const clip = box.querySelector(".compare-clip");
        const handle = box.querySelector(".compare-handle");

        function setPct(p) {
          const clamped = Math.max(5, Math.min(95, p));
          clip.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
          handle.style.left = clamped + "%";
        }
        function updateFromX(clientX) {
          const r = box.getBoundingClientRect();
          setPct(((clientX - r.left) / r.width) * 100);
        }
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
        g.className = "gallery-row cols-2";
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

      const rowBtns = d.columns.map(function (colName, cIdx) {
        const rb = document.createElement("button");
        rb.type = "button";
        rb.className = "eval-radio-btn";
        rb.setAttribute("aria-label", stmt + " — " + colName);
        rb.innerHTML = '<img src="assets/ui/12_secenek_DOGRU_100.png" alt="Seçili" />';
        rb.addEventListener("click", function () {
          answers[rIdx] = cIdx;
          rowBtns.forEach(function (b, bi) { b.classList.toggle("is-checked", bi === cIdx); });
          ctx.playSfx("correct");
          if (Object.keys(answers).length >= d.statements.length) {
            ctx.markSlideComplete(slide.id);
            continueBtn.disabled = false;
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
      pill.innerHTML =
        '<span class="dash-pill-label"></span>' +
        '<span class="dash-status-dot ' + (done ? "is-done" : "is-todo") + '">' + (done ? "✓" : "✕") + '</span>';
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
     15. TEBRİKLER (Sahne 15)
     ======================================================================== */
  function renderCongrats(slide, host, ctx) {
    const d = slide.data;
    const wrap = document.createElement("div");
    wrap.className = "congrats-scene";

    const card = document.createElement("div");
    card.className = "congrats-card";
    card.innerHTML =
      '<img class="congrats-check" src="assets/ui/12_secenek_DOGRU_100.png" alt="Tamamlandı" />' +
      '<h1 class="congrats-title">' + d.headline + '</h1>' +
      '<p class="congrats-sub">' + d.subline + '</p>' +
      (d.detail ? '<p class="congrats-detail">' + d.detail + '</p>' : '');

    const restartBtn = createImgButton("assets/ui/buton12_yeniden_dene.png", "Yeniden Başlat", function () {
      ctx.restartCourse();
    });
    card.appendChild(restartBtn);
    wrap.appendChild(card);
    host.appendChild(wrap);

    ctx.playSfx("complete");
    setTimeout(function () {
      const r = card.getBoundingClientRect();
      ctx.spawnParticles(r.left + r.width * 0.25, r.top + r.height * 0.25, "#1e6b66", 16);
      ctx.spawnParticles(r.left + r.width * 0.75, r.top + r.height * 0.25, "#c8102e", 16);
    }, 180);

    return {};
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
