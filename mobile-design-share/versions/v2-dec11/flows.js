/* Flows: overlays, render, actions, events, boot. */
/* ---------------- overlays ---------------- */
const OSQ = { loc: { a: ["While using the app", "Only this time", "Don't allow"], i: ["Allow While Using App", "Allow Once", "Don't Allow"], t: "Allow Precise Parklink to access this device's location?", it: "Allow “Precise Parklink” to use your location?", sub: "To find your lot and stamp each ticket with where it was written." },
  cam: { a: ["While using the app", "Only this time", "Don't allow"], i: ["Allow", "", "Don't Allow"], t: "Allow Precise Parklink to take pictures and record video?", it: "“Precise Parklink” Would Like to Access the Camera", sub: "To read plates and take the evidence photos." },
  bt: { a: ["Allow", "", "Don't allow"], i: ["OK", "", "Don't Allow"], t: "Allow Precise Parklink to find, connect to, and determine the relative position of nearby devices?", it: "“Precise Parklink” Would Like to Use Bluetooth", sub: "To connect to your ticket printer." },
  notif: { a: ["Allow", "", "Don't allow"], i: ["Allow", "", "Don't Allow"], t: "Allow Precise Parklink to send you notifications?", it: "“Precise Parklink” Would Like to Send You Notifications", sub: "To remind you before a chalk runs out." },
  mic: { a: ["While using the app", "Only this time", "Don't allow"], i: ["Allow", "", "Don't Allow"], t: "Allow Precise Parklink to record audio?", it: "“Precise Parklink” Would Like to Access the Microphone", sub: "To dictate comments instead of typing." } };
const HELP = { ticket: "Choose the violation type and take at least two photos. The place is stamped by GPS and cannot be edited. Level is remembered from your last ticket. Make, colour, VIN, comment and notes are under More details.", review: "This is what prints. Type the plate you see on the vehicle to confirm it. A last check for a payment runs when you issue. After that the ticket cannot be edited; use Report an error in Today." };
function overlay() {
  const sh = S.sheet, d = S.dlg, ios = platOf() === "ios"; let h = "";
  const wrapS = inner => `<div class="scrim" data-act="closeov"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${inner}</div></div>`;
  const wrapD = inner => `<div class="scrim mid"><div class="dlg" role="alertdialog" aria-modal="true">${inner}</div></div>`;
  const optRow = (act, v, t, sub) => `<button class="opt" data-act="${act}" data-v="${esc(v)}"><span class="gr"><b>${t}</b>${sub ? `<span class="muted small">${sub}</span>` : ""}</span></button>`;
  if (sh) {
    if (sh.k === "site") { const l = SITES; h = wrapS(`<h3>Which lot are you in?</h3><div class="muted small" style="margin-bottom:8px">Two of your lots are within 100 m of you. Your choice is stamped on every ticket.</div>${l.map(s => `<button class="opt${S.site && S.site.id === s.id ? " on" : ""}" data-act="picksite" data-v="${s.id}"><span class="gr"><b>${s.name}</b><span class="muted small">${s.addr} · ID ${s.id}</span></span><span class="cd">${s.dist}</span></button>`).join("")}`); }
    if (sh.k === "scanres") h = wrapS(scanResHtml(sh.plate));
    if (sh.k === "towlist") { const fl = flaggedAtSite(); h = wrapS(`<h3>Flagged at ${esc(S.site.name)}</h3><div class="muted small" style="margin-bottom:8px">Plates that reached the lot's limit of overdue unpaid violations, or that the office flagged. Look for them on your patrol. Tap one to check it and start a tow or wheel-lock record.</div>${fl.map(p => { const r = lookup(p); return `<button class="pcard" data-act="plate-chip" data-v="${p}"><div class="top2">${plateChip(p, S.prov, 1)}${pill("stop", r.tow.kind === "lock" ? "Wheel-lock" : "Tow", r.tow.kind === "lock" ? "lock" : "tow")}</div><div class="sub">${esc(vehText(r))} · ${overdueN(r)} overdue unpaid · ${esc(ladderText(siteLadder()))}</div></button>`; }).join("") || `<div class="card center muted">Nothing flagged at this lot.</div>`}<button class="btn sec block" data-act="closeov">Close</button>`); }
    if (sh.k === "sitenote") h = wrapS(`<h3>Notes for this lot</h3><div class="note n-info">${ic("info")}<span>${esc(sh.text)}</span></div><div class="small muted" style="margin-bottom:10px">Written by the back office for patrollers at this lot.</div><button class="btn block" data-act="closeov">Got it</button>`);
    if (sh.k === "prov") h = wrapS(`<h3>Province or state</h3><div class="chips">${PROVS.map(p => `<button class="chip${S.prov === p ? " on" : ""}" data-act="setprov" data-v="${p}">${p}</button>`).join("")}</div>`);
    if (sh.k === "zone") h = wrapS(`<h3>Chalk zone</h3>${ZONES.map(z => `<button class="opt${S.zone === z.n ? " on" : ""}" data-act="setzone" data-v="${z.n}"><span class="gr"><b>${z.n}</b><span class="small muted">${z.d}</span></span>${S.zone === z.n ? ic("check") : ""}</button>`).join("")}`);
    if (sh.k === "chalk") { const r = lookup(S.plate), dup = openChalk(norm(S.plate)), sess = r.exact && ses(r), cs = S.cs, one = ZONES.length === 1;
      const ok = cs.zone && cs.photo && !dup;
      h = wrapS(`<h3>Chalk ${plateChip(norm(S.plate), S.prov, 1)}</h3><div class="small muted" style="margin-bottom:8px">${esc(S.site.name)} · server time ${NOW()}</div>
      ${dup ? `<div class="note n-stop">${ic("alert")}<span><b>Already chalked at ${fmt(dup.start)}</b>. A chalk cannot be restarted to extend the time.</span></div>` : ""}
      ${sess ? `<div class="note n-info">${ic("info")}<span>This vehicle has a valid session. It can still be chalked. The chalk is recorded as <b>Session present</b> and never changes the session.</span></div>` : ""}
      <div class="chips" style="margin-bottom:12px">${ZONES.map(z => `<button class="chip${cs.zone === z.n ? " on" : ""}" data-set="cs.zone" data-v="${z.n}">${z.n} · ${z.d}</button>`).join("")}</div>
      ${cs.photo ? `<div class="ph-grid"><div class="photo p0"><b>1</b><button data-act="delcphoto" aria-label="Remove photo">${ic("trash")}</button><span>Chalk photo<br>${NOW()}</span></div></div>` : `<button class="btn sec block" data-act="addcphoto">${ic("camera", 20)} Take chalk photo</button>`}
      <button class="btn block${ok ? "" : " dis"}" ${ok ? "" : "disabled"} data-act="startchalk" style="margin-top:12px">Start chalk${cs.zone ? ` · expires ${fmt(nowMin() + (ZONES.find(z => z.n === cs.zone) || { m: 0 }).m)}` : ""}</button>`); }
    if (sh.k === "cancel") h = wrapS(`<h3>Cancel this ticket?</h3><div class="muted small" style="margin-bottom:8px">Choose a reason. Cancelled drafts are counted and shown to supervisors.</div>${["Parker arrived and paid", "Vehicle left", "Wrong vehicle", "Entered by mistake"].map(r => optRow("cancelgo", r, r)).join("")}<button class="btn sec block" data-act="closeov">Keep writing</button>`);
    if (sh.k === "skip") h = wrapS(`<h3>Skip the windshield photo</h3>${["Vehicle left", "Ticket handed to driver", "Cannot place ticket safely"].map(r => optRow("skipgo", r, r)).join("")}<p class="small muted">Skipping is logged.</p>`);
    if (sh.k === "report") h = wrapS(`<h3>Report an error</h3><div class="muted small" style="margin-bottom:8px">Patrollers cannot void a ticket. This sends the correction to the office, and you can follow the answer in the ticket.</div>${chips("rep", ["Wrong plate", "Wrong province", "Wrong type", "Wrong lot", "Other"], S.rep, 1)}<div style="height:12px"></div>${fld("Note", `<textarea data-bind="repnote" placeholder="What is wrong?"></textarea>`)}<button class="btn block${S.rep ? "" : " dis"}" ${S.rep ? "" : "disabled"} data-act="sendrep">Send to the office</button>`);
    if (sh.k === "note") h = wrapS(`<h3>Add a note</h3><div class="muted small" style="margin-bottom:8px">Saved with your name and time. Earlier notes cannot be edited.</div>${fld("Note", `<textarea data-bind="notetext" placeholder="What should the office know?">${esc(S.notetext || "")}</textarea>`)}<button class="btn block${(S.notetext || "").trim() ? "" : " dis"}" ${(S.notetext || "").trim() ? "" : "disabled"} data-act="savenote">Save note</button>`);
    if (sh.k === "printfail") h = wrapS(`<h3>Could not print</h3><div class="note n-stop">${ic("printer")}<span>The printer says: <b>${S.perms.bt === "deny" ? "bluetooth is off" : S.printer.state.toLowerCase()}</b>. Your ticket is saved. Nothing was printed, so a partly printed ticket is never left.</span></div><button class="btn block" data-act="retryprint">Retry</button><button class="btn sec block" data-act="chooseprinter" style="margin-top:8px">Choose another printer</button><button class="btn sec block" data-act="printlater" style="margin-top:8px">Print later</button>`);
    if (sh.k === "late") h = wrapS(`<h3>Payment found</h3><div class="note n-warn">${ic("alert")}<span>This vehicle now has a session until 14:30. Choose what to do.</span></div>${fld("Continue only with a reason", sel("lateReason", S.lateReason, ["Parked outside the paid stall", "Blocking access", "Other"], "Choose a reason"))}<button class="btn block${S.lateReason ? "" : " dis"}" ${S.lateReason ? "" : "disabled"} data-act="latego">Continue and issue</button><button class="btn sec block" data-act="cancelgo" data-v="Parker arrived and paid" style="margin-top:8px">Cancel ticket</button>`);
    if (sh.k === "confirmplate") { const scanStep = sh.then === "scan";
      h = wrapS(`<div class="cfm-plate"><span class="cfm-l">LPR number${S.prov ? ` · ${esc(S.prov)}` : ""}</span><div class="cfm-row"><input data-bind="fixplate" value="${esc(S.fixplate || "")}" autocapitalize="characters" autocomplete="off" maxlength="10" aria-label="LPR number, tap to edit">${ic("edit", 20)}</div></div><button class="btn block" data-act="confirmplate">${ic("check", 20)} Confirm</button>${scanStep ? `<button class="btn sec block" data-act="rescan" style="margin-top:8px">${ic("camera", 20)} Rescan</button>` : ""}`); }
    if (sh.k === "settings") h = wrapS(`<h3>Precise Parklink</h3><div class="muted small" style="margin-bottom:8px">Phone settings for this app (simulated). Turn a permission on or off.</div><div class="card list tight">${Object.keys(PERM).map(k => `<div class="it"><span class="ico">${ic(PERM[k].i, 22)}</span><div class="gr"><b>${PERM[k].t}</b></div><button class="tgl" data-act="toggleperm" data-v="${k}" aria-pressed="${S.perms[k] === "allow"}" aria-label="${PERM[k].t}"></button></div>`).join("")}</div><button class="btn block" data-act="closeov">Done</button>`);
    if (sh.k === "help") h = wrapS(`<h3>${ic("help")} How this works</h3><p style="margin:6px 0 14px">${HELP[sh.v] || ""}</p><button class="btn block" data-act="closeov">OK</button>`);
    if (sh.k === "bio") h = wrapS(`<div class="center"><div class="big-ic sm">${ic("fingerprint")}</div><h3>Unlock with fingerprint or face?</h3><p class="muted">Use your phone's own lock to open the app after it locks. You can change this in Profile.</p></div><button class="btn block" data-act="biochoice" data-v="1">Turn on</button><button class="btn sec block" data-act="biochoice" data-v="0" style="margin-top:8px">Not now</button>`);
    if (sh.k === "camdeny") h = wrapS(`<div class="center"><div class="big-ic sm">${ic("camera")}</div><h3>Camera access is needed</h3><p class="muted">Turn the camera on for this app in Settings to take photos.</p></div><button class="btn block" data-act="opensettings" data-v="cam">Open Settings</button><button class="btn sec block" data-act="closeov" style="margin-top:8px">Not now</button>`);
  }
  if (d) {
    if (d.k === "os") { const q = OSQ[d.key]; h += `<div class="scrim mid os"><div class="osdlg ${ios ? "ios" : "and"}" role="alertdialog" aria-modal="true"><div class="ost"><b>${ios ? q.it : q.t}</b>${ios ? `<span>${q.sub}</span>` : ""}</div>${(ios ? q.i : q.a).map((t, i) => t ? `<button data-act="osans" data-v="${i === 2 ? "deny" : "allow"}">${t}</button>` : "").join("")}</div></div>`; }
    if (d.k === "signout") h += wrapD(`<h3>Cannot sign out yet</h3><div class="note n-warn">${ic("sync")}<span>You have ${qn()} item${qn() > 1 ? "s" : ""} waiting to upload. ${S.net === "offline" ? "Connect to the internet and sync" : "Sync now"} before signing out.</span></div><div class="acts"><button class="btn sec" data-act="closeov">OK</button><button class="btn" data-act="${S.net === "offline" ? "goto" : "syncnow"}" data-v="waiting">${S.net === "offline" ? "View queue" : "Sync now"}</button></div>`);
    if (d.k === "signoutok") h += wrapD(`<h3>Sign out?</h3><div class="muted small">Cached lookup data on this phone will be cleared.</div><div class="acts"><button class="btn sec" data-act="closeov">Stay</button><button class="btn dng" data-act="dosignout">Sign out</button></div>`);
  }
  if (typeof EXOVER === "function") h += EXOVER(wrapS, wrapD, optRow);
  if (S.scanOn && S.screen === "check" && !S.cam) h = scanHTML() + h;
  if (S.cam) h += camHTML();
  if (S.toast) h += `<div class="toast" role="status">${ic("check")}<span>${esc(S.toast.msg)}</span>${S.toast.undo ? `<button data-act="undo">Undo</button>` : ""}</div>`;
  return h;
}
/* ---------------- full-screen plate scanner ---------------- */
function scanHTML() {
  const hit = S.scanHit, ok = hit && hit.conf >= 80, c = curCar(), fresh = S.scanFresh; S.scanFresh = false;
  const plate = hit ? hit.plate : c[0];
  const label = hit ? (ok ? "Plate found" : "Not sure, check the letters") : "Looking for a plate";
  return `<div class="camov scanfs${fresh ? " in" : ""}${S.torch ? " torch" : ""}${hit ? (ok ? " hit" : " weak") : ""}" role="dialog" aria-label="Plate scanner">
    ${sceneSVG(plate, CAR_COLOURS[plate])}<div class="vig"></div><div class="ret"><i class="sline"></i></div>
    <div class="camtop"><button class="ib" data-act="scantoggle" aria-label="Close scanner">${ic("x", 24)}</button>${pill("dark", label, hit ? "check" : "scan")}<button class="ib${S.torch ? " on" : ""}" data-act="torch" aria-pressed="${!!S.torch}" aria-label="Light">${ic("bolt", 22)}</button></div>
    <div class="scanhint">${hit ? `<div class="found"><b>${esc(hit.plate)}</b><span>${esc(S.prov)}</span></div>` : `<b>Point at the plate</b><span>Hold steady. It reads by itself.</span>`}</div>
    <div class="scanbot"><button class="chip sm" data-act="scantype">${ic("edit", 18)} Type plate instead</button></div></div>`;
}
/* ---------------- camera overlay ---------------- */
const CAMP = { ticket: n => PHOTO_LABELS[n] || "Photo", chalk: () => "Chalk photo", windshield: () => "Windshield photo", tow: (n, lock) => (lock ? ["Lock position", "Notice on vehicle"] : ["Vehicle before towing", "Tow sign"])[n] || "Photo", detail: () => "Added later" };
function camHTML() {
  const c = S.cam, r = lookup(S.plate), car = CAMERA_CARS.find(x => x[0] === norm(S.plate)) || curCar(), single = ["chalk", "windshield", "detail"].includes(c.purpose);
  const n = c.purpose === "ticket" ? S.form.photos.length : c.purpose === "tow" ? S.tw.photos.length : 0;
  const lock = r.tow && r.tow.kind === "lock";
  const label = (CAMP[c.purpose] || CAMP.ticket)(n, lock);
  return `<div class="camov${c.flash ? " flash" : ""}"><div class="camtop"><span class="pill p-dark">${esc(label)}</span><button class="ib" data-act="camclose" aria-label="Close camera">${ic("x", 24)}</button></div>${sceneSVG(c.purpose === "windshield" ? "WINDSHIELD" : car[0], CAR_COLOURS[car[0]])}<div class="ret"></div>
    <div class="cambot">${single ? "" : `<span class="small">${c.purpose === "ticket" ? `${n} of 2 needed` : `${n} of 2 needed`}</span>`}<button class="shut" data-act="camshot" aria-label="Take photo"><i></i></button>${single ? "<span></span>" : `<button class="chip sm on" data-act="camclose">Done</button>`}</div></div>`;
}
/* ---------------- render ---------------- */
const TABROOTS = { check: 1, today: 1, profile: 1 };
const FULLSCR = { splash: 1, signin: 1, perms: 1, nosites: 1 };
let scanLock = null, scanTimer = null, lastMinute = -1, lastAct = Date.now();
const real = () => document.body.classList.contains("real");
const TABIDX = { check: 0, today: 1, profile: 2 };
let lastTab = null, lastScreen = null, lastKey = null, lastDepth = 0;
function tabsHTML(rail) {
  const tab = (k, n, i) => `<button class="${S.tab === k ? "on" : ""}" data-tab="${k}" aria-label="${n}"><span class="in">${ic(i, 24)}</span><span>${n}</span>${k === "today" && attn() ? `<span class="dot">${attn()}</span>` : ""}</button>`;
  const from = lastTab && TABIDX[lastTab] != null ? TABIDX[lastTab] : TABIDX[S.tab], slide = from !== TABIDX[S.tab];
  const nav = `<nav class="tabbar${slide ? " slide" : ""}" style="--i:${TABIDX[S.tab] || 0};--from:${from || 0}" aria-label="Main">${tab("check", "Check", "scan")}${tab("today", "Today", "list")}${tab("profile", "Profile", "user")}</nav>`;
  return rail ? nav : `<div class="tabwrap">${nav}</div>`;
}
function paneHTML(o, rail, cls) {
  if (o.side) cls = (cls || "") + " side";
  const bannerless = o.noBanner;
  if (!isTablet() && (o.hero || (o.hdr && !o.dark))) cls = (cls || "") + " hero";
  return `<div class="pane ${cls || ""}" data-dark="${o.dark ? 1 : 0}"><div class="top">${o.hdr || ""}</div><div class="view" id="${cls === "right" ? "viewR" : "view"}">${o.body}</div><div class="bot">${o.foot ? `<div class="foot">${o.foot}</div>` : ""}${o.tabs && !rail ? tabsHTML(false) : ""}${rail ? "" : `<div class="gest"><i></i></div>`}</div></div>`;
}
function sideCheck() {
  const todayT = S.tickets.filter(t => t.kind === "ticket" && t.day === "Today"), open = S.chalks.filter(c => c.mine && chalkOpen(c)).sort((a, b) => chalkLeft(a) - chalkLeft(b));
  const rec = S.site ? S.recent.slice(0, 6).map(p => { const r = lookup(p), v = verdict(r); return `<button class="pcard" data-act="plate-chip" data-v="${p}"><div class="top2">${plateChip(p, S.prov, 1)}<span class="small muted">${esc(vehText(r))}</span></div><div class="sub"><b>${esc(v.t)}</b> · ${esc(v.s)}</div></button>`; }).join("") : "";
  return { side: 1, hdr: `<div class="hd tabhd"><h2 class="lg">Activity</h2></div>`, body: `<div class="pad"><div class="tiles"><div class="tile"><b>${todayT.length}</b><span>Tickets today</span></div><div class="tile"><b>${open.length}</b><span>Open chalks</span></div><div class="tile"><b>${qn()}</b><span>Waiting to upload</span></div></div>
    <div class="sec-h"><span>Recent checks</span></div>${rec || `${emptyHTML("search", "No checks yet", "Plates you check show up here. Tap one to open it again.")}`}
    ${open.length ? `<div class="sec-h"><span>Chalks, soonest first</span></div>${open.slice(0, 3).map(c => `<button class="pcard" data-act="goto" data-v="chalks"><div class="top2">${plateChip(c.plate, c.prov, 1)}<span class="cnt ${chalkLeft(c) <= 0 ? "bad" : chalkLeft(c) < 10 ? "warn" : "good"}">${chalkLeft(c) > 0 ? chalkLeft(c) + " min left" : -chalkLeft(c) + " min over"}</span></div><div class="sub">${esc(c.zone)} · started ${fmt(c.start)}</div></button>`).join("")}` : ""}
    ${todayT.length ? `<div class="sec-h"><span>Latest tickets</span></div>${todayT.slice(0, 3).map(t => `<button class="pcard" data-act="open" data-v="${t.id}"><div class="top2">${plateChip(t.plate, t.prov, 1)}${statusPill(t)}</div><div class="sub">${t.type} · $${t.amt} · ${fmt(t.at)}</div></button>`).join("")}` : ""}</div>` };
}
function placeholderPane() {
  const t = S.tab;
  if (t === "check") return sideCheck();
  if (t === "today") { const tk = S.tickets.filter(x => x.kind === "ticket"); if (tk.length) { if (!tk.find(x => x.id === S.detail)) S.detail = tk[0].id; return { ...SCR.detail(), side: 1 }; } }
  if (t === "profile") return { ...SCR.printer(), side: 1 };
  return { hdr: "", body: `<div class="full"><div class="big-ic">${ic("list")}</div><h1>Nothing selected</h1><p>Pick an item on the left.</p></div>` };
}
function phoneHTML() {
  const tablet = isTablet(), off = S.net === "offline", weak = S.net === "weak";
  let root;
  if (S.expired) root = SCR.expired(); else if (S.locked) root = SCR.locked(); else root = null;
  const scr = root || (S.boot === "splash" ? SCR.splash() : null);
  const cur = scr || SCR[S.screen]();
  const full = root || FULLSCR[S.screen] || S.boot === "splash";
  const sb = `<div class="sb${cur.dark && S.boot === "splash" ? " dark" : ""}${cur.noStatus ? " hidden" : ""}${S.scanOn && S.screen === "check" && !S.cam ? " onscan" : ""}${!tablet && !cur.noStatus && (cur.hero || (cur.hdr && !cur.dark)) && !(S.scanOn && S.screen === "check" && !S.cam) ? " onhero" : ""}"><span>${NOW()}</span><span class="r">${off ? ic("wifiOff") : ic("signal")}${platOf() === "ios" ? `<svg class="i" viewBox="0 0 28 14" style="width:26px;height:13px"><rect x="1" y="1" width="22" height="12" rx="4" fill="none" stroke="currentColor" opacity=".5"/><rect x="3" y="3" width="18" height="8" rx="2.5" fill="currentColor" stroke="none"/></svg>` : "<span>100%</span>"}</span></div>`;
  const ban = !cur.noBanner && !full ? (off ? `<div class="banner off" role="status">${ic("wifiOff")}Offline. Tickets are saved on this phone.${qn() ? ` ${qn()} waiting.` : ""}</div>` : weak ? `<div class="banner weak" role="status">${ic("signal")}Weak signal. Sending may be slow.</div>` : "") : "";
  let panes;
  if (tablet && !full) {
    const rootScr = SCR[S.tab](), isRoot = !!TABROOTS[S.screen], right = isRoot ? placeholderPane() : cur;
    panes = `<div class="rail">${tabsHTML(true)}</div>${paneHTML(rootScr, true, "left")}${paneHTML(right, true, "right")}`;
  } else panes = paneHTML(cur, false, full && tablet ? "solo" : "");
  const xb = typeof EXBANNER === "function" && !full ? EXBANNER() : "";
  const pu = typeof PUSHHTML === "function" ? PUSHHTML() : "";
  return `<i class="cam"></i>${sb}${pu}${ban}${xb}<div class="panes ${tablet && !full ? "split" : ""}">${panes}</div>${overlay()}`;
}
function measure() {
  document.querySelectorAll("#phone .pane").forEach(p => {
    const t = p.querySelector(".top"), b = p.querySelector(".bot"), v = p.querySelector(".view");
    if (!t || !b || !v) return;
    const gap = p.classList.contains("hero") && !v.querySelector(":scope > .herob") ? 10 : 0;
    v.style.paddingTop = (t.offsetHeight ? t.offsetHeight + gap : 0) + "px"; v.style.paddingBottom = (b.offsetHeight ? b.offsetHeight : 0) + 12 + "px";
  });
}
function fit() {
  const ph = $("phone"), pw = document.querySelector(".pw");
  if (real()) { ph.style.zoom = 1; return; }
  const dv = devInfo(), W = isTablet() ? 1100 : dv[1] + 40, H = isTablet() ? 770 : dv[2] + 40, z = Math.min(1, (pw.clientWidth - 24) / W, (pw.clientHeight - 24) / H);
  ph.style.zoom = z > 0 ? z : 1;
}
function render(keep) {
  if (!keep && S.toast) { clearTimeout(toast.t); S.toast = null; }
  const ph = $("phone"), vs = [...ph.querySelectorAll(".view")].map(v => v.scrollTop), a = document.activeElement, bind = a && a.dataset && a.dataset.bind, pos = a && a.selectionStart;
  const dk = S.theme === "dark" || (S.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const dv = devInfo(), key = [S.screen, S.tab, S.boot, S.locked ? 1 : 0, S.expired ? 1 : 0].join("|");
  let go = "";
  if (lastKey !== null && key !== lastKey) {
    const wasRoot = !!TABROOTS[lastScreen], isRoot = !!TABROOTS[S.screen];
    if (wasRoot && isRoot) go = TABIDX[S.screen] > TABIDX[lastScreen] ? "go-r" : "go-l";
    else if (isRoot) go = "go-l"; else if (wasRoot) go = "go-r"; else go = S.stack.length >= lastDepth ? "go-r" : "go-l";
  }
  ph.className = `phone ${platOf()}${isTablet() ? " tablet" : ""}${dv[3] === "notch" && !isTablet() ? " notch" : ""}${dk ? " dk" : ""}${S.hc ? " hc" : ""}`; ph.style.setProperty("--fs", S.fs);
  if (isTablet()) { ph.style.removeProperty("--pw"); ph.style.removeProperty("--ph"); } else { ph.style.setProperty("--pw", dv[1] + 20 + "px"); ph.style.setProperty("--ph", dv[2] + 20 + "px"); }
  ph.innerHTML = phoneHTML(); if ($("dev") && $("dev").value !== S.dev) $("dev").value = S.dev;
  if (go) ph.querySelectorAll(".view").forEach(v => v.classList.add(go));
  lastKey = key; lastScreen = S.screen; lastTab = S.tab; lastDepth = S.stack.length;
  measure();
  if (keep) ph.querySelectorAll(".view").forEach((v, i) => { if (vs[i] != null) v.scrollTop = vs[i]; });
  if (bind) { const el = ph.querySelector(`[data-bind="${bind}"]`); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } }
  if (S.scanOn && (S.screen !== "check" || S.locked || S.expired)) stopScan();
  fit(); renderNav();
}
function specKey() {
  if (S.boot === "splash") return "splash"; if (S.expired) return "expired"; if (S.locked) return "locked";
  if (S.screen === "check") return S.perms.loc === "deny" ? "noloc" : S.sheet && S.sheet.k === "scanres" ? "scanres" : S.scanOn ? "scan" : "check";
  if (S.screen === "today") return S.seg === "Chalks" ? "chalks" : S.seg === "Waiting" ? "waiting" : "today";
  return S.screen;
}
function renderNav() {
  const cur = specKey();
  $("nav").innerHTML = GROUPS.map(([g, ks]) => `<h3>${g}</h3>${ks.map(k => `<button class="${cur === k ? "on" : ""}" data-jump="${k}">${NAMES[k]}</button>`).join("")}`).join("")
    + `<h3>Demo controls</h3><div class="demo-c">
    <label>Printer<select id="dprinter">${["Connected", "Low battery", "Out of paper", "Cover open", "Not connected"].map(s => `<option${S.printer.state === s ? " selected" : ""}>${s}</option>`).join("")}</select></label>
    <label>Clock ${NOW()}</label><div class="btnrow"><button data-act="clock" data-v="30">+30 min</button><button data-act="clock" data-v="60">+1 hour</button></div>
    <label>Try a vehicle</label><div class="btnrow wrap">${SAMPLE_PLATES.map(p => `<button data-act="demoplate" data-v="${p}">${p}</button>`).join("")}</div>
    <label>Make it happen</label><div class="btnrow wrap"><button data-act="lockapp">Lock app</button><button data-act="expire">Session expired</button><button data-act="locoff">Location off</button><button data-act="camoff">Camera off</button><button data-act="officerelease">Office releases a tow or lock</button><button data-act="xpush" data-v="tow">Office flags a plate (push)</button><button data-act="xpush" data-v="rule">Site limit reached (push)</button></div></div>`;
}
/* ---------------- helpers ---------------- */
function toast(msg, undo) { clearTimeout(toast.t); S.toast = { msg, undo }; render(true); toast.t = setTimeout(() => { S.toast = null; render(true); }, 4200); }
function go(screen) { if (S.screen !== screen) S.stack.push(S.screen); S.screen = screen; S.sheet = null; S.dlg = null; render(); }
function back() { const p = S.stack.pop(); S.screen = p || S.tab; S.sheet = null; S.dlg = null; render(); }
const needSite = () => { if (!S.site) { S.sheet = { k: "site" }; render(true); return true; } };
function stopScan() { S.scanOn = false; S.scanHit = null; clearInterval(scanTimer); clearTimeout(scanLock); scanTimer = null; scanLock = null; }
function startScan() { S.scanOn = true; S.scanHit = null; S.scanFresh = true; clearInterval(scanTimer); clearTimeout(scanLock); scanTimer = setInterval(scanTick, 1700); }
/* the result of a scan: a compact sheet. A plate with look-alikes goes to the vehicle card, which asks which one is right. */
function openScanRes(plate) {
  stopScan(); S.plate = norm(plate); const r = lookup(S.plate);
  if (!r.exact && r.similar && r.similar.length) return lookupPlate(S.plate, { noCheck: true });
  S.sheet = { k: "scanres", plate: S.plate };
}
function blankForm(plate, prov, chalk) {
  const r = lookup(plate), v = r.veh, s = ses(r), key = norm(plate);
  const f = { plate: key, prov, site: S.site, noPlate: false, mismatch: false, mnote: "", make: v ? v[0] : "", model: v ? v[1] : "", colour: v ? v[2] : "", vin: "", level: S.lastLevel || "", area: "", stall: "", landmark: "",
    type: null, reason: "", dnt: "", dntNeed: !!(r.alerts || []).find(a => a.t === "dnt"), dntKind: listKind(r), comment: "", note: "", aggr: false, photos: [], more: false, chalk: chalk || null,
    sessionActive: !!(s && s.st === "valid"), sessionEnd: s ? s.end : "", dup: (S.tickets.find(t => t.kind === "ticket" && t.plate === key && t.day === "Today" && t.site === S.site.name) || {}).id || "" };
  /* expired chalk: over the time limit. Active chalk: another violation, patroller picks it; the chalk closes on issue */
  if (chalk) { if (chalkLeft(chalk) <= 0) f.type = "OT"; f.photos.push({ label: "Chalk photo (attached)", t: fmt(chalk.start) }); }
  else if (!f.sessionActive && !f.dntNeed) f.type = "NP";
  return f;
}
const MINPH = 2;
const shot = label => ({ label, t: NOW() });
function startTicket(chalk) {
  if (needSite()) return;
  S.form = blankForm(S.plate, S.prov, chalk); S.err = {}; S.sheet = null; S.stack = [S.screen === "ticket" ? S.tab : S.screen]; S.screen = "ticket"; render();
}
function lookupPlate(plate, opts = {}) {
  if (needSite()) { S.pend = { act: "plate-chip", v: plate }; return; }
  const p = norm(plate); if (!p) return;
  S.plate = p; S.useTyped = false; S.typed = ""; S.err = {}; S.recent = [p, ...S.recent.filter(x => x !== p)].slice(0, 5);
  if (!opts.noCheck && !S.scan.some(r => r.plate === p)) S.scan.push({ plate: p, prov: S.prov, conf: 100, status: scanStatus(p), typed: true });
  if (!opts.noCheck && !S.tickets.some(t => t.kind === "check" && t.plate === p)) { const r = lookup(p); S.tickets.push({ id: "chk-" + p, kind: "check", plate: p, prov: S.prov, veh: vehText(r), site: S.site.name, at: nowMin(), day: "Today", status: "No violation", alerts: (r.alerts || []).some(a => a.t === "dnt") ? ["dnt"] : [], tag: listKind(r) }); }
  if (opts.sheet) { openScanRes(p); return render(); }
  S.loadingCard = S.net !== "offline"; S.stack = [S.screen === "card" ? S.tab : S.screen]; S.screen = "card"; S.sheet = null; render();
  if (S.loadingCard) setTimeout(() => { S.loadingCard = false; if (S.screen === "card") render(true); }, 450);
}
function makeChalk(plate, zoneName) {
  const z = ZONES.find(x => x.n === zoneName) || ZONES[0], key = norm(plate), r = lookup(key);
  if (openChalk(key)) { toast(`Already chalked at ${fmt(openChalk(key).start)}. A chalk cannot be restarted.`); return null; }
  const c = { id: "c" + Date.now(), plate: key, prov: S.prov, veh: r.veh ? `${r.veh[2]} ${r.veh[0]} ${r.veh[1]}` : "Vehicle", zone: z.n, start: nowMin(), limit: z.m, mine: true, fresh: true, session: !!(r.exact && ses(r)) };
  S.chalks.unshift(c); if (S.net === "offline") S.queue.push({ id: "CH-" + (900 + S.chalks.length), what: "Chalk", state: "Queued", note: "Saved on this phone at " + NOW() + "." });
  return c;
}
function validate(f) {
  const e = {}, m = missing(f), pick = k => m.find(x => x[0] === k);
  if (pick("dnt")) e.dnt = "Choose a reason."; if (pick("type")) e.type = "Select a violation type."; if (pick("reason")) e.reason = "Choose a reason.";
  if (pick("photos")) e.photos = `Add ${2 - f.photos.length} more photo${2 - f.photos.length > 1 ? "s" : ""} to continue.`; if (pick("stall")) e.stall = "Enter the stall number.";
  if (pick("vin")) e.vin = f.mismatch && !f.vin ? "Enter the VIN." : "Enter the VIN when there is no plate."; if (f.vin && /[^A-Z0-9]/.test(f.vin)) e.vin = "VIN can only contain letters and numbers.";
  if (f.mismatch && !f.mnote) e.mnote = "Add a note."; return e;
}
function finish(unv) {
  const f = S.form, t = typeOf(f), off = S.net === "offline", id = "PL-" + S.seq++;
  S.numsLeft--; S.lastLevel = f.level;
  if (off) S.queue.push({ id, what: "Ticket", state: "Queued", note: "Saved on this phone at " + NOW() + (unv ? ". Payment not verified, so it will be held for review." : ".") });
  if (f.chalk) { const c = S.chalks.find(x => x.id === f.chalk.id); if (c) c.ticketed = true; }
  const tk = { id, kind: "ticket", plate: f.noPlate ? "NO PLATE" : f.plate, prov: f.prov, veh: [f.colour, f.make, f.model].filter(Boolean).join(" ") || "Not recorded", site: f.site.name, at: nowMin(), day: "Today", type: t.name, amt: t.fee, status: off ? "Queued" : "Pending", alerts: [], tag: f.dntKind || "", dntReason: f.dntNeed ? f.dnt : "", photos: f.photos.length, printed: [], sync: off ? "Queued (waiting to upload)" : "Submitted " + NOW(), level: f.level, stall: f.stall, unverified: !!unv, notes: f.note ? [{ by: "Alex Morgan", at: NOW(), text: "Private: " + f.note }] : [] };
  S.tickets.unshift(tk); S.tickets = S.tickets.filter(x => !(x.kind === "check" && x.plate === tk.plate)); S.last = tk; S.lastForm = f; S.form = null; S.issuing = false; S.typedPlate = ""; S.issue = { stage: "print" }; S.sheet = null; S.dlg = null; S.err = {}; S.stack = []; S.screen = "issued"; render();
  setTimeout(() => { if (S.screen === "issued" && S.issue.stage === "print") A.print(); }, 450);
}
function doPrint(done) {
  const bad = ["Out of paper", "Cover open", "Not connected"].includes(S.printer.state) || S.perms.bt === "deny";
  if (bad) { S.sheet = { k: "printfail" }; return render(true); }
  S.issue.stage = "printing"; render(true);
  setTimeout(() => { if (S.screen === "issued" && S.issue.stage === "printing") { S.last.printed.push(NOW()); S.issue.stage = S.issue.wind ? "done" : "photo"; render(true); } }, 1300);
}
function syncQueue() {
  const todo = S.queue.filter(i => i.state !== "Needs attention" && i.state !== "Submitted");
  if (!todo.length) return;
  todo.forEach(i => { i.state = "Sending"; }); render(true);
  setTimeout(() => { let up = 0, held = 0;
    S.queue.forEach(i => { if (i.state !== "Sending") return; const tk = S.tickets.find(t => t.id === i.id);
      if (tk && tk.kind === "ticket") { const r = lookup(tk.plate); if (ses(r) && ses(r).st === "valid") { i.state = "Held for review"; i.note = "A session covering the issue time was found. The office will decide; no fees apply until then."; tk.status = "In review"; tk.sync = "Held for review"; tk.held = i.note; tk.sincePaid = ses(r).recv; held++; return; } tk.status = "Pending"; tk.sync = "Submitted " + NOW(); }
      i.state = "Submitted"; i.note = "Sent " + NOW(); up++; });
    render(true); if (up || held) toast(`${up} sent. ${held} held for review.`); }, S.net === "weak" ? 2800 : 1300);
}
/* ---------------- actions ---------------- */
const A = {
  login() { const e = {}, u = (S.u || "").trim(); if (!u) e.u = "Enter your username."; if (!S.p) e.p = "Enter your password."; S.err = e;
    if (!e.u && !e.p) { if (S.p === "wrong") { S.err = { top: "Username or password is incorrect." }; S.p = ""; } else { S.user = u; S.err = {}; if (S.prevScreen) { S.screen = S.prevScreen; S.prevScreen = null; } else if (!S.permsDone) S.screen = "perms"; else A.enterapp(); } } render(); },
  enterapp() { S.screen = "check"; S.tab = "check"; S.stack = []; if (S.perms.loc !== "deny" && !S.site && !S.siteSheetShown) { S.siteSheetShown = true; S.sheet = { k: "site" }; } render(); },
  showpw() { S.showPw = !S.showPw; render(true); }, back,
  backticket() { S.screen = "ticket"; render(); },
  closeov() { if (S.sheet && S.sheet.k === "zone" && S.zoneBack) { S.sheet = { k: "scanres", plate: S.zoneBack }; S.zoneBack = ""; return render(true); } S.sheet = null; S.dlg = null; render(true); },
  /* permissions */
  askperm(el) { S.dlg = { k: "os", key: el.dataset.v }; render(true); },
  allperms() { S.permQueue = Object.keys(PERM).filter(k => !S.perms[k]); A.nextperm(); },
  nextperm() { const k = (S.permQueue || []).shift(); if (k) { S.dlg = { k: "os", key: k }; render(true); } else { S.dlg = null; render(true); } },
  osans(el) { const k = S.dlg.key; S.perms[k] = el.dataset.v; S.dlg = null; if (S.permQueue && S.permQueue.length) A.nextperm(); else render(true); },
  permsdone() { S.permsDone = true; S.permQueue = []; S.dlg = null; if (!S.bioAsked) { S.bioAsked = true; S.screen = "check"; S.tab = "check"; S.sheet = { k: "bio" }; render(); } else A.enterapp(); },
  biochoice(el) { S.bio = el.dataset.v === "1"; S.sheet = null; A.enterapp(); },
  opensettings() { S.dlg = null; S.sheet = { k: "settings" }; render(true); },
  toggleperm(el) { const k = el.dataset.v; S.perms[k] = S.perms[k] === "allow" ? "deny" : "allow"; render(true); },
  /* site */
  sitesheet() { S.sheet = { k: "site" }; render(true); },
  picksite(el) { const prev = S.site; S.site = SITES.find(s => s.id === el.dataset.v); if (prev && prev.id !== S.site.id) S.scan = []; S.sheet = null; const pend = S.pend; S.pend = null; if (S.form) { S.form.site = S.site; render(true); toast("Lot changed. The plate check ran again for this lot."); return; } if (S.site.note && !S.noteShown) { S.noteShown = {}; } if (S.site.note && !S.noteShown[S.site.id]) { S.noteShown[S.site.id] = 1; S.sheet = { k: "sitenote", text: S.site.note }; render(true); return; } render(true); if (pend) A[pend.act]({ dataset: { v: pend.v } }); },
  /* check */
  provsheet() { S.sheet = { k: "prov" }; render(true); }, setprov(el) { S.prov = el.dataset.v; S.sheet = null; render(true); },
  zonepick() { S.zoneBack = S.sheet && S.sheet.k === "scanres" ? S.sheet.plate : ""; S.sheet = { k: "zone" }; render(true); }, setzone(el) { S.zone = el.dataset.v; S.sheet = S.zoneBack ? { k: "scanres", plate: S.zoneBack } : null; S.zoneBack = ""; render(true); },
  go() { const p = norm(S.typed); if (!p) { S.err = { typed: "Enter a plate number." }; return render(true); } if (/[^A-Z0-9]/.test(p)) { S.err = { typed: "Plate can only contain letters, numbers and hyphens." }; return render(true); } lookupPlate(p, { sheet: true }); },
  torch() { S.torch = !S.torch; render(true); },
  scantype() { stopScan(); render(true); setTimeout(() => { const i = document.querySelector('#phone [data-bind="typed"]'); if (i) i.focus(); }, 80); },
  poke(el) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); setTimeout(() => el.classList.remove("pop"), 650); },
  "plate-chip"(el) { lookupPlate(el.dataset.v); }, demoplate(el) { if (!S.user) return; if (!S.site) S.site = SITES[0]; S.screen = TABROOTS[S.screen] ? S.screen : "check"; S.tab = S.tab || "check"; lookupPlate(el.dataset.v); },
  dochalk(plate) { if (needSite()) return; const c = makeChalk(plate, S.zone); if (!c) return; render(true); const id = c.id; S.toast = { msg: `Chalked ${plate} · expires ${fmt(c.start + c.limit)}`, undo: "chalk" }; S.undoId = id; clearTimeout(toast.t); toast.t = setTimeout(() => { S.toast = null; render(true); }, 4200); render(true); },
  confirmplate() { const p = norm(S.fixplate), then = S.sheet.then; S.sheet = null; if (!p) return render(true); if (then === "chalk") A.dochalk(p); else if (then === "scan") { const r = S.scan.find(x => x.plate === S.scanSel); if (r) { r.plate = p; r.conf = 100; r.confirmed = true; r.status = scanStatus(p); S.scanHl = p; } openScanRes(p); render(true); } else lookupPlate(p); },
  scantoggle() { if (S.scanOn) { stopScan(); return render(true); } if (needSite()) return; if (S.perms.cam === "deny") { S.sheet = { k: "camdeny" }; return render(true); } startScan(); render(true); },
  scanrow(el) { const r = S.scan.find(x => x.plate === el.dataset.v); S.scanSel = el.dataset.v; stopScan(); if (!r.confirmed && !r.typed) { S.fixplate = r.plate; S.sheet = { k: "confirmplate", conf: r.conf, then: "scan" }; return render(true); } openScanRes(r.plate); render(true); },
  rescan() { const r = S.scan.find(x => x.plate === S.scanSel); if (r && r.conf < 100) S.scan = S.scan.filter(x => x !== r); S.sheet = null; S.plate = ""; if (S.perms.cam !== "deny") startScan(); render(true); },
  scannext() { S.sheet = null; S.plate = ""; if (S.perms.cam !== "deny") startScan(); render(true); },
  chalkhere() { const p = S.sheet && S.sheet.plate || S.plate; S.sheet = null; A.dochalk(p); },
  matchplate() { const f = S.form; S.typedPlate = norm(S.typedPlate) === norm(f.plate) ? "" : f.plate; render(true); },
  scanfull() { const p = S.sheet && S.sheet.plate || S.plate; S.sheet = null; lookupPlate(p, { noCheck: true }); },
  "use-similar"(el) { S.plate = el.dataset.v; render(); }, "use-typed"() { S.useTyped = true; render(); },
  nextveh() { stopScan(); S.plate = ""; S.form = S.form && S.screen === "card" ? S.form : null; S.tab = "check"; S.screen = "check"; S.stack = []; S.sheet = null; render(); },
  /* chalk */
  chalksheet() { if (needSite()) return; S.cs = { zone: S.zone, photo: false }; S.sheet = { k: "chalk" }; render(true); },
  addcphoto() { openCam("chalk"); }, delcphoto() { S.cs.photo = false; render(true); },
  startchalk() { const c = makeChalk(S.plate, S.cs.zone); if (!c) { S.sheet = null; return render(true); } S.sheet = null; S.tab = "today"; S.seg = "Chalks"; S.screen = "today"; S.stack = []; render(); toast(`Chalked at ${NOW()}. Expires ${fmt(c.start + c.limit)}.`); },
  chalkleft(el) { const c = S.chalks.find(x => x.id === el.dataset.v); c.closed = true; render(true); toast("Chalk closed: vehicle left"); },
  chalkcancel(el) { S.chalks = S.chalks.filter(c => c.id !== el.dataset.v); render(true); toast("Chalk cancelled (entered by mistake). Logged."); },
  chalkticket(el) { const c = S.chalks.find(x => x.id === el.dataset.v); S.plate = c.plate; startTicket(c); },
  /* ticket */
  issue() { startTicket(openChalk(norm(S.plate)) || null); },
  review() { const f = S.form, e = validate(f); S.err = e; const m = missing(f); if (m.length) { render(true); const el = document.getElementById("f-" + m[0][0]) || document.getElementById("f-" + ({ vin: "vin" })[m[0][0]]); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); return; } S.typedPlate = ""; S.screen = "review"; render(); },
  cancelq() { S.sheet = { k: "cancel" }; render(true); },
  cancelgo(el) { stopScan(); S.form = null; S.sheet = null; S.dlg = null; S.issuing = false; S.tab = "check"; S.screen = "check"; S.stack = []; render(); toast("Ticket cancelled (" + el.dataset.v + "). Logged for supervisors."); },
  resume() { S.stack = [S.tab]; S.screen = S.form.noPlate || S.form.type || S.form.photos.length ? "ticket" : "ticket"; render(); }, discard() { S.form = null; render(true); toast("Draft discarded"); },
  help(el) { S.sheet = { k: "help", v: el.dataset.v }; render(true); },
  dictate() { if (S.perms.mic === "deny") return; const f = S.form; f.comment = (f.comment + " Vehicle left in loading zone").trim().slice(0, 66); render(true); }, preset(el) { S.form.comment = el.dataset.v.slice(0, 66); render(true); },
  addphoto() { openCam("ticket"); },
  delphoto(el) { const f = S.form, i = +el.dataset.v; S.undo = { p: f.photos.splice(i, 1)[0], i }; toast("Photo removed", true); },
  undo() { if (S.toast && S.toast.undo === "chalk") { S.chalks = S.chalks.filter(c => c.id !== S.undoId); S.toast = null; render(true); return; } if (S.undo) { S.form.photos.splice(S.undo.i, 0, S.undo.p); S.undo = null; S.toast = null; render(true); } },
  camshot() { const c = S.cam, p = c.purpose; c.flash = true;
    if (p === "ticket") { S.form.photos.push(shot(PHOTO_LABELS[S.form.photos.length] || "Photo")); S.err.photos = ""; render(true); }
    else if (p === "tow") { const lock = lookup(S.plate).tow && lookup(S.plate).tow.kind === "lock"; S.tw.photos.push(shot(CAMP.tow(S.tw.photos.length, lock))); render(true); }
    else { S.cam = null; if (p === "chalk") S.cs.photo = true; if (p === "windshield") { S.issue.wind = true; S.issue.stage = "done"; } if (p === "detail") { const t = S.tickets.find(x => x.id === S.detail); t.extra = (t.extra || 0) + 1; t.photos++; toast("Photo added, labelled 'Added later'"); return; } render(true); } },
  camclose() { S.cam = null; render(true); },
  submit() { const f = S.form;
    if (S.net === "offline") return finish(true);
    S.issuing = true; render(true); setTimeout(() => { if (!S.issuing) return; if (f.plate === "LATE99" && typeOf(f).pay) { S.issuing = false; S.lateReason = ""; S.sheet = { k: "late" }; render(true); } else finish(false); }, 1000); },
  latego() { S.form.reason = S.lateReason; S.sheet = null; finish(false); },
  /* issued */
  print() { if (S.issue.stage === "later") S.issue.stage = "print"; doPrint(); },
  retryprint() { S.sheet = null; if (["Out of paper", "Cover open", "Not connected"].includes(S.printer.state) || S.perms.bt === "deny") { render(true); return toast("Still not ready. Fix it or choose another printer."); } doPrint(); },
  printlater() { S.sheet = null; S.issue.stage = "later"; render(true); },
  chooseprinter() { S.sheet = null; go("printer"); },
  windshield() { openCam("windshield"); }, skipwind() { S.sheet = { k: "skip" }; render(true); }, skipgo() { S.issue.wind = true; S.issue.skipped = true; S.issue.stage = "done"; S.sheet = null; render(true); toast("Skip logged"); },
  second() { const lf = S.lastForm; S.plate = lf.plate; S.form = blankForm(lf.plate, lf.prov); S.form.photos = lf.photos.map(p => ({ ...p })); S.form.level = lf.level; S.form.stall = lf.stall; S.form.type = null; S.form.dup = false; S.err = {}; S.stack = ["check"]; S.screen = "ticket"; render(); toast("Second ticket: vehicle, place and photos copied"); },
  /* today */
  goto(el) { const v = el.dataset.v; S.sheet = null; S.dlg = null; if (v === "chalks" || v === "waiting") { S.tab = "today"; S.seg = v === "chalks" ? "Chalks" : "Waiting"; S.screen = "today"; S.stack = []; render(); } else go(v); },
  open(el) { S.detail = el.dataset.v; S.hl = el.dataset.v; go("detail"); }, recheck(el) { lookupPlate(el.dataset.v, { noCheck: true }); },
  openrec(el) { S.rec = el.dataset.v; go("record"); },
  reprint() { if (["Out of paper", "Cover open", "Not connected"].includes(S.printer.state) || S.perms.bt === "deny") return toast("Printer is not ready. Fix it first."); const t = S.tickets.find(x => x.id === S.detail); t.printed.push(NOW()); render(true); toast("Printed again. Reprint logged"); },
  addph() { if (S.perms.cam === "deny") { S.sheet = { k: "camdeny" }; return render(true); } openCam("detail"); },
  addnote() { S.notetext = ""; S.sheet = { k: "note" }; render(true); }, savenote() { const t = S.tickets.find(x => x.id === S.detail); t.notes.unshift({ by: "Alex Morgan", at: NOW(), text: S.notetext.trim() }); S.sheet = null; render(true); toast("Note added with your name and time"); },
  report() { S.rep = ""; S.repnote = ""; S.sheet = { k: "report" }; render(true); }, sendrep() { const t = S.tickets.find(x => x.id === S.detail); t.reported = S.rep; S.sheet = null; render(true); toast("Sent to the office"); },
  syncnow() { S.dlg = null; syncQueue(); },
  /* tow */
  tow() { S.tw = { photos: [], co: S.lastCompany || "" }; S.err = {}; S.towBusy = true; go("tow"); setTimeout(() => { S.towBusy = false; if (S.screen === "tow") render(true); }, 800); },
  addtwph() { openCam("tow"); }, deltwph(el) { S.tw.photos.splice(+el.dataset.v, 1); render(true); },
  savetow() { const r = lookup(S.plate), lock = r.tow && r.tow.kind === "lock";
    if (!lock && S.tw.slip === "77001") { S.err = { slip: "This tow slip number is already used." }; return render(true); }
    S.err = {}; S.lastCompany = S.tw.co || S.lastCompany; const id = lock ? "B-" + (400 + S.records.length * 7) : "T-" + (2040 + S.records.length);
    const rec = { id, kind: lock ? "lock" : "tow", plate: norm(S.plate), prov: S.prov, veh: vehText(r), site: S.site.name, status: lock ? "Lock fitted" : "Requested", at: nowMin(), company: S.tw.co, slip: S.tw.slip, serial: S.tw.ser, photos: S.tw.photos.length, log: [[lock ? "Lock fitted" : "Requested", NOW()]] };
    S.records.unshift(rec); S.rec = id; S.stack = ["card"]; S.screen = "record"; render(); toast(lock ? "Wheel-lock recorded. The office sees it now." : "Tow requested. The office sees it now."); },
  towlist() { S.sheet = { k: "towlist" }; render(true); },
  towblocked(el) { toast(el.dataset.v); },
  marktowed(el) { const r = S.records.find(x => x.id === el.dataset.v); r.status = "Towed"; r.log.push(["Towed", NOW()]); render(true); toast("Marked as towed. The office sets Released."); },
  /* profile */
  theme(el) { S.theme = el.dataset.v; render(true); }, fs(el) { S.fs = +el.dataset.v; render(true); },
  lockapp() { S.locked = true; S.lockpw = ""; S.lockErr = ""; render(); },
  unlock() { if (!(S.lockpw || "").trim()) { S.lockErr = "Enter your password."; return render(true); } if (S.lockpw === "wrong") { S.lockErr = "Password is incorrect."; S.lockpw = ""; return render(true); } S.locked = false; S.lockpw = ""; S.lockErr = ""; lastAct = Date.now(); render(); },
  bioUnlock() { S.locked = false; lastAct = Date.now(); render(); },
  expire() { if (!S.user) return; S.expired = true; render(); },
  relogin() { S.expired = false; S.prevScreen = S.screen; S.screen = "signin"; S.p = "demo"; S.err = {}; render(); },
  signout() { S.dlg = { k: qn() > 0 ? "signout" : "signoutok" }; render(true); },
  dosignout() { stopScan(); reinit(); S.boot = "ready"; S.screen = "signin"; render(); },
  /* printer */
  testprint() { toast(["Out of paper", "Cover open", "Not connected"].includes(S.printer.state) || S.perms.bt === "deny" ? "Test print failed: printer not ready" : "Test print sent"); },
  reconnect() { if (S.perms.bt === "deny") return toast("Bluetooth is off for this app"); S.printer.state = "Connected"; render(true); toast("Connected to " + S.printer.name); },
  pairp(el) { S.printer.name = el.dataset.v; S.printer.state = "Connected"; render(true); toast(el.dataset.v + " paired and in use"); },
  pq(el) { S.printer[el.dataset.k] = el.dataset.v; render(true); },
  /* demo controls */
  clock(el) { CLOCK_OFF += +el.dataset.v; render(true); },
  locoff() { S.perms.loc = S.perms.loc === "deny" ? "allow" : "deny"; render(true); }, camoff() { S.perms.cam = S.perms.cam === "deny" ? "allow" : "deny"; render(true); },
  officerelease() { const r = S.records.find(x => x.status !== "Released"); if (!r) return toast("No open record to release"); r.status = "Released"; r.log.push(["Released", NOW()]); render(true); toast(r.id + " released by the office"); },
};
function scanTick() {
  if (!S.scanOn || S.scanHit || S.sheet || S.dlg || S.cam || S.screen !== "check") return;
  const c = curCar(); S.viewI++;
  let row = S.scan.find(r => r.plate === c[0]);
  if (!row) { row = { plate: c[0], prov: S.prov, conf: c[1], status: scanStatus(c[0]) }; S.scan.push(row); }
  S.scanHl = c[0]; S.scanSel = c[0];
  /* one vehicle: the frame locks on the plate, then the camera closes and the result opens */
  clearInterval(scanTimer); scanTimer = null; S.scanHit = { plate: c[0], conf: row.conf }; render(true);
  scanLock = setTimeout(() => {
    if (!S.scanOn || !S.scanHit) return;
    stopScan();
    /* every scan is confirmed by the patroller before the check runs */
    S.fixplate = c[0]; S.sheet = { k: "confirmplate", conf: row.conf, then: "scan" };
    render(true);
  }, 850);
}
function openCam(purpose) { if (S.perms.cam === "deny") { S.sheet = { k: "camdeny" }; return render(true); } S.cam = { purpose }; render(true); }
/* ---------------- jump (screen list in the review panel) ---------------- */
function jump(k) {
  stopScan(); S.cam = null; S.sheet = null; S.dlg = null; S.locked = false; S.expired = false; S.err = {}; S.stack = [];
  if (k === "splash") { S.boot = "splash"; render(); return setTimeout(() => { S.boot = "ready"; S.screen = "signin"; render(); }, 1800); }
  if (k === "signin") { const n = { net: S.net, dev: S.dev, notes: S.notes, theme: S.theme }; S = init(); Object.assign(S, n); S.boot = "ready"; S.screen = "signin"; return render(); }
  S.boot = "ready"; S.user = S.user || "a.morgan"; S.perms = { loc: "allow", cam: "allow", bt: "allow", notif: "allow", mic: "allow" }; S.permsDone = true; S.site = S.site || SITES[0]; S.siteSheetShown = true; S.bioAsked = true;
  if (k === "perms") { S.perms = { loc: null, cam: null, bt: null, notif: null, mic: null }; S.screen = "perms"; return render(); }
  if (k === "locked") { S.locked = true; return render(); } if (k === "expired") { S.expired = true; return render(); }
  if (k === "noloc") { S.perms.loc = "deny"; S.tab = "check"; S.screen = "check"; return render(); }
  if (k === "nosites") { S.screen = "nosites"; return render(); }
  if (k === "check") { S.tab = "check"; S.screen = "check"; return render(); }
  if (k === "scan") { S.tab = "check"; S.screen = "check"; startScan(); return render(); }
  if (k === "scanres") { S.tab = "check"; S.screen = "check"; if (!S.scan.some(r => r.plate === "ABC123")) S.scan.push({ plate: "ABC123", prov: "BC", conf: 96, status: scanStatus("ABC123") }); openScanRes("ABC123"); return render(); }
  if (k === "today" || k === "chalks" || k === "waiting") { S.tab = "today"; S.screen = "today"; S.seg = k === "chalks" ? "Chalks" : k === "waiting" ? "Waiting" : "Tickets"; if (k === "waiting" && !S.queue.length) S.queue = seedQueue(); return render(); }
  if (k === "profile") { S.tab = "profile"; S.screen = "profile"; return render(); }
  if (k === "card" || k === "cardtow" || k === "cardpaid") { S.tab = "check"; S.plate = k === "cardtow" ? "TOW555" : k === "cardpaid" ? "PAID88" : "ABC123"; S.stack = ["check"]; S.screen = "card"; return render(); }
  if (k === "ticket" || k === "review") { S.tab = "check"; S.plate = "ABC123"; S.form = blankForm("ABC123", "BC"); S.form.photos = [shot(PHOTO_LABELS[0]), shot(PHOTO_LABELS[1])]; S.stack = ["card"]; S.screen = k; S.typedPlate = ""; return render(); }
  if (k === "issued") { S.tab = "check"; S.plate = "ABC123"; S.form = blankForm("ABC123", "BC"); S.form.photos = [shot("Plate close-up"), shot("Windscreen")]; finish(false); return; }
  if (k === "detail") { ensureDemo(); S.tab = "today"; S.detail = S.tickets.find(t => t.kind === "ticket").id; S.stack = ["today"]; S.screen = "detail"; return render(); }
  if (k === "tow") { S.tab = "check"; S.plate = "TOW555"; S.stack = ["card"]; return A.tow(); }
  if (k === "record") { ensureDemo(); S.tab = "today"; S.rec = S.records[0].id; S.stack = ["today"]; S.screen = "record"; return render(); }
  if (k === "printer" || k === "permissions") { S.tab = "profile"; S.stack = ["profile"]; S.screen = k; return render(); }
}
/* ---------------- events ---------------- */
document.addEventListener("click", e => {
  lastAct = Date.now();
  const el = e.target.closest("[data-act],[data-tab],[data-set],[data-tog],[data-jump]"); if (!el) return;
  if (el.classList.contains("scrim") && e.target !== el) return;
  if (el.dataset.jump) return jump(el.dataset.jump);
  if (el.dataset.tab) { stopScan(); S.tab = el.dataset.tab; S.screen = el.dataset.tab; S.stack = []; S.sheet = null; S.dlg = null; return render(); }
  if (el.dataset.set) { const p = el.dataset.set; if (/^(form|cs|tw)\./.test(p)) { setp(S, p, el.dataset.v); if (p === "form.type") { S.err.type = ""; const t = typeOf(S.form); if (t && t.pay) S.form.reason = ""; } if (p === "form.area" && el.dataset.v === "Alley or not in a stall") S.form.stall = ""; } else S[p] = el.dataset.v; return render(true); }
  if (el.dataset.tog) { const p = el.dataset.tog; setp(S, p, !get(S, p)); return render(true); }
  const f = A[el.dataset.act]; if (f && !el.disabled) f(el);
});
document.addEventListener("keydown", e => { lastAct = Date.now(); if (e.key === "Enter" && e.target.dataset && e.target.dataset.bind === "typed") A.go(); });
document.addEventListener("input", e => {
  const t = e.target, p = t.dataset && t.dataset.bind; if (!p) return;
  let v = t.value; if (["typed", "form.vin", "fixplate", "typedPlate", "tw.ser"].includes(p)) { v = v.toUpperCase().replace(/\s/g, ""); t.value = v; }
  if (p === "u") S.u = v; else if (p === "p") S.p = v; else if (p === "q") { S.q = v; render(true); return; } else if (p === "lockpw") S.lockpw = v; else if (p === "notetext") { S.notetext = v; render(true); return; } else setp(S, p, v);
  if (p === "form.comment") { const cl = $("cl"); if (cl) cl.textContent = "Characters left: " + (66 - v.length); }
  if (p === "typedPlate" || p === "tw.slip" || p === "tw.ser") render(true);
});
document.addEventListener("change", e => { const t = e.target; if (t.id === "dprinter") { S.printer.state = t.value; return render(true); } if (t.tagName === "SELECT" && t.dataset.bind) { const b = t.dataset.bind; setp(S, b, t.value); if (b === "form.type") { S.err.type = ""; const ty = typeOf(S.form); if (ty && ty.pay) S.form.reason = ""; } if (b === "form.area" && t.value === "Alley or not in a stall") S.form.stall = ""; render(true); } });
$("net").onchange = e => { const was = S.net; S.net = e.target.value; render(true); if (S.net === "online" && was === "offline" && qn()) { toast("Back online. Sending " + qn() + " waiting item" + (qn() > 1 ? "s" : "")); syncQueue(); } };
$("dev").onchange = e => { S.dev = e.target.value; render(); };
$("navTg").onclick = e => { const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; e.currentTarget.setAttribute("aria-pressed", on); $("stage").classList.toggle("nonav", !on); fit(); };
$("reset").onclick = () => { reinit(); S.screen = "signin"; render(); };
window.addEventListener("resize", () => { detectReal(); fit(); });
/* ---------------- boot ---------------- */
function detectReal() {
  const q = new URLSearchParams(location.search), forced = q.get("demo") === "1";
  const coarse = matchMedia("(pointer: coarse)").matches, narrow = innerWidth <= 520, tabletLike = coarse && innerWidth >= 700 && innerWidth <= 1400;
  const isReal = !forced && (narrow || tabletLike);
  document.body.classList.toggle("real", isReal); document.body.classList.toggle("clean", forced === false && q.get("clean") === "1");
  if (isReal && S) { const ua = navigator.userAgent, ios = /iPhone|iPad|iPod|Macintosh/.test(ua); const want = (tabletLike ? "tab-" : "") + (ios ? "ios" : "android"); if (S.dev !== want && !S.realSet) { S.dev = want; S.realSet = 1; if ($("dev")) $("dev").value = want; } }
}
function boot() {
  S = init(); detectReal(); render();
  setTimeout(() => { if (S.boot === "splash") { S.boot = "ready"; S.screen = "signin"; render(); } }, 1900);
  setInterval(() => { const m = nowMin(); if (m !== lastMinute) { lastMinute = m; const a = document.activeElement; if (!(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) && S.boot !== "splash" && ["check", "today", "card"].includes(S.screen)) render(true); } if (S.user && !S.locked && !S.expired && Date.now() - lastAct > 30 * 60000) { S.locked = true; render(); } }, 15000);
}
boot();
