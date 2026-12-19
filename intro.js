// Opening animation: the plane taxis, takes off, and the site opens.
// Plays once per browser session. Skipped for reduced motion; any click or key skips it.
(function () {
  const root = document.documentElement;
  const el = document.getElementById("boarding");
  if (!el) return;
  if (!root.classList.contains("boarding")) { el.remove(); return; }

  let done = false;
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const status = el.querySelector(".bd-status");
  const STATUS = { runway: "Taxiing", takeoff: "Departed" };
  const stage = s => { el.dataset.stage = s; if (STATUS[s] && status) status.textContent = STATUS[s]; };

  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem("ek-boarded", "1"); } catch (e) {}
    stage("open");
    // Replay the home page's entrance once the curtain lifts.
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    setTimeout(() => { root.classList.remove("boarding"); el.remove(); }, 900);
  }

  stage("runway");
  at(1100, () => stage("takeoff"));
  at(2750, finish);

  el.addEventListener("click", finish);
  window.addEventListener("keydown", finish, { once: true });
})();
