/* LM-SCM 2027 — shared header and footer.
   Edit the NAV list below to add, remove or rename pages in the menu. */

(function () {
  var NAV = [
    ["index.html", "Home"],
    ["call-for-papers.html", "Call for Papers"],
    ["dates.html", "Important Dates"],
    ["committees.html", "Committees"],
    ["submission.html", "Submission"],
    ["registration.html", "Registration"],
    ["venue.html", "Venue & Travel"],
    ["contact.html", "Contact"]
  ];

  var here = location.pathname.split("/").pop() || "index.html";

  var links = NAV.map(function (item) {
    var current = item[0] === here ? ' aria-current="page"' : "";
    return '<a href="' + item[0] + '"' + current + ">" + item[1] + "</a>";
  }).join("");

  var logo =
    '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#e8a33d"/>' +
    '<path d="M8 22 16 9l8 13" fill="none" stroke="#0d2438" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="8" cy="22" r="2.8" fill="#0d2438"/><circle cx="16" cy="9" r="2.8" fill="#0d2438"/><circle cx="24" cy="22" r="2.8" fill="#0d2438"/></svg>';

  var header = document.getElementById("site-header");
  if (header) {
    header.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">' + logo + "<span>LM-SCM <span>2027</span></span></a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links + "</nav>" +
      "</div></header>";

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="cols3">' +
      "<div><h4>LM-SCM 2027</h4><p>International Logistics and Supply Chain Congress<br>September 2027 · Istanbul, Türkiye</p></div>" +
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
