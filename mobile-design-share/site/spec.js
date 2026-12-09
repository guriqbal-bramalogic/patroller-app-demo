/* Review notes per screen. Row text comes from fl-data.js (the feature list), looked up by ID. */
const GROUPS = [
  ["Start", ["splash", "signin", "perms"]],
  ["Check tab", ["check", "scan", "walk", "scanres"]],
  ["Vehicle card", ["card", "cardpaid", "cardtow"]],
  ["Issue a ticket", ["ticket", "review", "issued"]],
  ["Tow and wheel-lock", ["tow", "record"]],
  ["Today tab", ["today", "chalks", "waiting", "detail"]],
  ["Profile tab", ["profile", "printer", "permissions"]],
  ["Full-screen states", ["locked", "noloc", "nosites", "expired"]],
];
const NAMES = { splash: "Splash", signin: "Sign in", perms: "Allow what the app needs", check: "Check: camera off, Scan or type", scan: "Scanning one vehicle", walk: "Scanning while walking", scanres: "Scan result: Chalk or Issue ticket", card: "Vehicle card: no payment", cardpaid: "Vehicle card: paid", cardtow: "Vehicle card: tow", ticket: "Ticket (one page)", review: "Review and issue", issued: "Issued, print, next", today: "Today: tickets", chalks: "Today: chalks", waiting: "Today: waiting to upload", detail: "Ticket detail", tow: "Tow or wheel-lock form", record: "Tow or wheel-lock record", profile: "Profile", printer: "Printer", permissions: "Permissions", locked: "App locked", noloc: "Location off", nosites: "No sites assigned", expired: "Session expired" };
