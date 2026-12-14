/* ===== Fill these in ===== */

var OWNER_EMAIL = "josephnouwensheen942@gmail.com";

/* Formspree endpoint (stores client enquiries) */
var FORM_ENDPOINT = "https://formspree.io/f/xeakgbez";
var ACCESS_KEY = "";   /* Web3Forms only. Leave empty for Formspree */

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

function addLink(parent, label, url, ghost){
  var a = document.createElement("a");
  a.className = "btn sm" + (ghost ? " ghost" : "");
  a.textContent = label + " ↗"; a.href = url; a.target = "_blank"; a.rel = "noopener";
  parent.appendChild(a);
}
document.querySelectorAll("[data-links]").forEach(function(el){
  var l = LINKS[el.getAttribute("data-links")] || {};
  if (l.live) addLink(el, "Live website", l.live, false);
  if (l.github) addLink(el, "GitHub", l.github, true);
});
var soc = document.getElementById("soc");
var em = document.createElement("a"); em.className = "btn sm"; em.textContent = "Email me";
em.href = "mailto:" + OWNER_EMAIL; soc.appendChild(em);
SOCIAL.forEach(function(s){ addLink(soc, s.label, s.url, true); });

var f = document.getElementById("f"), done = document.getElementById("done");
var RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function setErr(id, t){ document.getElementById("e-" + id).textContent = t; }
f.addEventListener("submit", function(ev){
  ev.preventDefault();
  var d = new FormData(f);
  var desc = (d.get("desc") || "").trim(), name = (d.get("name") || "").trim(), email = (d.get("email") || "").trim();
  setErr("desc", desc ? "" : "Add a short description of what you need.");
  setErr("name", name ? "" : "Enter your name.");
  setErr("email", RX.test(email) ? "" : "Enter a valid email address.");
  if (!desc || !name || !RX.test(email)) return;
  var phone = (d.get("phone") || "").trim();
  var text = "Hi Joseph, I’d like a website.\n\nType: " + d.get("type") + "\nBudget: " + d.get("budget") +
    "\nTimeline: " + d.get("when") + "\n\n" + desc + "\n\nName: " + name + "\nEmail: " + email + (phone ? "\nPhone: " + phone : "");
  document.getElementById("msg").textContent = text;
  document.getElementById("mail").href = "mailto:" + OWNER_EMAIL + "?subject=" + encodeURIComponent("Website enquiry from " + name) + "&body=" + encodeURIComponent(text);
  if (d.get("website")) { show("sent"); return; }
  if (!FORM_ENDPOINT) { show("email"); return; }
  var btn = f.querySelector("button[type=submit]");
  btn.disabled = true; btn.textContent = "Sending…";
  var payload = { subject: "Website enquiry from " + name, name: name, email: email, phone: phone,
    type: d.get("type"), budget: d.get("budget"), timeline: d.get("when"), message: desc };
  if (ACCESS_KEY) payload.access_key = ACCESS_KEY;
  fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
    .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ show(r.ok && j.success !== false ? "sent" : "failed"); }); })
    .catch(function(){ show("failed"); })
    .then(function(){ btn.disabled = false; btn.textContent = "Send my brief"; });
});
function show(state){
  var sent = state === "sent";
  document.getElementById("dt").textContent = sent ? "Thanks, I’ve got your brief" : "Your brief is ready";
  document.getElementById("dp").textContent = sent ? "I’ll get back to you soon."
    : state === "failed" ? "Something went wrong sending it automatically. Please send it to me by email instead."
    : "Send it to me by email and I’ll get back to you soon.";
  document.getElementById("msg").style.display = sent ? "none" : "block";
  document.getElementById("acts").style.display = sent ? "none" : "flex";
  if (sent) f.reset();
  f.style.display = "none"; done.style.display = "block"; done.focus();
}
document.getElementById("again").addEventListener("click", function(){ done.style.display = "none"; f.style.display = "grid"; });
document.getElementById("copy").addEventListener("click", function(){
  var out = document.getElementById("copied"), t = document.getElementById("msg").textContent;
  var fail = function(){ out.textContent = "Couldn’t copy. Select the text above and copy it."; };
  try { navigator.clipboard.writeText(t).then(function(){ out.textContent = "Copied."; }, fail); } catch (e) { fail(); }
});
