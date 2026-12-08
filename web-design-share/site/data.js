/* Precise ParkLink enforcement console: dummy data and state. All values are samples for the design. */
"use strict";
const DAY = 864e5, NOW0 = new Date(2026, 11, 8, 10, 42).getTime();
let _seed = 7; const rnd = () => (_seed = (_seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];

const SITES = [
  { id: "1042", name: "Burrard Plaza", addr: "800 Burrard St, Vancouver, BC", group: "Vancouver", region: "British Columbia", client: "Burrard Holdings", status: "Active", rule: "Tow only", need: 3, tz: "America/Vancouver", chalk: "General 2 h" },
  { id: "1051", name: "Burrard North", addr: "777 Burrard St, Vancouver, BC", group: "Vancouver", region: "British Columbia", client: "Burrard Holdings", status: "Active", rule: "Tow only", need: 3, tz: "America/Vancouver", chalk: "General 2 h" },
  { id: "2208", name: "Grimmer Street Lot", addr: "5390 Grimmer St, Burnaby, BC", group: "Vancouver", region: "British Columbia", client: "Grimmer Properties", status: "Active", rule: "Wheel-lock first", need: 3, tz: "America/Vancouver", chalk: "Short stay 20 min" },
  { id: "3011", name: "Old Admiral Pub", addr: "4000 Hastings St, Burnaby, BC", group: "Vancouver", region: "British Columbia", client: "Old Admiral", status: "Active", rule: "Wheel-lock first", need: 4, tz: "America/Vancouver", chalk: "General 2 h" },
  { id: "4120", name: "Sandman Hotel Downtown", addr: "180 W Georgia St, Vancouver, BC", group: "Sandman Hotel Downtown Vancouver", region: "British Columbia", client: "Sandman Hotels", status: "Active", rule: "Hotel: ask the office first", need: 3, tz: "America/Vancouver", chalk: "None" },
  { id: "5207", name: "City Hall Lot", addr: "7 Victoria St, Kamloops, BC", group: "Kamloops", region: "British Columbia", client: "City of Kamloops", status: "Active", rule: "Tow only", need: 3, tz: "America/Vancouver", chalk: "General 2 h" },
  { id: "6330", name: "Pearson Terminal Lot", addr: "6301 Silver Dart Dr, Mississauga, ON", group: "Toronto Pearson International Airport", region: "Ontario", client: "GTAA", status: "Active", rule: "No tow (Ontario)", need: 0, tz: "America/Toronto", chalk: "General 3 h" },
  { id: "6412", name: "Trillium Health Visitors", addr: "100 Queensway W, Mississauga, ON", group: "Trillium Health Partners", region: "Ontario", client: "Trillium Health", status: "On hold", rule: "No tow (Ontario)", need: 0, tz: "America/Toronto", chalk: "General 3 h" },
  { id: "9001", name: "Harrison Waterfront", addr: "100 Esplanade Ave, Harrison Hot Springs, BC", group: "ON HOLD_CANCELLED", region: "British Columbia", client: "Harrison Resort", status: "Cancelled", rule: "None", need: 0, tz: "America/Vancouver", chalk: "None" },
];
const GROUPS = [...new Set(SITES.map(s => s.group))];
const siteOf = n => SITES.find(s => s.name === n) || SITES[0];
const TYPES = [
  { code: "NP", name: "No valid payment", fee: 100, early: 75, pay: true }, { code: "EXP", name: "Expired payment", fee: 100, early: 75, pay: true },
  { code: "OT", name: "Over the time limit", fee: 100, early: 75 }, { code: "ACC", name: "Accessible stall, no permit", fee: 250, early: 175 },
  { code: "RSV", name: "Reserved stall", fee: 100, early: 75 }, { code: "EV", name: "EV stall, not charging", fee: 100, early: 75 },
  { code: "BLK", name: "Blocking or improperly parked", fee: 100, early: 75 },
];
const typeByName = n => TYPES.find(t => t.name === n) || TYPES[0];
const STATUS = {
  IS: ["Issued", "Under 8 days old: the early rate applies.", "caution"], OD: ["Overdue", "8 days or older: the full amount applies.", "caution"],
  L1: ["Letter 1 sent", "First letter sent to the registered owner.", "caution"], L2: ["Letter 2 sent", "Second letter sent.", "caution"],
  WO: ["Waiting owner data", "Owner lookup in progress.", "caution"], RO: ["Returned", "Letter returned undeliverable.", "caution"], MO: ["No owner found", "No owner record, so letters cannot be sent.", "caution"],
  C1: ["With agency", "With the regional agency: Wiggins in B.C., CBCC in Ontario.", "stop"], C2: ["Second agency", "With the second agency (to confirm).", "stop"], EX: ["Withdrawn", "Pulled back from the agency.", "stop"],
  CT: ["Court", "Escalated to small claims court.", "stop"], AP: ["Appeal or dispute", "Under review. Leaving this status restores the previous one.", "info"],
  SS: ["Structured settlement", "Amount changed for a set period.", "brand"], PD: ["Paid", "The violation is paid.", "ok"], Void: ["Void", "Voided with a note.", "neutral"],
};
const USERS = [
  { u: "aadmin", name: "Ashley Admin", type: "Primary Admin", email: "ashley@preciseparklink.example", status: "Active", groups: "All groups", last: NOW0 - 0.02 * DAY, tpl: "Full access" },
  { u: "collections1", name: "Zoe Collins", type: "Admin", email: "zoe@preciseparklink.example", status: "Active", groups: "All groups", last: NOW0 - 0.4 * DAY, tpl: "Collections agent" },
  { u: "collections2", name: "Thu Tran", type: "Admin", email: "thu@preciseparklink.example", status: "Active", groups: "All groups", last: NOW0 - 1.2 * DAY, tpl: "Collections agent" },
  { u: "supervisor1", name: "Sam Singh", type: "Supervisor", email: "sam@preciseparklink.example", status: "Active", groups: "Vancouver", last: NOW0 - 0.1 * DAY, tpl: "Supervisor" },
  { u: "a.morgan", name: "Alex Morgan", type: "Patroller", email: "", status: "Active", groups: "Vancouver", last: NOW0 - 0.01 * DAY, tpl: "Patroller (app only)" },
  { u: "jpatrol", name: "Jason Patrol", type: "Patroller", email: "", status: "Active", groups: "Vancouver", last: NOW0 - 0.3 * DAY, tpl: "Patroller (app only)" },
  { u: "kam-bylaw", name: "Kamloops Bylaw", type: "Patroller", email: "", status: "Active", groups: "Kamloops", last: NOW0 - 2 * DAY, tpl: "Patroller (app only)" },
  { u: "client1", name: "Burrard Holdings", type: "Client", email: "pm@burrard.example", status: "Active", groups: "Burrard Plaza, Burrard North", last: NOW0 - 3 * DAY, tpl: "Client viewer" },
  { u: "temp.crew", name: "Temp Crew", type: "Patroller", email: "", status: "Inactive", groups: "Vancouver", last: NOW0 - 40 * DAY, tpl: "Patroller (app only)" },
];
const ROLES = {
  admin: { name: "Primary Admin", pages: ["dashboard", "plate", "violations", "disputes", "tow", "payments", "sessions", "reports", "settings"], acts: "all" },
  collections: { name: "Collections agent", pages: ["dashboard", "plate", "violations", "disputes", "payments", "reports"], acts: ["pay", "note", "settle", "collect", "dispute", "edit"] },
  supervisor: { name: "Supervisor", pages: ["dashboard", "plate", "violations", "tow", "sessions", "reports"], acts: ["note", "tow", "validate"] },
  client: { name: "Client viewer", pages: ["violations", "sessions"], acts: ["validate"] },
};
const LOGINS = { aadmin: "admin", collections1: "collections", supervisor1: "supervisor", client1: "client" };

/* ---- violations ---- */
let vseq = 100500;
const V = [];
const mkV = (o) => { const t = typeByName(o.type), site = siteOf(o.site); const age = o.age;
  const v = Object.assign({ id: o.id || ("PL-" + String(vseq--)), plate: "", prov: "BC", type: t.name, site: site.name, issued: NOW0 - age * DAY - Math.floor(rnd() * 8) * 36e5, amt: age >= 8 ? t.fee : t.early, status: age >= 8 ? "OD" : "IS", user: pick(["a.morgan", "jpatrol"]), photos: 3, level: "", stall: "", notes: [], audit: [], archived: false, towed: false, ss: null, veh: "" }, o);
  v.audit.unshift([v.issued, v.user, "Issued", "Ticket issued in the app"]);
  if (v.status === "OD") v.audit.unshift([v.issued + 8 * DAY, "System", "Overdue", "Moved to overdue. Cost raised to $" + v.amt + ".00"]);
  V.push(v); return v; };
const KEY = [
  ["ABC123", "Dark blue Toyota Corolla", [["Expired payment", "Burrard Plaza", 1]]],
  ["TOW555", "Black Chevrolet Malibu", [["No valid payment", "Burrard Plaza", 12], ["Expired payment", "Burrard North", 8], ["No valid payment", "Burrard Plaza", 3]]],
  ["LOCK77", "Green Subaru Impreza", [["No valid payment", "Burrard North", 14], ["No valid payment", "Burrard Plaza", 9], ["Expired payment", "Burrard Plaza", 4]]],
  ["KLM482", "Grey Mazda 3", [["Over the time limit", "Burrard Plaza", 0]]],
  ["WXY210", "Silver Honda Civic", [["Reserved stall", "Burrard Plaza", 0]]],
  ["HJR901", "White Ford Escape", [["Blocking or improperly parked", "Burrard North", 0]]],
  ["A720WP", "Black BMW X3", [["Over the time limit", "Burrard Plaza", 55], ["No valid payment", "Burrard North", 40], ["Expired payment", "Burrard North", 21], ["Accessible stall, no permit", "Burrard Plaza", 18], ["No valid payment", "Grimmer Street Lot", 2]]],
  ["VIP777", "White Mercedes Sprinter", [["No valid payment", "Burrard Plaza", 30]]],
];
KEY.forEach(([p, veh, list]) => list.forEach(([t, s, age]) => mkV({ plate: p, veh, type: t, site: s, age })));
const PLATES = ["BCD482", "MNP193", "QRS771", "TUV305", "FGH624", "JKL850", "NPQ417", "RTW268", "XZB903", "DEF556", "GHK731", "LMN092"], VEH = ["Grey Kia Soul", "Red Nissan Rogue", "Blue Hyundai Elantra", "White Tesla Model 3", "Black Ford F-150", "Silver Toyota RAV4"];
for (let i = 0; i < 34; i++) { const age = Math.floor(rnd() * 75); const sites = SITES.filter(s => s.status === "Active"); const s = pick(sites); mkV({ plate: pick(PLATES), veh: pick(VEH), type: pick(TYPES).name, site: s.name, age, prov: s.region === "Ontario" ? "ON" : "BC" }); }
V.sort((a, b) => b.issued - a.issued);
const setSt = (id, st) => { const v = V.find(x => x.id === id); if (v) v.status = st; };
setSt(V.find(v => v.plate === "A720WP" && v.type === "Over the time limit").id, "C1");
setSt(V.find(v => v.plate === "A720WP" && v.type === "No valid payment" && v.site === "Burrard North").id, "L1");
const apv = V.find(v => v.plate === "A720WP" && v.type === "Expired payment"); apv.status = "AP"; apv.prevStatus = "OD";
const ssv = V.find(v => v.plate === "VIP777"); ssv.status = "SS"; ssv.ss = { amt: 60, days: 30, start: NOW0 - 6 * DAY };
V.filter(v => v.status === "OD").slice(0, 5).forEach((v, i) => { if (i % 2) { v.status = "PD"; v.paid = { at: v.issued + 3 * DAY, method: "Online", ref: "WEB-" + (4100 + i) }; v.audit.unshift([v.paid.at, "Parker", "Payment received", "Paid online"]); } });
V.filter(v => v.status === "IS").slice(0, 2).forEach(v => { v.status = "PD"; v.paid = { at: NOW0 - 4 * 36e5, method: "Online", ref: "WEB-4180" }; v.audit.unshift([v.paid.at, "Parker", "Payment received", "Paid online"]); });
const vid = id => V.find(v => v.id === id);
const owed = v => v.status === "SS" && v.ss ? v.ss.amt : v.status === "PD" || v.status === "Void" ? 0 : v.amt;

/* ---- plates: lists, alerts, sessions, chalks, notes ---- */
const PLATE_META = {
  VIP777: { kind: "VIP", reason: "Hotel fleet vehicle", by: "Office", until: "until year end" },
  STF204: { kind: "Staff", reason: "On the staff parking list for this lot", by: "Office", until: "while employed" },
};
const LISTS = [
  { id: 1, kind: "VIP", plate: "VIP777", prov: "BC", site: "Burrard Plaza", reason: "Hotel fleet vehicle", by: "collections1", until: "31 Dec 2026" },
  { id: 2, kind: "VIP", plate: "TD204M", prov: "BC", site: "All VIP lots", reason: "Hotel guest, general manager", by: "aadmin", until: "30 Jun 2027" },
  { id: 3, kind: "Staff", plate: "STF204", prov: "BC", site: "Burrard Plaza", reason: "Staff parking list", by: "collections1", until: "While employed" },
  { id: 4, kind: "Staff", plate: "TD205M", prov: "BC", site: "Old Admiral Pub", reason: "Dennys staff", by: "collections2", until: "While employed" },
];
const SESSIONS = []; const SRC = ["ParkedIn", "Flowbird (Cale)", "Honk", "Pay-by-plate machine", "Manual validation"];
for (let i = 0; i < 16; i++) { const st = NOW0 - Math.floor(rnd() * 20) * 36e5 - Math.floor(rnd() * 59) * 6e4; const dur = pick([1, 2, 2, 3, 4]) * 36e5; const end = st + dur; const s = pick(SITES.filter(x => x.status === "Active"));
  SESSIONS.push({ id: "S-" + (7000 + i), plate: i === 0 ? "PAID88" : i === 1 ? "GRACE1" : pick(PLATES), site: s.name, src: pick(SRC), start: st, end, recv: st + Math.floor(rnd() * 3) * 6e4, stall: pick(["", "B-14", "A-02", "C-31"]), status: end > NOW0 ? "Active" : "Expired" }); }
SESSIONS.sort((a, b) => b.start - a.start);
const CHALKS = [
  { plate: "CHALK1", site: "Burrard Plaza", start: NOW0 - 95 * 6e4, limit: 120, by: "a.morgan" }, { plate: "EVCAR1", site: "Burrard Plaza", start: NOW0 - 40 * 6e4, limit: 180, by: "a.morgan" },
];
const NOTES = { A720WP: [{ at: NOW0 - 9 * DAY, by: "collections1", text: "Owner called, says the vehicle was sold. Asked for the bill of sale." }] };
const POPUPS = [{ site: "Burrard Plaza", from: "15 Aug 2026", to: "31 Aug 2026", text: "Pay machines here were not pushing payments for two weeks. Check the machine report before upholding a ticket." }];

/* ---- disputes ---- */
const DISPUTES = [
  { id: "D-1042", vio: apv.id, plate: "A720WP", reason: "Paid by phone but the payment did not post", stage: "Waiting for Docs", recv: NOW0 - 3 * DAY, by: "Parker (email)", notes: [] },
  { id: "D-1043", vio: V.find(v => v.plate === "TOW555" && v.type === "Expired payment").id, plate: "TOW555", reason: "Pay machine out of order", stage: "Waiting for Management", recv: NOW0 - 6 * DAY, by: "Parker (portal)", notes: [] },
  { id: "D-1044", vio: V.find(v => v.plate === "ABC123").id, plate: "ABC123", reason: "Valid permit was in the car", stage: "Waiting for Docs", recv: NOW0 - 1 * DAY, by: "Parker (email)", notes: [] },
  { id: "D-1039", vio: V.find(v => v.plate === "KLM482").id, plate: "KLM482", reason: "Emergency, driver went to hospital", stage: "Decided", outcome: "Cancelled", recv: NOW0 - 12 * DAY, by: "Parker (portal)", notes: [] },
];
apv.dispute = "D-1042";

/* ---- tow and boot ---- */
const TOWS = [
  { id: "T-2041", kind: "tow", plate: "RSV900", veh: "Grey Mazda CX-5", site: "Burrard Plaza", status: "Towed", co: "Metro Towing", slip: "55120", at: NOW0 - 80 * 6e4, by: "a.morgan", dest: "Metro yard, 400 Kingsway" },
  { id: "T-2042", kind: "tow", plate: "TOW555", veh: "Black Chevrolet Malibu", site: "Burrard Plaza", status: "Requested", co: "Metro Towing", slip: "88123", at: NOW0 - 12 * 6e4, by: "a.morgan", dest: "" },
  { id: "L-0311", kind: "lock", plate: "LCK404", veh: "Blue Honda Fit", site: "Grimmer Street Lot", status: "Lock fitted", serial: "LK-3318", at: NOW0 - 3 * 36e5, by: "jpatrol", dest: "" },
  { id: "L-0309", kind: "lock", plate: "A720WR", veh: "Black BMW X3", site: "Burrard North", status: "Released", serial: "LK-3290", at: NOW0 - 2 * DAY, by: "jpatrol", dest: "" },
];
const PALERTS = [
  { id: 1, plate: "TOW555", prov: "BC", type: "Tow vehicle", site: "All Burrard sites", by: "collections1", at: NOW0 - 2 * DAY, reason: "3 unpaid violations" },
  { id: 2, plate: "LOCK77", prov: "BC", type: "Wheel lock vehicle", site: "Burrard Plaza", by: "collections2", at: NOW0 - 3 * DAY, reason: "3 unpaid violations" },
  { id: 3, plate: "HOTEL9", prov: "BC", type: "Pending with hotel", site: "Sandman Hotel Downtown", by: "aadmin", at: NOW0 - 6 * 36e5, reason: "Guest checking in" },
];

/* ---- payments ---- */
const PAYMENTS = [];
V.filter(v => v.status === "PD" && v.paid).forEach((v, i) => PAYMENTS.push({ at: v.paid.at, vio: v.id, plate: v.plate, site: v.site, method: v.paid.method, amt: v.amt, fee: 3, ref: v.paid.ref, by: v.paid.method === "Online" ? "Parker" : "collections1" }));
PAYMENTS.sort((a, b) => b.at - a.at);

/* ---- integrations, queues, reports ---- */
const PROVIDERS = [
  { n: "ParkedIn", t: "Push API", sites: 4, status: "Reporting", last: NOW0 - 2 * 6e4 }, { n: "Flowbird (Cale)", t: "Flowbird", sites: 3, status: "Reporting", last: NOW0 - 5 * 6e4 },
  { n: "Honk Mobile", t: "HonkMobile", sites: 2, status: "Reporting", last: NOW0 - 9 * 6e4 }, { n: "IPASS Kamloops", t: "IPASS", sites: 1, status: "Reporting", last: NOW0 - 30 * 6e4 },
  { n: "Visipark", t: "Visipark", sites: 1, status: "Not reporting", last: NOW0 - 7 * 36e5 },
];
const QUEUES = { offline: 3, errors: 2, sync: 1, feeds: 1 };
const REPORTS = [
  ["Patrol", [["Patrol Log", "Each patroller's site visits, time on site and notes."], ["Violation by Patroller", "Tickets written each day by each patroller."], ["KPI Report", "Written, void, paid and revenue for a group and dates."]]],
  ["Money", [["Payments Reconciliation", "Payments with method and convenience fee."], ["User Payment Tracking", "Payments taken by each user."], ["Violation Due Summary", "What is owed on violations."]]],
  ["Collections and history", [["Collections", "Tickets ready for collections, leaving out those under dispute."], ["Violation Audit History", "Every action on a violation: who, what and when."], ["Violations Report", "Violations by date, site and group."]]],
  ["Sessions and set-up", [["Parking Sessions", "Parking sessions by site and date."], ["Permit Active Scan Report", "Permits found active when scanned."], ["API Configuration Report", "Provider set-up at each site."]]],
];
const AUDIT = [];
V.forEach(v => v.audit.forEach(a => AUDIT.push([a[0], a[1], v.id, a[2], a[3]])));
AUDIT.sort((a, b) => b[0] - a[0]);

/* ---- app state ---- */
const W = {
  user: null, role: "admin", theme: "light", route: "dashboard", params: {}, nav: true,
  drawer: null, modal: null, toast: null, palette: false, menu: null,
  scope: "All groups", range: "7d",
  vf: { q: "", status: "All", site: "All", type: "All", range: "90d", user: "All", sort: "issued", dir: -1, page: 1, sel: [] }, views: [{ n: "In appeals", st: "AP" }, { n: "Overdue", st: "OD" }],
  plate: "", tab: {}, dtab: "Overview", sub: {}, recent: ["A720WP", "TOW555", "VIP777"],
};
