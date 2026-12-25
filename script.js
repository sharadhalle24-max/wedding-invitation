(function () {
  "use strict";

  const data = window.WEDDING_CARD;
  if (!data) return;

  const STORAGE_KEY = "royal_indian_rsvp_v2";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  function setText(id, val) {
    const el = $(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function announce(msg) {
    const el = $("live-msg");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(() => { el.textContent = msg; });
  }

  /* --------------------------------------------------------------------------
     1. Populate Everything from config.js
     -------------------------------------------------------------------------- */
  function hydrate() {
    document.title = `${data.groom.firstName} ${data.connector} ${data.bride.firstName} — Wedding Invitation`;
    const pair = `${data.groom.firstName} & ${data.bride.firstName}`;

    // Gate
    setText("gate-invocation", data.invocation || "");
    $("gate-invocation").hidden = !data.invocation;
    setText("gate-monogram", data.monogram);
    setText("gate-couple", pair);
    setText("gate-card-names", pair);
    setText("gate-card-date", data.event.displayDate);
    setText("gate-cta-text", "Tap to Open");

    // Hero
    setText("hero-invocation", data.invocation || "");
    $("hero-invocation").hidden = !data.invocation;
    setText("hero-blessing", data.invitation.blessingLine);
    setText("hero-bride", data.bride.firstName);
    setText("hero-bride-parents", data.bride.parents);
    setText("hero-connector", data.connector);
    setText("hero-groom", data.groom.firstName);
    setText("hero-groom-parents", data.groom.parents);
    setText("hero-date", data.event.displayDate);
    setText("hero-place", `${data.event.displayDay} · ${data.event.displayTime} · ${data.event.city}`);

    // Silk scene
    setText("silk-quote", data.blessings.quote);

    // Ceremonies thread
    setText("events-heading", data.eventsTitle);
    setText("events-sub", data.eventsSubtitle);
    const stream = $("ritual-stream");
    if (stream) {
      stream.innerHTML = data.events
        .map(
          (ev) => `
          <li class="ritual-item">
            <span class="ritual-dot" aria-hidden="true"></span>
            <div class="ritual-content">
              <p class="ritual-day">${esc(ev.day)} · ${esc(ev.time)}</p>
              <h3 class="ritual-name">${esc(ev.name)}</h3>
              <p class="ritual-detail">${esc(ev.venue)}</p>
              ${ev.attire ? `<p class="ritual-attire">${esc(ev.attire)}</p>` : ""}
            </div>
          </li>`
        )
        .join("");
    }

    const p1 = $("portal-img-1");
    const p2 = $("portal-img-2");
    if (p1) { p1.src = data.groom.image || data.venue.image; p1.alt = data.groom.fullName || ""; }
    if (p2) { p2.src = data.bride.image || data.blessings.image; p2.alt = data.bride.fullName || ""; }
    setText("portal-name-left", data.groom.fullName || data.groom.firstName);
    setText("portal-name-right", data.bride.fullName || data.bride.firstName);

    // Finale — Structured Venue, आपले विनीत, Couples Grid, Kids Cards & प्रेषक
    setText("venue-kicker", data.venue.title || "विवाह स्थळ");
    setText("venue-heading", data.venue.name);
    const addrEl = $("venue-address");
    if (addrEl) addrEl.innerHTML = data.venue.addressLines.map(esc).join("<br>");
    setText("venue-note", data.venue.note);
    $("maps-link").href = data.venue.mapsUrl;

    setText("blessings-kicker", data.blessings.title || "आपले विनीत");
    setText("vineet-lead", data.blessings.leadHost || "");
    setText("vineet-note", data.blessings.leadNote || "");

    const couplesGrid = $("couples-grid");
    if (couplesGrid && Array.isArray(data.blessings.couples)) {
      couplesGrid.innerHTML = data.blessings.couples
        .map((c) => `<div class="couple-cell">${esc(c)}</div>`)
        .join("");
    }
    setText("special-member", data.blessings.specialMember || "");

    const kidsGrid = $("kids-grid");
    if (kidsGrid && Array.isArray(data.blessings.kidsInvites)) {
      kidsGrid.innerHTML = data.blessings.kidsInvites
        .map(
          (k) => `
          <div class="kid-card">
            <p class="kid-card-title">${esc(k.title)}</p>
            <p class="kid-card-names">${esc(k.names)}</p>
          </div>`
        )
        .join("");
    }

    const sendersEl = $("senders-names");
    if (sendersEl && Array.isArray(data.blessings.senders)) {
      sendersEl.innerHTML = data.blessings.senders
        .map((s) => `<span class="sender-chip">${esc(s)}</span>`)
        .join('<span class="sender-dot" aria-hidden="true">·</span>');
    }
    setText("senders-address", data.blessings.sendersAddress || "");
    setText("closing-family-line", data.blessings.closingFamily || "");

    const contactsEl = $("family-contacts");
    if (contactsEl) {
      contactsEl.innerHTML = data.blessings.contacts
        .map((c) => {
          const tel = c.phone.replace(/[^\d+]/g, "");
          return `<a class="phone-pill" href="tel:${esc(tel)}"><i class="ph ph-phone-call" aria-hidden="true"></i><span>${esc(c.name)}</span></a>`;
        })
        .join("");
    }
    setText("finale-hashtag", data.hashtag);

    // RSVP function checkboxes
    const checks = $("r-functions");
    if (checks) {
      checks.innerHTML = data.events
        .map(
          (ev) => `
          <label class="r-check">
            <input type="checkbox" name="functions" value="${esc(ev.name)}" checked>
            <span>${esc(ev.name)}</span>
          </label>`
        )
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
     2. Background Wedding Audio (MP3 — starts on Tap to Open)
     -------------------------------------------------------------------------- */
  let audioMuted = false;

  function playRoyalChime() {
    if (audioMuted) return;
    const audio = $("bg-audio");
    if (!audio) return;
    try {
      audio.volume = 0.72;
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {
      // Ignore blocked audio gracefully
    }
  }

  function pauseMusic(reset) {
    const audio = $("bg-audio");
    if (!audio) return;
    try {
      audio.pause();
      if (reset) audio.currentTime = 0;
    } catch {
      // Ignore
    }
  }

  function initAudioToggle() {
    const btn = $("audio-toggle");
    const icon = btn.querySelector("i");
    btn.addEventListener("click", () => {
      audioMuted = !audioMuted;
      btn.setAttribute("aria-pressed", String(audioMuted));
      icon.className = audioMuted ? "ph ph-speaker-slash" : "ph ph-speaker-high";
      if (audioMuted) pauseMusic(false);
      else playRoyalChime();
    });

    // Pause politely when tab/phone is backgrounded, resume on return if open
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseMusic(false);
      else if (document.body.classList.contains("revealed") && !audioMuted) playRoyalChime();
    });
  }

  /* --------------------------------------------------------------------------
     3. 60fps Canvas FX: Drifting Rose Petals, Gold Foil Dust & Door Burst Sparks
     -------------------------------------------------------------------------- */
  const fx = (function initCanvasFX() {
    const canvas = $("fx-canvas");
    if (!canvas || reducedMotion) return { burst: () => { } };

    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let particles = [];
    let sparks = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createPetal(initial) {
      const isPetal = Math.random() < 0.42;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20,
        r: isPetal ? 4 + Math.random() * 6 : 1.2 + Math.random() * 2.2,
        vx: -0.35 + Math.random() * 0.7,
        vy: isPetal ? 0.55 + Math.random() * 0.95 : 0.25 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: -0.025 + Math.random() * 0.05,
        sway: Math.random() * Math.PI * 2,
        isPetal,
        alpha: isPetal ? 0.45 + Math.random() * 0.38 : 0.35 + Math.random() * 0.5,
        color: isPetal
          ? (Math.random() < 0.65 ? "#8e2436" : "#d89ca6")
          : "#f5dea9"
      };
    }

    resize();
    window.addEventListener("resize", resize);
    const count = Math.min(54, Math.max(26, Math.floor(window.innerWidth / 28)));
    particles = Array.from({ length: count }, () => createPetal(true));

    function burst(cx, cy) {
      for (let i = 0; i < 65; i++) {
        const angle = (Math.PI * 2 * i) / 65 + Math.random() * 0.25;
        const speed = 2.2 + Math.random() * 7.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.5 + Math.random() * 3.8,
          isPetal: i % 4 === 0,
          rot: Math.random() * Math.PI
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Ambient petals & gold motes
      particles.forEach((p, idx) => {
        p.sway += 0.015;
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > h + 24 || p.x < -30 || p.x > w + 30) {
          particles[idx] = createPetal(false);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.isPetal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.15, p.r * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Door-open burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.04;
        s.life -= s.decay;
        s.rot += 0.05;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.isPetal ? "#b02b41" : "#f9e3ad";
        if (s.isPetal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, s.size * 1.9, s.size, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
    return { burst };
  })();

  /* --------------------------------------------------------------------------
     4. Palace Doors Open / Replay Choreography
     -------------------------------------------------------------------------- */
  function initPalaceDoors() {
    const gate = $("gate-overlay");
    const trigger = $("gate-trigger");
    const controls = $("floating-controls");
    const replay = $("replay-doors-btn");
    let opened = false;

    function openDoors() {
      if (opened) return;
      opened = true;

      playRoyalChime();

      gate.classList.add("is-opening");
      window.scrollTo({ top: 0, behavior: "instant" });
      announce("Palace doors opening to reveal the wedding invitation.");

      const revealDelay = reducedMotion ? 0 : 1950;
      const unlockDelay = reducedMotion ? 0 : 2450;

      setTimeout(() => {
        fx.burst(window.innerWidth / 2, window.innerHeight / 2);
        gate.classList.add("is-opened");
        document.body.classList.add("revealed");
        controls.hidden = false;
      }, revealDelay);

      setTimeout(() => {
        document.body.classList.remove("doors-closed");
      }, unlockDelay);
    }

    function closeDoors() {
      opened = false;
      pauseMusic(true);
      document.body.classList.add("doors-closed");
      document.body.classList.remove("revealed");
      controls.hidden = true;
      gate.classList.remove("is-opened", "is-opening");
      window.scrollTo({ top: 0, behavior: "instant" });
      trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener("click", openDoors);
    replay.addEventListener("click", closeDoors);
  }

  /* --------------------------------------------------------------------------
     5. Scroll-Linked Golden Thread, Parallax Depth & Reveals
     -------------------------------------------------------------------------- */
  function initScrollChoreography() {
    const reveals = document.querySelectorAll(".reveal-rise, .reveal-mask");
    const rituals = document.querySelectorAll(".ritual-item");
    const threadSvg = $("golden-thread-svg");
    const threadLine = $("thread-progress");
    const parallaxBgs = document.querySelectorAll(".parallax-layer");
    const parallaxItems = document.querySelectorAll(".parallax-item");

    if (threadLine) {
      threadLine.style.strokeDasharray = "1000";
      threadLine.style.strokeDashoffset = reducedMotion ? "0" : "1000";
    }

    if (reducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in-view"));
      rituals.forEach((el) => el.classList.add("is-lit"));
      document.querySelectorAll(".cinematic-pair").forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const pairEl = document.querySelector(".cinematic-pair");
    if (pairEl) {
      const pairObs = new IntersectionObserver(
        (entries, o) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("is-revealed");
            o.unobserve(e.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -20px 0px" }
      );
      pairObs.observe(pairEl);

      // Subtle museum-glass 3D tilt + specular light tracking on pointer devices
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        pairEl.querySelectorAll(".arch-portal-media").forEach((card) => {
          card.addEventListener("pointermove", (ev) => {
            const rect = card.getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width;
            const py = (ev.clientY - rect.top) / rect.height;
            card.classList.add("is-tilting");
            card.style.setProperty("--tilt-y", `${((px - 0.5) * 9).toFixed(2)}deg`);
            card.style.setProperty("--tilt-x", `${((0.5 - py) * 7).toFixed(2)}deg`);
            card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
          });
          card.addEventListener("pointerleave", () => {
            card.classList.remove("is-tilting");
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
          });
        });
      }
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in-view");
          o.unobserve(e.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));

    const ritualObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-lit");
        });
      },
      { threshold: 0.28, rootMargin: "0px 0px -60px 0px" }
    );
    rituals.forEach((el) => ritualObs.observe(el));

    let ticking = false;
    function onScroll() {
      const vh = window.innerHeight;

      // Draw SVG golden thread proportionally as section scrolls through viewport
      if (threadSvg && threadLine) {
        const rect = threadSvg.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / rect.height));
        threadLine.style.strokeDashoffset = String((1 - progress) * 1000);
      }

      // Subtle background parallax
      parallaxBgs.forEach((layer) => {
        const speed = Number(layer.getAttribute("data-speed")) || 0.15;
        const rect = layer.parentElement.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const offset = (rect.top - vh / 2) * speed * -0.5;
        layer.style.setProperty("--px-y", `${offset.toFixed(1)}px`);
      });

      // Subtle floating arch portal parallax
      parallaxItems.forEach((item) => {
        const speed = Number(item.getAttribute("data-speed")) || 0.05;
        const rect = item.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const shift = (rect.top - vh / 2) * speed * -0.8;
        item.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScroll();
  }

  /* --------------------------------------------------------------------------
     6. Live Muhurat Countdown, Save Date (.ics) & Copy Address
     -------------------------------------------------------------------------- */
  function initCountdownAndActions() {
    const target = new Date(data.event.dateISO).getTime();
    if (!Number.isNaN(target)) {
      const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");
      function tick() {
        const diff = Math.max(0, target - Date.now());
        setText("cd-days", String(Math.floor(diff / 86400000)));
        setText("cd-hours", pad((diff % 86400000) / 3600000));
        setText("cd-minutes", pad((diff % 3600000) / 60000));
        setText("cd-seconds", pad((diff % 60000) / 1000));
      }
      tick();
      setInterval(tick, 1000);
    }

    $("save-date-btn").addEventListener("click", () => {
      const start = new Date(data.event.dateISO);
      if (Number.isNaN(start.getTime())) return;
      const end = new Date(start.getTime() + (Number(data.event.calendarDurationHours) || 4) * 3600000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

      const title = `${data.groom.prefix || "चि."} ${data.groom.firstName} व ${data.bride.prefix || "चि.सौ.कां."} ${data.bride.firstName} — शुभविवाह`;
      const location = `${data.venue.name}, ${data.venue.addressLines[0]}`;
      const details = [
        data.invitation.blessingLine,
        data.invitation.inviteLine,
        `Google Maps: ${data.venue.mapsUrl}`
      ].filter(Boolean).join("\n");

      const calUrl = new URL("https://calendar.google.com/calendar/render");
      calUrl.searchParams.set("action", "TEMPLATE");
      calUrl.searchParams.set("text", title);
      calUrl.searchParams.set("dates", `${fmt(start)}/${fmt(end)}`);
      calUrl.searchParams.set("location", location);
      calUrl.searchParams.set("details", details);
      calUrl.searchParams.set("ctz", "Asia/Kolkata");

      window.open(calUrl.toString(), "_blank", "noopener,noreferrer");
      announce("Opening Google Calendar.");
    });

    const copyBtn = $("copy-address-btn");
    const copyLabel = $("copy-address-label");
    let t = null;
    copyBtn.addEventListener("click", async () => {
      const addr = `${data.venue.name}, ${data.venue.addressLines.join(", ")}`;
      try {
        await navigator.clipboard.writeText(addr);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = addr;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyLabel.textContent = "Copied";
      announce("Venue address copied.");
      clearTimeout(t);
      t = setTimeout(() => { copyLabel.textContent = "Copy Address"; }, 2200);
    });
  }

  /* --------------------------------------------------------------------------
     7. Slide-Up RSVP Drawer
     -------------------------------------------------------------------------- */
  function initRSVP() {
    const overlay = $("rsvp-overlay");
    const form = $("rsvp-form");
    const done = $("rsvp-done");
    const nameEl = $("r-name");
    const contactEl = $("r-contact");
    const guestsEl = $("r-guests");
    const mealEl = $("r-meal");
    const wishEl = $("r-wish");
    const fnWrap = $("r-functions-wrap");
    const mealWrap = $("r-meal-wrap");
    const waLink = $("wa-link");
    let opener = null;

    function open(btn) {
      opener = btn || document.activeElement;
      overlay.hidden = false;
      document.body.classList.add("modal-open");
      (form.hidden ? $("r-edit-btn") : nameEl).focus();
    }

    function close() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
      if (opener && typeof opener.focus === "function") opener.focus();
    }

    $("open-rsvp-btn").addEventListener("click", (e) => open(e.currentTarget));
    $("rsvp-close-btn").addEventListener("click", close);
    overlay.querySelectorAll("[data-close-rsvp]").forEach((el) => el.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.hidden) close();
    });

    function sync() {
      const yes = form.querySelector('input[name="attending"]:checked').value === "yes";
      fnWrap.hidden = !yes;
      mealWrap.hidden = !yes;
    }
    form.querySelectorAll('input[name="attending"]').forEach((r) => r.addEventListener("change", sync));

    function showConfirmation(p) {
      const yes = p.attending === "yes";
      setText("done-heading", yes ? `We await you, ${p.name}` : "Warm Regards");
      setText(
        "done-sub",
        yes
          ? `Your RSVP for ${p.guests} ${p.guests === 1 ? "guest" : "guests"} has been recorded.`
          : "Thank you for sending your blessings."
      );
      if (data.blessings.whatsappNumber) {
        const msg = [
          `RSVP — ${data.groom.firstName} & ${data.bride.firstName}`,
          `Name: ${p.name}`,
          `Attending: ${yes ? "Yes" : "Sending blessings"}`,
          yes ? `Guests: ${p.guests}` : "",
          yes && p.functions.length ? `Functions: ${p.functions.join(", ")}` : "",
          yes ? `Meal: ${p.meal}` : "",
          p.wish ? `Wishes: ${p.wish}` : ""
        ].filter(Boolean).join("\n");
        waLink.href = `https://wa.me/${data.blessings.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        waLink.hidden = false;
      } else {
        waLink.hidden = true;
      }
      form.hidden = true;
      done.hidden = false;
    }

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && saved.name) {
        nameEl.value = saved.name;
        contactEl.value = saved.contact || "";
        guestsEl.value = String(saved.guests || 2);
        mealEl.value = saved.meal || "Pure Vegetarian";
        wishEl.value = saved.wish || "";
        const r = form.querySelector(`input[name="attending"][value="${saved.attending || "yes"}"]`);
        if (r) r.checked = true;
        sync();
        showConfirmation(saved);
      }
    } catch {
      // Ignore storage failures
    }

    $("r-edit-btn").addEventListener("click", () => {
      done.hidden = true;
      form.hidden = false;
      nameEl.focus();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      $("err-name").hidden = true;
      $("err-contact").hidden = true;

      const name = nameEl.value.trim();
      const contact = contactEl.value.trim();
      if (!name) {
        $("err-name").textContent = "Please enter your name.";
        $("err-name").hidden = false;
        nameEl.focus();
        return;
      }
      if (!contact) {
        $("err-contact").textContent = "Please enter a phone or email.";
        $("err-contact").hidden = false;
        contactEl.focus();
        return;
      }

      const attending = form.querySelector('input[name="attending"]:checked').value;
      const functions = Array.from(form.querySelectorAll('input[name="functions"]:checked')).map((el) => el.value);
      const payload = {
        name,
        contact,
        attending,
        guests: Number(guestsEl.value) || 1,
        functions: attending === "yes" ? functions : [],
        meal: attending === "yes" ? mealEl.value : "",
        wish: wishEl.value.trim()
      };

      const btn = $("r-submit");
      btn.disabled = true;
      try {
        if (data.blessings.rsvpEndpoint) {
          await fetch(data.blessings.rsvpEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
        }
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch { /* ignore */ }
        showConfirmation(payload);
        fx.burst(window.innerWidth / 2, window.innerHeight * 0.65);
        announce("RSVP saved.");
      } finally {
        btn.disabled = false;
      }
    });
  }

  hydrate();
  initAudioToggle();
  initPalaceDoors();
  initScrollChoreography();
  initCountdownAndActions();
  initRSVP();
})();
