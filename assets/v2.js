/* Syed Asad Raza — Portfolio v2 interactions */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- Nav ---------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("on", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.querySelector(".burger");
  const links = document.querySelector(".nav-links");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = links.dataset.open === "1";
      links.dataset.open = open ? "0" : "1";
      links.style.cssText = open ? "" :
        "display:flex;position:absolute;top:62px;right:18px;left:18px;flex-direction:column;align-items:stretch;gap:3px;background:var(--elev);border:1px solid var(--line);border-radius:12px;padding:10px;box-shadow:0 24px 56px -22px rgba(0,0,0,.85)";
    });
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      if (window.innerWidth <= 980) { links.dataset.open = "0"; links.style.cssText = ""; }
    }));
  }

  /* ---------- Reveal (robust) ---------- */
  const revealEls = [...document.querySelectorAll(".reveal")];
  revealEls.forEach((el, i) => { el.style.transitionDelay = (Math.min(i % 4, 3) * 80) + "ms"; });
  const showEl = (el) => el.classList.add("in");
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.top < (innerHeight || 800) * 0.95 && r.bottom > 0; };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { showEl(e.target); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }
  const revealVisible = () => revealEls.forEach((el) => { if (!el.classList.contains("in") && inView(el)) showEl(el); });
  requestAnimationFrame(() => requestAnimationFrame(revealVisible));
  addEventListener("scroll", revealVisible, { passive: true });
  addEventListener("load", revealVisible);
  setTimeout(() => revealEls.forEach(showEl), 1600);

  /* ---------- Count up ---------- */
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count); const dur = 1400; const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1); const e = 1 - Math.pow(1 - p, 3);
      let v = target * e; v = target >= 100 ? Math.floor(v) : Math.round(v * 10) / 10;
      el.firstChild.nodeValue = v.toLocaleString();
      if (p < 1) requestAnimationFrame(step); else el.firstChild.nodeValue = target.toLocaleString();
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }), { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
  } else document.querySelectorAll("[data-count]").forEach(countUp);

  /* ---------- Role typer ---------- */
  const typer = document.getElementById("typer");
  if (typer) {
    const roles = ["DevOps & Cloud Engineer", "AI Engineer", "CNCF Ambassador", "GDG Cloud Lahore Organizer", "Open-Source Contributor", "Microsoft Certified Trainer"];
    let ri = 0, ci = 0, deleting = false;
    const loop = () => {
      const word = roles[ri];
      typer.textContent = word.slice(0, ci);
      if (!deleting && ci < word.length) { ci++; setTimeout(loop, 55 + Math.random() * 45); }
      else if (!deleting && ci === word.length) { deleting = true; setTimeout(loop, 1500); }
      else if (deleting && ci > 0) { ci--; setTimeout(loop, 28); }
      else { deleting = false; ri = (ri + 1) % roles.length; setTimeout(loop, 350); }
    };
    setTimeout(loop, 700);
  }

  /* ---------- Console typewriter ---------- */
  const con = document.getElementById("con-body");
  if (con) {
    const caret = '<span class="caret"></span>';
    const cmd = (txt, last) => ({ type: "cmd", txt, last });
    const seq = [
      cmd("whoami"),
      { html: '<div class="con-out"><span class="v">Syed Asad Raza</span> — <span class="t">DevOps &amp; Cloud Engineer</span> · AI</div>' },
      { html: '<div class="con-out"><span class="s">Lahore, PK</span> · remote-friendly · <span class="t">3+ yrs</span> production cloud</div>' },
      { blank: true },
      cmd("asad certs --featured"),
      { html: '<div class="con-certs">' +
          '<div class="con-cert"><b>Azure Certified</b><span>×4</span></div>' +
          '<div class="con-cert"><b>Google Cloud</b><span>GCP</span></div>' +
          '<div class="con-cert"><b>AWS Certified</b><span>AWS</span></div>' +
          '<div class="con-cert"><b>MS Certified Trainer</b><span>MCT</span></div>' +
        '</div>' },
      { blank: true },
      cmd("asad status"),
      { html: '<div class="con-out"><span class="t">●</span> open to DevOps / platform roles &amp; consulting</div>' },
      { blank: true },
      cmd("asad stack", true),
      { html: '<div class="con-chips"><span>Kubernetes</span><span>Terraform</span><span>Docker</span><span>AWS</span><span>Azure</span><span>GCP</span><span>Go</span></div>' },
    ];
    let i = 0;
    const next = () => {
      if (i >= seq.length) return;
      const item = seq[i];
      const row = document.createElement("div");
      con.appendChild(row);
      if (item.blank) { row.innerHTML = "&nbsp;"; row.className = "con-row"; i++; return setTimeout(next, 90); }
      if (item.type === "cmd") {
        row.className = "con-row"; let k = 0;
        const tick = () => {
          row.innerHTML = '<span class="p">asad@cloud</span><span class="c">:~$</span> ' + item.txt.slice(0, k) + caret;
          k++;
          if (k <= item.txt.length) setTimeout(tick, 30 + Math.random() * 28);
          else { row.innerHTML = '<span class="p">asad@cloud</span><span class="c">:~$</span> ' + item.txt + (item.last ? caret : ""); i++; setTimeout(next, 230); }
        };
        tick();
      } else {
        row.innerHTML = item.html; row.style.opacity = "0"; row.style.transition = "opacity .3s";
        requestAnimationFrame(() => (row.style.opacity = "1")); i++; setTimeout(next, 150);
      }
    };
    setTimeout(next, 650);
  }

  /* ---------- CI/CD pipeline loop ---------- */
  const stages = [...document.querySelectorAll(".stage")];
  const conns = [...document.querySelectorAll(".pipe-conn")];
  if (stages.length) {
    let s = 0;
    const reset = () => { stages.forEach((x) => x.classList.remove("done", "run")); conns.forEach((c) => c.classList.remove("fill")); };
    const advance = () => {
      if (s === 0) reset();
      if (s < stages.length) {
        stages[s].classList.add("run");
        setTimeout(() => {
          stages[s].classList.remove("run"); stages[s].classList.add("done");
          if (conns[s]) conns[s].classList.add("fill");
          s++; setTimeout(advance, 320);
        }, 900);
      } else { s = 0; setTimeout(advance, 1600); }
    };
    setTimeout(advance, 1200);
  }

  /* ---------- Active nav spy ---------- */
  if ("IntersectionObserver" in window) {
    const navlinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) navlinks.forEach((a) => {
        const on = a.getAttribute("href") === "#" + e.target.id;
        a.style.color = on ? "var(--text)" : ""; a.style.background = on ? "rgba(255,255,255,.04)" : "";
      });
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
  }

  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
