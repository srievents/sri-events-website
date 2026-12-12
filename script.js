(function(){
  var WA = "917904734717";
  var $ = function(s){ return document.querySelector(s); };
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  var toggle = $("#navToggle"), menu = $("#menu");
  if (toggle && menu) {
    var setMenu = function(open){
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function(){ setMenu(!menu.classList.contains("open")); });
    menu.addEventListener("click", function(e){ if (e.target.closest("a")) setMenu(false); });
  }

  document.querySelectorAll(".copy").forEach(function(b){
    b.addEventListener("click", function(){
      var v = b.getAttribute("data-copy"), old = b.textContent;
      function done(t){ b.textContent = t; setTimeout(function(){ b.textContent = old; }, 1600); }
      function fallback(){
        try {
          var ta = document.createElement("textarea"); ta.value = v; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta);
          done(ok ? "Copied" : "Select text");
        } catch (e) { done("Select text"); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(function(){ done("Copied"); }, fallback);
      } else { fallback(); }
    });
  });

  var form = $("#enqForm");
  if (!form) return;
  var typeSel = $("#fType"), status = $("#status"), mail = $("#mailLink"), dateEl = $("#fDate");
  try { dateEl.min = new Date().toISOString().slice(0, 10); } catch (e) {}
  var nice = function(d){ var p = (d || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : d; };
  var v = function(id){ return ($(id).value || "").trim(); };
  var build = function(){
    var lines = ["Hi Sri Events, I would like to enquire about " + typeSel.value + "."];
    if (v("#fDate")) lines.push("Date: " + nice(v("#fDate")));
    if (v("#fPlace")) lines.push("Venue: " + v("#fPlace"));
    if (v("#fGuests")) lines.push("Guests: " + v("#fGuests"));
    if (v("#fBudget")) lines.push("Budget: " + v("#fBudget"));
    if (v("#fMsg")) lines.push("Requirements: " + v("#fMsg"));
    if (v("#fName")) lines.push("Name: " + v("#fName"));
    if (v("#fPhone")) lines.push("Phone: " + v("#fPhone"));
    return lines.join("\n");
  };
  var refresh = function(){
    mail.href = "mailto:srievents22@gmail.com?subject=" + encodeURIComponent("Event enquiry: " + typeSel.value) + "&body=" + encodeURIComponent(build());
  };
  form.addEventListener("input", refresh); form.addEventListener("change", refresh); refresh();
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#fName").value.trim(), phone = $("#fPhone").value.trim();
    if (!name || !phone) {
      status.textContent = "Please add your name and phone number so we can reach you.";
      (name ? $("#fPhone") : $("#fName")).focus();
      return;
    }
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(build());
    var w = null;
    try { w = window.open(url, "_blank", "noopener"); } catch (err) {}
    status.innerHTML = "";
    if (w) { status.textContent = "WhatsApp is opening with your details. Press send there to reach us."; }
    else {
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open WhatsApp with your message";
      status.appendChild(a);
    }
  });
})();
