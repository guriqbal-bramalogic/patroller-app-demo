/* Patroller app: design proposal v2. Core: helpers, icons, sample data, clock, state. Sample data only; nothing leaves the browser. */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const IC = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z", list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  mic: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8", check: "M20 6L9 17l-5-5", x: "M18 6L6 18M6 6l12 12",
  chevL: "M15 18l-6-6 6-6", chevR: "M9 18l6-6-6-6", chevD: "M6 9l6 6 6-6", chevU: "M18 15l-6-6-6 6", lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  wifiOff: "M1 1l22 22M16.7 11.1A11 11 0 0 1 21 13.6M5 12.6a11 11 0 0 1 5.2-2.5M8.5 16.4a6 6 0 0 1 7 0M12 20h.01",
  alert: "M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
  pin: "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", pinOff: "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 14.6-6.6M1 1l22 22M12 13a3 3 0 0 0 2.6-4.5",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2", plus: "M12 5v14M5 12h14", trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
  printer: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  eyeOff: "M17.9 17.9A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01", sync: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15",
  edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z", car: "M5 17h14M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4H3zM7 17v2M17 17v2",
  ban: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM4.9 4.9l14.2 14.2", signal: "M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4",
  flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
  scan: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10",
  star: "M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 18.1 5.6 21.7 7 14.5 1.7 9.5l7.2-.9z",
  tow: "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", bolt: "M13 2L3 14h9l-1 8 10-12h-9z", bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  bluetooth: "M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11", sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z", note: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z", msg: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  fingerprint: "M2 12a10 10 0 0 1 18-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2M12 10a2 2 0 0 0-2 2c0 4-1 6-2 8M9 6.5a6 6 0 0 1 9 5.5c0 1.5-.2 3-.6 4.4M14 13.1c0 2-.3 3.9-1 5.9M17.3 20c.4-1 .7-2.2.9-3.4",
  ticket: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM13 5v2M13 11v2M13 17v2", chalk: "M14.5 4.5l5 5L9 20l-5 1 1-5zM12 7l5 5",
  undo: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
};
const ic = (n, s) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s ? ` style="width:${s}px;height:${s}px"` : ""}><path d="${IC[n] || IC.info}"/></svg>`;

/* ---------------- clock (starts at 10:42 and runs; Demo clock moves it forward) ---------------- */
const T0 = 10 * 60 + 42, REAL0 = Date.now();
let CLOCK_OFF = 0;
const nowMin = () => T0 + Math.floor((Date.now() - REAL0) / 60000) + CLOCK_OFF;
const fmt = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const NOW = () => fmt(nowMin());
const hm = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

/* ---------------- sample data ---------------- */
/* Each lot carries the rule the back office set: how many overdue unpaid violations lead to which action. The app only shows it. */
const LADDER = [[3, "lock"], [5, "tow"]];
const SITES = [
  { id: "1042", ladder: LADDER, name: "Burrard Plaza", addr: "800 Burrard St, Vancouver, BC", dist: "40 m", note: "Go inside the lobby and check the manual validation log at the front desk before you ticket. (Sample note.)" },
  { id: "1051", ladder: LADDER, name: "Burrard North", addr: "777 Burrard St, Vancouver, BC", dist: "85 m" },
  { id: "2208", ladder: LADDER, name: "Grimmer Street Lot", addr: "5390 Grimmer St, Burnaby, BC", dist: "11.4 km" },
];
const PROVS = ["BC", "AB", "SK", "MB", "ON", "QC", "NB", "NS", "PE", "NL", "YT", "NT", "NU", "WA", "OR", "CA", "Other"];
/* Fees are sample values for the design; the fee schedule is set by the client. */
const TYPES = [
  { code: "NP", name: "No valid payment", fee: 100, early: 75, pay: true }, { code: "EXP", name: "Expired payment", fee: 100, early: 75, pay: true },
  { code: "OT", name: "Over the time limit", fee: 100, early: 75 }, { code: "ACC", name: "Accessible stall, no permit", fee: 250, early: 175, stall: true },
  { code: "RSV", name: "Reserved stall", fee: 100, early: 75, stall: true }, { code: "EV", name: "EV stall, not charging", fee: 100, early: 75, stall: true },
  { code: "BLK", name: "Blocking or improperly parked", fee: 100, early: 75 },
];
const AREAS = ["Accessible", "Reserved", "EV", "Alley or not in a stall", "Visitor", "Loading"];
const PHOTO_LABELS = ["Plate close-up", "Windscreen", "Vehicle front", "Signage", "Vehicle rear", "Stall", "Dashboard", "Tyre", "Surroundings", "Other"];
const PRESETS = ["Paid time expired", "No payment shown on the dashboard", "Parked in a marked reserved stall"];
const ZONES = [{ n: "General", m: 120, d: "2 hours" }, { n: "EV", m: 180, d: "3 hours" }, { n: "Short stay", m: 20, d: "20 minutes" }];
const COMPANIES = ["Metro Towing", "Harbour Tow", "Burrard Recovery"];
const PRINTERS = ["BT-2041", "BT-2057", "BT-1980"];
const MAKES = ["Toyota", "Honda", "Ford", "Chevrolet", "Hyundai", "Kia", "Nissan", "Mazda", "Subaru", "Tesla", "Other"];
const COLOURS = ["Black", "White", "Silver", "Grey", "Blue", "Dark blue", "Red", "Green", "None specified"];
/* The sample vehicles that "drive past" the camera */
const DB = {
  ABC123: { veh: ["Toyota", "Corolla", "Dark blue"], viol: [{ no: "PL-099871", d: "Yesterday", st: "window", site: "Burrard Plaza", type: "Expired payment", amt: 100 }] },
  PAID88: { veh: ["Honda", "Civic", "Silver"], sess: [{ src: "ParkedIn", start: "10:00", end: "14:30", recv: "10:12", stall: "B-14", st: "valid" }] },
  GRACE1: { veh: ["Ford", "Escape", "White"], sess: [{ src: "Pay-by-plate machine", start: "08:30", end: "10:40", recv: "08:31", st: "grace" }] },
  VIP777: { veh: ["Mercedes", "Sprinter", "White"], alerts: [{ t: "dnt", kind: "VIP", reason: "Hotel fleet vehicle", by: "Office", until: "until year end" }] },
  HOTEL9: { veh: ["BMW", "X3", "Black"], alerts: [{ t: "hotel", reason: "Checking with the hotel before any tow", by: "Office" }] },
  TOW555: { veh: ["Chevrolet", "Malibu", "Black"], viol: [
    { no: "PL-088530", d: "30 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 }, { no: "PL-089942", d: "21 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 },
    { no: "PL-091204", d: "16 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 }, { no: "PL-093377", d: "12 days ago", st: "overdue", site: "Burrard North", type: "Expired payment", amt: 175 },
    { no: "PL-094118", d: "8 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 }, { no: "PL-096015", d: "3 days ago", st: "window", site: "Burrard Plaza", type: "No valid payment", amt: 100 }], tow: { kind: "tow", src: [{ t: "office", by: "Site operator", at: "08:40", note: "Repeat offender. The owner was told twice." }, { t: "rule" }] } },
  LOCK77: { veh: ["Subaru", "Impreza", "Green"], viol: [
    { no: "PL-090118", d: "21 days ago", st: "overdue", site: "Burrard North", type: "No valid payment", amt: 175 }, { no: "PL-092790", d: "14 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 },
    { no: "PL-093804", d: "9 days ago", st: "overdue", site: "Burrard Plaza", type: "Expired payment", amt: 175 }, { no: "PL-095502", d: "4 days ago", st: "window", site: "Burrard Plaza", type: "Expired payment", amt: 100 }], tow: { kind: "lock", src: [{ t: "rule" }] } },
  OPR404: { veh: ["Ford", "F-150", "White"], viol: [{ no: "PL-097240", d: "2 days ago", st: "window", site: "Burrard Plaza", type: "No valid payment", amt: 100 }], tow: { kind: "tow", src: [{ t: "office", by: "Site operator", at: "10:12", note: "Left here for 5 days. The owner cannot be reached." }] } },
  DISP33: { veh: ["Toyota", "Tacoma", "Grey"], viol: [
    { no: "PL-091877", d: "20 days ago", st: "overdue", site: "Burrard Plaza", type: "No valid payment", amt: 175 }, { no: "PL-093051", d: "13 days ago", st: "overdue", site: "Burrard Plaza", type: "Expired payment", amt: 175 },
    { no: "PL-094660", d: "10 days ago", st: "dispute", site: "Burrard North", type: "No valid payment", amt: 175 }], dispute: { no: "PL-094660", since: "2 days ago" } },
  STF204: { veh: ["Honda", "CR-V", "Grey"], alerts: [{ t: "dnt", kind: "Staff", reason: "On the staff parking list for this lot", by: "Office", until: "while employed" }] },
  CHALK1: { veh: ["Kia", "Soul", "Red"] }, EVCAR1: { veh: ["Tesla", "Model 3", "White"] },
  LATE99: { veh: ["Nissan", "Rogue", "Grey"], feed: true },
  WMO460: { veh: ["Hyundai", "Elantra", "Blue"], sess: [{ src: "Honk", start: "09:30", end: "13:30", recv: "09:31", stall: "", st: "valid" }] },
  RSV900: { veh: ["Mazda", "CX-5", "Grey"] }, LCK404: { veh: ["Honda", "Fit", "Blue"] },
};
/* [plate shown on the car, confidence of the read] */
const CAMERA_CARS = [["ABC123", 96], ["PAID88", 98], ["GRACE1", 94], ["TOW555", 97], ["CHALK1", 95], ["WM0460", 61], ["VIP777", 97], ["STF204", 95], ["NEW777", 92], ["LOCK77", 96], ["EVCAR1", 98], ["LATE99", 95], ["HOTEL9", 93], ["OPR404", 94]];
const CAR_COLOURS = { ABC123: "#27405a", PAID88: "#aeb7bd", GRACE1: "#e6e8ea", TOW555: "#1c1f22", CHALK1: "#a33a3a", WM0460: "#3b5f91", VIP777: "#e6e8ea", NEW777: "#6f7d68", LOCK77: "#456b4a", EVCAR1: "#e8eaec", LATE99: "#7a8287", HOTEL9: "#222", OPR404: "#d9dde0", STF204: "#8a9096" };
const SAMPLE_PLATES = ["ABC123", "PAID88", "GRACE1", "VIP777", "STF204", "TOW555", "LOCK77", "CHALK1", "EVCAR1", "DISP33", "WM0460", "LATE99", "HOTEL9", "OPR404", "NEW777"];

/* Demo rows. A new session starts with these so every list looks filled. The one screen that shows the empty lists is "Empty state" (extras.js). ensureDemo() stays as a safety net. */
const demoTickets = () => [
  { id: "PL-100471", kind: "ticket", plate: "KLM482", prov: "BC", veh: "Grey Mazda 3", site: "Burrard Plaza", at: hm("09:12"), day: "Today", type: "Over the time limit", amt: 100, status: "Pending", alerts: [], photos: 3, printed: ["09:14"], sync: "Submitted 09:15", level: "P1", stall: "12", notes: [] },
  { id: "PL-100466", kind: "ticket", plate: "TOW555", prov: "BC", veh: "Black Chevrolet Malibu", site: "Burrard North", at: hm("08:40"), day: "Today", type: "No valid payment", amt: 100, status: "Pending", alerts: ["tow"], photos: 4, printed: ["08:42"], sync: "Submitted 08:43", level: "P2", stall: "", notes: [] },
  { id: "PL-100449", kind: "ticket", plate: "WXY210", prov: "BC", veh: "Blue Subaru Outback", site: "Burrard Plaza", at: hm("09:58"), day: "Today", type: "No valid payment", amt: 100, status: "In review", alerts: [], photos: 3, printed: ["10:00"], sync: "Held for review", level: "P1", stall: "", held: "A parking session covering the issue time was found when this ticket was uploaded. No overdue fees apply until the office decides.", notes: [] },
  { id: "PL-100432", kind: "ticket", plate: "HJR901", prov: "BC", veh: "White Ford Transit", site: "Burrard Plaza", at: hm("15:20"), day: "Yesterday", type: "Blocking or improperly parked", amt: 100, status: "Paid", alerts: [], photos: 3, printed: ["15:22"], sync: "Submitted 15:23", level: "", stall: "", paid: true, notes: [] },
  { id: "PL-100478", kind: "ticket", plate: "MNP338", prov: "BC", veh: "Silver Toyota Camry", site: "Burrard Plaza", at: hm("10:21"), day: "Today", type: "Over the time limit", amt: 100, status: "Pending", alerts: [], photos: 3, printed: ["10:23"], sync: "Submitted 10:24", level: "P1", stall: "07", notes: [] },
  { id: "PL-100474", kind: "ticket", plate: "FGT704", prov: "BC", veh: "White Nissan Leaf", site: "Burrard North", at: hm("10:05"), day: "Today", type: "Blocking or improperly parked", amt: 100, status: "Pending", alerts: [], photos: 4, printed: ["10:07"], sync: "Submitted 10:08", level: "", stall: "", notes: [] },
  { id: "PL-100463", kind: "ticket", plate: "ZXC119", prov: "BC", veh: "Black Honda CR-V", site: "Burrard North", at: hm("08:55"), day: "Today", type: "No valid payment", amt: 100, status: "Paid", alerts: [], photos: 3, printed: ["08:57"], sync: "Submitted 08:58", level: "P2", stall: "", paid: true, notes: [] },
  { id: "PL-100458", kind: "ticket", plate: "BNM603", prov: "BC", veh: "Blue Hyundai Kona", site: "Burrard Plaza", at: hm("08:31"), day: "Today", type: "Expired payment", amt: 100, status: "Pending", alerts: [], photos: 3, printed: ["08:33"], sync: "Submitted 08:34", level: "P1", stall: "19", notes: [] },
  { id: "PL-100421", kind: "ticket", plate: "RTY557", prov: "BC", veh: "Green Subaru Forester", site: "Burrard Plaza", at: hm("13:40"), day: "Yesterday", type: "Over the time limit", amt: 100, status: "Pending", alerts: [], photos: 3, printed: ["13:42"], sync: "Submitted 13:43", level: "P1", stall: "", notes: [] },
];
/* checked, not ticketed: built from the plates on the Check tab so the Checked filter has rows too */
const SEED_SCAN = ["TOW555", "OPR404", "LOCK77", "VIP777", "CHALK1", "ABC123", "GRACE1", "PAID88"];
const seedScan = () => SEED_SCAN.map(p => ({ plate: p, prov: "BC", conf: 98, confirmed: true }));
const seedChecks = () => SEED_SCAN.filter(p => p !== "TOW555").map((p, i) => { const r = lookup(p); return { id: "chk-" + p, kind: "check", plate: p, prov: "BC", veh: vehText(r), site: "Burrard Plaza", at: nowMin() - 6 - i * 7, day: "Today", status: "No violation", alerts: (r.alerts || []).some(a => a.t === "dnt") ? ["dnt"] : [], tag: listKind(r) }; });
const demoChalks = () => { const n = nowMin(); return [
  { id: "c1", plate: "CHALK1", prov: "BC", veh: "Red Kia Soul", zone: "General", start: n - 95, limit: 120, mine: true },
  { id: "c2", plate: "QRS445", prov: "BC", veh: "Grey Honda Fit", zone: "Short stay", start: n - 14, limit: 20, mine: true },
  { id: "c3", plate: "EVCAR1", prov: "BC", veh: "White Tesla Model 3", zone: "EV", start: n - 60, limit: 180, mine: true },
  { id: "c5", plate: "MNB731", prov: "BC", veh: "Silver Hyundai Elantra", zone: "General", start: n - 135, limit: 120, mine: true },
  { id: "c6", plate: "PLM850", prov: "BC", veh: "Blue Toyota Prius", zone: "Short stay", start: n - 6, limit: 20, mine: true },
  { id: "c4", plate: "LMN208", prov: "BC", veh: "Black Toyota RAV4", zone: "General", start: n - 80, limit: 120, mine: false, by: "J. Singh" },
  { id: "c7", plate: "TGB562", prov: "BC", veh: "White Ford Escape", zone: "EV", start: n - 25, limit: 180, mine: false, by: "R. Patel" },
]; };
const demoRecords = () => [
  { id: "T-2041", kind: "tow", plate: "RSV900", prov: "BC", veh: "Grey Mazda CX-5", site: "Burrard Plaza", status: "Towed", at: hm("09:20"), company: "Metro Towing", slip: "55120", log: [["Requested", "09:05"], ["Towed", "09:20"]] },
  { id: "B-0417", kind: "lock", plate: "LCK404", prov: "BC", veh: "Blue Honda Fit", site: "Burrard North", status: "Lock fitted", at: hm("08:50"), serial: "WL-7781", log: [["Lock fitted", "08:50"]] },
];
const seedQueue = () => [
  { id: "PL-100455", what: "Ticket", state: "Failed (will retry)", note: "No signal at the last try (10:30). Trying again in 10 minutes." },
  { id: "CH-0912", what: "Chalk", state: "Queued", note: "Saved on this phone at 10:25." },
  { id: "PL-100450", what: "Photos (3)", state: "Sending", note: "Uploading in the background." },
  { id: "PL-100451", what: "Ticket", state: "Needs attention", note: "This site was put on hold at 10:05, so the office has to decide. You do not need to do anything." },
  { id: "PL-100478", what: "Ticket", state: "Submitted", note: "Sent at 10:24." },
  { id: "CH-0907", what: "Chalk", state: "Submitted", note: "Sent at 09:52." },
];

const ensureDemo = () => { if (!S.tickets.some(t => t.kind === "ticket")) S.tickets.push(...demoTickets()); if (!S.chalks.length) S.chalks = demoChalks(); if (!S.records.length) S.records = demoRecords(); };

/* ---------------- state ---------------- */
let S;
const init = () => ({
  boot: "splash", screen: "check", tab: "check", stack: [], net: "online", dev: "ios", notes: true, user: null,
  perms: { loc: null, cam: null, bt: null, notif: null, mic: null }, permAsk: null, permsDone: false, bio: false, bioAsked: false,
  theme: "light", fs: 1, hc: false, err: {}, showPw: false, u: "a.morgan", p: "demo",
  site: null, siteSheetShown: false, plate: "", prov: "BC", recent: ["ABC123", "TOW555"], useTyped: false, typed: "",
  form: null, sheet: null, dlg: null, toast: null, cam: null, undo: null,
  tickets: [...demoTickets(), ...seedChecks()], chalks: demoChalks(), records: demoRecords(), queue: seedQueue(), seq: 100482, numsLeft: 187,
  viewI: 0, zone: "General", scanOn: false, scan: seedScan(), scanFilter: "All", scanHl: "", zoneBack: "",
  seg: "Tickets", filter: "All", q: "", detail: null, rec: null, tw: { photos: [] },
  last: null, issue: { stage: "print" }, lastLevel: "", lastCompany: "", cs: { zone: "", photo: false },
  printer: { name: "BT-2041", state: "Connected", batt: 82, dark: "Normal", width: "58 mm" },
  locked: false, expired: false, lockErr: "", loadingCard: false, hl: "",
});
const reinit = () => { const k = { net: S.net, dev: S.dev, notes: S.notes, theme: S.theme }; S = init(); Object.assign(S, k); S.boot = "ready"; };
const isTablet = () => S.dev.startsWith("tab");
const platOf = () => (S.dev.includes("ios") ? "ios" : "android");
/* Phone screens: [name, width, height] in CSS points, plus the cut-out ("notch", "island" or "punch"). Sizes are the usual logical sizes. */
const DEVICES = {
  "ios-11pro": ["iPhone 11 Pro / XS", 375, 812, "notch"], "ios": ["iPhone 15 / 16", 393, 852, "island"], "ios-17pm": ["iPhone 16 / 17 Pro Max", 440, 956, "island"],
  "and-small": ["Small Android phone", 360, 640, "punch"], "android": ["Pixel 8", 412, 915, "punch"], "and-pix8pro": ["Pixel 8 Pro", 448, 998, "punch"]
};
const devInfo = () => DEVICES[S.dev] || DEVICES[platOf() === "ios" ? "ios" : "android"];
const norm = s => String(s || "").replace(/[\s-]/g, "").toUpperCase();
const canon = s => s.replace(/O/g, "0").replace(/I/g, "1").replace(/S/g, "5").replace(/B/g, "8");
const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
const setp = (o, p, v) => { const ks = p.split("."); const l = ks.pop(); (ks.length ? get(o, ks.join(".")) : o)[l] = v; };
const typeOf = f => TYPES.find(t => t.code === f.type);

/* chalk helpers (live, from the clock) */
const chalkLeft = c => c.start + c.limit - nowMin();
const chalkOpen = c => !c.closed && !c.ticketed;
const chalkState = c => c.closed ? "Closed" : c.ticketed ? "Ticketed" : chalkLeft(c) <= 0 ? "Expired" : chalkLeft(c) < 10 ? "Due soon" : "Active";
const openChalk = key => S.chalks.find(c => c.plate === key && chalkOpen(c));
const openRecord = key => S.records.find(r => r.plate === key && r.status !== "Released");

function lookup(raw) {
  const k = norm(raw);
  if (DB[k]) return Object.assign({ key: k, exact: true }, DB[k]);
  if (/^NEW|^QRS/.test(k) || k) { const sim = Object.keys(DB).filter(x => canon(x) === canon(k) && x !== k); if (sim.length) return { key: k, exact: false, similar: sim }; }
  return { key: k, exact: true, unknown: true, veh: null };
}
const ses = r => (r.sess || []).find(s => s.st === "valid" || s.st === "grace");
const vehText = r => (r.veh ? `${r.veh[2]} ${r.veh[0]} ${r.veh[1]}` : "Vehicle not on record");
/* the one answer shown at the top of the vehicle card */
function verdict(r) {
  const off = S.net === "offline", dnt = (r.alerts || []).find(a => a.t === "dnt"), hotel = (r.alerts || []).find(a => a.t === "hotel"), rec = openRecord(r.key), ch = openChalk(r.key), s = ses(r);
  if (dnt) return { c: "dnt", i: "ban", t: (dnt.kind || "VIP") + " plate: do not ticket", s: dnt.reason + ", set by " + dnt.by + (dnt.until ? ", " + dnt.until : "") };
  if (rec) return rec.kind === "lock" ? { c: "stop", i: "lock", t: rec.status === "Lock fitted" ? "Wheel-lock fitted" : "Wheel-lock " + rec.status.toLowerCase(), s: `Recorded ${fmt(rec.at)} · ${rec.id}` } : { c: "stop", i: "tow", t: rec.status === "Requested" ? "Tow requested" : rec.status === "Towed" ? "Vehicle towed" : "Tow " + rec.status.toLowerCase(), s: `${rec.company || "Tow company"} · ${rec.id}` };
  if (r.tow) return { c: "stop", i: r.tow.kind === "lock" ? "lock" : "tow", t: r.tow.kind === "lock" ? "Ready for wheel-lock" : "Ready to tow", s: towSummary(r) };
  if (hotel) return { c: "wait", i: "clock", t: "Pending with hotel", s: hotel.reason };
  if (s && s.st === "valid") return { c: "paid", i: "check", t: "Paid", s: `Until ${s.end} · ${s.src}` };
  if (s) return { c: "grace", i: "clock", t: "In grace period", s: "Expired 2 min ago, within the 5 min grace" };
  if (ch && chalkLeft(ch) <= 0) return { c: "ticket", i: "clock", t: "Chalk expired", s: `Chalked ${fmt(ch.start)} · ${-chalkLeft(ch)} min over the limit` };
  if (ch) return { c: "info", i: "clock", t: "Chalked", s: `${chalkLeft(ch)} min left · expires ${fmt(ch.start + ch.limit)}` };
  return { c: "ticket", i: "car", t: "No payment", s: off ? `No permit or session in data from ${NOW()}` : "No permit or session. Can ticket." };
}
const listKind = r => { const a = (r.alerts || []).find(x => x.t === "dnt"); return a ? (a.kind || "VIP") : ""; };
const listTag = k => k ? `<span class="ltag ${k.toLowerCase()}">${ic("star", 13)}${k.toUpperCase()}</span>` : "";
const DNT_REASONS = ["The vehicle is no longer covered", "Serious safety issue", "Office told me to ticket", "Other"];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const overdueN = r => (r.viol || []).filter(x => x.st === "overdue").length;
const siteLadder = () => (S.site && S.site.ladder) || [];
const ladderText = l => l.map(([n, a]) => (a === "lock" ? "wheel-lock" : "tow") + " at " + n).join(", ");
const towSummary = r => { const t = r.tow, o = (t.src || []).some(x => x.t === "office"), rl = (t.src || []).some(x => x.t === "rule"); return o && rl ? "2 alerts: office flag and site rule" : o ? "Flagged by the site operator" : `${overdueN(r)} overdue unpaid · ${ladderText(siteLadder())}`; };
const flaggedAtSite = () => !S.site ? [] : Object.keys(DB).filter(k => DB[k].tow && !openRecord(k) && DB[k].viol.some(x => x.site === S.site.name));
const ticketedHere = plate => S.tickets.some(t => t.kind === "ticket" && t.plate === norm(plate) && t.day === "Today" && (!S.site || t.site === S.site.name));
const scanStatus = plate => { const r = lookup(plate), tk = ticketedHere(plate); if (!r.exact) return tk ? "Ticketed" : "No session"; if (listKind(r)) return listKind(r); if ((r.alerts || []).length || r.tow || openRecord(r.key)) return "Flagged"; if (tk) return "Ticketed"; const s = ses(r); if (s) return s.st === "grace" ? "In grace" : "Valid"; if (openChalk(r.key)) return "Chalked"; return "No session"; };
const SCAN_ORDER = ["No session", "VIP", "Staff", "Flagged", "Chalked", "Ticketed", "In grace", "Valid"];
