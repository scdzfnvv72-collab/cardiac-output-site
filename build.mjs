// Cardiac Output — static site builder. Zero dependencies. Run: node build.mjs → dist/
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE = {
  url: "https://cardiacoutput.uk",
  title: "Cardiac Output",
  tagline: "Cardiothoracic anaesthesia and intensive care, one topic at a time, in the length of a coffee break.",
  apple: "https://podcasts.apple.com/gb/podcast/cardiac-output/id6793434361",
  spotify: "https://open.spotify.com/show/033TYboBYM484sp0j9M81Z",
  podbean: "https://cardiacoutput.podbean.com",
  amazon: "https://music.amazon.com/podcasts/17c62e2d-8e97-4e11-a709-3e57b90964d2",
  rss: "https://feed.podbean.com/cardiacoutput/feed.xml",
  bluesky: "https://bsky.app/profile/cardiacoutput.bsky.social",
  x: "https://x.com/CardiacOutputMC",
  cfToken: "PASTE_TOKEN_HERE",
};

/* ---------- LaTeX subset → MathML (covers the equations in content/physiology) ---------- */
const MATH_SYM = { times: "×", approx: "≈", sigma: "σ", pi: "π", eta: "η", theta: "θ", Delta: "Δ" };
function mathml(tex) {
  const tok = tex.match(/\\[a-zA-Z]+|\\.|\d+(?:\.\d+)?|\S/g) || [];
  let i = 0;
  const row = (a) => (a.length === 1 ? a[0] : `<mrow>${a.join("")}</mrow>`);
  const group = () => { if (tok[i] !== "{") return atom(); i++; const r = []; while (i < tok.length && tok[i] !== "}") r.push(scripted()); i++; return row(r); };
  const text = () => { let s = ""; i++; while (tok[i] !== "}") { const t = tok[i++];
    if (t === "\\ " || t === "\\,") s += "\u00a0"; else if (t === "^") { let p = ""; i++; while (tok[i] !== "}") p += tok[i++]; i++; s += [...p].map((c) => ({ "-": "⁻", 5: "⁵" })[c] || fail("^" + c)).join(""); } else s += t; } i++; return `<mtext>${esc(s)}</mtext>`; };
  const fail = (t) => { throw new Error(`Equation uses "${t}", which build.mjs cannot draw: ${tex}`); };
  function atom() {
    const t = tok[i++];
    if (t === undefined) fail("end of input");
    if (t === "{") { i--; return group(); }
    if (t === "\\frac") { const a = group(); return `<mfrac>${a}${group()}</mfrac>`; }
    if (t === "\\mathrm") return text();
    if (t === "\\left" || t === "\\right") return `<mo stretchy="true">${esc(tok[i++])}</mo>`;
    if (t === "\\ " || t === "\\,") return `<mspace width="0.3em"/>`;
    if (/^\\(ln|log|max|cos)$/.test(t)) return `<mi>${t.slice(1)}</mi>`;
    if (t[0] === "\\") { const s = MATH_SYM[t.slice(1)] || fail(t); return /[×≈]/.test(s) ? `<mo>${s}</mo>` : `<mi>${s}</mi>`; }
    if (/^\d/.test(t)) return `<mn>${t}</mn>`;
    if (/[a-zA-Z]/.test(t)) return `<mi>${t}</mi>`;
    return `<mo${/[()[\]]/.test(t) ? ' stretchy="false"' : ""}>${t === "-" ? "−" : esc(t)}</mo>`;
  }
  function scripted() {
    const base = atom(); let sub, sup;
    while (tok[i] === "_" || tok[i] === "^") { if (tok[i++] === "_") sub = group(); else sup = group(); }
    return sub && sup ? `<msubsup>${base}${sub}${sup}</msubsup>` : sub ? `<msub>${base}${sub}</msub>` : sup ? `<msup>${base}${sup}</msup>` : base;
  }
  const out = [];
  while (i < tok.length) out.push(scripted());
  return `<div class="equation"><math display="block"><mrow>${out.join("")}</mrow></math></div>`;
}

/* ---------- tiny markdown ---------- */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  return esc(s)
    .replace(/([A-Za-zπ])\\_([A-Za-z0-9]+)/g, "$1<sub>$2</sub>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/ -- /g, " — ");
}
function md(src) {
  const lines = src.split("\n");
  let out = [], i = 0;
  const flushP = (buf) => { if (buf.length) { out.push(`<p>${inline(buf.join(" "))}</p>`); buf.length = 0; } };
  let p = [];
  while (i < lines.length) {
    const l = lines[i];
    if (/^::: qa\s*$/.test(l)) {
      flushP(p);
      let j = i + 1, block = [];
      while (j < lines.length && !/^:::\s*$/.test(lines[j])) block.push(lines[j++]);
      out.push(renderQA(block.join("\n")));
      i = j + 1; continue;
    }
    if (/^::: chapters\s*$/.test(l)) {
      flushP(p);
      let j = i + 1, items = [];
      while (j < lines.length && !/^:::\s*$/.test(lines[j])) { if (lines[j].trim()) items.push(lines[j].trim()); j++; }
      out.push(`<details class="chapters"><summary>Chapters</summary><ol class="chapter-list">${items.map((c) => {
        const m = c.match(/^\((\d+:\d+)\)\s*(.*)$/); return m ? `<li><span class="t">${m[1]}</span>${inline(m[2])}</li>` : `<li>${inline(c)}</li>`;
      }).join("")}</ol></details>`);
      i = j + 1; continue;
    }
    if (/^::: objectives\s*$/.test(l)) { flushP(p); out.push(`<div class="callout objectives"><strong>Learning objectives.</strong> ${inline(lines[i + 1])}</div>`); i += 3; continue; }
    if (/^::: figure /.test(l)) { flushP(p); const src = l.slice(11).trim(); out.push(`<figure class="diagram"><div class="scroll"><img src="../assets/physiology/${src}" alt="Diagram: ${esc(lines[i + 1])}" loading="lazy"></div><figcaption>${inline(lines[i + 2])}</figcaption></figure>`); i += 4; continue; }
    if (/^```latex\s*$/.test(l)) { flushP(p); let j = i + 1, b = []; while (lines[j] !== "```") b.push(lines[j++]); out.push(mathml(b.join(" "))); i = j + 1; continue; }
    if (/^\| /.test(l)) { flushP(p); const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++].trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
      out.push(`<div class="scroll"><table><thead><tr>${rows[0].map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.slice(2).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`); continue; }
    if (/^### /.test(l)) { flushP(p); out.push(`<h3>${inline(l.slice(4))}</h3>`); i++; continue; }
    if (/^## /.test(l)) { flushP(p); out.push(`<h2 id="${slug(l.slice(3))}">${inline(l.slice(3))}</h2>`); i++; continue; }
    if (/^> /.test(l)) { flushP(p); let b = []; while (i < lines.length && /^> /.test(lines[i])) b.push(lines[i++].slice(2)); out.push(`<blockquote>${inline(b.join(" "))}</blockquote>`); continue; }
    if (/^[-*] /.test(l)) { flushP(p); let b = []; while (i < lines.length && /^[-*] /.test(lines[i])) b.push(lines[i++].slice(2)); out.push(`<ul>${b.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`); continue; }
    if (/^\d+\. /.test(l)) { flushP(p); const start = parseInt(l, 10); let b = []; while (i < lines.length && /^\d+\. /.test(lines[i])) b.push(lines[i++].replace(/^\d+\. /, "")); out.push(`<ol${start > 1 ? ` start="${start}"` : ""}>${b.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`); continue; }
    if (!l.trim()) { flushP(p); i++; continue; }
    p.push(l.trim()); i++;
  }
  flushP(p);
  return out.join("\n");
}
function renderQA(block) {
  const qs = block.split(/\n(?=Q: )/).map((s) => s.trim()).filter(Boolean);
  return `<div class="qa">${qs.map((q, n) => {
    const Q = (q.match(/^Q: ([\s\S]*?)(?=\n[HA]: )/) || [])[1] || "";
    const H = (q.match(/\nH: (.*)/) || [])[1] || "";
    const A = (q.match(/\nA: ([\s\S]*?)(?=\nR: |$)/) || [])[1] || "";
    const R = (q.match(/\nR: ([\s\S]*)$/) || [])[1] || "";
    return `<details class="q"><summary><span class="qn">${n + 1}</span><span>${inline(Q.trim())}${H ? `<small class="hint">Hint: ${inline(H)}</small>` : ""}</span></summary>
      <div class="a"><p class="answer">${inline(A.trim())}</p>${R ? `<p class="reason">${inline(R.trim())}</p>` : ""}</div></details>`;
  }).join("")}</div>`;
}
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }

/* ---------- content ---------- */
function parse(file) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  for (const line of m[1].split("\n")) { const k = line.indexOf(":"); if (k > 0) meta[line.slice(0, k).trim()] = line.slice(k + 1).trim().replace(/^"|"$/g, ""); }
  meta.slug = meta.slug || slug(meta.title);
  meta.body = m[2];
  meta.number = +meta.number;
  meta.dateObj = new Date(meta.date);
  const tk = meta.body.match(/## Key takeaways\n([\s\S]*?)(?=\n## |$)/);
  meta.takeaways = tk ? tk[1].split("\n").filter((l) => /^- /.test(l)).map((l) => l.slice(2)) : [];
  meta.summary = meta.summary || meta.body.split("\n").find((l) => l.trim() && !/^#|^:::|^-/.test(l)) || "";
  return meta;
}
const episodes = readdirSync("content/episodes").filter((f) => f.endsWith(".md")).map((f) => parse(join("content/episodes", f))).sort((a, b) => b.number - a.number);
const num = (s) => (s || "").split(",").map(Number).filter(Boolean);
const chapters = readdirSync("content/physiology").filter((f) => /^\d+-.*\.md$/.test(f)).map((f) => parse(join("content/physiology", f))).sort((a, b) => a.number - b.number);
const parts = JSON.parse(readFileSync("content/physiology/parts.json", "utf8"));
const terms = JSON.parse(readFileSync("content/physiology/terms.json", "utf8"));
const chapterBy = (n) => chapters.find((c) => c.number === n) || (() => { throw new Error(`No physiology chapter ${n}`); })();
for (const e of episodes) e.chapters = num(e.physiology).map(chapterBy);
for (const c of chapters) {
  c.episodes = episodes.filter((e) => e.chapters.includes(c)).sort((a, b) => a.chapters.indexOf(c) - b.chapters.indexOf(c) || b.number - a.number);
  const kp = c.body.match(/## Key points\n([\s\S]*?)(?=\n## |$)/);
  c.points = kp ? kp[1].split("\n").filter((l) => /^- /.test(l)).map((l) => l.slice(2)) : [];
}
/* Link the first mention of each physiology term in an episode essay to its chapter (content/physiology/terms.json). */
function linkTerms(html, max = 10) {
  const done = new Set(); let skip = 0;
  return html.split(/(<[^>]+>)/).map((t) => {
    if (t[0] === "<") { if (/^<(a|h\d|summary)\b/.test(t)) skip++; else if (/^<\/(a|h\d|summary)>/.test(t)) skip--; return t; }
    if (skip || !t.trim()) return t;
    const hits = [];
    for (const [re, n] of terms) {
      if (done.has(n)) continue;
      const m = t.match(new RegExp(`(?<![\\w-])(?:${re})(?![\\w-])`, /[A-Z]/.test(re) ? "" : "i"));
      if (m && !hits.some((h) => h.n === n || (m.index < h.at + h.s.length && h.at < m.index + m[0].length))) hits.push({ n, at: m.index, s: m[0] });
    }
    const keep = hits.sort((a, b) => a.at - b.at).slice(0, max - done.size);
    keep.forEach((h) => done.add(h.n));
    return keep.reverse().reduce((s, h) => { const c = chapterBy(h.n); return `${s.slice(0, h.at)}<a class="phys" href="../physiology/${c.slug}.html" title="Physiology: ${c.title}">${h.s}</a>${s.slice(h.at + h.s.length)}`; }, t);
  }).join("");
}
/* Turn "Chapter 19", "Chapters 8 and 9" and "Part 9" into links, outside the reference list (where chapter numbers belong to other books). */
function linkChapterRefs(html) {
  return html.replace(/\bChapters? \d+(?:(?:, | and | to |, and )\d+)*/g, (m) => m.replace(/(Chapter )?(\d+)/g, (x, w, n) => `<a href="${chapterBy(+n).slug}.html">${w || ""}${n}</a>`))
    .replace(/\bPart (\d+)\b/g, '<a href="index.html#part-$1">Part $1</a>');
}
const topics = JSON.parse(readFileSync("content/topics.json", "utf8"));
const fmtDate = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const topicChapters = (eps) => { const n = new Map(); for (const e of eps) for (const c of e.chapters) n.set(c, (n.get(c) || 0) + 1); return [...n].sort((a, b) => b[1] - a[1] || a[0].number - b[0].number).slice(0, 8).map(([c]) => c); };

/* ---------- layout ---------- */
const mark = `<svg viewBox="0 0 40 22" aria-hidden="true"><path d="M0,14 L8,14 L11,13 L15,14 L17,17 L19,3 L22,19 L24,14 L32,14 L35,11 L38,14 L40,14" fill="none" stroke="#D9262E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const icons = {
  apple: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5.2a3.3 3.3 0 0 1 1.9 6l-.6 6.4a1.3 1.3 0 0 1-2.6 0l-.6-6.4A3.3 3.3 0 0 1 12 7.2Zm0 1.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm0-4.3a6.7 6.7 0 0 0-4.7 11.5l.9-1.3a5.1 5.1 0 1 1 7.6 0l.9 1.3A6.7 6.7 0 0 0 12 4.5Z"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.4-1.8-9-1a.6.6 0 1 1-.3-1.2c3.9-.9 7.3-.5 10 1.1.3.2.4.6.2.9Zm1.2-2.7a.8.8 0 0 1-1.1.3c-2.7-1.7-6.9-2.2-10.1-1.2a.8.8 0 1 1-.4-1.5c3.7-1.1 8.3-.6 11.4 1.3.3.2.5.7.2 1.1Zm.1-2.8C14.6 9 9.3 8.8 6.2 9.7a.9.9 0 1 1-.5-1.8c3.6-1.1 9.5-.9 13.2 1.3a.9.9 0 0 1-1 1.7Z"/></svg>`,
  podbean: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h1v-7H5a7 7 0 0 1 14 0h-2v7h1a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z"/></svg>`,
  rss: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="19" r="2"/><path d="M3 10a11 11 0 0 1 11 11h-3a8 8 0 0 0-8-8Zm0-7a18 18 0 0 1 18 18h-3A15 15 0 0 0 3 6Z"/></svg>`,
  play: `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>`,
};
const subscribe = `<div class="subscribe">
  <a class="btn primary" href="${SITE.apple}" rel="noopener">${icons.apple} Apple Podcasts</a>
  <a class="btn" href="${SITE.spotify}" rel="noopener">${icons.spotify} Spotify</a>
  <a class="btn" href="${SITE.podbean}" rel="noopener">${icons.podbean} Podbean</a>
  <a class="btn" href="${SITE.rss}" data-copy-link>${icons.rss} <span data-copy-label>Copy RSS link</span></a>
</div>`;

function page({ title, desc, path, nav, body, depth = 0 }) {
  const r = depth ? "../".repeat(depth) : "";
  const link = (p, label, key) => `<a href="${r}${p}"${nav === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE.url}/${path}">
<meta property="og:image" content="${SITE.url}/assets/og.jpg">
<link rel="canonical" href="${SITE.url}/${path}">
<link rel="icon" href="${r}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/style.css">
<link rel="alternate" type="application/rss+xml" title="Cardiac Output" href="${SITE.rss}">
</head>
<body data-root="${r}">
<header class="site-header"><div class="wrap">
  <a class="brand" href="${r}index.html">${mark}<span>Cardiac Output</span></a>
  <nav class="nav" aria-label="Main">
    ${link("episodes/index.html", "Episodes", "episodes")}
    ${link("learn.html", "Learn", "learn")}
    ${link("physiology/index.html", "Physiology", "physiology")}
    ${link("about.html", "About", "about")}
    <a href="${r}about.html#contact">Contact</a>
  </nav>
</div></header>
<main>
${body}
</main>
<footer class="site-footer"><div class="wrap">
  <p>Cardiac Output is recorded at Wythenshawe Hospital, Manchester. It is free to access, carries no advertising or sponsorship, and neither host takes any income from it.</p>
  <p>For medical education for healthcare professionals. Not clinical advice. Practice described reflects local Wythenshawe practice at the time of recording — always follow your own centre's guidelines.<br>
  <a href="${SITE.bluesky}" rel="noopener">Bluesky</a> · <a href="${SITE.x}" rel="noopener">X</a> · <a href="${SITE.podbean}" rel="noopener">Podbean</a> · <a href="${SITE.rss}" data-copy-link><span data-copy-label>Copy RSS link</span></a> · <a href="https://ecmo.uk" rel="noopener">ecmo.uk</a></p>
</div></footer>
<script src="${r}assets/site.js"></script>
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${SITE.cfToken}"}'></script>
</body>
</html>
`;
}

function episodeRow(e, r, full = false) {
  return `<li class="episode" data-title="${esc(e.title)}">
    <span class="date">${fmtDate(e.dateObj)}</span>
    <div>
      <h3><a href="${r}episodes/${e.slug}.html">${esc(e.title)}</a></h3>
      <p class="desc">${inline(e.summary)}</p>
      ${full ? `<p class="meta">${esc(e.topic)}${e.series ? " · " + esc(e.series) : ""}</p>` : ""}
    </div>
    <div class="actions"><span class="dur">${e.duration} min</span>
      <button class="play" aria-label="Play ${esc(e.title)}" aria-pressed="false" data-episode="${esc(e.title)}">${icons.play}</button></div>
  </li>`;
}

const chapterRow = (c, r) => `<li class="episode chapter" data-search="${esc([...c.body.matchAll(/^## (.*)$/gm)].map((m) => m[1]).join(" ")).replace(/"/g, "&quot;")}">
    <span class="date">Chapter ${c.number}</span>
    <div><h3><a href="${r}physiology/${c.slug}.html">${esc(c.title)}</a></h3><p class="desc">${inline(c.summary)}</p></div>
  </li>`;
const linkList = (items, href) => `<ul class="side-links">${items.map((x) => `<li><a href="${href(x)}">${esc(x.title)}</a></li>`).join("")}</ul>`;

/* ---------- pages ---------- */
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/episodes", { recursive: true });
mkdirSync("dist/physiology", { recursive: true });
cpSync("assets", "dist/assets", { recursive: true });
cpSync("data", "dist/data", { recursive: true });

const trace = readFileSync("templates/trace.svg", "utf8");

// Home
writeFileSync("dist/index.html", page({
  title: "Cardiac Output — cardiothoracic anaesthesia and intensive care, in 20 minutes",
  desc: "A short-form podcast on cardiothoracic anaesthesia and critical care from Wythenshawe Hospital, Manchester. Tacit knowledge from a national transplant and ECMO centre.",
  path: "", nav: "home",
  body: `
<section class="hero"><div class="wrap">
  <p class="from">From a national transplant and ECMO centre — Wythenshawe Hospital, Manchester</p>
  <h1>Cardiac Output</h1>
  <p class="lede">${SITE.tagline}</p>
  ${subscribe}
</div>${trace}</section>

<section><div class="wrap">
  <div class="section-head"><h2>Latest episodes</h2><a href="episodes/index.html">All ${episodes.length} episodes</a></div>
  <ul class="episodes">${episodes.slice(0, 5).map((e) => episodeRow(e, "")).join("")}</ul>
</div></section>

<section><div class="wrap">
  <h2>The reasoning that never makes it into the textbook</h2>
  <p>Each episode is a 15–25 minute conversation between two consultant cardiothoracic anaesthetists about something you will meet on the unit or in theatre: ECMO, bleeding after bypass, the balloon pump trace at 2am, the transplant that has just arrived. The intended listener is a resident rotating through cardiothoracics for the first time, but the exam-facing episodes are pitched at the Final FRCA and FCICM, and a good number of consultants listen too.</p>
  <p>It is recorded at Wythenshawe, funded by nobody, and interrupted by bleeps more often than we would like. <a href="about.html">Meet the hosts.</a></p>
</div></section>

<section><div class="wrap">
  <div class="section-head"><h2>Read what you heard</h2><a href="learn.html">Browse by topic</a></div>
  <p>Every episode has a written page: the essay, chapter markers, key takeaways, the references we used, and a short set of questions with the reasoning behind each answer. Start with a topic below.</p>
  <ul class="topics">${topics.map((t) => `<li class="topic"><h3><a href="learn.html#${t.id}">${esc(t.name)}</a></h3><p>${esc(t.blurb)}</p><span class="status">${((n) => `${n} episode${n === 1 ? "" : "s"}`)(episodes.filter((e) => e.topic === t.name).length)}</span></li>`).join("")}</ul>
</div></section>

<section><div class="wrap">
  <div class="section-head"><h2>The physiology underneath</h2><a href="physiology/index.html">All ${chapters.length} chapters</a></div>
  <p>The Physiology Companion explains why the patient behaves the way they do, so that when the case doesn't match the protocol you can still reason your way through it. Every chapter opens with a case and ends with viva questions and model answers. Episodes link to the physiology behind them, and chapters link back to the episodes.</p>
  <ul class="topics">${parts.map((p) => `<li class="topic"><h3><a href="physiology/index.html#part-${p.number}">${esc(p.name)}</a></h3><span class="status">${((n) => `${n} chapters`)(chapters.filter((c) => +c.part === p.number).length)}</span></li>`).join("")}</ul>
</div></section>`,
}));

// Episode index
writeFileSync("dist/episodes/index.html", page({
  title: "Episodes — Cardiac Output", desc: "Every episode of Cardiac Output with essays, takeaways, references and questions.",
  path: "episodes/", nav: "episodes", depth: 1,
  body: `<section><div class="wrap">
  <div class="section-head"><h2>Episodes <small>(${episodes.length})</small></h2></div>
  <div class="toolbar"><input type="search" data-filter placeholder="Search episodes — e.g. ECMO, protamine, TOE" aria-label="Search episodes"></div>
  <ul class="episodes" data-episode-list>${episodes.map((e) => episodeRow(e, "../", true)).join("")}</ul>
  ${subscribe}
</div></section>`,
}));

// Episode pages
for (const e of episodes) {
  const idx = episodes.indexOf(e);
  const newer = episodes[idx - 1], older = episodes[idx + 1];
  writeFileSync(`dist/episodes/${e.slug}.html`, page({
    title: `${e.title} — Cardiac Output`, desc: e.summary.slice(0, 160),
    path: `episodes/${e.slug}.html`, nav: "episodes", depth: 1,
    body: `<article class="ep">
<header class="ep-head"><div class="wrap">
  <p class="meta"><a href="../learn.html#${topics.find((t) => t.name === e.topic)?.id || ""}">${esc(e.topic)}</a> · Episode ${e.number} · ${fmtDate(e.dateObj)} · ${e.duration} min${e.series ? ` · ${esc(e.series)}` : ""}</p>
  <h1>${esc(e.title)}</h1>
  <div class="ep-actions">
    <button class="btn primary play-inline" data-episode="${esc(e.title)}">${icons.play} Listen here</button>
    <a class="btn" href="${e.podbean}" rel="noopener">Open on Podbean</a>
    <a class="btn" href="${SITE.apple}" rel="noopener">Apple Podcasts</a>
    <a class="btn" href="${SITE.spotify}" rel="noopener">Spotify</a>
  </div>
  <div class="player-slot"></div>
</div></header>
<div class="wrap ep-body">
  <div class="note">${((b) => { const k = b.search(/^(::: chapters|## Questions|## References)/m); return k < 0 ? linkTerms(md(b)) : linkTerms(md(b.slice(0, k))) + md(b.slice(k)); })(e.body.replace(/## Key takeaways\n[\s\S]*?(?=\n## |$)/, ""))}</div>
  <aside class="ep-side">
    <h3>Key takeaways</h3>
    <ul class="takeaways">${e.takeaways.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>
    ${e.chapters.length ? `<h3>The physiology behind it</h3>${linkList(e.chapters, (c) => `../physiology/${c.slug}.html`)}` : ""}
  </aside>
</div>
<nav class="wrap ep-nav" aria-label="Episode navigation">
  ${older ? `<a href="${older.slug}.html"><small>Previous</small><br>${esc(older.title)}</a>` : "<span></span>"}
  ${newer ? `<a class="next" href="${newer.slug}.html"><small>Next</small><br>${esc(newer.title)}</a>` : "<span></span>"}
</nav>
</article>`,
  }));
}

// Physiology chapters
for (const [idx, c] of chapters.entries()) {
  const prev = chapters[idx - 1], next = chapters[idx + 1], part = parts.find((p) => p.number === +c.part);
  const [main, refs] = c.body.replace(/## Key points\n[\s\S]*?(?=\n## |$)/, "").split(/^(?=## References$)/m);
  writeFileSync(`dist/physiology/${c.slug}.html`, page({
    title: `${c.title} | Cardiac Output physiology`, desc: c.summary.slice(0, 160),
    path: `physiology/${c.slug}.html`, nav: "physiology", depth: 1,
    body: `<article class="ep">
<header class="ep-head"><div class="wrap">
  <p class="meta"><a href="index.html#part-${part.number}">${esc(part.name)}</a> · Chapter ${c.number}</p>
  <h1>${esc(c.title)}</h1>
  <p class="lede">${inline(c.summary)}</p>
</div></header>
<div class="wrap ep-body">
  <div class="note">${linkChapterRefs(md(main))}
<p class="callout report">This chapter is for education, not clinical guidance. It has been reviewed, but mistakes can slip through. <a href="../about.html?${new URLSearchParams({ type: "Correction", topic: `Physiology chapter ${c.number}: ${c.title}` }).toString().replace(/&/g, "&amp;")}#contact">Report an error</a></p>
${md(refs || "")}</div>
  <aside class="ep-side">
    <h3>Key points</h3>
    <ul class="takeaways">${c.points.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>
    ${c.episodes.length ? `<h3>Hear it on the podcast</h3>${linkList(c.episodes.slice(0, 5), (e) => `../episodes/${e.slug}.html`)}` : ""}
  </aside>
</div>
${c.episodes.length ? `<section class="wrap related"><h2>Hear it on the podcast</h2><ul class="episodes">${c.episodes.slice(0, 5).map((e) => episodeRow(e, "../")).join("")}</ul></section>` : ""}
<nav class="wrap ep-nav" aria-label="Chapter navigation">
  ${prev ? `<a href="${prev.slug}.html"><small>Chapter ${prev.number}</small><br>${esc(prev.title)}</a>` : "<span></span>"}
  ${next ? `<a class="next" href="${next.slug}.html"><small>Chapter ${next.number}</small><br>${esc(next.title)}</a>` : "<span></span>"}
</nav>
</article>`,
  }));
}

// Physiology contents
writeFileSync("dist/physiology/index.html", page({
  title: "Physiology | Cardiac Output", desc: `The Physiology Companion: ${chapters.length} chapters on cardiovascular physiology for cardiothoracic anaesthesia and intensive care.`,
  path: "physiology/", nav: "physiology", depth: 1,
  body: `<section><div class="wrap">
  <div class="section-head"><h2>The Physiology Companion <small>(${chapters.length} chapters)</small></h2></div>
  <p>The podcast walks you through cases. These chapters explain why the patient behaves the way they do, so that when the case doesn't match the protocol you can still reason your way through it. They are written at the depth needed for the FRCA, FFICM and EDIC examinations, and for safe practice on a cardiothoracic unit.</p>
  <p>Each chapter opens with a case, works up from first principles to the bedside, and ends with viva questions and model answers. It is educational material for healthcare professionals, not a clinical protocol: local guidelines and the consultant on call come first.</p>
  <details class="chapters"><summary>Which chapters for which exam?</summary><div class="note wide">${linkChapterRefs(md(readFileSync("content/physiology/exams.md", "utf8")))}</div></details>
  <details class="chapters"><summary>Abbreviations</summary><div class="note wide">${md(readFileSync("content/physiology/abbreviations.md", "utf8"))}</div></details>
  <div class="toolbar"><input type="search" data-filter placeholder="Search chapters, e.g. afterload, Starling, tamponade" aria-label="Search chapters"></div>
  <div data-episode-list>${parts.map((p) => `<div class="part" id="part-${p.number}" data-filter-group><h3>Part ${p.number}. ${esc(p.name)}</h3>
  <ul class="episodes">${chapters.filter((c) => +c.part === p.number).map((c) => chapterRow(c, "../")).join("")}</ul></div>`).join("")}</div>
</div></section>`,
}));

// Learn
writeFileSync("dist/learn.html", page({
  title: "Learn — Cardiac Output", desc: "Episodes grouped by topic, with essays, references and questions for each.",
  path: "learn.html", nav: "learn",
  body: `<section><div class="wrap">
  <h2>Learn</h2>
  <p>The catalogue arranged by topic rather than by date. Each episode page carries the essay, chapters, key takeaways, references and a handful of questions with their reasoning. Companion pairs (the theatre half and the unit half of a subject) sit together, and each topic lists the <a href="physiology/index.html">physiology chapters</a> behind it.</p>
  <ul class="topics">${topics.map((t) => `<li class="topic"><h3><a href="#${t.id}">${esc(t.name)}</a></h3><p>${esc(t.blurb)}</p></li>`).join("")}</ul>
</div></section>
${topics.map((t) => { const eps = episodes.filter((e) => e.topic === t.name).sort((a, b) => a.number - b.number); return `
<section id="${t.id}"><div class="wrap">
  <h2>${esc(t.name)}</h2>
  <p>${esc(t.intro || t.blurb)}</p>
  <ul class="episodes">${eps.map((e) => episodeRow(e, "")).join("")}</ul>
  ${((cs) => cs.length ? `<h3 class="topic-phys">The physiology behind it</h3><ul class="chips">${cs.map((c) => `<li><a href="physiology/${c.slug}.html">${esc(c.title)}</a></li>`).join("")}</ul>` : "")(topicChapters(eps))}
</div></section>`; }).join("")}`,
}));

// About
writeFileSync("dist/about.html", page({
  title: "About and contact — Cardiac Output", desc: "Who makes Cardiac Output, why, and how to suggest a topic.",
  path: "about.html", nav: "about",
  body: readFileSync("templates/about.html", "utf8"),
}));

// Search index for client-side filtering
writeFileSync("dist/data/index.json", JSON.stringify(episodes.map((e) => ({ title: e.title, slug: e.slug, topic: e.topic, summary: e.summary, takeaways: e.takeaways, podbean: e.podbean, date: e.date }))));
console.log(`Built ${episodes.length} episodes and ${chapters.length} physiology chapters → dist/`);
