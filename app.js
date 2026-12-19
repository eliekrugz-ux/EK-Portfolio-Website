(() => {
  const S = window.SITE;
  const app = document.getElementById("app");

  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = url => `href="${esc(url)}" target="_blank" rel="noopener"`;
  const liveSocials = S.socials.filter(s => s.url);

  const roman = n => [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]
    .reduce((out, [v, r]) => { while (n >= v) { out += r; n -= v; } return out; }, "");

  const T = S.travel;
  const stateCount = T.states.filter(s => s !== "District of Columbia").length;

  // Every page is a numbered chapter.
  const CHAPTERS = [
    { key: "about", nav: "About", title: "The Passport", teaser: "Who I am" },
    { key: "socials", nav: "Socials", title: "The Media Kit", teaser: "Stats · brands · UGC" },
    { key: "projects", nav: "Projects", title: "Technical Projects", teaser: "Forge · Signlr · Flipper" },
    { key: "record", nav: "Record", title: "The Logbook", teaser: "Finance · Murrow · today" },
    { key: "travel", nav: "Travel", title: "Journeys", teaser: `${T.places.length} countries · ${stateCount} states` },
    { key: "resume", nav: "Resume", title: "Dossier", teaser: "The full record" },
  ];
  CHAPTERS.forEach((c, i) => { c.num = roman(i + 1); c.gate = "ABC"[i >> 1] + (i % 2 + 1); });

  const fleurPaths = `
    <path d="M0 6 C-13 22 -14 44 0 62 C14 44 13 22 0 6 Z" />
    <path d="M-5 60 C-24 60 -36 44 -31 29 C-27 18 -14 19 -13 30 C-12 38 -19 42 -23 37" />
    <path d="M5 60 C24 60 36 44 31 29 C27 18 14 19 13 30 C12 38 19 42 23 37" />
    <path d="M-19 64 H19 M-19 70 H19" />
    <path d="M-6 70 C-9 80 -15 87 -24 90 M6 70 C9 80 15 87 24 90 M0 70 V96" />`;
  const ekMark = `<svg class="ek" viewBox="110 10 136 100" aria-hidden="true"><path d="M160 22 H124 V98 H162 M124 60 H154 M190 20 V100 M190 64 L228 22 M202 52 L232 100" /></svg>`;

  // ---------- chrome ----------
  // Header icons in each brand's own colors.
  const BRAND = {
    LinkedIn: d => `<rect x="2.5" y="2.5" width="19" height="19" fill="#fff"/><path fill="#0A66C2" d="${d}"/>`,
    Instagram: d => `<defs><radialGradient id="ig-grad" cx="28%" cy="108%" r="140%">
        <stop offset="0" stop-color="#fdf497"/><stop offset=".08" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/>
        <stop offset=".62" stop-color="#d6249f"/><stop offset=".92" stop-color="#285aeb"/></radialGradient></defs>
      <path fill="url(#ig-grad)" d="${d}"/>`,
    TikTok: d => `<path fill="#25F4EE" transform="translate(-.8 -.6)" d="${d}"/><path fill="#FE2C55" transform="translate(.8 .6)" d="${d}"/><path fill="var(--fg)" d="${d}"/>`,
    X: d => `<path fill="var(--fg)" transform="translate(1.8 1.8) scale(.85)" d="${d}"/>`,
    GitHub: d => `<path fill="var(--fg)" d="${d}"/>`,
  };
  const icon = name => window.ICONS && ICONS[name]
    ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${(BRAND[name] || (d => `<path fill="currentColor" d="${d}"/>`))(ICONS[name])}</svg>` : "";
  const mailIcon = `<svg class="ico ico-gmail" viewBox="52 42 88 66" aria-hidden="true">
    <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/>
    <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/>
    <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/>
    <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/>
    <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>`;
  document.getElementById("socials").innerHTML = liveSocials.map(s =>
      `<a ${ext(s.url)} title="${esc(s.name)}" aria-label="${esc(s.name)}">${icon(s.name) || esc(s.label)}</a>`).join("")
    + `<a href="mailto:${esc(S.email)}" title="Email" aria-label="Email">${mailIcon}</a>`;
  document.getElementById("overlay-socials").innerHTML = liveSocials.map(s => `<a ${ext(s.url)}>${esc(s.name)}</a>`).join("")
    + `<a href="mailto:${esc(S.email)}">Email</a>`;

  const navLinks = CHAPTERS.map(c => `<a href="#/${c.key}" title="Gate ${c.gate}"><i>${c.gate}</i>${esc(c.nav)}</a>`).join("");
  document.getElementById("nav").innerHTML = navLinks;
  document.getElementById("overlay-nav").innerHTML = navLinks;
  document.getElementById("year-roman").textContent = roman(new Date().getFullYear());

  // Light / dark switch. Light is the default; the choice is remembered on this device.
  const themeBtn = document.getElementById("theme");
  const syncThemeBtn = () => themeBtn.setAttribute("aria-label",
    document.documentElement.dataset.theme === "light" ? "Turn cabin lights off (dark mode)" : "Turn cabin lights on (light mode)");
  syncThemeBtn();
  themeBtn.addEventListener("click", () => {
    const light = document.documentElement.dataset.theme !== "light";
    if (light) document.documentElement.dataset.theme = "light"; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("ek-lights", light ? "light" : "dark"); } catch (e) {}
    syncThemeBtn();
  });

  const menuBtn = document.getElementById("menu");
  const overlay = document.getElementById("overlay");
  const setMenu = open => { overlay.hidden = !open; menuBtn.setAttribute("aria-expanded", open); };
  menuBtn.addEventListener("click", () => setMenu(overlay.hidden));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // Slow reveals as things scroll into view.
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" })
    : null;
  const reveal = () => app.querySelectorAll("[data-reveal]").forEach((el, i) => {
    el.style.setProperty("--i", i % 8);
    io ? io.observe(el) : el.classList.add("in");
  });

  const chapterHead = (key, sub) => {
    const c = CHAPTERS.find(c => c.key === key);
    return `
      <header class="ch-head">
        <span class="ch-big" aria-hidden="true">${c.num}</span>
        <span class="ch-num">Chapter ${c.num} · ${esc(c.nav)} · Gate ${c.gate}</span>
        <h1>${esc(c.title)}</h1>
        ${sub ? `<p>${esc(sub)}</p>` : ""}
      </header>`;
  };

  // Social numbers added up across every account in the media kit.
  const compact = n => n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : String(n);
  const socialTotal = k => S.mediaKit.accounts.reduce((sum, a) => sum + (a[k] || 0), 0);
  const REACH = {
    followers: socialTotal("followers"),
    views: socialTotal("views"),
    likes: socialTotal("likes"),
    comments: socialTotal("comments"),
    shares: socialTotal("shares"),
    saves: socialTotal("saves"),
  };


  // Split-flap letters: each character spins through the alphabet, then settles.
  const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const flap = (el, delay = 0) => {
    const text = el.dataset.flap;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text].map(ch => `<b aria-hidden="true">${ch === " " ? "&nbsp;" : FLAP[0]}</b>`).join("");
    const cells = [...el.children], start = performance.now() + delay;
    const ends = [...text].map((_, i) => start + 300 + i * 45 + Math.random() * 350);
    const t = setInterval(() => {
      const now = performance.now();
      if (!document.body.contains(el)) return clearInterval(t);
      let busy = false;
      cells.forEach((c, i) => {
        if (text[i] === " ") return;
        if (now >= ends[i]) c.textContent = text[i];
        else { busy = true; if (now >= start) c.textContent = FLAP[Math.random() * FLAP.length | 0]; }
      });
      if (!busy) clearInterval(t);
    }, 60);
  };

  // Altimeter on the right edge, and the plane on the Logbook's flight path, both follow the scroll.
  const alt = document.getElementById("alt");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (alt) {
      alt.style.setProperty("--p", p);
      alt.querySelector("b").textContent = (Math.round(p * 380) * 100).toLocaleString("en-US");
      alt.classList.toggle("show", max > 240);
    }
    const fp = document.getElementById("fpath");
    if (fp) {
      const r = fp.getBoundingClientRect();
      const y = Math.min(r.height, Math.max(0, innerHeight * .45 - r.top));
      fp.style.setProperty("--fp", `${y}px`);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  // ---------- home ----------
  function renderHome() {
    const stats = [
      ["Products live", String(S.work.length), true],
      ["Countries", String(T.places.length)],
      ["Content views", `${compact(REACH.views)}+`, true],
      ["Followers", REACH.followers.toLocaleString(), true],
    ];
    app.innerHTML = `
      <section class="hero">
        <svg class="crest" viewBox="-40 0 80 100" aria-hidden="true">${fleurPaths}</svg>
        <h1 class="hero-name">${esc(S.name)}</h1>
        <p class="hero-focus">${S.focus.map(esc).join(" · ")}</p>
        <p class="hero-est">Brooklyn · Est. MMVIII</p>
      </section>
      ${aboutSection()}
      <section class="market" data-reveal aria-label="At a glance">
        ${stats.map(([k, v, up, note]) => `<div${note ? ` title="${esc(note)}"` : ""}><span>${esc(k)}</span><b>${up ? `<em>▲</em>` : ""}${esc(v)}</b>${note ? `<small>${esc(note)}</small>` : ""}</div>`).join("")}
      </section>
      <section class="now dep" data-reveal aria-label="Currently">
        <div class="dep-head"><h2 class="label">Departures · Currently</h2><span class="dep-clock" id="dep-clock"></span></div>
        <div class="dep-cols" aria-hidden="true"><span>Since</span><span>Role</span><span>With</span><span>Status</span></div>
        <ol>${S.now.map(n => `
          <li>${n.url ? `<a ${ext(n.url)}>` : "<div>"}
            <span class="n-since" data-flap="${esc(n.since.toUpperCase())}">${esc(n.since)}</span>
            <span class="n-role">${esc(n.role)}</span>
            <span class="n-org">${esc(n.org)}${n.url ? " ↗" : ""}</span>
            <span class="n-status" data-flap="IN FLIGHT">In flight</span>
          ${n.url ? "</a>" : "</div>"}</li>`).join("")}
        </ol>
      </section>
      <section class="contents" id="contents">
        <h2 class="label">Contents</h2>
        <ol>${CHAPTERS.filter(c => c.key !== "about").map(c => `
          <li data-reveal><a href="#/${c.key}">
            <span class="c-num">${c.num}.</span>
            <span class="c-title">${esc(c.title)}</span>
            <span class="c-teaser">${esc(c.teaser)}</span>
          </a></li>`).join("")}
        </ol>
      </section>`;
    const clock = document.getElementById("dep-clock");
    const tick = () => { if (!document.body.contains(clock)) return clearInterval(tick.t); clock.textContent = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/New_York" }) + " NYC"; };
    tick(); tick.t = setInterval(tick, 15000);
    app.querySelectorAll("[data-flap]").forEach((el, i) => flap(el, 250 + i * 90));
  }

  // ---------- I. about (sits under the name on the landing page) ----------
  const FR = { Surname: "Nom", "Given name": "Prénom", Born: "Né", "Place of origin": "Lieu d'origine", Studying: "Études", Minor: "Mineure", Languages: "Langues", Plays: "Joue", "Countries visited": "Pays visités" };
  function aboutSection() {
    const mrz1 = `P<BKN${S.name.split(" ").reverse().join("<<").toUpperCase()}`.padEnd(44, "<").slice(0, 44);
    const mrz2 = `EK2008<<${S.focus.join("<").toUpperCase().replace(/ /g, "<")}`.padEnd(44, "<").slice(0, 44);
    return `
      <section class="about" id="about" aria-label="About">
        <div class="passport" data-reveal>
          <div class="pp-head">
            <svg viewBox="-40 0 80 100" aria-hidden="true"><use href="#fleur" /></svg>
            <span>Passport · Passeport · Паспорт</span>
          </div>
          <div class="pp-body">
            <div class="pp-photo">
              ${S.photo ? `<img src="${esc(S.photo)}" alt="${esc(S.name)}" onerror="this.remove()">` : ""}
              ${ekMark}
            </div>
            <dl>${[...S.passport, ["Countries visited", String(T.places.length)]].map(([k, v]) => `<div><dt>${esc(k)}${FR[k] ? ` / ${esc(FR[k])}` : ""}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          </div>
          <div class="pp-mrz" aria-hidden="true"><span>${esc(mrz1)}</span><span>${esc(mrz2)}</span></div>
          <div class="pp-holo" aria-hidden="true"></div>
          <div class="pp-stamp" aria-hidden="true"><span>Brooklyn</span><svg viewBox="-40 0 80 100"><use href="#fleur" /></svg><span>New York</span></div>
        </div>
        <div class="story">
          ${S.about.map(p => `<p data-reveal>${esc(p)}</p>`).join("")}
          <div class="story-links" data-reveal>
            <a href="mailto:${esc(S.email)}">✉ ${esc(S.email)}</a>
            ${liveSocials.map(s => `<a ${ext(s.url)}>↗ ${esc(s.name)}</a>`).join("")}
          </div>
        </div>
      </section>`;
  }

  // ---------- II. socials ----------
  function renderSocials() {
    const K = S.mediaKit;
    const mailto = `mailto:${S.email}?subject=${encodeURIComponent("Collaboration with Elie")}`;
    const brandMark = b => b.logo
      ? `<img src="${esc(b.logo)}" alt="${esc(b.name)} logo" loading="lazy">`
      : `<span aria-hidden="true">${esc(b.name[0])}</span>`;
    const brandStyle = t => t ? `style="--b-bg:${t.bg};--b-line:${t.line};--b-accent:${t.accent};--b-ink:${t.ink};--b-font:${t.font};--b-logo-bg:${t.logoBg || "transparent"};--b-logo-pad:${t.logoBg ? "13px" : "0"}"` : "";
    app.innerHTML = `
      ${chapterHead("socials", "Stats, brand work and services, all in one place.")}

      <section class="mk-hero" data-reveal>
        <div class="mk-id">
          <div class="mk-avatar">
            ${K.avatar ? `<img src="${esc(K.avatar)}" alt="${esc(S.name)}, profile picture" onerror="this.remove()">` : ""}
            ${ekMark}
          </div>
          <div>
            <h2 class="mk-name">${esc(S.name)}</h2>
            <p class="mk-handle">${esc(K.handle)} · ${esc(S.location)}</p>
            <p class="mk-bio">${esc(K.bio)}</p>
            <div class="mk-niches">${K.niches.map(n => `<span>${esc(n)}</span>`).join("")}</div>
          </div>
        </div>
        <div class="mk-totals">
          <div><b>${REACH.followers.toLocaleString()}</b><span>Followers</span></div>
          <div><b>${compact(REACH.views)}+</b><span>Content views</span></div>
          <div><b>${K.accounts.length}</b><span>Accounts</span></div>
          <p class="mk-mix">These numbers aren't live. I update them by hand, so the real counts are likely higher (last updated ${esc(K.statsAsOf)}).</p>
          <a class="mk-cta" href="${esc(mailto)}">Work with me →</a>
        </div>
      </section>

      <div class="mk-h" data-reveal><h2>Platforms</h2><span>Not live · updated by hand, last ${esc(K.statsAsOf)}</span></div>
      <div class="mk-platforms">${K.accounts.map(a => `
        <a class="pcard p-${a.platform.toLowerCase()}" ${ext(a.url)} data-reveal>
          <div class="pcard-top">${icon(a.platform)}<span>${esc(a.platform)}</span><em>${esc(a.role)}</em></div>
          <div class="pcard-profile">
            ${a.avatar ? `<img src="${esc(a.avatar)}" alt="" loading="lazy"${a.avatarIsLogo ? ` class="is-logo"` : ""}>` : ""}
            <span class="pcard-handle">${esc(a.handle).replace(/\./g, "<wbr>.")}</span>
          </div>
          <div class="pcard-big"><b>${compact(a.followers)}</b><span>${a.followers === 1 ? "follower" : "followers"}</span></div>
          <dl class="pcard-stats">
            ${[["Views", a.views]]
              .filter(([, v]) => v != null).slice(0, 3)
              .map(([k, v]) => `<div><dt>${k}</dt><dd>${compact(v)}</dd></div>`).join("")}
          </dl>
          <span class="pcard-go">View profile ↗</span>
        </a>`).join("")}
      </div>

      <div class="mk-h" data-reveal><h2>Brands I've worked with</h2></div>
      <div class="mk-brands">${K.brands.map(b => `
        <article class="bcard${b.theme ? " branded" : ""}${b.theme && b.theme.light ? " light" : ""}" ${brandStyle(b.theme)} data-reveal>
          <div class="bcard-logo">${brandMark(b)}</div>
          <div class="bcard-body">
            <div class="bcard-head"><h3>${esc(b.name)}</h3><span class="pill">${esc(b.role)}</span></div>
            <p>${esc(b.what)}</p>
            ${b.stats ? `
              <dl class="bcard-stats">${Object.entries(b.stats).filter(([k]) => k === "views" || k === "videos").map(([k, v]) =>
                `<div><dt>${esc(k)}</dt><dd>${compact(v)}</dd></div>`).join("")}</dl>
              ${b.statsNote ? `<p class="bcard-note">${esc(b.statsNote)}</p>` : ""}` : ""}
            <div class="bcard-foot"><span>${esc(b.when)}</span>${b.links.map(([l, u]) => `<a ${ext(u)}>${esc(l)} ↗</a>`).join("")}</div>
          </div>
        </article>`).join("")}
      </div>

      <div class="mk-h" data-reveal><h2>Services</h2><span>Rates on request</span></div>
      <ol class="mk-services">${K.services.map(([t, d], i) => `
        <li data-reveal><span class="svc-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}
      </ol>

      <div class="mk-h" data-reveal><h2>Also on</h2></div>
      <div class="mk-elsewhere">${K.elsewhere.map(e => `
        <a ${ext(e.url)} data-reveal>${icon(e.name)}<b>${esc(e.name)}</b><span>${esc(e.handle)}</span><em>${esc(e.blurb)}</em><i>↗</i></a>`).join("")}
      </div>

      ${S.posts && S.posts.length ? `
        <div class="mk-h" data-reveal><h2>Latest on LinkedIn</h2></div>
        <ol class="posts">${S.posts.map(p => `
          <li data-reveal><a ${ext(p.url)}>
            <span class="d">${esc(p.date)}</span>
            <span><span class="label">${esc(p.platform)}</span><p>${esc(p.text)}</p>${p.stats ? `<span class="p-stats">${esc(p.stats.split(" · ")[0])}</span>` : ""}</span>
          </a></li>`).join("")}
        </ol>` : ""}

      <section class="mk-contact" data-reveal>
        <span class="label">Collaborations</span>
        <h2>Let's make something together.</h2>
        <a class="mk-cta" href="${esc(mailto)}">${esc(S.email)} →</a>
      </section>`;
  }

  // The GitHub contribution grid: live from /api/contributions, or the saved copy if that is unavailable.
  const getJSON = url => fetch(url).then(r => r.ok ? r.json() : Promise.reject(new Error(r.status)));
  let ghData;
  function drawGitHub() {
    ghData = ghData || getJSON("/api/contributions").catch(() => getJSON("github.json"));
    ghData.then(({ total, days: all }) => {
      // GitHub counts in UTC, so in the evening its grid already holds an empty tomorrow.
      const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
      const days = all.filter(d => d[0] <= today || d[1]);
      const grid = document.getElementById("gh-grid");
      if (!grid) return;
      const date = d => new Date(d + "T00:00:00Z");
      const fmt = (d, o) => date(d).toLocaleDateString("en-US", { timeZone: "UTC", ...o });
      const lead = date(days[0][0]).getUTCDay(), weeks = Math.ceil((lead + days.length) / 7);
      let last = "", lastCol = -9;
      const months = days.map(([d], i) => {
        const m = d.slice(0, 7), col = Math.floor((lead + i) / 7) + 1;
        if (m === last || (i && date(d).getUTCDate() > 7)) return "";
        last = m;
        if (col - lastCol < 2 || col > weeks - 1) return "";
        lastCol = col;
        return `<span style="grid-column:${col} / span 3">${fmt(d, { month: "short" })}</span>`;
      }).join("");
      const n = total.toLocaleString("en-US");
      document.getElementById("gh-total").textContent = `${n} contributions in the last year`;
      grid.innerHTML = `<div class="gh-cal" style="--w:${weeks}" role="img" aria-label="${n} GitHub contributions in the last year">
        <div class="gh-months">${months}</div>
        <div class="gh-wd"><span>Mon</span><span>Wed</span><span>Fri</span></div>
        <div class="gh-days">${days.map(([d, c, l], i) =>
          `<i data-l="${l}"${i ? "" : ` style="grid-row:${lead + 1}"`} title="${c || "No"} contribution${c === 1 ? "" : "s"} on ${fmt(d, { month: "short", day: "numeric", year: "numeric" })}"></i>`).join("")}</div></div>`;
      grid.scrollLeft = grid.scrollWidth;
    }).catch(() => { ghData = null; const t = document.getElementById("gh-total"); if (t) t.textContent = "See the latest on GitHub."; });
  }

  // ---------- III. projects ----------
  function renderProjects() {
    const GH = S.socials.find(s => s.name === "GitHub");
    app.innerHTML = `
      ${chapterHead("projects", "Apps I designed, built and launched myself.")}
      <section class="gh" data-reveal aria-label="GitHub activity">
        <div class="gh-head">
          <div><h2>GitHub activity</h2><p id="gh-total">Loading activity…</p></div>
          <a class="h-visit gh-link" ${ext(GH.url)}>${icon("GitHub")} ${esc(GH.url.replace(/^https?:\/\//, ""))} ↗</a>
        </div>
        <div class="gh-scroll" id="gh-grid"></div>
        <div class="gh-key" aria-hidden="true">Less ${[0, 1, 2, 3, 4].map(l => `<i data-l="${l}"></i>`).join("")} More</div>
      </section>
      <section class="term" data-reveal>
        <div class="term-bar"><span><em>●</em> Apps</span><span>${S.work.length} apps · all live</span></div>
        <div class="term-row term-cols" aria-hidden="true">
          <span>Code</span><span>Name</span><span>Since</span><span>Role</span><span>Status</span>
        </div>
        ${S.work.map((w, i) => `
          <div class="holding">
            <button class="term-row" aria-expanded="true" data-w="${i}">
              <span class="tk-sym">${esc(w.ticker)}</span>
              <span class="h-name">${esc(w.name)}</span>
              <span>${esc(w.since)}</span>
              <span>${esc(w.role)}</span>
              <span class="h-status">▲ Live</span>
            </button>
            <div class="h-detail">
              <p>${esc(w.summary)}</p>
              <div class="h-stack">${esc(w.stack)}</div>
              ${w.url ? `<a class="h-visit" ${ext(w.url)}>Visit ${esc(w.url.replace(/^https?:\/\//, ""))} ↗</a>` : ""}
            </div>
          </div>`).join("")}
      </section>`;
    drawGitHub();
    app.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => {
      const d = b.nextElementSibling;
      d.hidden = !d.hidden;
      b.setAttribute("aria-expanded", !d.hidden);
    }));
  }

  // ---------- IV. record ----------
  const TAGS = [["all", "All"], ["build", "Build"], ["finance", "Finance"], ["lead", "Leadership"], ["award", "Awards"], ["work", "Work"], ["school", "School"], ["life", "Life"]];
  let filter = "all";
  const yearOf = d => { const p = d.split("."); return p.length === 1 ? +p[0] : 2000 + +p[p.length - 1]; };

  function renderRecord() {
    const used = new Set(S.timeline.flatMap(e => e.tags));
    const items = S.timeline.filter(e => filter === "all" || e.tags.includes(filter));
    const years = [...new Set(items.map(e => yearOf(e.date)))];
    let wp = 0;
    app.innerHTML = `
      ${chapterHead("record", "Everything so far, newest first. Click a line with + to read more.")}
      <div class="tabs" role="group" aria-label="Filter">${TAGS.filter(([k]) => k === "all" || used.has(k)).map(([k, l]) =>
        `<button data-f="${k}" aria-pressed="${k === filter}">${l}</button>`).join("")}</div>
      <div class="fpath" id="fpath">
        <span class="fp-trail" aria-hidden="true"></span>
        <svg class="fp-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
        ${years.map(y => `
        <div class="fp-year" data-reveal><span>${roman(y)}</span><small>${y}</small></div>
          ${items.filter(e => yearOf(e.date) === y).map(e => {
            const tags = e.tags.map(t => `<span class="tag${t === "award" ? " award" : ""}">${t === "award" ? "▲ " : ""}${esc(t === "lead" ? "leadership" : t)}</span>`).join("");
            const text = e.link
              ? `<a class="e-text" ${ext(e.link)}>${esc(e.text)} ↗</a>`
              : e.detail ? `<button class="e-text" aria-expanded="false">${esc(e.text)}<span class="more">+</span></button>`
              : `<span class="e-text">${esc(e.text)}</span>`;
            const side = wp++ % 2 ? "r" : "l";
            return `<div class="fp-wp ${side}" data-reveal><span class="fp-dot" aria-hidden="true"></span><div class="fp-card"><span class="e-date">${esc(e.date)}</span>${text}${e.detail ? `<p class="e-detail" hidden>${esc(e.detail)}</p>` : ""}<span class="e-tags">${tags}</span></div></div>`;
          }).join("")}`).join("")}
      </div>
      ${[["finance", "The Finance Journey", S.journeys.finance], ["high-school", "The Murrow Years", S.journeys.highschool]].map(([id, title, j]) => `
        <section class="journey" id="${id}">
          <header class="j-head" data-reveal><h2>${esc(title)}</h2><p>${esc(j.intro)}</p></header>
          <ol class="steps">${j.steps.map(s => `
            <li data-reveal><span class="w">${esc(s.when)}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("")}
          </ol>
        </section>`).join("")}`;
    app.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { filter = b.dataset.f; renderRecord(); reveal(); onScroll(); }));
    app.querySelectorAll("button.e-text").forEach(b => b.addEventListener("click", () => {
      const d = b.nextElementSibling;
      d.hidden = !d.hidden;
      b.setAttribute("aria-expanded", !d.hidden);
      b.querySelector(".more").textContent = d.hidden ? "+" : "–";
    }));
  }

  // ---------- VII. travel ----------
  const scripts = {};
  const loadScript = src => scripts[src] || (scripts[src] = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  }));
  const miles = ([lon1, lat1], [lon2, lat2]) => {
    const r = Math.PI / 180, a = Math.sin((lat2 - lat1) * r / 2) ** 2
      + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lon2 - lon1) * r / 2) ** 2;
    return 3959 * 2 * Math.asin(Math.sqrt(a));
  };

  function renderTravel() {
    const far = T.places.filter(p => p.at).map(p => ({ p, d: miles(T.home, p.at) })).sort((a, b) => b.d - a.d)[0];
    const shapes = ["circle", "rect", "oval"];
    const tilt = i => ((i * 37) % 13) - 6;
    const regions = [...new Set(T.places.map(p => p.region))];
    let n = 0;
    app.innerHTML = `
      ${chapterHead("travel", "Every stamp so far, all flown out of New York City, home base.")}
      <section class="market" data-reveal>
        <div><span>Countries & territories</span><b>${T.places.length}</b></div>
        <div><span>U.S. states + D.C.</span><b>${stateCount}</b></div>
        <div><span>Farthest from home</span><b>${Math.round(far.d).toLocaleString()} mi</b></div>
        <div><span>Farthest stamp</span><b class="small">${esc(far.p.name)}</b></div>
      </section>
      <div class="map-wrap" data-reveal>
        <div class="map-tabs" role="group" aria-label="Map view">
          ${[["world", "World"], ["usa", "USA"], ["europe", "Europe"], ["caribbean", "Caribbean"]].map(([v, l]) =>
            `<button data-view="${v}" aria-pressed="${v === "world"}">${l}</button>`).join("")}
        </div>
        <div class="map-zoom" role="group" aria-label="Zoom">
          <button data-zoom="in" aria-label="Zoom in">+</button>
          <button data-zoom="out" aria-label="Zoom out">−</button>
        </div>
        <div class="map"><p class="map-loading">Loading map…</p></div>
        <div class="map-tip" hidden></div>
        <span class="map-hint">Drag to move · click a stamp to fly there</span>
      </div>
      ${regions.map(r => `
        <section class="stamp-group">
          <h2 class="label">${esc(r)}</h2>
          <div class="stamps">${T.places.filter(p => p.region === r).map(p => { const i = n++; return `
            <button class="stamp s-${shapes[i % 3]}" style="--r:${tilt(i)}deg" data-place="${esc(p.name)}">
              <small>${esc(r === "Caribbean & Atlantic" ? "Caribbean" : r)}</small><b>${esc(p.name)}</b><small>⚜ Visited</small>
            </button>`; }).join("")}
          </div>
        </section>`).join("")}
      <section class="stamp-group">
        <h2 class="label">U.S. states</h2>
        <div class="stamps">${T.states.map((s, i) => `
          <button class="stamp s-rect dom" style="--r:${tilt(i + 5)}deg" data-place="${esc(s)}"><small>USA</small><b>${esc(s === "District of Columbia" ? "Washington, D.C." : s)}</b></button>`).join("")}
        </div>
      </section>`;
    const root = app;
    loadScript("vendor/d3.min.js")
      .then(() => loadScript("vendor/topojson-client.min.js"))
      .then(() => loadScript("travel.js"))
      .then(() => window.TravelMap(root, T))
      .then(() => root.querySelector(".map-loading")?.remove())
      .catch(() => { const l = root.querySelector(".map-loading"); if (l) l.textContent = "The map couldn't load."; });
  }

  // ---------- VIII. resume ----------
  function renderResume() {
    const R = S.resume;
    // Same layout as the PDF: org + location, then role + dates, then lines and bullets.
    const item = x => `
      <div class="ritem">
        <div class="r-row"><b>${esc(x.org)}</b><span>${esc(x.where || "")}</span></div>
        ${x.role || x.when ? `<div class="r-row r-sub"><i>${esc(x.role || "")}</i><span>${esc(x.when || "")}</span></div>` : ""}
        ${(x.lines || []).map(l => `<p class="r-line">${esc(l)}</p>`).join("")}
        ${x.points ? `<ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </div>`;
    const section = s => `
      <div class="rsec" data-reveal>
        <h2 class="r-title">${esc(s.title)}</h2>
        ${s.items ? s.items.map(item).join("") : ""}
        ${s.info ? `<div class="r-info">${s.info.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}</div>` : ""}
      </div>`;
    const MON = s => { if (/present/i.test(s)) return "NOW"; const m = s.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/); return m ? `${m[1].toUpperCase()} ${m[2].slice(2)}` : s.toUpperCase(); };
    const when = w => { if (!w) return ""; const p = w.split(/\s[–-]\s/); return p.length > 1 ? `<small>${esc(MON(p[0]))} →</small><b>${esc(MON(p[1]))}</b>` : `<small>${esc(w.split(" ")[0])}</small><b>${esc(MON(w))}</b>`; };
    const seg = x => `
      <div class="t-seg">
        <div class="t-when">${when(x.when)}</div>
        <div class="t-body">
          <h3>${esc(x.org)}</h3>
          ${x.role ? `<i>${esc(x.role)}</i>` : ""}
          ${(x.lines || []).map(l => `<p>${esc(l)}</p>`).join("")}
          ${x.points ? `<ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        </div>
        <div class="t-where">${esc(x.where || "")}</div>
      </div>`;
    const info = (R.sections.find(s => s.info) || {}).info || [];
    const CHECK = ["Technical Skills", "Certifications"];
    let q = 0;
    const row = (label, body) => `<div class="f-q"><span class="f-n">${String(++q).padStart(2, "0")}</span><div><div class="f-label">${esc(label)}</div>${body}</div></div>`;
    const checks = list => `<div class="f-checks">${list.map(x => `<span><i>✓</i>${esc(x)}</span>`).join("")}</div>`;
    app.innerHTML = `
      ${chapterHead("resume", `${S.location} · ${S.email}`)}
      <section class="resume">
        <div class="resume-actions">
          <a class="ghost" href="${esc(R.pdf)}" target="_blank" rel="noopener">View PDF ↗</a>
          <a class="ghost" href="${esc(R.pdf)}" download>Download PDF</a>
          <button class="print-btn" id="print">⎙ Print resume</button>
        </div>
        <div class="ticket" data-reveal>
          <div class="t-head">
            <div><b>${esc(S.name)}</b><span>${esc(S.location)} · ${esc(S.email)}</span></div>
            <div class="t-ref"><span>Ref</span><b>EK 2008</b></div>
          </div>
          ${R.sections.filter(s => s.items).map(s => `<h2 class="t-title">${esc(s.title)}</h2>${s.items.map(seg).join("")}`).join("")}
          <div class="t-foot"><span class="t-bc" aria-hidden="true"></span><span>${esc(S.short || S.name)} · Gate C2</span></div>
        </div>
        <div class="fform" data-reveal>
          <h2 class="t-title">Additional Information</h2>
          ${info.map(([k, v]) => row(k, CHECK.includes(k) ? checks(v.split(/;\s*/)) : `<p class="f-ans">${esc(v)}</p>`)).join("")}
          ${Object.entries(R.skills).map(([g, list]) => row(g, checks(list))).join("")}
          <div class="f-sign"><span>Signed</span><span class="f-sig">${esc(S.name)}</span></div>
        </div>
      </section>`;
    // Print the actual PDF (not this page) by loading it in a hidden frame.
    // If the browser won't print from a frame, open the PDF so it can be printed from there.
    document.getElementById("print").addEventListener("click", () => {
      document.getElementById("pdf-frame")?.remove();
      const f = document.createElement("iframe");
      f.id = "pdf-frame";
      f.src = R.pdf;
      f.style.cssText = "position:fixed;width:0;height:0;border:0;visibility:hidden";
      f.onload = () => {
        try { f.contentWindow.focus(); f.contentWindow.print(); }
        catch (e) { window.open(R.pdf, "_blank", "noopener"); }
      };
      document.body.appendChild(f);
    });
  }

  // ---------- router ----------
  const routes = {
    "": renderHome,
    socials: renderSocials,
    projects: renderProjects,
    record: renderRecord,
    travel: renderTravel,
    resume: renderResume,
  };
  // Finance and High School now live at the bottom of the Record; old links still land there.
  // About is part of the landing page, so its link goes there.
  const MOVED = { about: ["", "about"], work: ["projects", null], finance: ["record", "finance"], "high-school": ["record", "high-school"] };

  function route() {
    let key = location.hash.replace(/^#\/?/, "").split("?")[0], anchor = null;
    if (MOVED[key]) [key, anchor] = MOVED[key];
    const current = routes[key] ? key : "";
    setMenu(false);
    app.style.animation = "none"; void app.offsetWidth; app.style.animation = "";
    routes[current]();
    reveal();
    document.body.dataset.page = current || "home";
    document.querySelectorAll(".nav a, #overlay-nav a").forEach(a =>
      a.classList.toggle("active", a.getAttribute("href").replace(/^#\/?/, "") === current));
    const c = CHAPTERS.find(c => c.key === current);
    document.title = c ? `${c.num}. ${c.nav} · ${S.name}` : S.name;
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  // Clouds sweep across between pages; the new page is drawn while they cover the screen.
  const clouds = document.getElementById("clouds");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  function go() {
    // Already on the landing page: glide between the top and About instead of reloading it.
    const key = location.hash.replace(/^#\/?/, "").split("?")[0];
    if (document.body.dataset.page === "home" && (key === "" || key === "about")) {
      setMenu(false);
      const about = key && document.getElementById("about");
      window.scrollTo({ top: about ? about.getBoundingClientRect().top + scrollY - 90 : 0, behavior: calm.matches ? "auto" : "smooth" });
      return;
    }
    if (!clouds || calm.matches || document.documentElement.classList.contains("boarding")) { route(); onScroll(); return; }
    clouds.classList.remove("go"); void clouds.offsetWidth; clouds.classList.add("go");
    clearTimeout(go.t); go.t = setTimeout(() => { route(); onScroll(); }, 560);
  }
  window.addEventListener("hashchange", go);
  // Clicking the link for where you already are does not change the hash, so glide there by hand.
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#/']");
    if (a && a.getAttribute("href") === location.hash && document.body.dataset.page === "home") go();
  });
  route();
  onScroll();
})();
