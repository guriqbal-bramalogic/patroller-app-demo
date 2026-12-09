/* Extras: notifications, push banners, VIP/Staff reason flow, and the edge-case screens.
   Loaded after flows.js. Every state here is reachable from the left list under "Edge cases". */
Object.assign(IC, {
  bell: IC.bell || "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  globe: IC.globe || "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18",
  users: IC.users || "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  download: IC.download || "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
});

/* ---------------- notifications ---------------- */
const NK = { tow: ["tow", "stop"], rule: ["list", "warn"], lock: ["lock", "info"], chalk: ["clock", "warn"], reply: ["flag", "info"], clear: ["check", "ok"], note: ["info", "info"] };
function seedNotifs() {
  const n = nowMin();
  return [
    { id: "n1", k: "tow", t: "Tow flagged by the site operator", b: "OPR404 at Burrard Plaza. Left here for 5 days. The owner cannot be reached.", at: n - 6, unread: 1, plate: "OPR404", src: "From the office" },
    { id: "n2", k: "rule", t: "Site limit reached", b: "TOW555 now has 3 of 3 unpaid violations at Burrard Plaza. Tow only at this site.", at: n - 52, unread: 1, plate: "TOW555", src: "Site rule" },
    { id: "n3", k: "lock", t: "Remove the wheel-lock", b: "The office cleared LCK404 at Burrard North. Remove the lock and take a photo. (To be confirmed with Precise.)", at: n - 95, unread: 0, plate: "LCK404" },
    { id: "n4", k: "chalk", t: "Chalk expires in 10 minutes", b: "CHALK1 · General zone. Tap to open the chalk.", at: n - 130, unread: 0, plate: "CHALK1" },
    { id: "n5", k: "reply", t: "The office replied to your correction", b: "PL-100451: the plate was corrected to ABC124. No action needed.", at: n - 200, unread: 0, go: "today" },
    { id: "n6", k: "clear", t: "Plate alert cleared", b: "HOTEL9: the hotel confirmed the guest. The tow alert is gone.", at: n - 260, unread: 0, plate: "HOTEL9" },
  ];
}
const notifs = () => S.notifs || (S.notifs = seedNotifs());
const unreadN = () => (S.notifs ? S.notifs : (S.notifs = seedNotifs())).filter(x => x.unread).length;
const bellBtn = () => { const n = unreadN(); return `<button class="ib bell" data-act="gonotifs" aria-label="Notifications${n ? ", " + n + " unread" : ""}">${ic("bell", 22)}${n ? `<i class="bdg">${n}</i>` : ""}</button>`; };
const ago = m => { const d = nowMin() - m; return d < 1 ? "now" : d < 60 ? d + " min ago" : d < 1440 ? Math.floor(d / 60) + " h ago" : "Yesterday"; };
SCR.notifs = () => {
  const list = notifs(), off = S.perms.notif === "deny", f = S.nf || "All";
  const keep = x => f === "All" || (f === "Tow" ? ["tow", "rule", "lock", "clear"].includes(x.k) : ["chalk", "reply", "note"].includes(x.k));
  const shown = list.filter(keep), nw = shown.filter(x => x.unread), old = shown.filter(x => !x.unread);
  const card = x => `<button class="ncard${x.unread ? " un" : ""}" data-act="nopen" data-v="${x.id}"><span class="nic ${NK[x.k][1]}">${ic(NK[x.k][0], 20)}</span><span class="nb"><span class="nt"><b>${esc(x.t)}</b><span class="small muted">${ago(x.at)}</span></span><span class="small nd">${esc(x.b)}</span>${x.plate || x.src ? `<span class="nm">${x.plate ? plateChip(x.plate, S.prov, 1) : ""}${x.src ? `<span class="src ${x.src === "From the office" ? "off" : "rule"}">${esc(x.src)}</span>` : ""}</span>` : ""}</span></button>`;
  return { hdr: hd("Notifications", { right: list.some(x => x.unread) ? `<button class="chip sm" data-act="readall">Read all</button>` : "" }), body: `<div class="pad">
    ${off ? `<div class="note n-warn">${ic("bell")}<span><b>Push is off.</b> New alerts still appear here. Turn push on in Profile.</span></div>` : ""}
    <div class="chips" style="margin-bottom:6px">${[["All", "All"], ["Tow", "Tow and wheel-lock"], ["Other", "Chalks and office"]].map(([v, n]) => `<button class="chip sm${f === v ? " on" : ""}" data-set="nf" data-v="${v}">${n}</button>`).join("")}</div>
    ${nw.length ? `<div class="sec-h"><span>New</span><span>${nw.length}</span></div>${nw.map(card).join("")}` : ""}
    ${old.length ? `<div class="sec-h"><span>Earlier</span></div>${old.map(card).join("")}` : ""}
    ${shown.length ? "" : `<div class="card center muted" style="margin-top:12px">${ic("bell", 28)}<p style="margin:8px 0 0">Nothing here yet. Tow flags, chalk reminders and office replies show up here.</p></div>`}</div>` };
};
SCR.notifsettings = () => {
  S.np = S.np || { tow: true, rule: true, lock: true, chalk: true, reply: true };
  const off = S.perms.notif === "deny";
  return { hdr: hd("Notification settings"), body: `<div class="pad">
    <div class="card" style="display:flex;gap:12px;align-items:center"><span class="nic ${off ? "warn" : "ok"}">${ic("bell", 20)}</span><div class="gr"><b>Push notifications</b><div class="small muted">${off ? "Off for this app in the phone's settings" : "Allowed on this phone"}</div></div>${off ? `<button class="chip sm" data-act="opensettings" data-v="notif">Turn on</button>` : pill("ok", "On")}</div>
    ${grp("Tow and wheel-lock", `${tgl("np.tow", S.np.tow, "Tow flagged by the office", "A plate the site operator or office wants towed")}${tgl("np.rule", S.np.rule, "Site limit reached", "A plate reaches the unpaid limit at your lot")}${tgl("np.lock", S.np.lock, "Wheel-lock removal", "The office cleared a lock you fitted")}`)}
    ${grp("Chalks and replies", `${tgl("np.chalk", S.np.chalk, "Chalk reminders", "10 minutes before a chalk expires (proposed)")}${tgl("np.reply", S.np.reply, "Office replies", "Answers to corrections you sent")}`)}
    <p class="small muted">Only your own lots and chalks send a push. A push never shows owner details. Turning one off still lists it in Notifications. (Proposed; to be confirmed with Precise.)</p></div>` };
};
const PUSH = {
  tow: { k: "tow", t: "Tow flagged: OPR404", b: "Burrard Plaza · from the site operator. Left here for 5 days.", plate: "OPR404", np: "tow", src: "From the office" },
  rule: { k: "rule", t: "Site limit reached: TOW555", b: "3 of 3 unpaid at Burrard Plaza. Tow only at this site.", plate: "TOW555", np: "rule", src: "Site rule" },
  lock: { k: "lock", t: "Remove the wheel-lock", b: "The office cleared LCK404 at Burrard North.", plate: "LCK404", np: "lock" },
  chalk: { k: "chalk", t: "Chalk expires in 10 minutes", b: "CHALK1 · General zone", plate: "CHALK1", np: "chalk" },
};
function PUSHHTML() { return !S.push ? "" : `<button class="push" data-act="pushopen" aria-label="Notification: ${esc(S.push.t)}"><span class="nic ${NK[S.push.k][1]}">${ic(NK[S.push.k][0], 18)}</span><span class="gr"><span class="small muted">Precise Parklink · now</span><b>${esc(S.push.t)}</b><span class="small">${esc(S.push.b)}</span></span></button>`; }
function firePush(key) {
  const p = PUSH[key]; if (!p || !S.user) return;
  const n = { id: "n" + Date.now() % 1e6, k: p.k, t: p.t.replace(/: .*/, p.k === "tow" ? " by the site operator" : ""), b: p.b, at: nowMin(), unread: 1, plate: p.plate, src: p.src };
  if (p.k === "tow") n.t = "Tow flagged by the site operator"; else if (p.k === "rule") n.t = "Site limit reached"; else n.t = p.t;
  notifs().unshift(n);
  if (S.perms.notif !== "deny" && (!S.np || S.np[p.np] !== false)) { S.push = p; clearTimeout(firePush.t); firePush.t = setTimeout(() => { S.push = null; render(true); }, 7000); }
  render(true);
}

/* ---------------- VIP / Staff reason sheet ---------------- */
const vipKind = () => { const r = lookup(S.plate); return listKind(r) || "VIP"; };

/* ---------------- edge-case registry ---------------- */
const XS = {};
const XG = [];
function xadd(group, key, name, def) { let g = XG.find(x => x[0] === group); if (!g) XG.push(g = [group, []]); g[1].push(key); NAMES[key] = name; XS[key] = def; }
const xsheet = (inner) => `<div class="scrim" data-act="closeov"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${inner}</div></div>`;
const xdlg = (inner) => `<div class="scrim mid"><div class="dlg" role="alertdialog" aria-modal="true">${inner}</div></div>`;
const xopen = (k, o) => { S.sheet = Object.assign({ k: "x:" + k }, o || {}); };
const draftForm = (plate, mut) => { S.plate = plate; S.form = blankForm(plate, "BC"); S.form.photos = [shot(PHOTO_LABELS[0]), shot(PHOTO_LABELS[1])]; if (mut) mut(S.form); };

/* VIP and Staff plates */
xadd("VIP and Staff tickets", "vipcard", "Vehicle card: VIP plate", { base: "card", setup() { S.plate = "VIP777"; } });
xadd("VIP and Staff tickets", "vipask", "Ask for the reason (VIP)", { base: "card", setup() { S.plate = "VIP777"; S.vipSel = ""; S.sheet = { k: "vipask" }; } });
xadd("VIP and Staff tickets", "staffask", "Ask for the reason (Staff)", { base: "card", setup() { S.plate = "STF204"; S.vipSel = ""; S.sheet = { k: "vipask" }; } });
xadd("VIP and Staff tickets", "vipticket", "Ticket: VIP plate, reason set", { base: "ticket", setup() { draftForm("VIP777", f => { f.dnt = "Serious safety issue"; f.type = TYPES[0].code; }); S.stack = ["card"]; S.screen = "ticket"; } });
xadd("VIP and Staff tickets", "vipreview", "Review: VIP plate", { base: "review", setup() { draftForm("VIP777", f => { f.dnt = "Serious safety issue"; f.type = TYPES[0].code; }); S.stack = ["ticket"]; S.screen = "review"; S.typedPlate = ""; } });
xadd("VIP and Staff tickets", "vipissued", "Issued: collections alerted", { base: "check", setup() { draftForm("VIP777", f => { f.dnt = "Serious safety issue"; f.type = TYPES[0].code; }); finish(false); } });

/* Alerts and notifications */
xadd("Alerts and notifications", "notifs", "Notifications inbox", { base: "check", setup() { S.stack = ["check"]; S.screen = "notifs"; } });
xadd("Alerts and notifications", "notifsettings", "Notification settings (Profile)", { base: "profile", setup() { S.stack = ["profile"]; S.screen = "notifsettings"; } });
xadd("Alerts and notifications", "pushtow", "Push: office flags a plate", { base: "check", setup() { firePush("tow"); } });
xadd("Alerts and notifications", "pushrule", "Push: site limit reached", { base: "check", setup() { firePush("rule"); } });
xadd("Alerts and notifications", "pushlock", "Push: remove the wheel-lock", { base: "check", setup() { firePush("lock"); } });
xadd("Alerts and notifications", "pushchalk", "Push: chalk expires soon", { base: "check", setup() { firePush("chalk"); } });
xadd("Alerts and notifications", "notifoff", "Notifications turned off", { base: "check", setup() { S.perms.notif = "deny"; S.stack = ["check"]; S.screen = "notifs"; } });
xadd("Alerts and notifications", "flaglist", "Flagged at this lot (list)", { base: "check", setup() { xopen("towlist"); S.sheet = { k: "towlist" }; } });
xadd("Alerts and notifications", "towoffice", "Card: tow flagged by the office", { base: "card", setup() { S.plate = "OPR404"; } });
xadd("Alerts and notifications", "towboth", "Card: office flag and site rule", { base: "card", setup() { S.plate = "TOW555"; } });
xadd("Alerts and notifications", "towrule", "Card: wheel-lock, site rule", { base: "card", setup() { S.plate = "LOCK77"; } });

/* Sign in and device */
xadd("Sign in and device", "deact", "Sign in: account deactivated", { base: "signin", setup() { S.u = "a.morgan"; S.err = { top: "This account is deactivated. Contact your supervisor." }; } });
xadd("Sign in and device", "pwrules", "Sign in: password rules (proposed)", { base: "signin", setup() { xopen("pwrules"); } });
xadd("Sign in and device", "offsign", "Sign in: no signal", { base: "signin", screen: () => stateScr("wifiOff", "No signal", "This phone can sign in without a signal only if you signed in on it before. Your saved lots are used and tickets are sent later.", `<button class="btn block" data-jump="check">Sign in with saved login</button><button class="btn sec block" data-jump="signin">Try again</button>`, 1), setup() { S.screen = "x_offsign"; } });
xadd("Sign in and device", "otherdev", "Signed in on another phone", { base: "check", screen: () => stateScr("user", "Signed in on another phone", "Only one phone can be signed in at a time. You were signed out here. Unsent tickets stay on this phone and send when you sign in again (proposed).", `<button class="btn block" data-jump="signin">Sign in again</button><button class="link" data-act="xtoast" data-v="Contact your supervisor if this was not you.">This was not me</button>`, 1), setup() { S.screen = "x_otherdev"; } });
xadd("Sign in and device", "gpslow", "Location not precise enough", { base: "check", setup() { xopen("gpslow"); } });
xadd("Sign in and device", "clockbad", "Phone clock is wrong", { base: "check", screen: () => stateScr("clock", "Phone clock is wrong", "This phone's time is 14 minutes different from the server. Tickets use server time, but fix the clock so photos and chalks line up. (Limit to be confirmed.)", `<button class="btn block" data-act="opensettings" data-v="clock">Open phone settings</button><button class="btn sec block" data-jump="check">Continue for now</button>`, 1), setup() { S.screen = "x_clockbad"; } });
xadd("Sign in and device", "update", "Update the app (proposed)", { base: "check", screen: () => stateScr("download", "Update needed", "A newer version is required. Your unsent tickets and unfinished ticket are kept through the update.", `<button class="btn block" data-act="xtoast" data-v="Opens the app store.">Update now</button>`, 1), setup() { S.screen = "x_update"; } });
xadd("Sign in and device", "wiped", "Phone reset by the office", { base: "check", screen: () => stateScr("shield", "This phone was reset", "The office signed this phone out and cleared the lot data on it. Contact your supervisor to get access again.", `<button class="btn sec block" data-jump="signin">Back to sign in</button>`, 1), setup() { S.screen = "x_wiped"; } });
xadd("Sign in and device", "capture", "Screenshot blocked (proposed)", { base: "card", setup() { S.plate = "ABC123"; xopen("capture"); } });

/* Lot and visit */
/* scan results */
const scanSeed = p => { if (!S.scan.some(r => r.plate === p)) S.scan.push({ plate: p, prov: "BC", conf: 96, status: scanStatus(p) }); };
xadd("Scan results", "sr_tow", "Result: tow alert (two sources)", { base: "check", setup() { scanSeed("TOW555"); openScanRes("TOW555"); } });
xadd("Scan results", "sr_vip", "Result: VIP plate", { base: "check", setup() { scanSeed("VIP777"); openScanRes("VIP777"); } });
xadd("Scan results", "sr_paid", "Result: paid vehicle", { base: "check", setup() { scanSeed("PAID88"); openScanRes("PAID88"); } });
xadd("Scan results", "sr_chalk", "Result: already chalked", { base: "check", setup() { scanSeed("CHALK1"); openScanRes("CHALK1"); } });
xadd("Scan results", "sr_low", "Low-confidence read: confirm the plate", { base: "check", setup() { scanSeed("WM0460"); S.scan.find(r => r.plate === "WM0460").conf = 61; S.scanSel = "WM0460"; S.fixplate = "WM0460"; S.sheet = { k: "confirmplate", conf: 61, then: "scan" }; } });
xadd("Scan results", "sr_idle", "Camera closed on its own (no plate for 60 s)", { base: "check", setup() { S.toast = { msg: "Camera closed to save battery. Tap Scan to open it." }; } });
xadd("Lot and visit", "far", "You seem far from the lot", { base: "check", setup() { xopen("far"); } });
xadd("Lot and visit", "nodata", "Lot data not loaded", { base: "check", screen: () => stateScr("pin", "Lot data not available", "This lot's data has not loaded on this phone. Connect and refresh, or choose another lot.", `<button class="btn block" data-act="xtoast" data-v="Refreshing lot data…">Refresh</button><button class="btn sec block" data-act="sitesheet">Choose another lot</button>`, 1), setup() { S.screen = "x_nodata"; } });
xadd("Lot and visit", "hold", "Lot put on hold", { base: "check", setup() { xopen("hold"); } });
xadd("Lot and visit", "switchdraft", "Switch lot with an unfinished ticket", { base: "check", setup() { S.form = blankForm("ABC123", "BC"); S.dlg = { k: "x:switch" }; } });
xadd("Lot and visit", "refresh", "Lot data refreshed", { base: "check", setup() { xopen("refresh"); } });
xadd("Lot and visit", "stale", "Banner: lot data is old", { base: "check", setup() { S.xban = { c: "warn", i: "clock", t: "Lot data is 26 hours old. Connect to refresh before you ticket." }; } });

/* Lookup and ticket extras */
xadd("Lookup and ticket extras", "timeout", "Lookup took too long", { base: "check", setup() { S.plate = "ABC123"; xopen("timeout"); } });
xadd("Lookup and ticket extras", "twoprov", "Same plate in two provinces", { base: "check", setup() { S.plate = "ABC123"; xopen("twoprov"); } });
xadd("Lookup and ticket extras", "hotelcard", "Card: hotel pending, contact office", { base: "card", setup() { S.plate = "HOTEL9"; } });
xadd("Lookup and ticket extras", "contact", "Contact the office", { base: "card", setup() { S.plate = "HOTEL9"; xopen("contact"); } });
xadd("Lookup and ticket extras", "groupsess", "Card: group-wide session", { base: "card", setup() { S.plate = "GRP101"; } });
xadd("Lookup and ticket extras", "photofail", "Photo could not be saved", { base: "ticket", setup() { S.stack = ["card"]; xopen("photofail"); } });
xadd("Lookup and ticket extras", "gallery", "Add a photo: camera or gallery", { base: "ticket", setup() { S.stack = ["card"]; xopen("gallery"); } });
xadd("Lookup and ticket extras", "lastfail", "Last payment check failed", { base: "review", setup() { S.stack = ["ticket"]; S.dlg = { k: "x:lastfail" }; } });
xadd("Lookup and ticket extras", "numconflict", "Violation number already used", { base: "waiting", setup() { xopen("numconflict"); } });
xadd("Lookup and ticket extras", "qfull", "Phone queue is full", { base: "check", setup() { xopen("qfull"); } });
xadd("Lookup and ticket extras", "synced", "Sync summary", { base: "waiting", setup() { xopen("synced"); } });
xadd("Lookup and ticket extras", "servererr", "Server error", { base: "check", screen: () => stateScr("alert", "Something went wrong on our side", "The server could not answer. Nothing was lost. Your ticket is saved on this phone and sends when the server is back.", `<button class="btn block" data-jump="check">Try again</button><button class="btn sec block" data-act="xtoast" data-v="Saved. It sends by itself.">Keep working</button>`, 1), setup() { S.screen = "x_servererr"; } });

/* Chalks, Today and Profile */
xadd("Today and Profile", "shiftend", "End of shift: open chalks", { base: "chalks", setup() { xopen("shiftend"); } });
xadd("Today and Profile", "team", "Crew leader: team view (proposed)", { base: "today", setup() { S.stack = ["today"]; S.screen = "x_team"; } });
xadd("Today and Profile", "todayempty", "Today: nothing yet", { base: "today", setup() { S.xbak = S.tickets; S.tickets = []; } });
xadd("Today and Profile", "loaderr", "Today: could not load", { base: "today", screen: () => ({ tabs: 1, hdr: `<div class="hd tabhd"><h2 class="lg">Today</h2></div>`, body: `<div class="full"><div class="big-ic">${ic("wifiOff")}</div><h1>Could not load</h1><p>Tickets from before today could not be loaded. Tickets from today are on this phone.</p><button class="btn block" data-act="xtoast" data-v="Loading…">Try again</button></div>` }), setup() { S.screen = "x_loaderr"; } });
xadd("Today and Profile", "lang", "Language", { base: "profile", setup() { xopen("lang"); } });

for (const [g, ks] of XG) GROUPS.push(["Edge cases: " + g, ks]);
for (const k in XS) if (XS[k].screen) { SCR["x_" + k] = XS[k].screen; FULLSCR["x_" + k] = 1; }
SCR.x_team = () => ({ hdr: hd("My team"), body: `<div class="pad"><div class="note n-info">${ic("users")}<span>Crew leaders see their team's tickets and chalks for today. Patrollers do not see this. (Proposed; to be confirmed with Precise.)</span></div>
  <div class="tiles"><div class="tile"><b>23</b><span>Tickets today</span></div><div class="tile"><b>6</b><span>Open chalks</span></div><div class="tile"><b>1</b><span>Need attention</span></div></div>
  <div class="card list tight">${[["Alex Morgan", "9 tickets · 2 chalks", "On shift"], ["Sam Lee", "8 tickets · 3 chalks", "On shift"], ["Priya Nair", "6 tickets · 1 chalk", "Needs attention"]].map(([n, s, st]) => `<div class="it"><div class="gr"><b>${n}</b><span class="small muted">${s}</span></div>${pill(st === "On shift" ? "ok" : "warn", st)}</div>`).join("")}</div></div>` });

/* sheets and dialogs */
function EXOVER(wrapS, wrapD, optRow) {
  const sh = S.sheet, d = S.dlg; let h = "";
  const ok = (t, act = "closeov", cls = "") => `<button class="btn block ${cls}" data-act="${act}">${t}</button>`;
  if (sh && sh.k === "vipask") {
    const kind = vipKind(), r = lookup(S.plate), a = (r.alerts || []).find(x => x.t === "dnt") || {}, sel = S.vipSel || "", other = sel === "Other";
    const can = sel && (!other || (S.vipOther || "").trim().length >= 3);
    h = wrapS(`<h3>Ticket a ${kind} plate?</h3><div class="note n-${kind.toLowerCase()}">${ic("star")}<span><b>${esc(a.reason || kind + " plate")}</b><br><small>Set by ${esc(a.by || "the office")}${a.until ? ", " + esc(a.until) : ""}</small></span></div>
      <p class="muted small" style="margin:8px 0">Choose why. The reason prints nowhere, but collections and your supervisor are alerted when you issue.</p>
      ${DNT_REASONS.map(x => `<button class="opt${sel === x ? " on" : ""}" data-act="vipsel" data-v="${esc(x)}"><span class="gr"><b>${x}</b></span>${sel === x ? ic("check") : ""}</button>`).join("")}
      ${other ? fld("Say why", `<textarea data-bind="vipOther" maxlength="80" placeholder="At least 3 characters">${esc(S.vipOther || "")}</textarea>`) : ""}
      <button class="btn block${can ? "" : " dis"}" ${can ? "" : "disabled"} data-act="vipgo" style="margin-top:10px">Continue to ticket</button><button class="btn sec block" data-act="closeov" style="margin-top:8px">Cancel</button>`);
  }
  const X = {
    pwrules: () => wrapS(`<h3>Password rules (proposed)</h3><div class="card list tight">${["At least 10 characters", "A mix of letters and numbers", "Not one of your last 5 passwords", "Locks for 15 minutes after 5 wrong tries"].map(t => `<div class="it">${ic("check", 18)}<div class="gr"><b>${t}</b></div></div>`).join("")}</div><p class="small muted">Forgot it? Patrollers have no email, so your supervisor resets it for you.</p>${ok("Got it")}`),
    gpslow: () => wrapS(`<h3>Location not precise enough</h3><div class="note n-warn">${ic("pin")}<span>The phone's location is only accurate to 85 m. A ticket needs 50 m or better (proposed). Wait a few seconds or move to open sky.</span></div><div class="gps">${ic("pin", 20)}<div class="gr"><b>Accuracy 85 m</b><span class="small muted">Needs 50 m</span></div></div>${ok("Try again")}<button class="btn sec block" data-act="closeov" style="margin-top:8px">Use the lot's address</button>`),
    capture: () => wrapS(`<h3>Screenshots are blocked here</h3><p class="muted">Vehicle and ticket screens cannot be captured, so plates and owner data do not leave the app. (Proposed. Android blocks it fully. On iPhone the app can only blur it when the screen is recorded.)</p>${ok("OK")}`),
    far: () => wrapS(`<h3>You seem far from ${esc(S.site.name)}</h3><div class="note n-warn">${ic("pin")}<span>The phone is about 240 m from the lot you chose. Tickets are stamped with where you are.</span></div><button class="btn block" data-act="closeov">I am at ${esc(S.site.name)}</button><button class="btn sec block" data-act="sitesheet" style="margin-top:8px">Choose another lot</button>`),
    hold: () => wrapS(`<h3>${esc(S.site.name)} is on hold</h3><div class="note n-stop">${ic("ban")}<span>The office put this lot on hold at ${NOW()}. New tickets here are held for the office to decide. Your unfinished ticket is kept.</span></div><p class="small muted">You do not need to do anything for tickets already sent.</p>${ok("Got it")}`),
    refresh: () => wrapS(`<h3>Lot data refreshed</h3><div class="card"><dl class="kv"><dt>Lot</dt><dd>${esc(S.site.name)}</dd><dt>Updated</dt><dd>${NOW()}</dd><dt>Sessions</dt><dd>Up to date</dd><dt>Plate rules</dt><dd>2 changed</dd></dl></div>${ok("Done")}`),
    timeout: () => wrapS(`<h3>The check took too long</h3><div class="note n-warn">${ic("clock")}<span>No answer in 10 seconds (to be confirmed with Precise IT). The plate has not been checked.</span></div><button class="btn block" data-act="closeov">Try again</button><button class="btn sec block" data-act="closeov" style="margin-top:8px">Continue without a check</button><p class="small muted">A ticket made without a check is held for the office to review.</p>`),
    twoprov: () => wrapS(`<h3>This plate is in two provinces</h3><p class="muted small">ABC123 is on record in both. Choose the one on the vehicle.</p>${["BC", "AB"].map(p => `<button class="opt" data-act="closeov"><span class="gr"><b>ABC123 · ${p}</b><span class="small muted">${p === "BC" ? "Toyota Corolla, dark blue" : "Ford Focus, grey"}</span></span></button>`).join("")}`),
    contact: () => wrapS(`<h3>Contact the office</h3><div class="note n-info">${ic("info")}<span>HOTEL9 is waiting on the hotel. The office decides before any tow.</span></div><button class="opt" data-act="xtoast" data-v="Calling the dispatch line…"><span class="gr"><b>Call dispatch</b><span class="small muted">Fastest</span></span>${ic("chevR")}</button><button class="opt" data-act="xtoast" data-v="Message sent to the office."><span class="gr"><b>Send a message</b><span class="small muted">The office replies in Notifications</span></span>${ic("chevR")}</button>`),
    photofail: () => wrapS(`<h3>Photo could not be saved</h3><div class="note n-stop">${ic("camera")}<span>The phone is out of space. The photo was not added to the ticket.</span></div><button class="btn block" data-act="closeov">Take it again</button><p class="small muted">Free some space in the phone's settings. Your ticket is not lost.</p>`),
    gallery: () => wrapS(`<h3>Add a photo</h3><button class="opt" data-act="closeov"><span class="gr"><b>Take a photo</b><span class="small muted">Stamped with time and place</span></span>${ic("camera")}</button><button class="opt" data-act="closeov"><span class="gr"><b>Choose from the gallery</b><span class="small muted">To be confirmed with Precise. Time and place come from the photo, not this phone.</span></span>${ic("download")}</button>`),
    numconflict: () => wrapS(`<h3>Violation number already used</h3><div class="note n-info">${ic("info")}<span>PL-100451 was used on another phone while this one was offline. The ticket was given a new number: <b>PL-100463</b>. The printed copy, if any, shows the old number, so the office will match it by plate and time.</span></div>${ok("Got it")}`),
    qfull: () => wrapS(`<h3>The phone is holding 50 tickets</h3><div class="note n-warn">${ic("sync")}<span>New tickets cannot be saved until some are sent (limit is proposed). Get a signal, or hand the shift over.</span></div>${ok("OK")}`),
    synced: () => wrapS(`<h3>Everything that could send, sent</h3><div class="card"><dl class="kv"><dt>Sent</dt><dd>4 tickets, 6 photos</dd><dt>Held for review</dt><dd>1</dd><dt>Need attention</dt><dd>0</dd></dl></div><p class="small muted">Held tickets stay payable while the office decides.</p>${ok("Done")}`),
    shiftend: () => wrapS(`<h3>You have 3 open chalks</h3><p class="muted small">Before you finish your shift, decide what happens to each.</p>${["Keep them open: the next patroller can ticket them", "Close them: vehicles were checked", "Hand them to a crew leader"].map(t => `<button class="opt" data-act="closeov"><span class="gr"><b>${t.split(":")[0]}</b>${t.includes(":") ? `<span class="small muted">${t.split(": ")[1]}</span>` : ""}</span></button>`).join("")}<p class="small muted">Open chalks are shown to your supervisor at the end of the shift.</p>`),
    lang: () => wrapS(`<h3>Language</h3>${["English", "Français"].map(l => `<button class="opt${(S.lang || "English") === l ? " on" : ""}" data-act="setlang" data-v="${l}"><span class="gr"><b>${l}</b>${l === "Français" ? `<span class="small muted">Screens only. Printed tickets stay in English. (To be confirmed)</span>` : ""}</span>${(S.lang || "English") === l ? ic("check") : ""}</button>`).join("")}`),
  };
  if (sh && sh.k && sh.k.startsWith("x:") && X[sh.k.slice(2)]) h = X[sh.k.slice(2)]();
  const DX = {
    switch: () => xdlg(`<h3>Switch lot?</h3><div class="note n-warn">${ic("alert")}<span>You have an unfinished ticket for ABC123 at ${esc(S.site.name)}.</span></div><div class="acts"><button class="btn sec" data-act="closeov">Keep ticket</button><button class="btn" data-act="closeov">Discard and switch</button></div>`),
    lastfail: () => xdlg(`<h3>Could not check payment</h3><div class="muted small">The last check before issuing did not run. You can issue anyway. The ticket is held for the office to review, and the parker can still pay.</div><div class="acts"><button class="btn sec" data-act="closeov">Try again</button><button class="btn" data-act="closeov">Issue anyway</button></div>`),
  };
  if (d && d.k && d.k.startsWith("x:") && DX[d.k.slice(2)]) h += DX[d.k.slice(2)]();
  return h;
}
function EXBANNER() { return S.xban ? `<div class="banner ${S.xban.c}" role="status">${ic(S.xban.i)}${esc(S.xban.t)}</div>` : ""; }

/* actions */
Object.assign(A, {
  gonotifs() { go("notifs"); },
  readall() { notifs().forEach(x => x.unread = 0); render(true); },
  nopen(el) { const x = notifs().find(n => n.id === el.dataset.v); if (!x) return; x.unread = 0; if (x.plate) lookupPlate(x.plate); else if (x.go) A.goto({ dataset: { v: x.go } }); else render(true); },
  pushopen() { const p = S.push; S.push = null; const x = notifs().find(n => n.plate === p.plate); if (x) x.unread = 0; lookupPlate(p.plate); },
  xpush(el) { firePush(el.dataset.v === "rule" ? "rule" : "tow"); },
  vipask() { S.vipSel = S.form && S.form.dnt && DNT_REASONS.includes(S.form.dnt) ? S.form.dnt : ""; S.sheet = { k: "vipask" }; render(true); },
  vipsel(el) { S.vipSel = el.dataset.v; render(true); },
  vipgo() { const other = S.vipSel === "Other", reason = other ? "Other: " + (S.vipOther || "").trim() : S.vipSel; S.sheet = null; if (S.screen === "ticket" && S.form) { S.form.dnt = reason; S.err.dnt = ""; return render(true); } startTicket(); if (S.form) S.form.dnt = reason; render(true); },
  xtoast(el) { toast(el.dataset.v); },
  xlang() { S.sheet = { k: "x:lang" }; render(true); },
  setlang(el) { S.lang = el.dataset.v; S.sheet = null; render(true); toast("Language: " + el.dataset.v + (el.dataset.v === "English" ? "" : " (preview only)")); },
  contactoffice() { S.sheet = { k: "x:contact" }; render(true); },
});

/* group-wide session sample plate and hotel contact */
DB.GRP101 = { veh: ["Subaru", "Outback", "Grey"], sess: [{ src: "Group session: Event parking", start: "08:00", end: "18:00", recv: "07:58", stall: "", st: "valid", group: "Kamloops event parking" }] };
DB.OPR404 = DB.OPR404;

/* jump wrapper so every edge case is reachable and highlights in the list */
const _jump = jump, _specKey = specKey;
const exSig = () => [S.screen, S.sheet && S.sheet.k, S.dlg && S.dlg.k, S.locked, S.expired, S.plate, !!S.push, !!S.xban].join("|");
jump = function (k) {
  if (S.xbak) { S.tickets = S.xbak; S.xbak = null; }
  S.xban = null; S.push = null;
  if (!XS[k]) { S.ex = null; return _jump(k); }
  S.form = null; _jump(XS[k].base || "check");
  if (XS[k].base === "card") S.stack = ["check"];
  XS[k].setup(); S.ex = k; S.exSig = null; render(); S.exSig = exSig(); renderNav();
};
specKey = function () { if (S.ex && XS[S.ex] && S.exSig === exSig()) return S.ex; return _specKey(); };
