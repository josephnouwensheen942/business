
/* ===== Fill these in ===== */

var OWNER_EMAIL = "josephnouwensheen942@email.com";

var LINKS = {
  exo: {
    live: "https://josephnouwensheen942.github.io/exoplanetexplorer",
    github: "https://github.com/josephnouwensheen942/exoplanetexplorer/"
  },
  yoga: {
    live: "https://josephnouwensheen942.github.io/Dr.Aannsmol/"
  }
};

var SOCIAL = [
  {label:"Instagram", url:"https://instagram.com/jnouwen.sheen"},
  {label:"GitHub", url:"https://github.com/josephnouwensheen942"}
];

/* ========================= */

function addLink(parent, label, url, ghost) {
  var a = document.createElement("a");

  a.className = "btn sm" + (ghost ? " ghost" : "");
  a.textContent = label + " ↗";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";

  parent.appendChild(a);
}

/* Project links */

document.querySelectorAll("[data-links]").forEach(function(el) {
  var l = LINKS[el.getAttribute("data-links")] || {};

  if (l.live) {
    addLink(el, "Live website", l.live, false);
  }

  if (l.github) {
    addLink(el, "GitHub", l.github, true);
  }
});

/* Social links and email */

var soc = document.getElementById("soc");

var em = document.createElement("a");
em.className = "btn sm";
em.textContent = "Email me";
em.href = "mailto:" + OWNER_EMAIL;

soc.appendChild(em);

SOCIAL.forEach(function(s) {
  addLink(soc, s.label, s.url, true);
});

/* Contact form */

var f = document.getElementById("f");
var done = document.getElementById("done");

var RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setErr(id, t) {
  document.getElementById("e-" + id).textContent = t;
}

f.addEventListener("submit", function(ev) {
  ev.preventDefault();

  var d = new FormData(f);

  var desc = (d.get("desc") || "").trim();
  var name = (d.get("name") || "").trim();
  var email = (d.get("email") || "").trim();

  setErr("desc", desc ? "" : "Add a short description of what you need.");
  setErr("name", name ? "" : "Enter your name.");
  setErr("email", RX.test(email) ? "" : "Enter a valid email address.");

  if (!desc || !name || !RX.test(email)) return;

  var phone = (d.get("phone") || "").trim();

  var text =
    "Hi Joseph, I’d like a website.\n\n" +
    "Type: " + d.get("type") +
    "\nBudget: " + d.get("budget") +
    "\nTimeline: " + d.get("when") +
    "\n\n" + desc +
    "\n\nName: " + name +
    "\nEmail: " + email +
    (phone ? "\nPhone: " + phone : "");

  document.getElementById("msg").textContent = text;

  document.getElementById("mail").href =
    "mailto:" + OWNER_EMAIL +
    "?subject=" + encodeURIComponent("Website enquiry from " + name) +
    "&body=" + encodeURIComponent(text);

  f.style.display = "none";
  done.style.display = "block";
  done.focus();
});

/* Edit brief */

document.getElementById("again").addEventListener("click", function() {
  done.style.display = "none";
  f.style.display = "grid";
});

/* Copy message */

document.getElementById("copy").addEventListener("click", function() {
  var out = document.getElementById("copied");
  var t = document.getElementById("msg").textContent;

  var fail = function() {
    out.textContent = "Couldn’t copy. Select the text above and copy it.";
  };

  try {
    navigator.clipboard.writeText(t).then(
      function() {
        out.textContent = "Copied.";
      },
      fail
    );
  } catch (e) {
    fail();
  }
});
