/* UI core: icons, formatting, shell, router, overlays, events */
"use strict";
const IC = {
  dash: "M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10", plate: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5", doc: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7", gavel: "M14 13l-8 8M9 3l6 6M5 7l6 6M13 5l6 6M3 21h8", tow: "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  card: "M2 6h20v12H2zM2 10h20", clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2", chart: "M4 20V10M10 20V4M16 20v-8M22 20H2", cog: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5", bell: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4", menu: "M3 6h18M3 12h18M3 18h18", x: "M6 6l12 12M18 6L6 18", chevD: "M6 9l6 6 6-6", chevR: "M9 6l6 6-6 6", plus: "M12 5v14M5 12h14", dots: "M12 6v.01M12 12v.01M12 18v.01", download: "M12 4v12M7 11l5 5 5-5M4 20h16", filter: "M3 5h18l-7 8v6l-4 2v-8z",
  check: "M5 12l5 5 9-10", alert: "M12 3l10 18H2zM12 10v5M12 18v.01", info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.01", lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0", users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M17 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 4 6", star: "M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 18.1 5.6 21.7 7 14.5 1.7 9.5l7.2-.9z",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4", trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13", mail: "M3 5h18v14H3zM3 7l9 7 9-7", sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5", moon: "M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z", out: "M10 4H4v16h6M16 8l4 4-4 4M20 12H9", refresh: "M20 8a8 8 0 0 0-14-2M4 4v4h4M4 16a8 8 0 0 0 14 2M20 20v-4h-4", camera: "M4 8h4l2-3h4l2 3h4v12H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", ban: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM6 6l12 12", panel: "M3 4h18v16H3zM9 4v16", link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1", list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01", flag: "M5 21V4M5 4h13l-2 4 2 4H5", send: "M22 2L11 13M22 2l-7 20-4-9-9-4z", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
};
const ic = (n, s) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s ? ` style="width:${s}px;height:${s}px"` : ""}><path d="${IC[n] || IC.info}"/></svg>`;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], p2 = n => String(n).padStart(2, "0");
const fmtD = ms => { const d = new Date(ms); return `${p2(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
const fmtT = ms => { const d = new Date(ms); let h = d.getHours(); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${p2(h)}:${p2(d.getMinutes())} ${ap}`; };
const fmtDT = ms => fmtD(ms) + " " + fmtT(ms);
const ago = ms => { const m = Math.round((NOW0 - ms) / 6e4); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };
const money = n => "$" + Number(n).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const plateChip = (p, prov, lg) => `<span class="plate${lg ? " lg" : ""}">${esc(p)}${prov ? `<small>${esc(prov)}</small>` : ""}</span>`;
const ltag = k => k ? `<span class="ltag ${k.toLowerCase()}">${ic("star")}${k.toUpperCase()}</span>` : "";
const stTag = c => STATUS[c] ? `<span class="tag ${STATUS[c][2]}" title="${esc(STATUS[c][1])}"><b>${c}</b> ${STATUS[c][0]}</span>` : esc(c);
const plateKind = p => (LISTS.find(l => l.plate === p) || {}).kind || "";
const role = () => ROLES[W.role];
const can = a => role().acts === "all" || role().acts.includes(a);
const canPage = p => role().pages.includes(p);
const getp = (o, p) => p.split(".").reduce((a, k) => a == null ? a : a[k], o);
const setp = (o, p, v) => { const k = p.split("."), l = k.pop(); const t = k.reduce((a, x) => a[x], o); t[l] = v; };
const $ = id => document.getElementById(id);

/* ---------- small components ---------- */
const fld = (label, inner, o = {}) => `<div class="fld${o.err ? " bad" : ""}"><label><span>${label}</span>${o.req ? "<em>Required</em>" : ""}</label>${inner}${o.help ? `<div class="help">${o.help}</div>` : ""}${o.err ? `<div class="err" role="alert">${o.err}</div>` : ""}</div>`;
const inp = (path, o = {}) => `<input data-bind="${path}" value="${esc(getp(W, path) == null ? "" : getp(W, path))}" placeholder="${esc(o.ph || "")}" ${o.type ? `type="${o.type}"` : ""} ${o.max ? `maxlength="${o.max}"` : ""} ${o.dis ? "disabled" : ""}>`;
const sel = (path, opts, ph) => `<select data-bind="${path}">${ph != null ? `<option value="">${esc(ph)}</option>` : ""}${opts.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${getp(W, path) === v ? " selected" : ""}>${esc(l)}</option>`; }).join("")}</select>`;
const area = (path, ph) => `<textarea data-bind="${path}" placeholder="${esc(ph || "")}">${esc(getp(W, path) || "")}</textarea>`;
const tabs = (id, list, cur) => `<div class="tabs" role="tablist">${list.map(t => { const [k, n, c] = Array.isArray(t) ? t : [t, t]; return `<button role="tab" class="${cur === k ? "on" : ""}" data-act="tab" data-id="${id}" data-v="${esc(k)}">${n}${c != null ? `<small>${c}</small>` : ""}</button>`; }).join("")}</div>`;
const empty = (t, s) => `<div class="empty"><b>${t}</b>${s || ""}</div>`;
const pageHead = (title, sub, acts) => `<div class="ph"><div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${acts ? `<div class="acts">${acts}</div>` : ""}</div>`;
const menuBtn = (id, label, items, cls = "sec") => `<span style="position:relative;display:inline-block"><button class="btn ${cls}" data-act="menu" data-id="${id}">${label} ${ic("chevD", 16)}</button>${W.menu === id ? `<div class="menu" style="right:0;top:calc(100% + 6px)">${items.join("")}</div>` : ""}</span>`;
const mi = (act, label, o = {}) => o.h ? `<div class="mh">${label}</div>` : o.hr ? "<hr>" : `<button class="${o.dng ? "dangerous" : ""}${o.dis ? " dis" : ""}" data-act="${act}" ${o.v != null ? `data-v="${esc(o.v)}"` : ""} ${o.id ? `data-id="${esc(o.id)}"` : ""}>${o.ic ? ic(o.ic, 16) : ""}${label}</button>`;

/* sortable table: cols [{k,n,s,num,f(row)->html}], rows array */
function table(id, cols, rows, o = {}) {
  const S = (W.sort = W.sort || {}), st = S[id] || o.sort || { k: cols[0].k, d: -1 };
  const col = cols.find(c => c.k === st.k);
  if (col && col.s) rows = [...rows].sort((a, b) => { const x = col.v ? col.v(a) : a[st.k], y = col.v ? col.v(b) : b[st.k]; return (x > y ? 1 : x < y ? -1 : 0) * st.d; });
  const per = o.per || 12, pg = Math.min(Math.max(1, (W.pg = W.pg || {})[id] || 1), Math.ceil(rows.length / per) || 1), view = o.nopage ? rows : rows.slice((pg - 1) * per, pg * per);
  const sel = o.sel;
  return `<div class="tw"><table class="tbl"><thead><tr>${sel ? `<th style="width:36px"><input type="checkbox" data-act="selall" data-id="${id}" ${view.length && view.every(r => sel.includes(r.id)) ? "checked" : ""} aria-label="Select all"></th>` : ""}${cols.map(c => `<th class="${c.s ? "s" : ""}${c.num ? " num" : ""}" ${c.s ? `data-act="sort" data-id="${id}" data-v="${c.k}"` : ""}>${c.n}${st.k === c.k ? (st.d > 0 ? " ▲" : " ▼") : ""}</th>`).join("")}${o.menu ? "<th></th>" : ""}</tr></thead><tbody>${view.length ? view.map(r => `<tr class="r${sel && sel.includes(r.id) ? " sel" : ""}" ${o.row ? `data-act="${o.row}" data-v="${esc(r.id)}"` : ""}>${sel ? `<td data-stop="1"><input type="checkbox" data-act="selrow" data-id="${id}" data-v="${esc(r.id)}" ${sel.includes(r.id) ? "checked" : ""} aria-label="Select row"></td>` : ""}${cols.map(c => `<td class="${c.num ? "num" : ""}">${c.f ? c.f(r) : esc(r[c.k])}</td>`).join("")}${o.menu ? `<td data-stop="1" class="num">${o.menu(r)}</td>` : ""}</tr>`).join("") : `<tr><td colspan="${cols.length + (sel ? 1 : 0) + (o.menu ? 1 : 0)}">${o.empty || empty("Nothing to show", "No rows match.")}</td></tr>`}</tbody></table></div>
  <div class="tfoot"><span>${rows.length ? `${(pg - 1) * per + 1}–${Math.min(pg * per, rows.length)} of ${rows.length}` : "0 rows"}</span><span class="sp"></span>${!o.nopage && rows.length > per ? `<button class="btn sec sm" data-act="page" data-id="${id}" data-v="${pg - 1}" ${pg <= 1 ? "disabled" : ""}>Previous</button><button class="btn sec sm" data-act="page" data-id="${id}" data-v="${pg + 1}" ${pg * per >= rows.length ? "disabled" : ""}>Next</button>` : ""}</div>`;
}
function csv(name, head, rows) {
  const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const blob = new Blob([[head, ...rows].map(r => r.map(q).join(",")).join("\n")], { type: "text/csv" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------- toast, overlays ---------- */
function toast(msg, undo) { clearTimeout(toast.t); W.toast = { msg, undo }; render(true); toast.t = setTimeout(() => { W.toast = null; render(true); }, 4200); }
const closeAll = () => { W.drawer = null; W.modal = null; W.menu = null; W.palette = false; render(true); };
const openModal = (k, o = {}) => { W.modal = Object.assign({ k, f: {}, err: {} }, o); W.menu = null; render(); setTimeout(() => { const f = document.querySelector(".modal input:not([disabled]), .modal select, .modal textarea"); if (f) f.focus(); }, 30); };
const openDrawer = (k, id) => { W.drawer = { k, id }; W.dtab = "Overview"; W.menu = null; render(); };

/* ---------- router ---------- */
const NAVS = [["WORK", [["dashboard", "Dashboard", "dash"], ["plate", "Plate lookup", "plate"], ["violations", "Violations", "doc"], ["disputes", "Disputes and collections", "gavel"], ["tow", "Tow and boot", "tow"]]], ["MONEY", [["payments", "Payments", "card"], ["sessions", "Sessions and lists", "clock"]]], ["INSIGHT", [["reports", "Reports", "chart"]]], ["ADMIN", [["settings", "Settings", "cog"]]]];
const badge = k => k === "disputes" ? DISPUTES.filter(d => d.stage !== "Decided").length : k === "tow" ? TOWS.filter(t => t.status === "Requested" || t.status === "Lock fitted").length : 0;
function navigate(route, params, replace) { W.route = route; W.params = params || {}; W.drawer = null; W.modal = null; W.menu = null; const h = "#/" + route + (params && params.id ? "/" + encodeURIComponent(params.id) : ""); if (location.hash !== h) { W.lh = h; replace ? history.replaceState(null, "", h) : (location.hash = h, 0); } render(); const pg = document.querySelector(".page"); if (pg) pg.scrollTop = 0; }
function fromHash() { const m = location.hash.replace(/^#\//, "").split("/"); if (m[0] && PAGES[m[0]]) { W.route = m[0]; let id = ""; try { id = m[1] ? decodeURIComponent(m[1]) : ""; } catch (e) { id = ""; } W.params = id && (m[0] === "reports" || /^[A-Za-z0-9 _.\-]{1,40}$/.test(id)) ? { id } : {}; } }
window.addEventListener("hashchange", () => { if (W.lh && location.hash === W.lh) { W.lh = null; return; } W.lh = null; fromHash(); W.drawer = null; W.modal = null; render(); });

/* ---------- render ---------- */
function render(keep) {
  const ae = document.activeElement, bind = ae && ae.dataset && ae.dataset.bind, ss = ae && ae.selectionStart, pg = document.querySelector(".page"), top = pg ? pg.scrollTop : 0, dbs = document.querySelector(".drawer .db"), dtop = dbs ? dbs.scrollTop : 0;
  document.documentElement.dataset.theme = W.theme;
  if (!W.user) { $("root").innerHTML = loginPage(); return; }
  if (!canPage(W.route)) W.route = role().pages[0];
  const me = USERS.find(u => u.u === W.user) || USERS[0], init = me.name.split(" ").map(x => x[0]).join("").slice(0, 2);
  const nav = NAVS.map(([g, items]) => { const its = items.filter(i => canPage(i[0])); return its.length ? `<div class="grp">${g}</div>${its.map(([k, n, i]) => `<button class="nav${W.route === k ? " on" : ""}" data-act="go" data-v="${k}" ${W.route === k ? 'aria-current="page"' : ""} title="${n}">${ic(i, 20)}<span>${n}</span>${badge(k) ? `<em class="bd">${badge(k)}</em>` : ""}</button>`).join("")}` : ""; }).join("");
  $("root").innerHTML = `<div class="app${W.slim ? " slim" : ""}"><aside class="sb"><div class="brand"><img class="full" src="brand/logo-horizontal-white.svg" alt="Precise ParkLink"><img class="p" src="brand/parking-p-white.svg" alt="Precise ParkLink"></div><nav aria-label="Main">${nav}</nav>
    <div class="me"><div class="av">${init}</div><div class="t"><b>${esc(me.name)}</b>${ROLES[W.role].name}</div></div></aside>
    <div class="main"><header class="top"><button class="tg" data-act="slim" aria-label="Collapse menu">${ic("menu", 20)}</button><button class="search" data-act="palette">${ic("search", 18)}<span>Search a plate, violation number or page</span><kbd>Ctrl K</kbd></button><span class="sp"></span>
      <select data-bind="scope" aria-label="Group">${["All groups", ...GROUPS].map(g => `<option${W.scope === g ? " selected" : ""}>${esc(g)}</option>`).join("")}</select>
      <button class="tg" data-act="theme" aria-label="Switch theme">${ic(W.theme === "dark" ? "sun" : "moon", 20)}</button>
      <span style="position:relative"><button class="btn sec sm" data-act="menu" data-id="user">${ic("user", 16)} ${ROLES[W.role].name} ${ic("chevD", 14)}</button>${W.menu === "user" ? `<div class="menu" style="right:0;top:40px"><div class="mh">View the console as</div>${Object.entries(ROLES).map(([k, r]) => `<button data-act="asrole" data-v="${k}">${W.role === k ? ic("check", 16) : '<span style="width:16px"></span>'}${r.name}</button>`).join("")}<hr><button data-act="resetdemo">${ic("refresh", 16)}Reset demo data</button><button data-act="logout">${ic("out", 16)}Sign out</button></div>` : ""}</span></header>
    <main class="page"><div class="wrap">${(PAGES[W.route] || PAGES.dashboard)()}</div></main></div></div>${overlays()}`;
  const np = document.querySelector(".page"); if (np) np.scrollTop = top; const nd = document.querySelector(".drawer .db"); if (nd) nd.scrollTop = dtop;
  if (keep && bind) { const el = document.querySelector(`[data-bind="${bind}"]`); if (el && el !== document.activeElement) { el.focus(); try { el.setSelectionRange(ss, ss); } catch (e) {} } }
}
function overlays() {
  let h = "";
  if (W.drawer) h += `<div class="scrim r" data-act="scrim"><aside class="drawer" role="dialog" aria-modal="true">${DRAWERS[W.drawer.k]()}</aside></div>`;
  if (W.modal) h += `<div class="scrim c" data-act="scrim"><div class="modal" role="dialog" aria-modal="true">${MODALS[W.modal.k]()}</div></div>`;
  if (W.palette) h += paletteHtml();
  if (W.toast) h += `<div class="toast" role="status">${esc(W.toast.msg)}${W.toast.undo ? `<button data-act="undo">Undo</button>` : ""}</div>`;
  return h;
}
function paletteHtml() {
  const q = (W.pq || "").trim().toLowerCase(), items = [];
  NAVS.forEach(([g, l]) => l.forEach(([k, n]) => { if (canPage(k) && (!q || n.toLowerCase().includes(q))) items.push(["Pages", n, "", "go", k, "dash"]); }));
  if (q.length >= 2) { [...new Set(V.map(v => v.plate))].filter(p => p.toLowerCase().includes(q) && canPage("plate")).slice(0, 5).forEach(p => items.push(["Plates", p, V.filter(v => v.plate === p).length + " violations", "plate", p, "plate"])); V.filter(v => v.id.toLowerCase().includes(q)).slice(0, 5).forEach(v => items.push(["Violations", v.id, v.plate + " · " + v.type, "vio", v.id, "doc"])); DISPUTES.filter(d => d.id.toLowerCase().includes(q)).forEach(d => items.push(["Disputes", d.id, d.plate + " · " + d.reason, "dispute", d.id, "gavel"])); }
  W.pitems = items; let last = "";
  return `<div class="scrim c" data-act="scrim" style="align-items:flex-start"><div class="pal" role="dialog" aria-label="Search"><input id="pq" data-bind="pq" placeholder="Type a plate, violation number or page name" autocomplete="off" value="${esc(W.pq || "")}"><div class="res">${items.length ? items.map((it, i) => { const hd = it[0] !== last ? `<div class="h">${it[0]}</div>` : ""; last = it[0]; return `${hd}<button class="${i === (W.pi || 0) ? "on" : ""}" data-act="pal" data-v="${i}">${ic(it[5], 18)}<span class="gr"><b>${esc(it[1])}</b></span><span class="muted small">${esc(it[2])}</span></button>`; }).join("") : `<div class="empty">No match.</div>`}</div></div></div>`;
}
function loginPage() {
  const e = W.lerr;
  return `<div class="login"><div class="card"><img src="brand/logo-horizontal-navy.svg" alt="Precise ParkLink"><h1>Sign in</h1><p class="muted">Enforcement console for Precise ParkLink staff.</p>
  ${W.locked ? `<div class="notice stop">${ic("lock")}<span>Your account is locked. Contact a Super Admin.</span></div>` : ""}
  ${e && e.top ? `<div class="notice stop" role="alert">${ic("alert")}<span>${e.top}</span></div>` : ""}
  ${fld("Username or email", `<input data-bind="lu" value="${esc(W.lu || "")}" autocomplete="username" autofocus>`, { err: e && e.u })}
  ${fld("Password", `<input data-bind="lp" type="password" value="${esc(W.lp || "")}" autocomplete="current-password">`, { err: e && e.p })}
  <button class="btn" style="width:100%" data-act="login">Sign in</button>
  <p class="small muted" style="margin-top:14px">Demo: usernames <b>aadmin</b> (all access), <b>collections1</b>, <b>supervisor1</b>, <b>client1</b>. Password <b>Parklink#2026</b>.</p></div></div>`;
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); const inMenu = e.target.closest(".menu");
  if (W.menu && !inMenu && !(el && el.dataset.act === "menu")) { W.menu = null; if (!el) return render(true); }
  if (!el) return;
  if (e.target.closest("[data-stop]") && el.tagName === "TR" && !e.target.closest("[data-act]:not(tr)")) return;
  const a = el.dataset.act; if (el.tagName === "A") e.preventDefault();
  if (a === "scrim") { if (e.target === el) { if (W.modal) W.modal = null; else if (W.drawer) W.drawer = null; else W.palette = false; render(true); } return; }
  const f = ACT[a]; if (f && !el.disabled) f(el, e);
});
document.addEventListener("input", e => { const t = e.target, p = t.dataset && t.dataset.bind; if (!p) return; if (p === "pq") { W.pq = t.value; W.pi = 0; return render(true); } if (p === "lu" || p === "lp") { W[p] = t.value; return; } setp(W, p, t.type === "checkbox" ? t.checked : t.value); if (/^(vf\.q|plateq|pf)/.test(p)) { if (p === "vf.q") W.vf.page = 1; render(true); } });
document.addEventListener("change", e => { const t = e.target, p = t.dataset && t.dataset.bind; if (!p || t.tagName !== "SELECT" && t.type !== "checkbox" && t.type !== "radio") return; if (p === "scope") { W.scope = t.value; return render(true); } setp(W, p, t.type === "checkbox" ? t.checked : t.value); if (/^vf\./.test(p)) W.vf.page = 1; render(true); });
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); W.palette = !W.palette; W.pq = ""; W.pi = 0; render(); setTimeout(() => { const i = $("pq"); if (i) i.focus(); }, 20); return; }
  if (e.key === "Escape") { if (W.palette || W.modal || W.drawer || W.menu) { W.palette = false; W.modal ? W.modal = null : W.drawer = null; W.menu = null; render(true); } return; }
  if (W.palette && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); const n = (W.pitems || []).length; W.pi = ((W.pi || 0) + (e.key === "ArrowDown" ? 1 : -1) + n) % (n || 1); render(true); return; }
  if (e.key === "Enter") { if (W.palette) { ACT.pal({ dataset: { v: W.pi || 0 } }); return; } if (!W.user && (e.target.dataset.bind === "lu" || e.target.dataset.bind === "lp")) return ACT.login(); if (e.target.dataset && e.target.dataset.bind === "plateq") return ACT.lookup(); }
});
