// Reads the public GitHub contribution grid and returns it as small JSON. Cached for six hours.
const USER = "eliekrugz-ux";

function parse(html) {
  const counts = {};
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contributions?/g))
    counts[m[1]] = m[2] === "No" ? 0 : Number(m[2].replace(/,/g, ""));
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const get = k => (tag.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1];
    days.push([get("data-date"), counts[get("id")] || 0, Number(get("data-level")) || 0]);
  }
  days.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  return { total: total ? Number(total[1].replace(/,/g, "")) : days.reduce((n, d) => n + d[1], 0), days };
}

module.exports = async (req, res) => {
  try {
    const r = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" }, signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
    const data = parse(await r.text());
    if (data.days.length < 300) throw new Error("Unexpected page");
    res.setHeader("Cache-Control", "public, s-maxage=21600, stale-while-revalidate=86400");
    res.status(200).json(data);
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "GitHub is unavailable" });
  }
};
module.exports.parse = parse;
