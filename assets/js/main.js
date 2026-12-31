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
