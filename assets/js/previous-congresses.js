/* LM-SCM 2027 — Previous Congresses page.
   Draws the Türkiye map, the Istanbul map and the table of all congresses from
   congress-history.js (the data) and congress-maps-geo.js (the outlines). */

(function () {
  var rows = window.LMSCM_CONGRESSES, cities = window.LMSCM_CITIES, venues = window.LMSCM_VENUES, geo = window.LMSCM_GEO;
  if (!rows || !geo) return;

  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, cls, x, y, anchor, str) {
    var t = el("text", { "class": cls, x: x, y: y, "text-anchor": anchor }, parent);
    t.textContent = str;
    return t;
  }
  function ordinal(n) {
    var s = (n % 100 >= 11 && n % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
    return n + s;
  }
  function projector(p) {
    return function (lon, lat) { return [(lon - p.LON0) * p.K * p.S, (p.LAT1 - lat) * p.S]; };
  }
  // 2007, 2008, 2009, 2010 -> "2007–10"
  function yearRuns(years) {
    var ys = years.map(Number).sort(function (a, b) { return a - b; }), out = [];
    for (var i = 0; i < ys.length; i++) {
      var j = i;
      while (j + 1 < ys.length && ys[j + 1] === ys[j] + 1) j++;
      out.push(j > i + 1 ? ys[i] + "–" + String(ys[j]).slice(2) : j === i + 1 ? ys[i] + ", " + ys[j] : String(ys[i]));
      i = j;
    }
    return out.join(", ");
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  var held = rows.filter(function (r) { return !r.next; });
  var next = rows.filter(function (r) { return r.next; })[0];
  var byCity = {};
  held.forEach(function (r) { (byCity[r.city] = byCity[r.city] || []).push(r); });
  var cityOrder = Object.keys(byCity).sort(function (a, b) { return byCity[b].length - byCity[a].length || a.localeCompare(b); });

  /* ---------- Facts ---------- */
  var facts = document.getElementById("history-facts");
  if (facts) {
    var hosts = {};
    held.forEach(function (r) { hosts[r.host] = 1; });
    facts.innerHTML = [
      [held.length, "Congresses held"],
      [cityOrder.length, "Host cities"],
      [Object.keys(hosts).length, "Host universities"],
      [(byCity.Istanbul || []).length, "In Istanbul"]
    ].map(function (f) { return '<div class="fact"><b>' + f[0] + "</b><span>" + f[1] + "</span></div>"; }).join("") +
      (next ? '<div class="fact edition"><b>' + ordinal(next.edition) + "</b><span>" + next.city + ", " + next.year + "</span></div>" : "");
  }

  /* ---------- Türkiye map ---------- */
  var tmap = document.getElementById("map-turkey");
  if (tmap) {
    var T = geo.turkey, tp = projector(T.proj);
    tmap.setAttribute("viewBox", "0 0 " + T.width + " " + T.height);
    el("path", { "class": "m-other", d: T.neighbours }, tmap);
    el("path", { "class": "m-land", d: T.outline }, tmap);
    text(tmap, "m-sea", 330, 34, "start", "Black Sea");
    text(tmap, "m-sea", 18, 372, "start", "Aegean Sea");
    text(tmap, "m-sea", 300, 442, "start", "Mediterranean Sea");
    cityOrder.forEach(function (name) {
      var c = cities[name], xy = tp(c[0], c[1]), x = xy[0], y = xy[1];
      var list = byCity[name], n = list.length, r = 8 + 5.2 * Math.sqrt(n);
      var hasNext = next && next.city === name;
      var g = el("g", { "class": "m-city" }, tmap);
      var tt = el("title", {}, g);
      tt.textContent = name + ": " + list.map(function (x) { return x.year; }).join(", ") + (hasNext ? "; next in " + next.year : "");
      if (hasNext) el("circle", { "class": "m-next", cx: x, cy: y, r: r + 7 }, g);
      el("circle", { "class": "m-dot", cx: x, cy: y, r: r }, g);
      text(g, "m-num", x, y, "middle", n);
      var off = r + (hasNext ? 15 : 9);
      var pos = { top: [x, y - off - 18, "middle"], bottom: [x, y + off + 15, "middle"], right: [x + off, y - 3, "start"], left: [x - off, y - 3, "end"] }[c[2]];
      text(g, "m-name", pos[0], pos[1], pos[2], name);
      var ys = list.map(function (x) { return x.year; });
      text(g, "m-years", pos[0], pos[1] + 16, pos[2], n > 4 ? ys.length + " congresses since " + ys[0] : yearRuns(ys));
    });
  }

  /* ---------- Istanbul map ---------- */
  var imap = document.getElementById("map-istanbul");
  if (imap) {
    var I = geo.istanbul, ip = projector(I.proj);
    imap.setAttribute("viewBox", "0 0 " + I.width + " " + I.height);
    var used = rows.filter(function (r) { return r.venue; });
    var hostDistricts = {};
    used.forEach(function (r) { var a = venues[r.venue].area.split(", "); hostDistricts[a[a.length - 1]] = 1; });
    var land = el("g", { "class": "m-districts" }, imap);
    I.districts.forEach(function (d) { el("path", { d: d.d, "class": hostDistricts[d.name] ? "host" : "" }, land); });
    text(imap, "m-continent", 70, 150, "start", "EUROPE");
    text(imap, "m-continent", 760, 470, "start", "ASIA");
    text(imap, "m-sea", 240, 560, "start", "Sea of Marmara");
    text(imap, "m-sea", 988, 22, "end", "Black Sea");
    el("text", { "class": "m-sea", transform: "translate(556 132) rotate(-62)" }, imap).textContent = "Bosphorus";
    var SHIFT = { "Sarıyer": [0, 0], "Beykoz": [20, 30], "Ümraniye": [-20, -22], "Zeytinburnu": [-10, -26], "Bakırköy": [-4, -26], "Tuzla": [-30, -45], "Avcılar": [-4, 74] };
    I.districts.forEach(function (d) {
      if (!hostDistricts[d.name] || !SHIFT[d.name]) return;
      text(imap, "m-dname", d.label[0] + SHIFT[d.name][0], d.label[1] + SHIFT[d.name][1], "middle", d.name.toLocaleUpperCase("tr"));
    });
    // Spots group venues too close to draw apart (the two Taksim hotels).
    var SPOTS = [
      { venues: ["polat"], label: "left", title: "Polat Renaissance, Yeşilyurt" },
      { venues: ["marmara", "elite"], label: "left", title: "The Marmara · Elite World, Taksim" },
      { venues: ["cevahir"], label: "left", title: "Grand Cevahir Hotel, Şişli" },
      { venues: ["istinye"], label: "left", title: "İstinye University" },
      { venues: ["beykent"], label: "top", title: "Beykent University" },
      { venues: ["beykoz"], label: "right", title: "Beykoz University" },
      { venues: ["dogus"], label: "right", title: "Doğuş University" },
      { venues: ["topkapi"], label: "right", title: "Topkapı University" },
      { venues: ["pirireis"], label: "left", title: "Piri Reis University" },
      { venues: ["iuc"], label: "top", title: "Istanbul University-Cerrahpaşa" }
    ];
    SPOTS.forEach(function (s) {
      var pts = s.venues.map(function (v) { return ip(venues[v].at[0], venues[v].at[1]); });
      var x = pts.reduce(function (a, p) { return a + p[0]; }, 0) / pts.length;
      var y = pts.reduce(function (a, p) { return a + p[1]; }, 0) / pts.length;
      var list = used.filter(function (r) { return s.venues.indexOf(r.venue) >= 0; });
      var n = list.filter(function (r) { return !r.next; }).length;
      var isNext = list.some(function (r) { return r.next; });
      var exact = s.venues.every(function (v) { return venues[v].exact; });
      var hotel = venues[s.venues[0]].type === "hotel";
      var r = 9 + 3.2 * Math.sqrt(Math.max(n, 1));
      var g = el("g", { "class": "m-spot" + (isNext ? " next" : "") }, imap);
      el("title", {}, g).textContent = s.venues.map(function (v) { return venues[v].name; }).join(" / ") + ": " +
        list.map(function (x) { return x.year; }).join(", ") + (exact ? "" : " (campus not recorded)");
      if (isNext) el("circle", { "class": "m-next", cx: x, cy: y, r: r + 6 }, g);
      if (hotel) el("rect", { "class": "m-dot", x: x - r * .88, y: y - r * .88, width: r * 1.76, height: r * 1.76 }, g);
      else el("circle", { "class": "m-dot" + (exact ? "" : " approx"), cx: x, cy: y, r: r }, g);
      if (n) text(g, "m-num" + (exact ? "" : " approx"), x, y, "middle", n);
      var off = r + (isNext ? 14 : 8);
      var pos = { left: [x - off, y - 2, "end"], right: [x + off, y - 2, "start"], top: [x, y - off - 18, "middle"], bottom: [x, y + off + 14, "middle"] }[s.label];
      text(g, "m-name sm", pos[0], pos[1], pos[2], isNext ? next.year + " · next" : yearRuns(list.map(function (x) { return x.year; })));
      text(g, "m-years sm", pos[0], pos[1] + 15, pos[2], s.title);
    });

    var ilist = document.getElementById("istanbul-list");
    if (ilist) {
      ilist.innerHTML = used.slice().reverse().map(function (r) {
        var v = venues[r.venue];
        return "<tr" + (r.next ? ' class="next"' : "") + "><td>" + r.year + "</td><td>" + esc(v.name) +
          (v.exact ? "" : ' <span class="muted">(campus not recorded)</span>') + "</td><td>" + esc(v.area) + "</td><td>" +
          (v.side === "Asia" ? "Asian side" : "European side") + "</td></tr>";
      }).join("");
    }
  }

  /* ---------- All congresses ---------- */
  var tbody = document.getElementById("congress-table");
  if (tbody) {
    tbody.innerHTML = rows.slice().reverse().map(function (r) {
      return "<tr" + (r.next ? ' class="next"' : "") + ">" +
        "<td>" + r.year + "</td>" +
        "<td>" + ordinal(r.edition) + "</td>" +
        "<td>" + esc(r.dates.replace(/ \d{4}$/, "")) + ' <span class="muted">' + r.days + "</span></td>" +
        "<td>" + esc(r.city) + (r.online ? ' <span class="muted">(held online)</span>' : "") + "</td>" +
        "<td>" + esc(r.host) + (r.next ? ' <span class="tba">Next</span>' : "") + "</td>" +
        "<td>" + (r.partners ? esc(r.partners).replace(/; /g, "<br>") : '<span class="muted">To be announced</span>') + "</td>" +
        "</tr>";
    }).join("");
  }
})();
