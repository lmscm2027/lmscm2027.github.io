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
    ["previous-congresses.html", "Previous Congresses"],
    ["contact.html", "Contact"]
  ];

  var here = location.pathname.split("/").pop() || "index.html";

  var links = NAV.map(function (item) {
    var current = item[0] === here ? ' aria-current="page"' : "";
    return '<a href="' + item[0] + '"' + current + ">" + item[1] + "</a>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) {
    header.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">LM-SCM <span>2027</span></a>' +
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
