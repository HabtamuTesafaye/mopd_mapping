/* DPMES System Map renderer.
   Reads window.ATLAS (filled by data/*.js) and builds every view.
   You should not need to edit this file to add a system. */
(function () {
  "use strict";

  const A = window.ATLAS;
  const O = A.overview || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ICON_CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l2.9 2.9 6.1-6.3"/></svg>';
  const ICON_EYE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.6 8s2.4-4.4 6.4-4.4S14.4 8 14.4 8s-2.4 4.4-6.4 4.4S1.6 8 1.6 8z"/><circle cx="8" cy="8" r="1.9"/></svg>';
  const PALETTE = ["--l-1", "--l-2", "--l-3", "--l-4", "--l-5", "--l-6"];

  /* ---------- model ---------- */
  const SYS = new Map();
  A.systems.forEach((s, i) => {
    s.color = `var(${s.line || PALETTE[i % PALETTE.length]})`;
    s.ent = new Map(s.entities.map((e) => [e.id, e]));
    (s.pages || []).forEach((p, j) => (p.key = `p:${s.id}:${j}`));
    (s.roles || []).forEach((r, j) => (r.key = `r:${s.id}:${j}`));
    SYS.set(s.id, s);
  });
  const ORDER = [...(O.order || []).filter((id) => SYS.has(id)), ...A.systems.map((s) => s.id).filter((id) => !(O.order || []).includes(id))];
  const HUB = A.systems.find((s) => s.hub);

  function ent(key) {
    const [sid, eid] = String(key).split(":");
    const s = SYS.get(sid);
    const e = s && s.ent.get(eid);
    return e ? { s, e, key: `${sid}:${eid}` } : null;
  }
  function relations(key) {
    const r = ent(key); if (!r) return { links: [], bridges: [], pages: [] };
    const { s, e } = r;
    const links = [];
    (s.links || []).forEach(([a, b, label]) => {
      if (a === e.id) links.push({ key: `${s.id}:${b}`, label, dir: "out" });
      if (b === e.id) links.push({ key: `${s.id}:${a}`, label, dir: "in" });
    });
    const bridges = [];
    A.bridges.forEach(([a, b, label]) => {
      if (a === key) bridges.push({ key: b, label });
      if (b === key) bridges.push({ key: a, label });
    });
    const pages = (s.pages || []).filter((p) => (p.uses || []).includes(e.id));
    return { links, bridges, pages };
  }

  /* ---------- diagram engine ---------- */
  function wrapText(text, max) {
    const words = String(text).split(" "); const lines = []; let cur = "";
    words.forEach((w) => { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
    if (cur) lines.push(cur); return lines;
  }
  let markerSeq = 0;
  function diagram(nodes, edges, opts = {}) {
    const N = new Map(nodes.map((n) => [n.id, n]));
    const mid = "m" + ++markerSeq;
    const colors = [...new Set(edges.map((e) => (e[3] && e[3].c) || "var(--ink-2)"))];
    let defs = "<defs>" + colors.map((c, i) => `<marker id="${mid}-${i}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:${c}"/></marker>`).join("") + "</defs>";
    let e = "", l = "";
    edges.forEach(([a0, b0, lab, o = {}], idx) => {
      const a = N.get(a0), b = N.get(b0); if (!a || !b) return;
      let d, mx, my;
      if (o.d) { d = o.d; mx = o.lx; my = o.ly; }
      else if (a.x + a.w < b.x || b.x + b.w < a.x) {
        const r = a.x < b.x, x1 = r ? a.x + a.w : a.x, x2 = r ? b.x - 2 : b.x + b.w + 2, y1 = a.y + a.h / 2, y2 = b.y + b.h / 2, c = (x1 + x2) / 2;
        d = `M${x1},${y1} C${c},${y1} ${c},${y2} ${x2},${y2}`; mx = c; my = Math.min(y1, y2) - 8; o = Object.assign({ anchor: "middle", auto: true }, o);
      } else {
        const cx = (Math.max(a.x, b.x) + Math.min(a.x + a.w, b.x + b.w)) / 2, dn = a.y < b.y, y1 = dn ? a.y + a.h : a.y, y2 = dn ? b.y - 2 : b.y + b.h + 2;
        d = `M${cx},${y1} L${cx},${y2}`; mx = cx + 8; my = (y1 + y2) / 2 + 4;
      }
      const c = o.c || "var(--ink-2)";
      const cls = ["edge", o.dash ? "dash" : "", o.key ? "key" : "", o.bridge ? "bridge" : ""].join(" ");
      e += `<path d="${d}" class="${cls}" data-a="${esc(a.key || a.id)}" data-b="${esc(b.key || b.id)}" style="stroke:${c}" ${o.bridge ? "" : `marker-end="url(#${mid}-${colors.indexOf(c)})"`}/>`;
      if (lab && !o.d && o.lx !== undefined) { mx = o.lx; my = o.ly; }
      else if (lab && !o.d) { const p = clearSpot(lab, mx, my, o.anchor || "start", nodes); mx = p[0]; my = p[1]; }
      if (lab) l += `<text class="elabel${o.bridge ? " blabel" : ""}" data-a="${esc(a.key || a.id)}" data-b="${esc(b.key || b.id)}" x="${mx}" y="${my}" text-anchor="${o.anchor || (mx === undefined ? "middle" : (o.d ? "start" : "start"))}">${esc(lab)}</text>`;
    });
    let n = "";
    nodes.forEach((b) => {
      const rx = b.pill ? Math.min(b.h / 2, 26) : 8;
      n += `<g class="node${b.key ? " clickable" : ""}${b.k ? " strong" : ""}" ${b.key ? `data-key="${esc(b.key)}" tabindex="0" role="button" aria-label="${esc(b.t)}"` : ""}>` +
        `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}" class="box${b.fill ? " filled" : ""}"${b.dash ? ' style="stroke-dasharray:5 4"' : ""}/>` +
        (b.c ? `<rect class="mark" x="${b.x + (b.pill ? 16 : 9)}" y="${b.y + (b.pill ? 15 : 11)}" width="3" height="${b.h - (b.pill ? 30 : 22)}" rx="1.5" style="fill:${b.c}"/>` : "") +
        `<text class="nt" x="${b.x + (b.pill ? 28 : 21)}" y="${b.y + 22}">${esc(b.t)}</text>` +
        (b.s || []).map((s, i) => `<text class="ns" x="${b.x + (b.pill ? 28 : 21)}" y="${b.y + 40 + i * 16}">${esc(s)}</text>`).join("") +
        `</g>`;
    });
    return defs + (opts.under || "") + e + n + l;
  }

  /* Move an edge label off any box it would cover: try the spot, then above, below, and to the sides. */
  function clearSpot(lab, x, y, anchor, nodes) {
    const w = String(lab).length * 6.4 + 6, h = 14;
    const box = (cx, cy) => { const left = anchor === "middle" ? cx - w / 2 : anchor === "end" ? cx - w : cx; return [left, cy - h + 3, left + w, cy + 3]; };
    const hits = (b) => nodes.some((n) => b[0] < n.x + n.w + 2 && b[2] > n.x - 2 && b[1] < n.y + n.h + 2 && b[3] > n.y - 2);
    const tries = [[x, y], [x, y - 12], [x, y + 20], [x, y - 24], [x + w / 2 + 6, y], [x - w / 2 - 6, y], [x, y + 32]];
    for (const t of tries) if (!hits(box(t[0], t[1]))) return t;
    return [x, y];
  }
  function systemNodes(s, ox = 0, oy = 0) {
    return s.entities.map((e) => ({
      id: e.id, key: `${s.id}:${e.id}`, x: e.x + ox, y: e.y + oy, w: e.w, h: e.h, t: e.name, s: e.sub || [],
      c: s.color, k: e.key, dash: e.dash, pill: e.kind === "role"
    }));
  }
  function systemEdges(s, prefix) {
    return (s.links || []).map(([a, b, lab, o = {}]) => [prefix ? `${s.id}:${a}` : a, prefix ? `${s.id}:${b}` : b, lab, Object.assign({ c: o.key ? "var(--ink)" : "var(--ink-2)" }, o)]);
  }

  /* ---------- views ---------- */
  const main = $("#main");
  const lines = $("#lines");

  lines.innerHTML =
    `<a href="#atlas" data-nav="atlas"><span class="sw all" aria-hidden="true"></span>Atlas</a>` +
    `<a href="#overview" data-nav="overview"><span class="sw hub" aria-hidden="true"></span>Big picture</a>` +
    ORDER.map((id) => { const s = SYS.get(id); return `<a href="#sys-${id}" data-nav="sys-${id}"><span class="sw" style="--c:${s.color}" aria-hidden="true"></span>${esc(s.name)}</a>`; }).join("");

  main.innerHTML = atlasView() + overviewView() + ORDER.map((id) => systemView(SYS.get(id))).join("");

  function atlasView() {
    return `<section class="view" id="atlas" aria-labelledby="atlas-h">
      <div class="wrap intro">
        <h1 id="atlas-h">Find your way around ${A.systems.length} systems</h1>
        <p>Each colour is one system and each box is one of its parts. Dashed lines show a link between systems: the same thing in another system, or data one system reads from another. Click a box to see what it is and what it does, or search for a page, role or part.</p>
      </div>
      <div class="atlas" id="atlasBox">
        <div class="finder">
          <label class="vh" for="q">Find a page, role or part</label>
          <input id="q" type="search" autocomplete="off" placeholder="Find a page, role or part, like data entry">
          <ul class="results" id="results" role="listbox" hidden></ul>
        </div>
        <div class="zoom" role="group" aria-label="Map zoom">
          <button type="button" data-z="in" aria-label="Zoom in">+</button>
          <button type="button" data-z="out" aria-label="Zoom out">&minus;</button>
          <button type="button" data-z="fit">Show all</button>
        </div>
        <div class="key" aria-hidden="true">
          ${ORDER.map((id) => `<span><i style="--c:${SYS.get(id).color}"></i>${esc(SYS.get(id).name)}</span>`).join("")}
          <span><i class="b"></i>Link to another system</span>
        </div>
        <svg id="map" role="group" aria-label="Map of all systems"></svg>
      </div>
    </section>`;
  }

  function connectionsBlock() {
    const C = O.connections; if (!C) return "";
    const rows = C.items.map((it) => {
      const a = SYS.get(it.from), b = it.to ? SYS.get(it.to) : null;
      const name = (s, id) => `<span class="csys" style="--c:${s ? s.color : "var(--ink-2)"}"><span class="sw" aria-hidden="true"></span>${esc(s ? s.name : id)}</span>`;
      return `<li><span class="cpair">${name(a, it.from)}${b ? `<span class="carrow" aria-hidden="true">to</span>${name(b, it.to)}` : ""}</span><span class="cstat">${esc(it.status)}</span><p>${esc(it.text)}</p></li>`;
    }).join("");
    return `<section class="block" id="overview-connections"><h2>What is connected today</h2>
      <p class="lead">${esc(C.lead)}</p><ul class="calc links">${rows}</ul></section>`;
  }

  function performanceBlock() {
    const P = O.performance; if (!P) return "";
    const keys = P.keys.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("");
    const sides = P.sides.map((x) => `<div class="side2"><h4>${esc(x.title)}</h4><p>${esc(x.text)}</p></div>`).join("");
    const calc = P.calc.map((c) => { const s = SYS.get(c.system); return `<li><span class="csys" style="--c:${s ? s.color : "var(--ink-2)"}"><span class="sw" aria-hidden="true"></span>${esc(s ? s.name : c.system)}</span><span class="cstat">${esc(c.status)}</span><p>${esc(c.text)}</p></li>`; }).join("");
    const checks = P.checks.map((c) => `<li>${esc(c)}</li>`).join("");
    const needs = P.needs.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("");
    const list = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
    const obs = (P.observed || []).map((x) => `<li>${esc(x)}</li>`).join("");
    return `<section class="block" id="overview-performance"><h2>Performance and time-series data</h2>
      <p class="lead">${esc(P.lead)}</p>
      <h3 class="grp">How it works today</h3>
      <p class="verdict">${esc(P.headline)}</p>
      <h3 class="sub">What links them</h3><ul class="keys">${keys}</ul>
      <h3 class="sub">Two records, two jobs</h3><div class="sides2">${sides}</div>
      <h3 class="sub">How performance is calculated</h3><ul class="calc">${calc}</ul>
      ${obs ? `<h3 class="sub">What the screens show about the link</h3><ul class="cautions">${obs}</ul>` : ""}
      <h3 class="sub">How to check it yourself</h3><ol class="checks">${checks}</ol>
      <h3 class="sub">Still to confirm in the source code</h3><ul class="cautions">${list(P.unknown)}</ul>
      <h3 class="grp">Ideas to consider, not how it works today</h3>
      ${P.ideasNote ? `<p class="note">${esc(P.ideasNote)}</p>` : ""}
      <h3 class="sub">What it would take for time-series data to represent organization performance</h3><ol class="needs">${needs}</ol>
      <ul class="cautions">${list(P.cautions)}</ul>
      ${P.evidence ? `<h3 class="sub">Using time-series data as evidence</h3>
        <p class="lead">${esc(P.evidence.lead)}</p>
        <div class="sides2"><div class="side2"><h4>It would work when</h4><ul>${list(P.evidence.works)}</ul></div><div class="side2"><h4>It would not work when</h4><ul>${list(P.evidence.limits)}</ul></div></div>
        <p class="rule"><b>Possible rule.</b> ${esc(P.evidence.rule)}</p>
        <p class="note">${esc(P.evidence.independence)}</p>` : ""}
    </section>`;
  }

  function overviewView() {
    const cards = ORDER.map((id) => {
      const s = SYS.get(id);
      return `<a class="qcard" href="#sys-${id}" style="--c:${s.color}">
        <span class="qsys">${esc(s.name)}<small>${esc(s.audience || "")}</small></span>
        <span class="qq">${esc(s.question)}</span>
        <span class="qt">${esc(s.summary)}</span>
        ${s.gaps ? `<span class="qgap"><b>Falls short</b> ${esc(s.gaps)}</span>` : ""}
        ${s.adds ? `<span class="qadd"><b>Adds</b> ${esc(s.adds)}</span>` : ""}
      </a>`;
    }).join("");
    const ba = (O.beforeAfter || []).map(([b, a]) => `<tr><td>${esc(b)}</td><td class="arrow" aria-hidden="true">&rarr;</td><td>${esc(a)}</td></tr>`).join("");
    const tracks = (O.tracks || []).map((t) => {
      const s = SYS.get(t.system);
      return `<div class="track" style="--c:${s ? s.color : "var(--ink-2)"}"><h3>${esc(t.title)}</h3><p class="asks">${esc(t.asks)}</p>
        <ol class="rail">${t.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>`;
    }).join("");
    const levels = (O.levels || []).map(([n, t], i) => `<li style="--i:${i}"><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("");
    return `<section class="view" id="overview" hidden aria-labelledby="ov-h">
      <div class="wrap">
        <div class="idea">
          <h1 id="ov-h">${esc(O.idea ? O.idea.headline : "How the systems fit together")}</h1>
          <p>${esc(O.idea ? O.idea.text : "")}</p>
        </div>
        <section class="block" id="overview-questions"><h2>What each system answers</h2><div class="qgrid">${cards}</div></section>
        ${connectionsBlock()}
        <section class="block" id="overview-dots"><h2>Where each part ends up</h2>
          <p class="lead">Each row is one part of ${HUB ? esc(HUB.name) : "the hub"}, with the parts of the older systems that feed it. Click any box for details.</p>
          <div class="frame scroll"><svg id="dots" role="group" aria-label="Where each part of the older systems lives in the hub"></svg></div>
          ${(O.notCarried || []).length ? `<p class="note">Not carried over yet: ${O.notCarried.map(esc).join(", ")}.</p>` : ""}
          ${O.standalone ? `<p class="note">${esc(O.standalone)}</p>` : ""}
        </section>
        <section class="block" id="overview-change"><h2>What changes</h2>
          <div class="frame scroll"><table class="ba"><thead><tr><th>Before</th><th></th><th>After</th></tr></thead><tbody>${ba}</tbody></table></div>
        </section>
        <section class="block" id="overview-tracks"><h2>Two kinds of tracking</h2><div class="tracks">${tracks}</div></section>
        ${performanceBlock()}
        <section class="block" id="overview-levels"><h2>From federal to woreda</h2>
          <p class="lead">A role is granted at one organization, for that organization alone or for everything below it. That is what lets a woreda enter data, its own validator check it, and the level above approve it.</p>
          <ol class="ladder">${levels}</ol>
        </section>
      </div>
    </section>`;
  }

  function systemView(s) {
    const id = s.id;
    const facts = [
      ["Built for", s.audience], ["Used by", s.users], s.gaps ? ["Falls short", s.gaps] : null, s.adds ? ["Adds", s.adds] : null, ["Built with", s.stack]
    ].filter((x) => x && x[1]);
    const sub = [["model", "Data model"], ["flows", "How work flows"], ...(s.extras || []).map((x, i) => [`x${i}`, x.title]), ["pages", "Pages"], ["roles", "Roles"], ...(s.matrix ? [["access", "Who sees what"]] : [])];
    const flows = (s.flows || []).map((f) => `<div class="flow"><h3>${esc(f.title)}</h3><ol class="steps">${f.steps.map((st) =>
      `<li><span class="who">${esc(st.who)}</span><b>${esc(st.title)}</b><span>${esc(st.text)}</span></li>`).join("")}</ol></div>`).join("");
    const groups = [...new Set((s.pages || []).map((p) => p.group))];
    const pages = groups.map((g) => `<div class="pgroup"><h3>${esc(g)}</h3><ul>${s.pages.filter((p) => p.group === g).map((p) =>
      `<li><button type="button" data-open="${p.key}"><b>${esc(p.name)}</b><span>${esc(p.is)}</span>${p.change && p.change.length ? `<em>Changes data</em>` : `<em class="ro">Read only</em>`}</button></li>`).join("")}</ul></div>`).join("");
    const fams = [...new Set((s.roles || []).map((r) => r.family || ""))];
    const roles = fams.map((f) => `<div class="rfam">${f ? `<h3>${esc(f)}</h3>` : ""}<ul>${s.roles.filter((r) => (r.family || "") === f).map((r) =>
      `<li><b>${esc(r.name)}</b><span>${esc(r.text)}</span></li>`).join("")}</ul></div>`).join("");
    const extras = (s.extras || []).map((x, i) => `<section class="block" id="sys-${id}-x${i}"><h2>${esc(x.title)}</h2>${x.html}</section>`).join("");
    return `<section class="view sys" id="sys-${id}" hidden style="--c:${s.color}" aria-labelledby="sys-${id}-h">
      <div class="wrap">
        <div class="syshead">
          <h1 id="sys-${id}-h">${esc(s.name)}</h1>
          <p class="q">${esc(s.question)}</p>
          <p class="sum">${esc(s.summary)}</p>
          <dl class="facts">${facts.map(([k, v]) => `<div${k === "Falls short" ? ' class="gap"' : ""}><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </div>
        <nav class="subnav" aria-label="${esc(s.name)} sections">${sub.map(([k, t]) => `<a href="#sys-${id}-${k}">${esc(t)}</a>`).join("")}</nav>
        <section class="block" id="sys-${id}-model"><h2>Data model</h2><p class="lead">Click any box to see what it is, what it does and where it lives in the other systems.</p>
          <div class="frame scroll"><svg id="er-${id}" role="group" aria-label="${esc(s.name)} data model"></svg></div></section>
        <section class="block" id="sys-${id}-flows"><h2>How work flows</h2>${flows}</section>
        ${extras}
        <section class="block" id="sys-${id}-pages"><h2>Pages</h2><p class="lead">What each screen is for. Click one for details.</p><div class="pages">${pages}</div></section>
        <section class="block" id="sys-${id}-roles"><h2>Roles</h2><div class="roles">${roles}</div></section>
        ${s.matrix ? `<section class="block" id="sys-${id}-access"><h2>Who sees what</h2><p class="lead acc-key"><span class="acc act">${ICON_CHECK}</span> can open the page and act on it <span class="acc see">${ICON_EYE}</span> can open it to view only. Empty means the page is hidden for that role.</p><div class="frame scroll"><table class="matrix">${matrix(s)}</table></div></section>` : ""}
      </div>
    </section>`;
  }

  function matrix(s) {
    const cols = s.matrix;
    const groups = [...new Set(s.pages.map((p) => p.group))];
    return `<thead><tr><th>Page</th>${cols.map(([, n]) => `<th>${esc(n)}</th>`).join("")}</tr></thead><tbody>` +
      groups.map((g) => `<tr class="grp"><th colspan="${cols.length + 1}">${esc(g)}</th></tr>` + s.pages.filter((p) => p.group === g).map((p) =>
        `<tr><td><button type="button" data-open="${p.key}">${esc(p.name)}</button></td>${cols.map(([k, n]) => {
          const a = (p.access || {})[k];
          return `<td>${a === "F" ? `<span class="acc act" title="${esc(n)} can act">${ICON_CHECK}<span class="vh">Can act</span></span>` : a === "V" ? `<span class="acc see" title="${esc(n)} can view">${ICON_EYE}<span class="vh">View only</span></span>` : ""}</td>`;
        }).join("")}</tr>`).join("")).join("") + "</tbody>";
  }

  /* Shrink any title or detail line that is wider than its box (runs once per svg, when visible). */
  function fitText(svg) {
    if (!svg || svg.dataset.fitted || !svg.getBoundingClientRect().width) return;
    $$(".node", svg).forEach((g) => {
      const r = g.querySelector("rect"); if (!r) return;
      const max = +r.getAttribute("width") - (+r.getAttribute("rx") > 8 ? 42 : 32);
      $$("text", g).forEach((t) => {
        const len = t.getComputedTextLength(); if (len <= max) return;
        const fs = parseFloat(getComputedStyle(t).fontSize);
        t.style.fontSize = Math.max(9, (fs * max) / len).toFixed(2) + "px";
      });
    });
    svg.dataset.fitted = "1";
  }
  /* ---------- per-system diagrams ---------- */
  A.systems.forEach((s) => {
    const svg = $(`#er-${s.id}`); if (!svg) return;
    const [W, H] = s.size || [1000, 600];
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.style.minWidth = Math.min(W, 860) + "px";
    svg.innerHTML = diagram(systemNodes(s), systemEdges(s, false).map((e) => { const o = Object.assign({}, e[3]); return [e[0], e[1], e[2], o]; }));
  });

  /* ---------- connect-the-dots (generic: any number of systems around one hub) ---------- */
  (function dots() {
    const svg = $("#dots"); if (!svg || !HUB) return;
    const cols = ORDER.filter((id) => id === HUB.id || A.bridges.some(([s, b]) => s.startsWith(id + ":") && b.startsWith(HUB.id + ":"))); const CW = 300, GAP = 120, TOP = 64;
    const x = (i) => i * (CW + GAP);
    const rows = []; const used = new Set();
    HUB.entities.forEach((he) => {
      const hk = `${HUB.id}:${he.id}`;
      const src = A.bridges.filter(([, b]) => b === hk).map(([a]) => a);
      if (!src.length) return;
      src.forEach((k) => used.add(k));
      rows.push({ hub: hk, src });
    });
    const nodes = [], edges = [];
    let y = TOP;
    rows.forEach((r, ri) => {
      const cells = {};
      cols.forEach((sid) => {
        if (sid === HUB.id) { const e = ent(r.hub).e; cells[sid] = { names: [e.name], key: r.hub, sub: e.sub && e.sub[0] }; return; }
        const ks = r.src.filter((k) => k.startsWith(sid + ":"));
        if (ks.length) cells[sid] = { names: ks.map((k) => ent(k).e.name), key: ks[0] };
      });
      const hgt = Math.max(46, ...Object.values(cells).map((c) => 22 + wrapText(c.names.join(", "), 34).length * 17 + (c.sub ? 14 : 0)));
      cols.forEach((sid, ci) => {
        const c = cells[sid]; if (!c) return;
        const s = SYS.get(sid); const ls = wrapText(c.names.join(", "), 34);
        nodes.push({ id: `${ri}-${sid}`, key: c.key, x: x(ci), y, w: CW, h: hgt, t: ls[0], s: [...ls.slice(1), ...(c.sub ? [c.sub] : [])], c: s.color, k: sid === HUB.id });
        if (sid !== HUB.id) {
          const hi = cols.indexOf(HUB.id), far = Math.abs(ci - hi) > 1;
          let o = { c: "var(--ink-2)" };
          if (far) {
            /* Not next to the hub: run along the gap under this row so the line never crosses the boxes in between. */
            const right = ci > hi, yg = y + hgt + 7;
            const sx = right ? x(ci) : x(ci) + CW, sy = y + hgt - 10;
            const hx = right ? x(hi) + CW + 2 : x(hi) - 2, hy = y + hgt - 10, k = right ? -1 : 1;
            o.d = `M${sx},${sy} C${sx + k * 20},${sy} ${sx + k * 20},${yg} ${sx + k * 40},${yg} L${hx - k * 40},${yg} C${hx - k * 20},${yg} ${hx - k * 20},${hy} ${hx},${hy}`;
          }
          edges.push([`${ri}-${sid}`, `${ri}-${HUB.id}`, "", o]);
        }
      });
      y += hgt + 14;
    });
    const fresh = HUB.entities.filter((e) => !rows.some((r) => r.hub === `${HUB.id}:${e.id}`) && !A.bridges.some(([a]) => a === `${HUB.id}:${e.id}`));
    if (fresh.length) {
      const hi = cols.indexOf(HUB.id); const ls = wrapText(fresh.map((e) => e.name).join(", "), 34);
      nodes.push({ id: "fresh", key: `${HUB.id}:${fresh[0].id}`, x: x(hi), y, w: CW, h: 22 + ls.length * 17 + 16, t: "New here", s: ls, c: HUB.color, fill: true });
      y += 22 + ls.length * 17 + 30;
    }
    const W = x(cols.length - 1) + CW;
    const heads = cols.map((sid, ci) => `<text class="colhead" x="${x(ci)}" y="30" style="fill:${SYS.get(sid).color}">${esc(SYS.get(sid).name)}</text>`).join("");
    svg.setAttribute("viewBox", `-4 0 ${W + 8} ${y + 6}`);
    svg.style.minWidth = "880px";
    svg.innerHTML = diagram(nodes, edges, { under: heads });
  })();

  /* ---------- atlas map ---------- */
  const map = $("#map"), box = $("#atlasBox");
  const CL_GAP = 300, CL_TOP = 140;
  let totalW = 0, totalH = 0;
  const offsets = new Map();
  (function buildMap() {
    let ox = 0, under = "", nodes = [], edges = [];
    ORDER.forEach((id) => {
      const s = SYS.get(id); const [W, H] = s.size || [1000, 600];
      offsets.set(id, ox);
      under += `<rect class="cluster" x="${ox - 30}" y="${CL_TOP - 100}" width="${W + 60}" height="${H + 130}" rx="22" style="stroke:${s.color}"/>` +
        `<text class="ctitle" x="${ox}" y="${CL_TOP - 52}" style="fill:${s.color}">${esc(s.name)}</text>` +
        `<text class="cq" x="${ox}" y="${CL_TOP - 24}">${esc(s.question)}</text>`;
      nodes = nodes.concat(systemNodes(s, ox, CL_TOP).map((n) => Object.assign(n, { id: n.key })));
      edges = edges.concat(systemEdges(s, true).map(([a, b, lab, o]) => {
        const oo = Object.assign({}, o);
        if (oo.d) oo.d = shiftPath(oo.d, ox, CL_TOP);
        if (oo.lx !== undefined) { oo.lx += ox; oo.ly += CL_TOP; }
        return [a, b, lab, oo];
      }));
      ox += W + CL_GAP;
      totalH = Math.max(totalH, CL_TOP + H + 40);
    });
    totalW = ox - CL_GAP;
    const N = new Map(nodes.map((n) => [n.key, n]));
    A.bridges.forEach(([a, b, lab]) => {
      const na = N.get(a), nb = N.get(b); if (!na || !nb) return;
      const r = na.x < nb.x; const x1 = r ? na.x + na.w + 8 : na.x - 8, x2 = r ? nb.x - 8 : nb.x + nb.w + 8, y1 = na.y + na.h - Math.min(14, na.h * 0.25), y2 = nb.y + nb.h - Math.min(14, nb.h * 0.25);
      const dx = Math.max(120, Math.abs(x2 - x1) * 0.45) * (r ? 1 : -1);
      edges.push([a, b, lab, { bridge: true, dash: true, c: "var(--ink-2)", d: `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`, lx: (x1 + x2) / 2, ly: (y1 + y2) / 2 - 6, anchor: "middle" }]);
      under += `<circle class="xfer" cx="${x1}" cy="${y1}" r="5" data-a="${esc(a)}" data-b="${esc(b)}"/><circle class="xfer" cx="${x2}" cy="${y2}" r="5" data-a="${esc(a)}" data-b="${esc(b)}"/>`;
    });
    map.innerHTML = diagram(nodes, edges, { under });
  })();
  function shiftPath(d, dx, dy) {
    let i = 0; return d.replace(/-?\d+(\.\d+)?/g, (n) => String(+n + (i++ % 2 === 0 ? dx : dy)));
  }

  const vb = { x: 0, y: 0, w: 1, h: 1 };
  const setVB = () => map.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  function fit() {
    const r = map.getBoundingClientRect(); if (!r.width) return;
    const pad = 60, bw = totalW + pad * 2, bh = totalH + pad;
    const s = Math.max(bw / r.width, bh / r.height);
    vb.w = r.width * s; vb.h = r.height * s; vb.x = -pad - (vb.w - bw) / 2; vb.y = -(vb.h - bh) / 2; setVB();
  }
  /* First view: the hub system, readable, with neighbours peeking in at the sides. */
  function home() {
    const id = HUB ? HUB.id : ORDER[0]; const s = SYS.get(id); const [W, H] = s.size || [1000, 600];
    const r = map.getBoundingClientRect(); if (!r.width) return;
    const pad = 140, bw = W + pad * 2, bh = H + 220;
    const sc = Math.max(bw / r.width, bh / r.height);
    vb.w = r.width * sc; vb.h = r.height * sc;
    vb.x = offsets.get(id) + W / 2 - vb.w / 2; vb.y = CL_TOP - 130 + bh / 2 - vb.h / 2 + 20; setVB();
  }
  function zoomAt(f, cx, cy) {
    const r = map.getBoundingClientRect();
    const px = cx === undefined ? 0.5 : (cx - r.left) / r.width, py = cy === undefined ? 0.5 : (cy - r.top) / r.height;
    const nw = Math.min(Math.max(vb.w * f, 380), (totalW + 400) * 2.2), k = nw / vb.w;
    vb.x += vb.w * px * (1 - k); vb.y += vb.h * py * (1 - k); vb.w = nw; vb.h *= k; setVB();
  }
  function centerOn(key, width = 1500) {
    const g = map.querySelector(`.node[data-key="${CSS.escape(key)}"] rect`); if (!g) return;
    const x = +g.getAttribute("x") + +g.getAttribute("width") / 2, y = +g.getAttribute("y") + +g.getAttribute("height") / 2;
    const r = map.getBoundingClientRect(); const s = width / r.width;
    vb.w = width; vb.h = r.height * s; vb.x = x - vb.w / 2; vb.y = y - vb.h / 2; setVB();
  }
  map.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }, { passive: false });
  let drag = null;
  map.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, moved: false }; });
  map.addEventListener("pointermove", (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) { drag.moved = true; try { map.setPointerCapture(e.pointerId); } catch (_) {} map.classList.add("grabbing"); }
    const s = vb.w / map.getBoundingClientRect().width; vb.x = drag.vx - dx * s; vb.y = drag.vy - dy * s; setVB();
  });
  const endDrag = () => { if (drag && drag.moved) map.dataset.justDragged = "1"; drag = null; map.classList.remove("grabbing"); setTimeout(() => delete map.dataset.justDragged, 0); };
  map.addEventListener("pointerup", endDrag); map.addEventListener("pointercancel", endDrag);
  $$(".zoom button").forEach((b) => b.addEventListener("click", () => { const z = b.dataset.z; if (z === "fit") fit(); else zoomAt(z === "in" ? 1 / 1.4 : 1.4); }));
  new ResizeObserver(() => { if (!map.dataset.inited && map.getBoundingClientRect().width) { map.dataset.inited = "1"; home(); } }).observe(map);

  /* highlight a part and everything connected to it, in any svg */
  function highlight(svg, key) {
    if (!svg) return;
    svg.classList.toggle("focus", !!key);
    $$(".hl", svg).forEach((el) => el.classList.remove("hl"));
    if (!key) return;
    const near = new Set([key]);
    $$("[data-a]", svg).forEach((el) => { if (el.dataset.a === key || el.dataset.b === key) { el.classList.add("hl"); near.add(el.dataset.a); near.add(el.dataset.b); } });
    $$(".node[data-key]", svg).forEach((n) => { if (near.has(n.dataset.key)) n.classList.add("hl"); });
    const sel = svg.querySelector(`.node[data-key="${CSS.escape(key)}"]`); if (sel) sel.classList.add("sel", "hl");
    $$(".node.sel", svg).forEach((n) => { if (n !== sel) n.classList.remove("sel"); });
  }

  /* ---------- detail panel ---------- */
  const panel = $("#panel"), body = $("#panelBody");
  let lastFocus = null;
  function openPanel(html) {
    body.innerHTML = html; panel.hidden = false; document.body.classList.add("has-panel");
    lastFocus = document.activeElement; body.scrollTop = 0;
    requestAnimationFrame(() => { const h = body.querySelector("h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } });
  }
  function closePanel() {
    panel.hidden = true; document.body.classList.remove("has-panel");
    $$("svg.focus").forEach((s) => highlight(s, null));
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $("#panelClose").addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) closePanel(); });

  const sysTag = (s) => `<a class="ptag" href="#sys-${s.id}" style="--c:${s.color}"><span class="sw" aria-hidden="true"></span>${esc(s.name)}</a>`;
  const entBtn = (k, extra = "") => { const r = ent(k); return r ? `<button type="button" class="chip" data-open="e:${r.key}" style="--c:${r.s.color}">${esc(r.e.name)}${extra}</button>` : ""; };

  function showEntity(key) {
    const r = ent(key); if (!r) return; const { s, e } = r; const rel = relations(key);
    const links = rel.links.map((l) => `<li>${entBtn(l.key)}<span>${esc(l.dir === "out" ? (l.label || "connects to") : (l.label ? `${l.label} (from)` : "connected from"))}</span></li>`).join("");
    const br = rel.bridges.map((b) => `<li>${entBtn(b.key)}<span>${esc(b.label || "")} in ${esc(ent(b.key).s.name)}</span></li>`).join("");
    const pg = rel.pages.map((p) => `<li><button type="button" class="chip plain" data-open="${p.key}">${esc(p.name)}</button></li>`).join("");
    openPanel(`${sysTag(s)}<h2>${esc(e.name)}</h2><p class="kind">${e.kind === "role" ? "A role" : "A part of the data"}${e.key ? ", central to this system" : ""}</p>
      ${e.is ? `<h3>What it is</h3><p>${esc(e.is)}</p>` : ""}${e.does ? `<h3>What it does</h3><p>${esc(e.does)}</p>` : ""}
      ${links ? `<h3>Connected to</h3><ul class="rel">${links}</ul>` : ""}
      ${br ? `<h3>In the other systems</h3><ul class="rel">${br}</ul>` : `<h3>In the other systems</h3><p class="muted">No counterpart found yet.</p>`}
      ${pg ? `<h3>Pages that use it</h3><ul class="rel">${pg}</ul>` : ""}
      <p class="go"><a href="#find-${s.id}-${e.id}">Show on the Atlas</a><a href="#sys-${s.id}-model">Open ${esc(s.name)} diagram</a></p>`);
    highlight(map, key); highlight($(`#er-${s.id}`), key);
  }
  function showPage(k) {
    const [, sid, j] = k.split(":"); const s = SYS.get(sid); const p = s && s.pages[+j]; if (!p) return;
    const cols = s.matrix ? Object.fromEntries(s.matrix) : null;
    const act = cols ? Object.entries(p.access || {}).filter(([, v]) => v === "F").map(([c]) => cols[c]) : [];
    const view = cols ? Object.entries(p.access || {}).filter(([, v]) => v === "V").map(([c]) => cols[c]) : [];
    openPanel(`${sysTag(s)}<h2>${esc(p.name)}</h2><p class="kind">A page in ${esc(p.group)}</p>
      <h3>What it's for</h3><p>${esc(p.is)}</p>
      ${(p.view || []).length ? `<h3>You can see</h3><ul class="tags">${p.view.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>` : ""}
      <h3>Changes data</h3>${(p.change || []).length ? `<ul class="tags warn">${p.change.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>` : `<p class="muted">No. This page is read only.</p>`}
      ${cols ? `<h3>Who can act</h3><p>${act.length ? esc(act.join(", ")) : "Nobody, view only."}</p>${view.length ? `<h3>Who can view</h3><p>${esc(view.join(", "))}</p>` : ""}` : ""}
      ${(p.uses || []).length ? `<h3>Parts it works with</h3><ul class="rel">${p.uses.map((u) => `<li>${entBtn(`${s.id}:${u}`)}</li>`).join("")}</ul>` : ""}`);
  }
  function showRole(k) {
    const [, sid, j] = k.split(":"); const s = SYS.get(sid); const r = s && s.roles[+j]; if (!r) return;
    openPanel(`${sysTag(s)}<h2>${esc(r.name)}</h2><p class="kind">A role${r.family ? ` in ${esc(r.family)}` : ""}</p><p>${esc(r.text)}</p>`);
  }
  function open(k) {
    if (k.startsWith("e:")) showEntity(k.slice(2));
    else if (k.startsWith("p:")) showPage(k);
    else if (k.startsWith("r:")) showRole(k);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]"); if (b) { e.preventDefault(); open(b.dataset.open); return; }
    const n = e.target.closest(".node[data-key]");
    if (n) { if (map.dataset.justDragged) return; showEntity(n.dataset.key); }
  });
  document.addEventListener("keydown", (e) => {
    const n = e.target.closest && e.target.closest(".node[data-key]");
    if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showEntity(n.dataset.key); }
  });

  /* ---------- search ---------- */
  const INDEX = [];
  A.systems.forEach((s) => {
    s.entities.forEach((e) => INDEX.push({ k: `e:${s.id}:${e.id}`, name: e.name, type: e.kind === "role" ? "Role" : "Part", s, hay: [e.name, ...(e.sub || []), e.is, e.does].join(" ").toLowerCase() }));
    (s.pages || []).forEach((p) => INDEX.push({ k: p.key, name: p.name, type: "Page", s, hay: [p.name, p.group, p.is, ...(p.view || []), ...(p.change || [])].join(" ").toLowerCase() }));
    (s.roles || []).forEach((r) => INDEX.push({ k: r.key, name: r.name, type: "Role", s, hay: [r.name, r.family, r.text].join(" ").toLowerCase() }));
  });
  const q = $("#q"), res = $("#results");
  q.addEventListener("input", () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { res.hidden = true; res.innerHTML = ""; return; }
    const hits = INDEX.filter((i) => words.every((w) => i.hay.includes(w)))
      .sort((a, b) => (b.name.toLowerCase().includes(words[0]) - a.name.toLowerCase().includes(words[0])) || a.name.localeCompare(b.name)).slice(0, 9);
    res.innerHTML = hits.length ? hits.map((h, i) => `<li role="option"><button type="button" data-pick="${h.k}" style="--c:${h.s.color}"><span class="sw" aria-hidden="true"></span><b>${esc(h.name)}</b><small>${h.type} in ${esc(h.s.name)}</small></button></li>`).join("")
      : `<li class="none">Nothing matches "${esc(q.value)}". Try a shorter word, like entry or report.</li>`;
    res.hidden = false;
  });
  q.addEventListener("keydown", (e) => { if (e.key === "Enter") { const f = res.querySelector("[data-pick]"); if (f) f.click(); } if (e.key === "Escape") { res.hidden = true; } });
  res.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    const k = b.dataset.pick; res.hidden = true;
    if (k.startsWith("e:")) { const [, sid, eid] = k.split(":"); location.hash = `find-${sid}-${eid}`; } else open(k);
  });

  /* ---------- routing ---------- */
  function show(viewId) {
    $$("main > section.view").forEach((v) => (v.hidden = v.id !== viewId));
    $$("[data-nav]").forEach((a) => a.setAttribute("aria-current", a.dataset.nav === viewId ? "page" : "false"));
    document.body.dataset.view = viewId;
    requestAnimationFrame(() => $$(`#${viewId} svg`).forEach(fitText));
    if (viewId === "atlas" && !map.dataset.inited && map.getBoundingClientRect().width) { map.dataset.inited = "1"; home(); }
  }
  function route() {
    const h = decodeURIComponent((location.hash || "#atlas").slice(1));
    if (h.startsWith("find-")) {
      const [sid, ...rest] = h.slice(5).split("-"); const key = `${sid}:${rest.join("-")}`;
      show("atlas"); requestAnimationFrame(() => { if (!map.dataset.inited) { map.dataset.inited = "1"; fit(); } centerOn(key); showEntity(key); });
      return;
    }
    const el = document.getElementById(h);
    if (!el) { show("atlas"); return; }
    const v = el.closest("main > section.view"); show(v ? v.id : "atlas");
    if (v && el !== v) requestAnimationFrame(() => el.scrollIntoView({ block: "start" })); else window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route); route();

  /* ---------- theme switch: auto, light, dark ---------- */
  const themeBtn = $("#theme"), label = themeBtn.querySelector(".theme-label");
  const names = { auto: "Auto", light: "Light", dark: "Dark" };
  function getTheme() { return document.documentElement.dataset.theme || "auto"; }
  function setTheme(t) {
    if (t === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    try { if (t === "auto") localStorage.removeItem("atlas-theme"); else localStorage.setItem("atlas-theme", t); } catch (e) {}
    label.textContent = names[t]; themeBtn.dataset.mode = t;
    themeBtn.setAttribute("aria-label", `Colour theme: ${names[t]}. Click to change.`);
  }
  setTheme(getTheme());
  themeBtn.addEventListener("click", () => { const order = ["auto", "light", "dark"]; setTheme(order[(order.indexOf(getTheme()) + 1) % 3]); });
})();
