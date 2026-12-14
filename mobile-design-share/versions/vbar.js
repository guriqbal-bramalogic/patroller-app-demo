/* Version switcher and Compare button. Loaded by every shared build of the patroller design. */
(function () {
  var me = document.currentScript.src, base = me.slice(0, me.lastIndexOf("/") + 1);
  var embed = /[?&]embed=1/.test(location.search);
  if (embed) {
    var st = document.createElement("style");
    st.textContent = "header.bar,#nav{display:none!important}.stage{display:block!important;padding:0!important}.pw{margin:0 auto!important}";
    document.head.appendChild(st);
    return;
  }
  var s = document.createElement("script");
  s.src = base + "versions.js";
  s.onload = function () {
    var V = window.PL_VERSIONS || [], bar = document.querySelector("header.bar"); if (!bar || !V.length) return;
    var here = location.href.replace(/[?#].*$/, "").replace(/index\.html$/, "");
    var abs = function (p) { return new URL(p, base).href; };
    var cur = V.filter(function (v) { return abs(v.path) === here; })[0] || V[V.length - 1];
    var wrap = document.createElement("label");
    wrap.innerHTML = 'Version <select id="verSel" aria-label="Version of the design"></select>';
    var sel = wrap.querySelector("select");
    V.slice().reverse().forEach(function (v) {
      var o = document.createElement("option"); o.value = v.id;
      o.textContent = v.id + " · " + v.date + " · " + v.label + (v === V[V.length - 1] ? " (latest)" : "");
      if (v === cur) o.selected = true; sel.appendChild(o);
    });
    sel.onchange = function () { var v = V.filter(function (x) { return x.id === sel.value; })[0]; location.href = abs(v.path) + "index.html"; };
    var cmp = document.createElement("button");
    cmp.className = "tg"; cmp.textContent = "Compare versions";
    cmp.onclick = function () {
      var i = V.indexOf(cur), left = i > 0 ? V[i - 1] : V[0], right = i > 0 ? cur : V[1] || V[0];
      location.href = base + "compare.html?left=" + left.id + "&right=" + right.id;
    };
    var sp = bar.querySelector(".sp");
    bar.insertBefore(cmp, sp ? sp.nextSibling : bar.firstChild);
    bar.insertBefore(wrap, cmp);
    if (cur && cur.note) { var n = document.createElement("span"); n.title = cur.note; n.textContent = "?"; n.style.cssText = "cursor:help;font:700 12px sans-serif;border:1.5px solid currentColor;border-radius:50%;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;margin-left:-4px;opacity:.7"; n.setAttribute("aria-label", "What changed in this version: " + cur.note); wrap.appendChild(n); }
  };
  document.head.appendChild(s);
})();
