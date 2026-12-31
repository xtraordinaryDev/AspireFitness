/* Aspire Fitness — small, dependency-free behaviours */
(function () {
  "use strict";

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    const close = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); toggle.focus(); }
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
  }

  // Home hero: animated dot field on a canvas.
  // Dots breathe on a slow noise wave; a soft spotlight follows the pointer
  // (or wanders on its own on touch devices) and shifts nearby dots from
  // purple toward pink. Static single frame when reduced motion is on.
  const field = document.querySelector(".hero__field");
  if (field && field.getContext) {
    const ctx = field.getContext("2d", { alpha: true });
    const host = field.parentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BASE = [124, 63, 214];   // purple
    const HOT = [232, 68, 156];    // pink, under the spotlight
    let w = 0, h = 0, dpr = 1, gap = 22, cols = 0, rows = 0;
    const target = { x: -9999, y: -9999 };
    const spot = { x: -9999, y: -9999 };
    let hovering = false, seeded = false, raf = 0, last = performance.now(), t = 0, running = true;

    function size() {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(r.width));
      h = Math.max(1, Math.floor(r.height));
      field.width = Math.floor(w * dpr);
      field.height = Math.floor(h * dpr);
      field.style.width = w + "px";
      field.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 640 ? 26 : 22;
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
    }

    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) t += dt;
      if (!hovering) {
        // Autonomous wander when there is no pointer over the hero.
        const ax = w * (0.5 + 0.42 * Math.sin(0.27 * t) * Math.cos(0.11 * t));
        const ay = h * (0.5 + 0.38 * Math.sin(0.19 * t + 1.3));
        target.x = ax; target.y = ay;
        if (!seeded) { spot.x = ax; spot.y = ay; seeded = true; }
      }
      const ease = hovering ? 0.12 : 0.04;
      spot.x += (target.x - spot.x) * ease;
      spot.y += (target.y - spot.y) * ease;
      ctx.clearRect(0, 0, w, h);

      const radius = Math.min(w, h) * (hovering ? 0.26 : 0.34);
      const cx = 0.5 * w, cy = 0.5 * h, vign = 0.62 * Math.max(w, h);

      for (let j = 0; j < rows; j++) {
        const y = j * gap;
        for (let i = 0; i < cols; i++) {
          const x = i * gap;
          // Layered sine noise in [-1, 1].
          const n = (
            Math.sin(0.012 * x + 0.9 * t) * Math.cos(0.011 * y - 0.7 * t) +
            0.8 * Math.sin((x + y) * 0.0075 - 0.55 * t) +
            0.6 * Math.cos((x - 0.6 * y) * 0.009 + 0.4 * t) +
            0.9 * Math.sin(0.006 * x - 1.1 * t + 0.8 * Math.sin(0.01 * y + 0.3 * t))
          ) / 3.3;
          // Spotlight falloff (smoothstep).
          const dx = x - spot.x, dy = y - spot.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const k = d < radius ? 1 - d / radius : 0;
          const u = k * k * (3 - 2 * k) * (hovering ? 1 : 0.7);
          // Fainter toward the centre, where the copy sits.
          const ex = x - cx, ey = y - cy;
          const edge = 0.35 + 0.65 * Math.min(1, Math.sqrt(ex * ex + ey * ey) / vign);
          const b = 0.55 + 0.45 * n;
          const r = gap * (0.06 + 0.17 * b + 0.28 * u);
          const a = Math.min(1, (0.04 + 0.22 * b) * edge + 0.5 * u);
          if (a < 0.03) continue;
          const R = Math.round(BASE[0] + (HOT[0] - BASE[0]) * u);
          const G = Math.round(BASE[1] + (HOT[1] - BASE[1]) * u);
          const B = Math.round(BASE[2] + (HOT[2] - BASE[2]) * u);
          ctx.fillStyle = "rgba(" + R + "," + G + "," + B + "," + a.toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    }

    function onMove(e) {
      if (e.pointerType === "touch") return;
      const r = field.getBoundingClientRect();
      hovering = true;
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (reduce) draw(performance.now());
    }
    function onLeave() { hovering = false; if (reduce) draw(performance.now()); }
    function onVisibility() {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!reduce) { running = true; last = performance.now(); raf = requestAnimationFrame(draw); }
    }

    size();
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => { size(); if (reduce) draw(performance.now()); }).observe(host);
    } else {
      window.addEventListener("resize", () => { size(); if (reduce) draw(performance.now()); });
    }
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    if (reduce) draw(performance.now()); else raf = requestAnimationFrame(draw);
  }

  // Scroll parallax for decorative background layers ([data-parallax="speed"]).
  // Each layer is offset by a fraction of how far its section's centre is from
  // the viewport centre, so backgrounds drift slower than the content. Only
  // sections currently on screen are updated. Off when reduced motion is on.
  const layers = Array.from(document.querySelectorAll("[data-parallax]"));
  if (layers.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const items = layers.map((el) => ({ el, speed: parseFloat(el.getAttribute("data-parallax")) || 0.2, host: el.parentElement, visible: false }));
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const amp = coarse ? 0.6 : 1;
      for (const it of items) {
        if (!it.visible) continue;
        const r = it.host.getBoundingClientRect();
        const centre = r.top + r.height / 2;
        const y = (vh / 2 - centre) * it.speed * amp;
        it.el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      }
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) { const it = items.find((i) => i.host === e.target); if (it) it.visible = e.isIntersecting; }
        request();
      }, { rootMargin: "20% 0px" });
      items.forEach((it) => io.observe(it.host));
    } else {
      items.forEach((it) => { it.visible = true; });
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    request();
  }

  // Carousels: native scroll-snap with buttons and arrow keys
  document.querySelectorAll(".carousel").forEach((c) => {
    const track = c.querySelector(".carousel__track");
    const prev = c.querySelector("[data-prev]");
    const next = c.querySelector("[data-next]");
    if (!track) return;
    const step = () => {
      const first = track.firstElementChild;
      return first ? first.getBoundingClientRect().width + 20 : 320;
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: "smooth" });
    prev && prev.addEventListener("click", () => go(-1));
    next && next.addEventListener("click", () => go(1));
    track.setAttribute("tabindex", "0");
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
  });

  // Only one testimonial video plays at a time
  const videos = document.querySelectorAll("video");
  videos.forEach((v) => {
    v.addEventListener("play", () => videos.forEach((o) => { if (o !== v) o.pause(); }));
  });

  // Contact / interest form
  const form = document.getElementById("interest-form");
  if (form) {
    // Pre-select an interest from the URL hash, e.g. contact.html#corporate
    const pre = (location.hash || "").replace("#", "");
    if (pre) {
      const box = form.querySelector(`input[name="interest"][value="${CSS.escape(pre)}"]`);
      if (box) { box.checked = true; form.scrollIntoView({ block: "start" }); }
    }
    const status = form.querySelector(".form__status");
    const btn = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.querySelector('input[name="_honey"]').value) return; // bot
      status.className = "form__status";
      btn.disabled = true; btn.textContent = "Sending…";
      const data = new FormData(form);
      const interests = data.getAll("interest").join(", ");
      data.delete("interest");
      data.set("Interested in", interests || "Not specified");
      data.set("_subject", "New Aspire Fitness website inquiry");
      try {
        const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("Bad response");
        status.textContent = "Thank you. Your message is on its way to Michelle, and she will be in touch soon.";
        status.className = "form__status ok";
        form.reset();
      } catch (err) {
        status.innerHTML = "The form could not be sent from this page. Please email <a href=\"mailto:Michelle@aspirefitnessmn.com\">Michelle@aspirefitnessmn.com</a> or call 612-357-1071.";
        status.className = "form__status err";
      } finally {
        btn.disabled = false; btn.textContent = "Send message";
      }
    });
  }
})();
