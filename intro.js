// Boarding intro: a boarding pass is stamped and torn, the plane takes off, and the site opens.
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

  // Boarding time on the pass is the visitor's own clock.
  const t = new Date();
  const hhmm = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
  el.querySelectorAll("[data-now]").forEach(n => { n.textContent = hhmm; });
  el.querySelectorAll("[data-date]").forEach(n => {
    n.textContent = t.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
  });

  stage("pass");
  at(1500, () => stage("stamp"));
  at(2250, () => stage("tear"));
  at(3150, () => stage("runway"));
  at(3850, () => stage("takeoff"));
  at(5550, finish);

  el.addEventListener("click", finish);
  window.addEventListener("keydown", finish, { once: true });
})();
