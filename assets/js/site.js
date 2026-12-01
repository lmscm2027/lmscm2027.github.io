/* LM-SCM 2027 — shared header and footer.
   Edit the NAV list below to add, remove or rename pages in the menu. */

(function () {
  /* Each entry is either a page ["file.html", "Label"] or a group
     ["Group label", [pages...]] shown as a dropdown. The logo links to Home. */
  var NAV = [
    ["Papers", [
      ["call-for-papers.html", "Call for Papers"],
      ["submission.html", "Submission"],
      ["dates.html", "Important Dates"]
    ]],
    ["Attend", [
      ["registration.html", "Registration"],
      ["venue.html", "Venue & Travel"]
    ]],
    ["About", [
      ["committees.html", "Committees"],
      ["previous-congresses.html", "Previous Congresses"]
    ]],
    ["contact.html", "Contact"]
  ];

  var here = location.pathname.split("/").pop() || "index.html";

  function link(item) {
    var current = item[0] === here ? ' aria-current="page"' : "";
    return '<a href="' + item[0] + '"' + current + ">" + item[1] + "</a>";
  }

  var items = NAV.map(function (item, i) {
    if (!Array.isArray(item[1])) return '<li class="nav-item">' + link(item) + "</li>";
    var active = item[1].some(function (p) { return p[0] === here; });
    var id = "nav-group-" + i;
    return '<li class="nav-item has-menu' + (active ? " active" : "") + '">' +
      '<button class="nav-group" type="button" aria-expanded="false" aria-controls="' + id + '">' +
      item[0] + '<span class="caret" aria-hidden="true"></span></button>' +
      '<ul class="nav-menu" id="' + id + '">' +
      item[1].map(function (p) { return "<li>" + link(p) + "</li>"; }).join("") +
      "</ul></li>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) {
    header.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html"' + (here === "index.html" ? ' aria-current="page"' : "") +
      '>LM-SCM <span>2027</span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav" aria-label="Main"><ul class="nav-list">' + items + "</ul></nav>" +
      "</div></header>";

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    var groups = Array.prototype.slice.call(nav.querySelectorAll(".nav-group"));

    function closeGroups(except) {
      groups.forEach(function (g) {
        if (g !== except) g.setAttribute("aria-expanded", "false");
      });
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    groups.forEach(function (g) {
      g.addEventListener("click", function () {
        var open = g.getAttribute("aria-expanded") !== "true";
        closeGroups(g);
        g.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) closeGroups();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var openGroup = groups.filter(function (g) { return g.getAttribute("aria-expanded") === "true"; })[0];
      closeGroups();
      if (openGroup) openGroup.focus();
    });
    nav.addEventListener("focusout", function (e) {
      if (!nav.contains(e.relatedTarget)) closeGroups();
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<p class="foot-brand">LM-SCM <span>2027</span></p>' +
      '<div class="cols3">' +
      "<div><h4>Congress</h4><p>International Logistics and Supply Chain Congress<br>14–15 October 2027 · Istanbul, Türkiye</p></div>" +
      "<div><h4>Host</h4><p>Department of Industrial Engineering<br>Istanbul University-Cerrahpaşa</p></div>" +
      "<div><h4>Quick links</h4><ul>" +
      '<li><a href="call-for-papers.html">Call for Papers</a></li>' +
      '<li><a href="dates.html">Important Dates</a></li>' +
      '<li><a href="registration.html">Registration</a></li>' +
      '<li><a href="contact.html">Contact</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<p class="legal">© 2027 LM-SCM Organizing Committee. Details on this site are updated as they are confirmed.</p>' +
      "</div></footer>";
  }
})();
