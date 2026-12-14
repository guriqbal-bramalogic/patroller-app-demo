/* Screens (string templates). Each returns { hdr, body, foot, tabs, dark, noBanner, noStatus } */
const SCR = {};
const pill = (c, t, i) => `<span class="pill p-${c}">${i ? ic(i) : ""}${t}</span>`;
const plateChip = (p, prov, sm) => `<span class="plate${sm ? " sm" : ""}">${esc(p)}${prov ? `<small>${esc(prov)}</small>` : ""}</span>`;
const hd = (t, o = {}) => `<div class="hd">${o.back === false ? `<span style="width:10px;flex:none"></span>` : `<button class="ib" data-act="${o.act || "back"}" aria-label="Back">${ic("chevL", 24)}</button>`}<h2>${t}</h2><span class="hr">${o.right || `<span class="ib ghost"></span>`}</span></div>`;
const fld = (label, inner, o = {}) => `<div class="fld${o.err ? " err" : ""}${o.lock ? " lock" : ""}" ${o.id ? `id="${o.id}"` : ""}><label><span>${label}</span>${o.opt ? "<em>Optional</em>" : o.req ? "<em>Required</em>" : ""}</label>${inner}${o.err ? `<div class="ferr" role="alert">${ic("alert", 16)}${o.err}</div>` : ""}${o.help ? `<div class="help">${o.help}</div>` : ""}</div>`;
const inp = (path, v, o = {}) => `<input data-bind="${path}" value="${esc(v)}" ${o.ph ? `placeholder="${esc(o.ph)}"` : ""} ${o.max ? `maxlength="${o.max}"` : ""} ${o.dis ? "disabled" : ""} ${o.cap ? 'autocapitalize="characters"' : ""} ${o.type ? `type="${o.type}"` : ""} ${o.inputmode ? `inputmode="${o.inputmode}"` : ""} autocomplete="off">`;
const tgl = (path, on, label, sub) => `<div class="sw"><div class="t">${label}${sub ? `<small>${sub}</small>` : ""}</div><button class="tgl" data-tog="${path}" aria-pressed="${!!on}" aria-label="${esc(label)}"></button></div>`;
const chips = (path, vals, cur, sm) => `<div class="chips">${vals.map(v => `<button class="chip${sm ? " sm" : ""}${cur === v ? " on" : ""}" data-set="${path}" data-v="${esc(v)}">${esc(v)}</button>`).join("")}</div>`;
const sel = (path, cur, vals, ph) => `<select data-bind="${path}"><option value="">${ph}</option>${vals.map(v => `<option${v === cur ? " selected" : ""}>${v}</option>`).join("")}</select>`;
const wait = () => `<div class="wavy" role="status" aria-label="Working"></div>`;
const emptyHTML = (icon, title, hint) => `<div class="empty"><button class="eico" data-act="poke" aria-label="${esc(title)}">${ic(icon, 30)}</button><b>${title}</b><span>${hint}</span></div>`;
const siteChip = () => S.site ? `<button class="sitechip" data-act="sitesheet">${ic("pin", 16)}<b>${esc(S.site.name)}</b>${ic("chevD", 16)}</button>` : `<button class="sitechip warn" data-act="sitesheet">${ic("pin", 16)}<b>Choose your lot</b>${ic("chevD", 16)}</button>`;
const statusPill = t => ({ Paid: pill("ok", "Paid", "check"), "In review": pill("info", "In review"), Queued: pill("info", "Queued", "sync"), "Needs attention": pill("stop", "Needs attention"), Pending: pill("neu", "Submitted"), "No violation": pill("neu", "Checked") }[t.status] || "");
const attn = () => S.tickets.filter(t => t.status === "In review" || t.status === "Needs attention").length;
const qn = () => S.queue.filter(q => q.state !== "Submitted").length;
const dueN = () => S.chalks.filter(c => c.mine && chalkOpen(c) && chalkLeft(c) < 10).length;

/* the simulated camera scene: a car seen from behind with its plate */
const sceneSVG = (plate, col) => `<svg class="scene" viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7a84"/><stop offset="1" stop-color="#262e34"/></linearGradient></defs><rect width="320" height="210" fill="url(#sg)"/><rect y="156" width="320" height="54" fill="#1b2126"/><path d="M0 186h320" stroke="#e8c14a" stroke-width="2" stroke-dasharray="16 12" opacity=".55"/><rect x="64" y="150" width="30" height="16" rx="4" fill="#0c0f12"/><rect x="226" y="150" width="30" height="16" rx="4" fill="#0c0f12"/><rect x="62" y="64" width="196" height="94" rx="28" fill="${col || "#44525c"}"/><path d="M88 72h144l14 30H74z" fill="#0b1217" opacity=".88"/><rect x="70" y="108" width="30" height="15" rx="5" fill="#d23b3b"/><rect x="220" y="108" width="30" height="15" rx="5" fill="#d23b3b"/><rect x="118" y="116" width="84" height="28" rx="4" fill="#fff" stroke="#0f2230" stroke-width="1.5"/><text x="160" y="136" text-anchor="middle" font-family="Red Hat Display, Inter, sans-serif" font-weight="800" font-size="17" letter-spacing="1.5" fill="#0f2230">${esc(plate)}</text></svg>`;
const curCar = () => CAMERA_CARS[S.viewI % CAMERA_CARS.length];

/* ----- splash and sign in ----- */
SCR.splash = () => ({ noBanner: 1, noStatus: 1, dark: 1, body: `<div class="splash"><img src="brand/logo-vertical-white.svg" alt="Precise Parklink"><h1>Patroller</h1><p>Parking enforcement</p>${wait()}<small>Version 0.2 (design draft)</small></div>` });
SCR.signin = () => {
  const e = S.err;
  return { noBanner: 1, hero: 1, body: `<div class="herob signhero"><div class="hb-in"><img class="logo" src="brand/logo-vertical-white.svg" alt="Precise Parklink"><h2>Welcome back</h2><p>Sign in to start your shift.</p></div></div>
    <div class="pad signform">
    ${e.top ? `<div class="note n-stop" role="alert">${ic("alert")}<span>${e.top}</span></div>` : ""}
    ${fld("Username", inp("u", S.u || "", { ph: "Username" }), { err: e.u })}
    ${fld("Password", `<div class="pwf"><input data-bind="p" type="${S.showPw ? "text" : "password"}" value="${esc(S.p || "")}" placeholder="Password" autocomplete="off"><button data-act="showpw" aria-label="${S.showPw ? "Hide" : "Show"} password">${ic(S.showPw ? "eyeOff" : "eye")}</button></div>`, { err: e.p })}
    <button class="btn block" data-act="login">Sign in</button>
    <p class="center muted small" style="margin-top:16px">Forgot your password or locked out?<br><b>Contact your supervisor.</b></p>
    <div class="note n-info demo">${ic("info")}<span>Demo build: any username and password signs in. Type <b>wrong</b> as the password to see the error.</span></div></div>` };
};
/* ----- permissions ----- */
const PERM = {
  loc: { i: "pin", t: "Location", why: "Finds your lot and stamps each ticket with where it was written.", req: 1 },
  cam: { i: "camera", t: "Camera", why: "Reads plates and takes the evidence photos.", req: 1 },
  bt: { i: "bluetooth", t: "Bluetooth", why: "Connects to your ticket printer." },
  notif: { i: "bell", t: "Notifications", why: "Reminds you before a chalk runs out." },
  mic: { i: "mic", t: "Microphone", why: "Lets you dictate comments instead of typing." },
};
const permPill = k => ({ allow: pill("ok", "Allowed", "check"), deny: pill("stop", "Not allowed") }[S.perms[k]] || `<button class="chip sm" data-act="askperm" data-v="${k}">Allow</button>`);
SCR.perms = () => {
  const keys = Object.keys(PERM), asked = keys.every(k => S.perms[k]), need = keys.filter(k => PERM[k].req && S.perms[k] !== "allow" && S.perms[k]).length;
  return { noBanner: 1, hdr: hd("Allow what the app needs", { back: false }), foot: `<div class="col"><button class="btn block" data-act="${asked ? "permsdone" : "allperms"}">${asked ? "Continue" : "Allow access"}</button>${asked ? "" : `<button class="btn sec block" data-act="permsdone">Not now</button>`}</div>`,
    body: `<div class="pad"><p class="muted" style="margin:0 0 12px">You can change any of these later in Profile. Location and camera are needed to write tickets.</p>
    <div class="card list tight">${keys.map(k => `<div class="it"><span class="ico">${ic(PERM[k].i, 22)}</span><div class="gr"><b>${PERM[k].t}${PERM[k].req ? ` <span class="req">needed</span>` : ""}</b><span class="small muted">${PERM[k].why}</span></div>${permPill(k)}</div>`).join("")}</div>
    ${need ? `<div class="note n-warn">${ic("alert")}<span>Without location or camera you can look up plates but cannot issue tickets. You can allow them later.</span></div>` : ""}</div>` };
};
/* ----- check (the work surface) ----- */
SCR.check = () => {
  if (S.perms.loc === "deny") return stateScr("pinOff", "Location is off", "Location is needed to find your lot and stamp your tickets. Turn it on in Settings. Picking a site and issuing stay blocked until it is on.", `<button class="btn block" data-act="opensettings" data-v="loc">Open Settings</button>`, 0, 1);
  const c = curCar(), camOff = S.perms.cam === "deny", f = S.form, due = dueN(), w = qn(), fl = flaggedAtSite(), on = S.scanOn && !camOff;
  const view = camOff ? `<div class="cam-v off"><div class="cam-off">${ic("camera", 30)}<b>Camera is off</b><span>Type the plate above, or turn the camera on.</span><button class="chip sm" data-act="opensettings" data-v="cam">Open Settings</button></div></div>`
    : `<div class="cam-ph"><button class="btn" data-act="scantoggle">${ic("scan", 22)} Scan plate</button></div>`;
  const sc = S.scan.length, fg = S.scan.filter(r => scanStatus(r.plate) === "Flagged").length;
  const sub = sc ? `${sc} checked this visit${fg ? ` · ${fg} flagged` : ""}` : "Type the plate or scan it.";
  return { tabs: 1, hero: 1, hdr: `<div class="hd tabhd"><span class="gr">${siteChip()}</span><span class="hr">${bellBtn()}${S.net !== "online" ? pill(S.net === "offline" ? "neu" : "warn", S.net === "offline" ? "Offline" : "Weak signal", S.net === "offline" ? "wifiOff" : "signal") : ""}</span></div>`, body: `<div class="herob"><div class="hb-in">
    <h2>Check a plate</h2><p>${sub}</p>
    <div class="chk">
    <div class="typed"><div class="search">${ic("search")}<input data-bind="typed" value="${esc(S.typed)}" placeholder="LPR number" maxlength="10" autocapitalize="characters" enterkeyhint="done" autocomplete="off" aria-label="Plate"></div><button class="provchip" data-act="provsheet" aria-label="Province">${esc(S.prov)}</button><button class="btn go" data-act="go" aria-label="Go">${ic("chevR", 22)}</button></div>${S.err.typed ? `<div class="ferr">${ic("alert", 16)}${S.err.typed}</div>` : ""}
    <div class="orline"><span>or</span></div>
    ${view}</div></div></div>
    <div class="pad checkpad">
    ${f ? `<div class="strip amber"><span class="gr"><b>Unfinished ticket</b><small>${esc(f.noPlate ? "No plate" : f.plate)} · saved ${NOW()}</small></span><button class="chip sm on" data-act="resume">Resume</button><button class="chip sm" data-act="discard">Discard</button></div>` : ""}
    ${w || due || fl.length ? `<div class="strips">${fl.length ? `<button class="strip stop" data-act="towlist">${ic("tow", 18)}<span class="gr"><b>${fl.length} vehicle${fl.length > 1 ? "s" : ""} flagged for tow or wheel-lock</b><small>At ${esc(S.site.name)}. Tap to see which.</small></span>${ic("chevR", 18)}</button>` : ""}${due ? `<button class="strip" data-act="goto" data-v="chalks">${ic("clock", 18)}<span class="gr"><b>${due} chalk${due > 1 ? "s" : ""} due soon</b></span>${ic("chevR", 18)}</button>` : ""}${w ? `<button class="strip" data-act="goto" data-v="waiting">${ic("sync", 18)}<span class="gr"><b>${w} waiting to upload</b></span>${ic("chevR", 18)}</button>` : ""}</div>` : ""}
    ${scanList()}</div>` };
};
function scanList() {
  const head = n => `<div class="sec-h"><span>This visit</span><span>${n ? n + " plate" + (n > 1 ? "s" : "") : ""}</span></div>`;
  if (!S.scan.length) return head(0) + `${emptyHTML("scan", "No plates checked yet", "Plates you scan or type show here with their status.")}`;
  S.scan.forEach(r => { r.status = scanStatus(r.plate); });
  const rows = S.scan.sort((a, b) => SCAN_ORDER.indexOf(a.status) - SCAN_ORDER.indexOf(b.status));
  const pc = s => ({ "No session": "stop", VIP: "vip", Staff: "staff", Flagged: "dark", Chalked: "warn", Ticketed: "neu", "In grace": "warn", Valid: "ok" }[s]);
  return head(S.scan.length) + `    ${rows.length ? `<div class="vlist">${rows.map(r => `<button class="vrow${S.scanHl === r.plate ? " hlrow" : ""}" data-act="scanrow" data-v="${r.plate}"><span class="gr"><b class="vpl">${esc(r.plate)}<small>${esc(r.prov)}</small></b><span class="vveh">${r.conf < 80 ? `${pill("warn", "Low confidence", "edit")} Tap to confirm the plate` : esc(vehText(lookup(r.plate)))}</span></span>${pill(pc(r.status), r.status)}${ic("chevR", 18)}</button>`).join("")}</div>` : `<div class="card center muted small">Every plate has a session or a chalk.</div>`}`;
}
/* the buttons under a verdict: shared by the vehicle card and the scan result sheet */
function cardActs(r, ctx) {
  const off = S.net === "offline", v = verdict(r), key = r.key, ch = openChalk(key), rec = openRecord(key), dnt = (r.alerts || []).find(a => a.t === "dnt"), tw = r.tow && !rec && !dnt;
  const nx = c => `<button class="btn${c}" data-act="${ctx.next[0]}">${ctx.next[1]}</button>`;
  let primary, second = [];
  const issueLbl = ch && chalkLeft(ch) <= 0 ? "Issue ticket (overstay)" : "Issue ticket";
  if (rec) { primary = `<button class="btn" data-act="openrec" data-v="${rec.id}">Open record</button>`; second.push(nx(" sec")); }
  else if (tw) { primary = `<button class="btn dngf${off ? " dis" : ""}" ${off ? "disabled" : ""} data-act="tow">${ic(r.tow.kind === "lock" ? "lock" : "tow", 20)} ${r.tow.kind === "lock" ? "Record wheel-lock" : "Request tow"}</button>`; second.push(`<button class="btn sec" data-act="issue">${ic("ticket", 20)} Issue ticket</button>`); }
  else if (v.c === "ticket") { primary = `<button class="btn" data-act="issue">${ic("ticket", 20)} ${issueLbl}</button>`; }
  else if (v.c === "dnt") { primary = nx(""); second.push(`<button class="btn sec" data-act="vipask">${ic("ticket", 20)} Issue ticket</button>`); }
  else if (v.c === "info") { primary = nx(""); second.push(`<button class="btn sec" data-act="issue">${ic("ticket", 20)} Issue ticket</button>`); }
  else { primary = nx(""); second.push(`<button class="btn sec" data-act="issue">${ic("ticket", 20)} Issue ticket</button>`); }
  if (ch && chalkOpen(ch) && ch.mine) second.push(`<button class="btn sec" data-act="chalkleft" data-v="${ch.id}">Vehicle left</button>`);
  else if (!ch && !rec) second.unshift(ctx.chalk);
  if (tw && !second.includes(ctx.chalk)) second.push(ctx.chalk);
  return { primary, second: second.slice(0, 2), tw, off, v, ch, rec, dnt };
}
/* the compact result after a scan: status, then Chalk or Issue ticket */
function scanResHtml(plate) {
  const r = lookup(plate), key = r.key, { primary, second, tw, off, v, rec } = cardActs(r, { next: ["scannext", "Scan next"], chalk: `<button class="btn sec" data-act="chalkhere">${ic("chalk", 20)} Chalk</button>` });
  const canChalk = second.some(x => x.includes('data-act="chalkhere"')), nV = (r.viol || []).length;
  return `<div class="sres"><div class="sres-top">${plateChip(key, S.prov)}${listTag(listKind(r))}<span class="small muted gr">${esc(vehText(r))}<br>${esc(S.site.name)} · checked ${NOW()}</span></div>
    <div class="verdict v-${v.c}${v.c === "dnt" && listKind(r) ? " k-" + listKind(r).toLowerCase() : ""}">${ic(v.i)}<div><b>${v.t}</b><span>${esc(v.s)}</span></div></div>
    ${tw ? towAlertsHtml(r) : ""}
    ${rec ? `<button class="panel k-stop linkpanel" data-act="openrec" data-v="${rec.id}"><div class="ph"><span>${rec.kind === "lock" ? "Wheel-lock record" : "Tow record"}</span><span class="pill p-stop">${rec.status}</span></div></button>` : ""}
    ${nV && !tw ? `<div class="small muted" style="margin:0 0 8px">${nV} outstanding violation${nV > 1 ? "s" : ""} on record.</div>` : ""}
    ${off ? `<div class="note n-info">${ic("info")}<span>Offline. Results are from ${NOW()} and may be out of date.</span></div>` : ""}
    <div class="col">${primary}${second.length ? `<div class="row2">${second.join("")}</div>` : ""}</div>
    ${tw && off ? `<div class="small muted center" style="margin-top:6px">Cannot confirm this vehicle's status offline. Do not tow or lock until you are online.</div>` : ""}
    <div class="sres-more">${canChalk ? `<button class="chip sm" data-act="zonepick">${ic("clock", 14)} Chalk zone: ${esc(S.zone)} ${ic("chevD", 14)}</button>` : "<span></span>"}<button class="link" data-act="scanfull">Full details</button></div></div>`;
}
/* ----- vehicle card ----- */
const ladderSteps = r => { const n = overdueN(r), l = siteLadder(), nxt = l.find(([c]) => c > n);
  return `<div class="steps">${l.map(([c, a]) => pill(c <= n && !l.some(([d]) => d > c && d <= n) ? "stop" : "neu", `${a === "lock" ? "Wheel-lock" : "Tow"} at ${c}`, c <= n ? "check" : "")).join("")}</div>${nxt ? `<div class="small muted">${nxt[0] - n} more overdue for ${nxt[1] === "lock" ? "wheel-lock" : "tow"}.</div>` : ""}`; };
const towAlertsHtml = r => { const t = r.tow, srcs = t.src || [{ t: "rule" }], what = t.kind === "lock" ? "wheel-lock" : "tow";
  return `<div class="panel k-stop alerts"><div class="ph"><span>${srcs.length > 1 ? srcs.length + " " + what + " alerts" : cap(what) + " alert"}</span><span class="pill p-stop">${t.kind === "lock" ? "Wheel-lock" : "Tow"}</span></div><div class="pb">${srcs.map(x => x.t === "office"
    ? `<div class="al"><span class="src off">${ic("flag", 14)} From the office</span><b>Flagged by the ${esc(x.by.toLowerCase())}</b><div class="small muted">${esc(x.at)} today · ${esc(x.note)}</div></div>`
    : `<div class="al"><span class="src rule">${ic("list", 14)} Site rule</span><b>${overdueN(r)} overdue unpaid</b><div class="small muted">${esc(S.site.name)}: ${esc(ladderText(siteLadder()))}</div>${ladderSteps(r)}</div>`).join("")}</div></div>`; };
const hlDiff = (a, b) => [...a].map((c, i) => (c !== b[i] ? `<span class="hl">${c}</span>` : c)).join("");
const panel = (k, title, count, inner) => `<div class="panel k-${k}"><div class="ph"><span>${title}</span>${count != null ? `<span class="pill p-neu">${count}</span>` : ""}</div><div class="pb">${inner}</div></div>`;
SCR.card = () => {
  const r = lookup(S.plate);
  if (S.loadingCard) return { hdr: hd("Checking"), body: `<div class="pad center" style="padding-top:60px">${plateChip(norm(S.plate), S.prov)}${wait()}<p class="muted">Looking up ${esc(S.site ? S.site.name : "")}</p></div>` };
  if (!r.exact && r.similar && r.similar.length && !S.useTyped) {
    return { hdr: hd("Which plate?"), body: `<div class="pad"><div class="card"><h3>No exact match for ${plateChip(r.key, S.prov)}</h3><p class="muted small">At ${esc(S.site.name)} only. These look alike. Choose the one on the vehicle, or use what you typed.</p>
      ${r.similar.map(s => `<button class="opt" data-act="use-similar" data-v="${s}"><span class="gr"><b class="bigp">${hlDiff(s, r.key)}</b><span class="muted small">${DB[s].veh.join(" ")} · differs at the highlighted character</span></span>${ic("chevR")}</button>`).join("")}
      <button class="btn sec block" data-act="use-typed">Use as typed: ${esc(r.key)}</button></div></div>` };
  }
  const off = S.net === "offline", v = verdict(r), key = r.key, ch = openChalk(key), rec = openRecord(key), dnt = (r.alerts || []).find(a => a.t === "dnt"), tw = r.tow && !rec && !dnt;
  const late = x => hm(x.recv) - hm(x.start) > 5;
  const sessHtml = (r.sess || []).map(x => `<div class="li"><b>${x.src}</b> ${pill("info", x.st === "valid" ? "Valid" : "In grace")}<div class="small muted">${x.start} to ${x.end}${x.stall ? " · stall " + x.stall : ""}</div>${x.group ? `<div class="small"><b>Valid at all lots in ${esc(x.group)}</b></div>` : ""}<div class="small" style="${late(x) ? "opacity:.65" : ""}">Received ${x.recv}${late(x) ? " (later than the start)" : ""}</div></div>`).join("");
  const secs = [];
  if (r.tow && !rec && !dnt) secs.push(towAlertsHtml(r));
  if ((r.sess || []).length) secs.push(panel("info", "Paid parking", r.sess.length, sessHtml));
  if (ch) secs.push(panel(chalkLeft(ch) <= 0 ? "warn" : "info", "Chalk", null, `<div class="li"><b>${ch.zone}, ${Math.round(ch.limit / 60 * 10) / 10 >= 1 ? ch.limit / 60 + " h" : ch.limit + " min"}</b> ${pill(chalkLeft(ch) <= 0 ? "warn" : "info", chalkLeft(ch) <= 0 ? "Expired" : "Active")}<div class="small muted">Chalked ${fmt(ch.start)} · ${chalkLeft(ch) <= 0 ? "expired" : "expires"} ${fmt(ch.start + ch.limit)}</div></div>`));
  if (r.dispute) secs.push(panel("info", "Dispute in progress", null, `<b>${r.dispute.no}</b> is under review by the office (opened ${r.dispute.since}).<div class="small muted">It does not count toward the limit while the dispute is open.</div>`));
  if ((r.viol || []).length) { const od = overdueN(r), nc = r.viol.length - od, l = siteLadder(); secs.push(panel(r.tow ? "stop" : "neu", "Unpaid tickets", r.viol.length, r.viol.map(x => `<div class="li"><b>${x.no}</b> · $${x.amt}<div class="small muted">${x.d} · ${x.site} · ${x.type}</div>${x.st === "overdue" ? "" : `<div class="small muted">${x.st === "dispute" ? "In dispute, not counted" : "Still in the pay window, not counted yet"}</div>`}</div>`).join("") + `<div class="small muted" style="margin-top:8px">${od} overdue ${od === 1 ? "counts" : "count"} toward the limit${nc ? `, ${nc} not counted` : ""}. ${l.length ? esc(S.site.name) + ": " + esc(ladderText(l)) + "." : "No tow or wheel-lock at this lot."}</div>`)); }
  if (rec) secs.push(`<button class="panel k-stop linkpanel" data-act="openrec" data-v="${rec.id}"><div class="ph"><span>${rec.kind === "lock" ? "Wheel-lock record" : "Tow record"}</span><span class="pill p-stop">${rec.status}</span></div><div class="pb"><div class="small muted">${rec.id} · ${fmt(rec.at)}${rec.company ? " · " + rec.company : ""}</div></div></button>`);
  if (!rec && !tw && !dnt) { const n = (r.viol || []).length, need = 3; const why = r.unknown ? "Vehicle not on record, so it cannot be eligible" : dnt ? "Do not ticket vehicle" : (r.alerts || []).some(a => a.t === "hotel") ? "Hotel guest: the office decides first" : n + " of " + need + " outstanding. Tow or wheel-lock starts at " + need + "."; (r.alerts || []).some(a => a.t === "hotel") && secs.push(`<button class="btn sec block" data-act="contactoffice" style="margin-bottom:10px">${ic("flag", 20)} Contact office</button>`); secs.push(`<button class="towrow dis" data-act="towblocked" data-v="${esc(why)}" aria-disabled="true">${ic("tow", 22)}<div class="gr"><b>Tow or wheel-lock</b><span class="small">Not available: ${esc(why)}</span></div></button>`); }
  if (tw && off) secs.push(`<div class="towrow dis">${ic("wifiOff", 22)}<div class="gr"><b>Tow or wheel-lock</b><span class="small">Needs a live check. Go online first.</span></div></div>`);
  const isAlert = h => h.includes("alerts") || h.includes("linkpanel"), isGroup = h => !isAlert(h) && (h.startsWith(`<div class="panel`) || h.includes(`class="towrow`));
  const grp = secs.filter(isGroup), secHtml = secs.length ? secs.filter(isAlert).join("") + (grp.length ? `<div class="pgroup">${grp.join("")}</div>` : "") + secs.filter(h => !isAlert(h) && !isGroup(h)).join("") : `<div class="quiet">No sessions, permits, chalks or tickets on record.</div>`;
  const { primary, second } = cardActs(r, { next: ["nextveh", "Next vehicle"], chalk: `<button class="btn sec" data-act="chalksheet">${ic("chalk", 20)} Chalk</button>` });
  return { hdr: hd("Vehicle", { right: `<button class="ib" data-act="provsheet" aria-label="Change plate or province">${ic("edit", 20)}</button>` }),
    foot: `<div class="col">${primary}${second.length ? `<div class="row2">${second.join("")}</div>` : ""}${tw && off ? `<div class="small muted center">Cannot confirm this vehicle's status offline. Do not tow or lock until you are online.</div>` : ""}</div>`,
    body: `<div class="cardtop">${plateChip(key, S.prov)}${listTag(listKind(r))}<span class="small muted gr">${esc(vehText(r))}<br>${esc(S.site.name)} · checked ${NOW()}</span></div>
    <div class="verdict v-${v.c}${v.c === "dnt" && listKind(r) ? " k-" + listKind(r).toLowerCase() : ""}">${ic(v.i)}<div><b>${v.t}</b><span>${esc(v.s)}</span></div></div>
    <div class="pad">${off ? `<div class="note n-info">${ic("info")}<span>Offline. Results are from ${NOW()} and may be out of date.</span></div>` : ""}
    ${r.feed ? `<div class="note n-warn">${ic("clock")}<span><b>ParkedIn data may be delayed</b> (last update ${fmt(nowMin() - 40)}). Recheck before ticketing.</span></div>` : ""}
    ${dnt ? `<div class="small muted" style="margin:0 0 10px">This is a ${listKind(r)} plate. You can still issue, but you must give a reason and collections are alerted.</div>` : ""}
    ${secHtml}</div>` };
};
/* ----- ticket (one scrolling page) ----- */
const needsStall = f => { const t = typeOf(f); return (t && t.stall) || ["Accessible", "Reserved", "EV"].includes(f.area); };
function missing(f) {
  const m = [];
  if (f.dntNeed && !f.dnt) m.push(["dnt", "a reason (do-not-ticket plate)"]);
  if (!f.type) m.push(["type", "a violation type"]);
  if (f.sessionActive && f.type && !typeOf(f).pay && !f.reason) m.push(["reason", "a reason (a session is active)"]);
  if (f.photos.length < 2) m.push(["photos", `${2 - f.photos.length} more photo${2 - f.photos.length > 1 ? "s" : ""}`]);
  if (needsStall(f) && f.area !== "Alley or not in a stall" && !f.stall) m.push(["stall", "stall number"]);
  if (f.noPlate && !f.vin) m.push(["vin", "VIN (there is no plate)"]);
  if (f.mismatch && (!f.vin || !f.mnote)) m.push(["vin", "VIN and a note (plate may not belong)"]);
  return m;
}
const secH = (t, right) => `<div class="sec-h"><span>${t}</span><span>${right || ""}</span></div>`;
function stepHdr(title, o = {}) {
  const f = S.form;
  return `<div class="hd"><button class="ib" data-act="${o.back || "back"}" aria-label="Back">${ic("chevL", 24)}</button><h2>${title}</h2><span class="hr"><button class="ib" data-act="help" data-v="${o.help || "ticket"}" aria-label="Help">${ic("help", 22)}</button><button class="ib" data-act="cancelq" aria-label="Cancel ticket">${ic("x", 22)}</button></span></div>`;
}
const grp = (title, inner, o = {}) => `<section class="grp${o.req ? " req" : ""}"><div class="grp-h"><span>${title}</span>${o.right ? `<small>${o.right}</small>` : ""}</div>${inner}</section>`;
const lockInfo = (t, s) => `<div class="gps">${ic("clock", 20)}<div class="gr"><b>${t}</b><span class="small muted">${s}</span></div>${ic("lock", 16)}</div>`;
SCR.ticket = () => {
  const f = S.form, e = S.err, t = typeOf(f), m = missing(f), camOff = S.perms.cam === "deny";
  const stallReq = needsStall(f) && f.area !== "Alley or not in a stall", noStall = f.area === "Alley or not in a stall";
  const VINbad = f.vin && /[^A-Z0-9]/.test(f.vin), vinReq = f.noPlate || f.mismatch;
  const typeSel = `<select data-bind="form.type" aria-label="Violation type"><option value="">Select violation type</option>${TYPES.map(x => { const b = f.sessionActive && x.pay; return `<option value="${x.code}"${f.type === x.code ? " selected" : ""}${b ? " disabled" : ""}>${x.code} · ${x.name} · $${x.fee}${b ? " (blocked: valid session)" : ""}</option>`; }).join("")}</select>`;
  const photos = `<div class="fld" id="f-photos"><label><span>Photos</span><em>${f.photos.length} of 2 needed · up to 10</em></label>${e.photos ? `<div class="ferr" role="alert">${ic("alert", 16)}${e.photos}</div>` : ""}
    <div class="ph-grid s4">${f.photos.map((p, i) => `<div class="photo p${i % 3}">${i === 0 ? "<b>1</b>" : ""}<button data-act="delphoto" data-v="${i}" aria-label="Remove photo">${ic("trash")}</button><span>${esc(p.label)}</span></div>`).join("")}${f.photos.length < 10 ? `<button class="photo add${camOff ? " off" : ""}" data-act="addphoto">${ic("camera")}${f.photos.length === 0 ? "Plate photo" : f.photos.length === 1 ? "Windscreen photo" : "Add"}</button>` : ""}</div>
    ${camOff ? `<div class="small muted" style="margin-top:6px">Camera is off. Turn it on in Settings to take photos.</div>` : ""}</div>`;
  const required = [
    f.dntNeed ? (f.dnt ? `<div class="note n-${(f.dntKind || "VIP").toLowerCase()}" id="f-dnt">${ic("star")}<span><b>${f.dntKind || "VIP"} plate ticket</b><br>Reason: ${esc(f.dnt)}<br><small>Collections and your supervisor are alerted when you issue.</small></span><button class="link" data-act="vipask">Change</button></div>` : fld("Why ticket a " + (f.dntKind || "VIP") + " plate?", sel("form.dnt", f.dnt, DNT_REASONS, "Choose a reason"), { err: e.dnt, id: "f-dnt" })) : "",
    `<div id="f-type">${fld("Violation", typeSel, { err: e.type, help: "$75 early rate if paid within 7 days" })}</div>`,
    f.sessionActive && t && !t.pay ? fld("Why ticket despite a session?", sel("form.reason", f.reason, ["Parked outside the paid stall", "Accessible or reserved stall", "Blocking access", "Other"], "Choose a reason"), { err: e.reason, id: "f-reason" }) : "",
    stallReq ? fld("Stall number", inp("form.stall", f.stall, { ph: "Free text", max: 10 }), { err: e.stall, id: "f-stall", help: "Required for accessible, reserved and EV." }) : "",
    vinReq ? fld("VIN", inp("form.vin", f.vin, { ph: "17 characters", max: 17, cap: 1 }), { err: e.vin || (VINbad ? "VIN can only contain letters and numbers." : ""), id: "f-vin" }) : "",
    f.mismatch ? fld("Note for collections", `<textarea data-bind="form.mnote" placeholder="What did you see?">${esc(f.mnote)}</textarea>`, { err: e.mnote }) : "",
    photos].join("");
  const place = `<div class="gps">${ic("pin", 20)}<div class="gr"><b>${esc(f.site.addr)}</b><span class="small muted">${S.net === "offline" ? "No GPS fix: the lot's address is used and the ticket says 'location not captured'." : "GPS stamp · 12 m · cannot be edited"}</span></div>${ic("lock", 16)}</div>
    <div class="g2">${fld("Level", inp("form.level", f.level, { ph: "e.g. P1", max: 20 }).replace("autocomplete=\"off\"", "list=\"lvls\" autocomplete=\"off\"") + `<datalist id="lvls"><option>P1</option><option>P2</option><option>P3</option><option>Ground</option></datalist>`)}
    ${fld("Area", sel("form.area", f.area, AREAS, "Not set"))}
    ${stallReq ? "" : fld("Stall", inp("form.stall", f.stall, { ph: noStall ? "Not needed" : "Optional", max: 10, dis: noStall }))}
    ${fld("Landmark", inp("form.landmark", f.landmark, { ph: "e.g. by the lift", max: 40 }))}</div>`;
  const more = `<button class="more" data-tog="form.more" aria-expanded="${!!f.more}">${f.more ? ic("chevU", 20) : ic("chevD", 20)}<span>More details</span><small class="muted">vehicle, comment, notes</small></button>
    ${f.more ? `${grp("Vehicle", `<div class="g2">${fld("Make", sel("form.make", f.make, MAKES, "Select"))}${fld("Colour", sel("form.colour", f.colour, COLOURS, "Select"))}</div>${fld("Model", inp("form.model", f.model, { ph: "Optional", max: 30 }))}
      ${tgl("form.noPlate", f.noPlate, "No plate on vehicle", "VIN becomes required, shown above")}${tgl("form.mismatch", f.mismatch, "Plate may not belong to this vehicle", "VIN and a note become required, shown above")}`)}
    ${grp("Comment and notes", `${fld("Public comment (printed)", `<textarea data-bind="form.comment" maxlength="66" placeholder="Choose a preset or type">${esc(f.comment)}</textarea><div class="rowsb"><span class="small muted" id="cl">Characters left: ${66 - f.comment.length}</span><button class="chip sm${S.perms.mic === "deny" ? " off" : ""}" data-act="dictate">${ic("mic", 16)} Dictate</button></div>${S.perms.mic === "deny" ? `<div class="small muted">Microphone is off for this app.</div>` : ""}`)}
      <div class="chips scrollx" style="margin:-2px 0 10px">${PRESETS.map(p => `<button class="chip sm" data-act="preset" data-v="${esc(p)}">${p}</button>`).join("")}</div>
      ${fld("Private note for collections", `<textarea data-bind="form.note" placeholder="Never printed, never shown to the parker">${esc(f.note)}</textarea>`)}
      ${tgl("form.aggr", f.aggr, "Aggressive or threatening parker", "Flags the ticket for collections. Switch on the body cam.")}`)}` : ""}`;
  return { hdr: stepHdr("Ticket"), foot: `<div class="col"><button class="btn${m.length ? " soft" : ""}" data-act="review">Review${m.length ? ` <span class="cnt">${m.length} needed</span>` : ""}</button></div>`, body: `<div class="pad">
    <div class="cardtop tight">${plateChip(f.noPlate ? "NO PLATE" : f.plate, f.prov, 1)}${listTag(f.dntKind)}<span class="small muted gr">${esc(f.site.name)} · ${ic("lock", 13)} plate and place locked</span></div>
    ${f.dup ? `<div class="note n-warn">${ic("alert")}<span>This plate was ticketed here today (${esc(f.dup)}). Issue another?</span></div>` : ""}
    ${f.chalk ? `<div class="note n-info">${ic("clock")}<span>${chalkLeft(f.chalk) <= 0 ? `Chalked ${fmt(f.chalk.start)}. The chalk time and photo go on the ticket.` : `Chalked ${fmt(f.chalk.start)}, still active (${chalkLeft(f.chalk)} min left). Choose the violation. The chalk photo goes on the ticket and the chalk closes when you issue.`}</span></div>` : ""}
    ${f.sessionActive ? `<div class="note n-warn">${ic("alert")}<span>This vehicle has a session until ${f.sessionEnd || "14:30"}. Payment types are blocked. Other types need a reason.</span></div>` : ""}
    ${grp("Required", required, { req: 1, right: m.length ? `${m.length} to do` : "All done" })}
    ${grp("Place", place)}
    ${more}</div>` };
};
/* ----- review ----- */
const ticketPaper = f => { const t = typeOf(f) || TYPES[0]; return `<div class="paper"><img class="plogo" src="brand/logo-horizontal-black.svg" alt="Precise Parklink"><h4>PARKING TICKET</h4><div class="r"><span>No.</span><b>PL-${S.seq}</b></div><div class="r"><span>Issued</span><span>${NOW()}</span></div>${f.chalk ? `<div class="r"><span>Chalked</span><span>${fmt(f.chalk.start)}</span></div>` : ""}<hr>
  <div>${esc(f.site.name)}<br>${esc(f.site.addr)}${f.level ? "<br>Level " + esc(f.level) : ""}${f.area ? " · " + esc(f.area) : ""}${f.stall ? " · stall " + esc(f.stall) : ""}${f.landmark ? "<br>" + esc(f.landmark) : ""}</div><hr>
  <div class="r"><span>Plate</span><b>${esc(f.noPlate ? "NO PLATE" : f.plate)} (${esc(f.prov)})</b></div><div class="r"><span>Vehicle</span><span>${[f.colour, f.make, f.model].filter(Boolean).join(" ") || "Not recorded"}</span></div>${f.vin ? `<div class="r"><span>VIN</span><span>${esc(f.vin)}</span></div>` : ""}<hr>
  <div><b>${t.code} · ${t.name}</b></div>${f.comment ? `<div>${esc(f.comment)}</div>` : ""}<hr>
  <div class="r big"><span>Amount due</span><span>$${t.fee}.00</span></div><div class="r"><span>Pay $${t.early}.00 by</span><span>day 7</span></div><div class="r"><span>After 30 days</span><span>$175.00</span></div><hr>
  <div>Pay online, by phone, email or mail. QR code and payment details print here.</div></div>`; };
SCR.review = () => {
  const f = S.form, m = missing(f), typedOK = true, busy = S.issuing;
  return { hdr: stepHdr("Review", { back: "backticket", help: "review" }), foot: `<div class="col"><button class="btn gr${typedOK && !busy ? "" : " dis"}" ${typedOK && !busy ? "" : "disabled"} data-act="submit">${busy ? "Checking payment…" : `${ic("printer", 20)} Issue and print`}</button></div>`, body: `<div class="pad">
    ${S.net === "offline" ? `<div class="note n-warn">${ic("wifiOff")}<span>Offline. The ticket is saved on this phone and sent later. The last payment check cannot run, so the office will review it.</span></div>` : ""}
    ${f.dntNeed && f.dnt ? `<div class="note n-${(f.dntKind || "VIP").toLowerCase()}">${ic("star")}<span><b>${f.dntKind || "VIP"} plate</b>. Reason: ${esc(f.dnt)}.<br><small>When you issue, collections and your supervisor are alerted at once.</small></span></div>` : ""}
    ${ticketPaper(f)}
    <div class="chips" style="margin:12px 0"><button class="chip sm" data-act="backticket">${ic("edit", 14)} Edit ticket</button></div>
    <p class="small muted">After you issue, the patroller cannot edit the ticket. Use 'Report an error' in Today.</p></div>` };
};
/* ----- issued (print, windshield photo, next) ----- */
SCR.issued = () => {
  const t = S.last, is = S.issue, off = t.sync.startsWith("Queued"), ps = S.printer.state, bad = ["Out of paper", "Cover open", "Not connected"].includes(ps) || S.perms.bt === "deny";
  const stage = is.stage;
  const btn = stage === "print" ? `<button class="btn" data-act="print">${ic("printer", 20)} Print ticket</button>` : stage === "printing" ? `<button class="btn busy" disabled aria-busy="true"><span class="spin" aria-hidden="true"></span> Printing ticket…</button>`
    : stage === "photo" ? `<button class="btn" data-act="windshield">${ic("camera", 20)} Take windshield photo</button>` : `<button class="btn" data-act="nextveh">Next vehicle</button>`;
  return { noBack: 1, hdr: hd("Ticket issued", { back: false }), foot: `<div class="col">${btn}${stage === "photo" ? `<button class="btn sec" data-act="skipwind">Skip, with a reason</button>` : stage === "done" || stage === "later" ? `<div class="row2"><button class="btn sec" data-act="second">Second ticket</button>${stage === "later" ? `<button class="btn sec" data-act="print">Print now</button>` : `<button class="btn sec" data-act="print">Reprint</button>`}</div>` : stage === "print" ? `<button class="btn sec" data-act="printlater">Print later</button>` : ""}</div>`,
    body: `<div class="pad center"><div class="okc">${ic("check")}</div><div class="muted small">Violation number</div><div class="bignum">${t.id}</div>
    <div style="margin:8px 0 14px">${t.tag ? pill(t.tag === "Staff" ? "staff" : "vip", t.tag + " plate", "star") + " " : ""}${off ? pill("info", "Queued: saved on this phone", "sync") : pill("ok", "Submitted", "check")} ${t.unverified ? pill("warn", "Payment not verified") : ""} ${stage === "later" ? pill("warn", "Not printed") : ""}</div>
    ${t.tag ? `<div class="note n-${t.tag.toLowerCase()} left">${ic("bell")}<span><b>${off ? "Collections will be alerted when this sends" : "Collections and your supervisor were alerted"}</b><br><small>${t.tag} plate ticketed. Reason: ${esc(t.dntReason || "")}</small></span></div>` : ""}
    ${off ? `<div class="note n-info left">${ic("wifiOff")}<span>Saved on this phone. It sends by itself when you are back online.${t.unverified ? " The office checks for a payment before any fees apply." : ""}</span></div>` : ""}
    ${stage === "later" ? `<div class="note n-warn left">${ic("clock")}<span>Not printed yet. Print within 30 minutes; after that your supervisor is told.</span></div>` : ""}
    ${(() => { const printed = ["photo", "done"].includes(stage), photoDone = stage === "done" && !is.skipped, photoSkip = stage === "done" && is.skipped;
      const step = (st, icn, title, sub, extra = "") => `<div class="istep ${st}"><div class="isi">${st === "run" ? `<span class="spin"></span>` : ic(st === "ok" ? "check" : icn, 20)}</div><div class="gr"><b>${title}</b><span>${sub}</span></div>${extra}</div>`;
      const chg = `<button class="btn sm sec" data-act="goto" data-v="printer">Change</button>`;
      const pSub = `${esc(S.printer.name)} · ${esc(ps)}${S.perms.bt === "deny" ? " · Bluetooth is off" : ""}`;
      return `<div class="card left isteps">${step("ok", "check", off ? "Saved on this phone" : "Saved", off ? "Sends by itself when you are back online" : "Sent to the office " + fmt(t.at))}${printed ? step("ok", "printer", "Printed", pSub) : stage === "printing" ? step("run", "printer", "Printing", pSub, chg) : stage === "later" ? step("warn", "clock", "Not printed yet", "Print within 30 minutes", chg) : step("todo", "printer", "Print the ticket", pSub, chg)}${photoDone ? step("ok", "camera", "Windshield photo", "Taken") : photoSkip ? step("warn", "camera", "Windshield photo skipped", "Reason logged") : step(stage === "photo" ? "now" : "todo", "camera", "Windshield photo", "After the slip is on the car")}
      ${bad && stage === "print" ? `<div class="note n-warn" style="margin:10px 0 0">${ic("alert")}<span>Printer problem found. You can still save and print later.</span></div>` : ""}</div>`; })()}</div>` };
};
/* ----- today ----- */
SCR.today = () => {
  const seg = S.seg, q = S.q.trim().toUpperCase(), F = S.filter, w = qn(), open = S.chalks.filter(c => c.mine && chalkOpen(c));
  let inner = "";
  if (seg === "Tickets") {
    const rec = S.records.map(r => ({ kind: "record", id: r.id, plate: r.plate, prov: r.prov, veh: r.veh, site: r.site, at: r.at, day: "Today", status: r.status, r }));
    let list = [...S.tickets, ...rec].filter(t => (F === "Checked" ? t.kind === "check" : t.kind !== "check") && (F === "All" || F === "Checked" || (F === "In review" ? t.status === "In review" || t.status === "Needs attention" : F === "Tow / lock" ? t.kind === "record" || (t.alerts || []).includes("tow") : t.status === F)) && (q.length < 2 || t.plate.includes(q) || t.id.toUpperCase().includes(q))).sort((a, b) => (a.day === b.day ? b.at - a.at : a.day === "Today" ? -1 : 1));
    const f = S.form;
    inner = `${f ? `<div class="strip amber" style="margin-bottom:10px"><span class="gr"><b>Unfinished ticket</b><small>${esc(f.noPlate ? "No plate" : f.plate)}</small></span><button class="chip sm on" data-act="resume">Resume</button><button class="chip sm" data-act="discard">Discard</button></div>` : ""}
    <div class="search">${ic("search")}<input data-bind="q" value="${esc(S.q)}" placeholder="LPR number" aria-label="Search by LPR or ticket number"></div>
    <div class="chips scrollx">${["All", "In review", "Checked"].map(c => `<button class="chip sm${F === c ? " on" : ""}" data-set="filter" data-v="${c}">${c}</button>`).join("")}</div>
    ${list.length ? `<div class="vlist">${list.map(t => `<button class="pcard${S.hl === t.id ? " hlrow" : ""}" data-act="${t.kind === "record" ? "openrec" : "open"}" data-v="${t.id}"><div class="top2">${plateChip(t.plate, t.prov, 1)}${listTag(t.tag)}${t.kind === "record" ? pill("stop", t.status, t.r.kind === "lock" ? "lock" : "tow") : statusPill(t)}</div>
      <div class="sub">${t.kind === "ticket" ? `${t.type} · $${t.amt}` : t.kind === "record" ? `${t.r.kind === "lock" ? "Wheel-lock" : "Tow"} record · ${t.id}` : "Checked, not ticketed"} · ${t.day === "Today" ? fmt(t.at) : t.day}</div></button>`).join("")}</div>` : `${emptyHTML(F === "All" && !q ? "list" : "search", F === "All" && !q ? "No tickets yet" : "Nothing here", F === "All" && !q ? "Tickets you issue show up here." : "Try another filter.")}`}`;
  } else if (seg === "Chalks") {
    const mine = S.chalks.filter(c => c.mine).sort((a, b) => chalkLeft(a) - chalkLeft(b)), others = S.chalks.filter(c => !c.mine);
    const pc = st => ({ Active: "ok", "Due soon": "warn", Expired: "stop", Ticketed: "neu", Closed: "neu" }[st]);
    const row = (c, mineRow) => { const st = chalkState(c), L = chalkLeft(c); return `<div class="card"><div class="row2">${plateChip(c.plate, c.prov, 1)}<span class="gr"></span>${pill(pc(st), st)}</div><div class="small muted" style="margin-top:6px">${c.veh} · ${c.zone}${c.by ? " · by " + c.by : ""}${c.session ? " · session present" : ""}</div><div class="small muted">Started ${fmt(c.start)} · ${L > 0 ? "expires" : "expired"} ${fmt(c.start + c.limit)}</div>
      ${st === "Closed" || st === "Ticketed" ? "" : `<div class="cnt ${L <= 0 ? "bad" : L < 10 ? "warn" : "good"}">${L > 0 ? L + " min left" : -L + " min over the limit"}</div>`}
      ${mineRow && st !== "Closed" && st !== "Ticketed" ? `<div class="row2" style="margin-top:10px"><button class="btn sm" data-act="chalkticket" data-v="${c.id}">${ic("ticket", 18)} Issue ticket</button><button class="btn sm sec" data-act="chalkleft" data-v="${c.id}">Vehicle left</button></div>${c.fresh && nowMin() - c.start <= 5 ? `<button class="cxlink" data-act="chalkcancel" data-v="${c.id}">${ic("undo", 16)} Cancel chalk <small>· entered by mistake</small></button>` : ""}` : ""}</div>`; };
    inner = `${mine.length ? mine.map(c => row(c, true)).join("") : `${emptyHTML("clock", "No chalks yet", "Use Chalk on the Check tab.")}`}
      ${others.length ? `<div class="sec-h"><span>Others at this lot (read only)</span></div>${others.map(c => row(c, false)).join("")}` : ""}`;
  } else {
    const off = S.net === "offline", items = S.queue, pc = s => ({ Queued: "info", Sending: "info", Submitted: "ok", "Failed (will retry)": "warn", "Needs attention": "stop", "Held for review": "info" }[s]);
    inner = `<div class="tiles"><div class="tile"><b>${w}</b><span>Waiting</span></div><div class="tile"><b>${items.filter(i => i.state === "Needs attention").length}</b><span>Need attention</span></div><div class="tile"><b>${items.filter(i => i.state === "Submitted").length}</b><span>Sent</span></div></div>
    ${items.length ? `<div class="card list tight">${items.map(i => `<div class="qi"><div class="gr"><b>${i.what} · ${i.id}</b><div class="small muted">${i.note}</div></div>${pill(pc(i.state), i.state)}</div>`).join("")}</div>` : `${emptyHTML("check", "Nothing waiting", "Everything has been sent.")}`}
    <button class="btn block${off || !w ? " dis" : ""}" ${off || !w ? "disabled" : ""} data-act="syncnow">${ic("sync", 20)} Sync now</button>${off ? `<div class="small muted center" style="margin-top:6px">You are offline. Items send by themselves when you are back online.</div>` : `<div class="small muted center" style="margin-top:6px">Sends by itself every 10 minutes.</div>`}`;
  }
  return { tabs: 1, hdr: `<div class="hd tabhd"><h2 class="lg">Today</h2></div>`, body: `<div class="pad"><div class="seg three">${[["Tickets", ""], ["Chalks", open.length || ""], ["Waiting", w || ""]].map(([n, c]) => `<button class="${seg === n ? "on" : ""}" data-set="seg" data-v="${n}">${n}${c ? ` <i>${c}</i>` : ""}</button>`).join("")}</div>${inner}</div>` };
};
SCR.detail = () => {
  const t = S.tickets.find(x => x.id === S.detail) || S.tickets[0], tk = t.kind === "ticket";
  return { hdr: hd(tk ? "Ticket" : "Plate checked", { right: statusPill(t) }), body: `<div class="pad">
    <div class="cardtop tight">${plateChip(t.plate, t.prov)}${listTag(t.tag)}${(t.alerts || []).map(a => a === "tow" ? pill("stop", "Ready to tow", "tow") : t.tag ? "" : pill("dark", "Do not ticket", "ban")).join("")}${t.paid ? pill("ok", "Paid since issue", "check") : ""}</div>
    ${t.held ? `<div class="note n-info">${ic("info")}<span><b>In review.</b> ${t.held} The parker can still pay the amount on the ticket.</span></div>` : ""}
    ${t.reported ? `<div class="note n-info">${ic("flag")}<span>Correction requested: ${esc(t.reported)}. The office will reply here.</span></div>` : ""}
    ${t.sincePaid ? `<div class="note n-warn">${ic("alert")}<span>This plate paid at ${t.sincePaid} before the ticket synced. Check it.</span></div>` : ""}
    ${tk ? `<div class="tcard"><div class="tc-top"><span class="tc-l">Ticket number</span><b class="tc-no">${t.id}</b><div class="tc-row"><span class="small muted">${esc(t.veh)}</span><span class="tc-amt">$${t.amt}</span></div></div>
      <div class="tc-grp"><h4>Parking</h4><dl class="kv"><dt>Lot</dt><dd>${t.site}</dd><dt>Time</dt><dd>${t.day === "Today" ? "Today " + fmt(t.at) : t.day + " " + fmt(t.at)}</dd><dt>Level / stall</dt><dd>${t.level || "–"} / ${t.stall || "–"}</dd></dl></div>
      <div class="tc-grp"><h4>Payment</h4><dl class="kv"><dt>Violation</dt><dd>${t.type}</dd><dt>Amount</dt><dd>$${t.amt}</dd>${t.dntReason ? `<dt>${t.tag} reason</dt><dd>${esc(t.dntReason)}</dd>` : ""}<dt>Sync</dt><dd>${t.sync}</dd></dl></div></div>`
    : `<div class="card"><dl class="kv"><dt>Vehicle</dt><dd>${t.veh}</dd><dt>Lot</dt><dd>${t.site}</dd><dt>Time</dt><dd>${t.day === "Today" ? "Today " + fmt(t.at) : t.day + " " + fmt(t.at)}</dd></dl></div>`}
    ${tk ? `<div class="card sepcard"><div class="sp"><h3>Photos <span class="small muted">${t.photos}</span></h3><div class="ph-grid">${Array.from({ length: Math.min(t.photos, 3) + (t.extra || 0) }, (_, i) => `<div class="photo p${i % 3}">${i === 0 ? "<b>Plate</b>" : ""}<span>${i < 3 ? PHOTO_LABELS[i] : "Added later"}<br>${fmt(t.at)}</span></div>`).join("")}</div></div>
    <div class="sp"><h3>Print log</h3>${(t.printed || []).length ? t.printed.map((p, i) => `<div class="small">${i ? "Reprint" : "Printed"} · ${p}</div>`).join("") : `<div class="small muted">Not printed yet.</div>`}</div>
    <div class="sp"><h3>Notes</h3>${(t.notes || []).length ? t.notes.map(n => `<div class="li"><div class="small muted">${n.by} · ${n.at}</div>${esc(n.text)}</div>`).join("") : `<div class="small muted">None yet. New notes can be added; earlier ones cannot be edited.</div>`}</div></div>
    <div class="g2"><button class="btn sec" data-act="reprint">${ic("printer", 20)} Reprint</button><button class="btn sec" data-act="addph">${ic("camera", 20)} Add photo</button><button class="btn sec" data-act="addnote">${ic("edit", 20)} Add note</button><button class="btn dng" data-act="report">${ic("flag", 20)} Report error</button></div>
    <p class="small muted" style="margin-top:8px">Photos can be added for 24 hours after issue.</p>`
      : `<div class="card"><p class="muted small">Looked up ${fmt(t.at)}. No ticket was issued.</p><button class="btn block" data-act="recheck" data-v="${t.plate}">Check again</button></div>`}</div>` };
};
SCR.record = () => {
  const r = S.records.find(x => x.id === S.rec) || S.records[0], lock = r.kind === "lock";
  const steps = lock ? ["Lock fitted", "Released"] : ["Requested", "Towed", "Released"], idx = steps.indexOf(r.status);
  return { hdr: hd(lock ? "Wheel-lock record" : "Tow record", { right: pill(r.status === "Released" ? "ok" : "stop", r.status) }), foot: (() => { const fromCard = (S.stack || []).includes("card"), tw = !lock && r.status === "Requested"; const next = fromCard ? `<button class="btn${tw ? " sec" : ""}" data-act="nextveh">Next vehicle</button>` : ""; return tw || next ? `<div class="col">${tw ? `<button class="btn" data-act="marktowed" data-v="${r.id}">Vehicle towed</button>` : ""}${next}</div>` : ""; })(), body: `<div class="pad">
    <div class="cardtop tight">${plateChip(r.plate, r.prov)}<span class="small muted gr">${esc(r.veh)}<br>${esc(r.site)} · ${r.id}</span></div>
    <div class="card"><div class="timeline">${steps.map((s, i) => `<div class="tl${i <= idx ? " d" : ""}"><i>${i <= idx ? ic("check", 12) : ""}</i><span><b>${s}</b>${(r.log.find(l => l[0] === s) || [])[1] ? `<small>${r.log.find(l => l[0] === s)[1]}</small>` : ""}</span></div>`).join("")}</div></div>
    <div class="card"><dl class="kv">${lock ? `<dt>Serial</dt><dd>${esc(r.serial || "–")}</dd>` : `<dt>Company</dt><dd>${esc(r.company || "–")}</dd><dt>Slip number</dt><dd>${esc(r.slip || "–")}</dd>`}<dt>Photos</dt><dd>${r.photos || 2}</dd></dl></div>
    <p class="small muted">${lock ? "When the office clears the lock after payment, you get a notification to remove it (to be confirmed with Precise)." : r.status === "Requested" ? "Tap Vehicle towed when the truck takes it. The office sets Released." : "The office sets Released."}</p></div>` };
};
SCR.tow = () => {
  const r = lookup(S.plate), lock = r.tow && r.tow.kind === "lock", off = S.net === "offline", t = S.tw, e = S.err, need = lock ? ["Lock position", "Notice on vehicle"] : ["Vehicle before towing", "Tow sign"];
  const ready = !off && !S.towBusy && t.photos.length >= 2 && (lock ? t.ser : t.co && t.slip);
  const photos = `<div class="fld"><label><span>Photos</span><em>${t.photos.length} of 2 needed</em></label><div class="ph-grid s4">${t.photos.map((p, i) => `<div class="photo p${i}"><button data-act="deltwph" data-v="${i}" aria-label="Remove photo">${ic("trash")}</button><span>${esc(p.label)}</span></div>`).join("")}${t.photos.length < 6 ? `<button class="photo add" data-act="addtwph">${ic("camera")}${need[t.photos.length] ? "Add" : "Add"}</button>` : ""}</div><div class="small muted" style="margin-top:6px">Next: ${need[t.photos.length] || "extra photo"}</div></div>`;
  return { hdr: hd(lock ? "Wheel-lock record" : "Tow record"), foot: `<div class="col"><button class="btn dngf${ready ? "" : " dis"}" ${ready ? "" : "disabled"} data-act="savetow">${lock ? "Record wheel-lock" : "Request tow"}</button></div>`, body: `<div class="pad">
    <div class="cardtop tight">${plateChip(r.key, S.prov)}<span class="small muted gr">${esc(S.site.name)} · ${esc(cap(ladderText(siteLadder())))}</span></div>
    ${off ? `<div class="note n-stop">${ic("wifiOff")}<span><b>Cannot confirm this vehicle's status offline.</b> Do not tow or lock until you are online.</span></div>` : S.towBusy ? `<div class="note n-info">${ic("sync")}<span>Live check in progress</span></div>` : `<div class="note n-ok">${ic("check")}<span><b>Live check ${NOW()}:</b> still eligible (${r.tow.count} of ${r.tow.need}) and no payment received.</span></div>`}
    ${grp("Required", lock ? fld("Lock serial number", inp("tw.ser", t.ser || "", { ph: "On the lock", max: 20, cap: 1 })) + photos : `<div class="g2">${fld("Tow company", sel("tw.co", t.co, COMPANIES, "Select"))}${fld("Tow slip number", inp("tw.slip", t.slip || "", { ph: "From the slip", max: 12 }), { err: e.slip })}</div>` + photos, { req: 1, right: ready ? "All done" : "" })}
    ${grp("Details", `${lock ? "" : fld("Driver or truck number", inp("tw.drv", t.drv || "", { ph: "Optional", max: 12 }))}${lockInfo("Time " + (lock ? "fitted " : "called ") + NOW(), "Set by the server, cannot be edited")}`)}</div>` };
};
/* ----- profile, printer, permissions ----- */
const row = (icn, t, sub, right, act, v) => `<${act ? "button" : "div"} class="lrow" ${act ? `data-act="${act}" data-v="${v || ""}"` : ""}><span class="ico">${ic(icn, 20)}</span><span class="gr"><b>${t}</b>${sub ? `<small class="muted">${sub}</small>` : ""}</span>${right || ""}${act ? ic("chevR", 18) : ""}</${act ? "button" : "div"}>`;
SCR.profile = () => ({ tabs: 1, hdr: `<div class="hd tabhd"><h2 class="lg">Profile</h2></div>`, body: `<div class="pad">
  <div class="card" style="display:flex;gap:12px;align-items:center"><div class="avatar">AM</div><div><b style="font-size:16px">Alex Morgan</b><div class="small muted">Patroller · a.morgan · Vancouver downtown</div></div></div>
  <div class="group">${row("printer", "Printer", `${S.printer.name} · ${S.printer.state}`, "", "goto", "printer")}${row("shield", "Permissions", "", "", "goto", "permissions")}${row("bell", "Notifications", "", "", "goto", "notifsettings")}${row("globe", "Language", S.lang || "English", "", "xlang")}</div>
  <div class="card"><div class="small muted" style="margin-bottom:6px">Appearance</div><div class="seg">${[["Light", "light"], ["Dark", "dark"], ["System", "system"]].map(([n, v]) => `<button class="${S.theme === v ? "on" : ""}" data-act="theme" data-v="${v}">${n}</button>`).join("")}</div>
  <div class="small muted" style="margin-bottom:6px">Text size</div><div class="seg">${[["Small", .9], ["Normal", 1], ["Large", 1.15]].map(([n, v]) => `<button class="${S.fs === v ? "on" : ""}" data-act="fs" data-v="${v}">${n}</button>`).join("")}</div>${tgl("hc", S.hc, "High contrast", "For direct sunlight")}${tgl("bio", S.bio, "Fingerprint or face unlock", "")}</div>
  <button class="btn dng block" data-act="signout">Sign out</button>
  <p class="small muted center" style="margin:6px 0 0">Version 0.2 · synced ${NOW()}</p></div>` });
SCR.printer = () => {
  const bad = ["Out of paper", "Cover open", "Not connected"].includes(S.printer.state), P = S.printer;
  return { hdr: hd("Printer"), body: `<div class="pad"><div class="card"><h3>${ic("printer")} ${esc(P.name)} ${pill(bad ? "stop" : P.state === "Low battery" ? "warn" : "ok", P.state)}</h3><div class="small muted">Battery ${P.state === "Low battery" ? "9%" : P.batt + "%"} · ${P.state === "Out of paper" ? "no paper" : "paper OK"} · remembered by this phone. Printer problems never block a ticket.</div>
    <div class="row2" style="margin-top:10px"><button class="btn sec sm" data-act="testprint">Test print</button><button class="btn sec sm" data-act="reconnect">Reconnect</button></div></div>
    ${S.perms.bt === "deny" ? `<div class="note n-warn">${ic("bluetooth")}<span>Bluetooth is off for this app. Tickets are saved and can be printed later.</span><button class="link" data-act="opensettings" data-v="bt">Open Settings</button></div>` : ""}
    <div class="sec-h"><span>Nearby printers</span></div><div class="card list tight">${PRINTERS.map(p => `<div class="it"><div class="gr"><b>${p}</b><span class="small muted">${p === P.name ? "In use" : "Tap Pair to use this one"}</span></div>${p === P.name ? pill("ok", "In use") : `<button class="chip sm" data-act="pairp" data-v="${p}">Pair</button>`}</div>`).join("")}</div>
    <div class="sec-h"><span>Print quality</span></div><div class="card"><div class="small muted" style="margin-bottom:6px">Darkness</div><div class="seg">${["Light", "Normal", "Dark"].map(n => `<button class="${P.dark === n ? "on" : ""}" data-act="pq" data-k="dark" data-v="${n}">${n}</button>`).join("")}</div><div class="small muted" style="margin-bottom:6px">Paper width</div><div class="seg" style="margin:0">${["58 mm", "80 mm"].map(n => `<button class="${P.width === n ? "on" : ""}" data-act="pq" data-k="width" data-v="${n}">${n}</button>`).join("")}</div></div></div>` };
};
SCR.permissions = () => ({ hdr: hd("Permissions"), body: `<div class="pad"><p class="muted" style="margin:0 0 12px">These are your phone's own settings for this app. Tap a row to change it.</p><div class="card list tight">${Object.keys(PERM).map(k => `<button class="it" data-act="opensettings" data-v="${k}"><span class="ico">${ic(PERM[k].i, 22)}</span><div class="gr"><b>${PERM[k].t}</b><span class="small muted">${PERM[k].why}</span></div>${S.perms[k] === "allow" ? pill("ok", "Allowed") : S.perms[k] === "deny" ? pill("stop", "Not allowed") : pill("neu", "Not asked")}</button>`).join("")}</div></div>` });

/* ----- full-screen states ----- */
function stateScr(icn, title, text, btns, noBanner, tabs) { return { tabs: tabs ? 1 : 0, noBanner: noBanner ? 1 : 0, body: `<div class="full"><div class="big-ic">${ic(icn)}</div><h1>${title}</h1><p>${text}</p>${btns}</div>` }; }
SCR.nosites = () => stateScr("pin", "No sites assigned", "No sites are assigned to your account. Contact your supervisor.", `<button class="btn dng block" data-act="dosignout">Sign out</button>`, 1);
SCR.locked = () => ({ noBanner: 1, body: `<div class="full"><div class="big-ic">${ic("lock")}</div><h1>App locked</h1><p>Locked after 30 minutes without use. Your open ticket and unsent tickets are kept.</p><div style="width:100%;text-align:left">${fld("Password", `<input type="password" data-bind="lockpw" value="${esc(S.lockpw || "")}" placeholder="Password" autocomplete="off" aria-label="Password">`, { err: S.lockErr })}</div><button class="btn block" data-act="unlock">Unlock</button>${S.bio ? `<button class="link" data-act="bioUnlock">${ic("fingerprint", 18)} Use fingerprint or face</button>` : ""}<button class="link" data-act="dosignout">Not you? Sign out</button></div>` });
SCR.expired = () => stateScr("clock", "Session expired", "Your session has expired. Sign in again. Your draft and unsent tickets are kept and are there again after you sign in.", `<button class="btn block" data-act="relogin">Sign in</button>`, 1);
