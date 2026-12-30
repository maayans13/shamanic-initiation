(function () {
  var lang = (document.documentElement.lang || "he").slice(0, 2) === "en" ? "en" : "he";

  // All interface text in both languages. Page content lives in the HTML pages and data files.
  var T = {
    he: {
      nav: [
        ["initiation.html", "חניכה שמאנית"], ["activities.html", "פעילויות קרובות"], ["journeys.html", "מסעות"], ["courses.html", "קורסים"], ["ceremonies.html", "טקסים"],
        ["about.html", "אודות"], ["gallery.html", "גלריה"], ["shop.html", "חנות"], ["contact.html", "צרו קשר"]
      ],
      more: [["articles.html", "מאמרים"]],
      name: "שמואל שאול", sub: "חניכה שמאנית", menu: "תפריט", close: "סגירה", navLabel: "ניווט ראשי",
      fNav: "ניווט", fContact: "יצירת קשר", place: "מושב עופר, או ברחבי העולם", rights: "כל הזכויות שמורות.",
      switchLabel: "EN", switchTitle: "English",
      months: ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"],
      details: "פרטים והרשמה", toPage: "לעמוד המסע", comingK: "מסע קרוב", routeH: "המסלול", joinH: "רוצים להצטרף?", actAll: "הכל", actTypes: { journey: "מסע", course: "קורס", workshop: "סדנה", ceremony: "טקס", event: "מפגש" }, actTypesPl: { journey: "מסעות", course: "קורסים", workshop: "סדנאות", ceremony: "טקסים", event: "מפגשים" }, pastK: "מסעות שהיו", prevJ: "המסע הקודם", nextJ: "המסע הבא", more2: "להמשך הקריאה", less: "סגירה", emptyEvents: "המסעות והאירועים הבאים יפורסמו כאן בקרוב.",
      emptyLink: "רוצים לשמוע ראשונים? השאירו פרטים", next: "המסע הבא", allJourneys: "לכל המסעות", inMonth: "ב",
      read: "לקריאה", articles: "מאמרים", allArticles: "לכל המאמרים", image: "תמונה",
      formError: "יש למלא שם, שם משפחה, אימייל ונושא.", formThanks: "תודה! הפנייה התקבלה ונחזור אליכם בהקדם."
    },
    en: {
      nav: [
        ["initiation.html", "Initiation"], ["activities.html", "Upcoming"], ["journeys.html", "Journeys"], ["courses.html", "Courses"], ["ceremonies.html", "Ceremonies"],
        ["about.html", "About"], ["gallery.html", "Gallery"], ["shop.html", "Shop"], ["contact.html", "Contact"]
      ],
      more: [["articles.html", "Articles"]],
      name: "Shmuel Shaul", sub: "Shamanic Initiation", menu: "Menu", close: "Close", navLabel: "Main navigation",
      fNav: "Explore", fContact: "Contact", place: "Moshav Ofer, Israel, or anywhere in the world", rights: "All rights reserved.",
      switchLabel: "עב", switchTitle: "עברית",
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      details: "Details and booking", toPage: "The journey page", comingK: "Coming journey", routeH: "The route", joinH: "Would you like to join?", actAll: "All", actTypes: { journey: "Journey", course: "Course", workshop: "Workshop", ceremony: "Ceremony", event: "Gathering" }, actTypesPl: { journey: "Journeys", course: "Courses", workshop: "Workshops", ceremony: "Ceremonies", event: "Gatherings" }, pastK: "Past journeys", prevJ: "Previous journey", nextJ: "Next journey", more2: "Read more", less: "Close", emptyEvents: "Upcoming journeys and events will be announced here soon.",
      emptyLink: "Want to hear first? Leave your details", next: "Next journey", allJourneys: "All journeys", inMonth: "",
      read: "Read", articles: "Articles", allArticles: "All articles", image: "Photo",
      formError: "Please fill in your first name, last name, email and subject.", formThanks: "Thank you! Your message was received and we'll get back to you soon."
    }
  }[lang];

  var PHONE = "+972546678998";
  var PHONE_INTL = "+972 54-667-8998";
  var EMAIL = "shamanic.initiation@gmail.com";
  // Forms are sent by email through FormSubmit (formsubmit.co) to this address.
  // The very first message sends an activation email to this inbox: click "Activate Form" there once.
  var FORM_TO = "https://formsubmit.co/ajax/" + EMAIL;
  function sendForm(fields, subject, done) {
    fields._subject = subject;
    fields._template = "table";
    fields._captcha = "false";
    fields["עמוד / page"] = location.href.split("#")[0];
    fetch(FORM_TO, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(fields) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { done(r.ok && String(j.success) !== "false"); }); })
      .catch(function () { done(false); });
  }
  // Social links: replace "#" with the real profile addresses
  var INSTAGRAM = "https://www.instagram.com/shmuelshaul/";
  var FACEBOOK = "https://www.facebook.com/shmuel.shaul";
  var RADIO = "https://radio.eol.co.il/allbroadcasters/shmuel-shaul/";
  var SPOTIFY = "https://open.spotify.com/show/58RBSZP0op3fufgal2pc6q";
  var page = document.body.getAttribute("data-page") || "index.html";
  var switchHref = lang === "he" ? "en/" + page : "../" + page;

  // ---------- Header ----------
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap">' +
      '<a class="brand" href="index.html"><img class="brand-logo" src="' + (lang === "en" ? "../" : "") + 'assets/img/logo-clay.png" alt="" aria-hidden="true"><span class="brand-text"><span class="brand-name">' + T.sub + '</span><span class="brand-sub">' + T.name + "</span></span></a>" +
      '<nav class="nav" id="main-nav" aria-label="' + T.navLabel + '">' +
      T.nav.map(function (n) {
        return '<a href="' + n[0] + '"' + (n[0] === "contact.html" ? ' class="nav-cta"' : "") + (n[0] === page || (page === "journey.html" && n[0] === "journeys.html") ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
      }).join("") +
      "</nav>" +
      '<div class="header-tools">' +
      '<div class="lang-switch" role="group" aria-label="Language / שפה">' +
      '<span class="lang-current" aria-current="true">' + (lang === "he" ? "עב" : "EN") + "</span>" +
      '<span class="lang-divider" aria-hidden="true"></span>' +
      '<a class="lang-other" href="' + switchHref + '" hreflang="' + (lang === "he" ? "en" : "he") + '" lang="' + (lang === "he" ? "en" : "he") + '" title="' + T.switchTitle + '">' + T.switchLabel + "</a>" +
      "</div>" +
      '<button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="main-nav">' + T.menu + "</button>" +
      "</div></div>";
    // keep the same journey or article when switching language
    var other = header.querySelector(".lang-other");
    var syncHash = function () { other.setAttribute("href", switchHref + location.hash); };
    syncHash(); window.addEventListener("hashchange", syncHash);
    var btn = document.getElementById("menu-btn");
    var nav = document.getElementById("main-nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? T.close : T.menu;
    });
  }

  // ---------- Footer (photo background, details and a sign-up panel) ----------
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer photo-footer";
    var phone = PHONE;
    var F = lang === "he"
      ? { join: "הצטרפו למעגל", email: "אימייל", btn: "הצטרפות לקהילה", note: "היו הראשונים לשמוע על מסעות חדשים, תאריכים קרובים ועוד.", place: "מושב עופר · ובכל רחבי העולם" }
      : { join: "Join the circle", email: "Email", btn: "Join the community", note: "Be the first to hear about new journeys, upcoming dates and more.", place: "Moshav Ofer, Israel · and around the world" };
    footer.innerHTML =
      '<div class="wrap footer-main">' +
        '<div class="footer-id">' +
          '<span class="footer-emblem" aria-hidden="true"></span>' +
          '<span class="footer-title">' + T.sub + "</span>" +
          '<span class="footer-name">' + T.name + "</span>" +
          '<p class="footer-place">' + F.place + "</p>" +
          '<p class="footer-contact"><a href="mailto:' + EMAIL + '">' + EMAIL + '</a><a href="tel:+972546678998" dir="ltr">' + phone + "</a></p>" +
          '<p class="footer-social">' +
            '<a href="' + INSTAGRAM + '" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg></a>' +
            '<a href="' + FACEBOOK + '" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="currentColor"/><path d="M13.3 20.4v-6.1h2.1l.3-2.5h-2.4v-1.6c0-.7.2-1.2 1.2-1.2h1.3V6.8c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H8.6v2.5h2.1v6.1z" fill="#2a2f38"/></svg></a>' +
            '<a href="' + SPOTIFY + '" target="_blank" rel="noopener" aria-label="Spotify" title="Spotify"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="currentColor"/><g fill="none" stroke="#2a2f38" stroke-linecap="round"><path d="M6.6 9.3c3.6-1.1 7.9-.8 11 1" stroke-width="1.9"/><path d="M7.2 12.4c3-.8 6.3-.5 8.9 1" stroke-width="1.6"/><path d="M7.8 15.3c2.4-.6 4.8-.4 6.9.8" stroke-width="1.3"/></g></svg></a>' +
            '<a href="' + RADIO + '" target="_blank" rel="noopener" aria-label="' + (lang === "he" ? "רדיו מהות החיים" : "Radio Mahut HaChayim") + '" title="' + (lang === "he" ? "רדיו מהות החיים" : "Radio Mahut HaChayim") + '"><img src="' + (lang === "en" ? "../" : "") + 'assets/img/radio-logo.png" width="30" height="30" alt=""></a>' +
          '</p>' +
          '<nav class="footer-nav" aria-label="' + T.fNav + '"><ul class="footer-links">' +
          T.nav.concat(T.more).map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") +
          "</ul></nav>" +
        "</div>" +
        '<div class="footer-signup">' +
          "<h2>" + F.join + "</h2>" +
          '<form class="circle-form" novalidate>' +
            '<label for="footer-email">' + F.email + " *</label>" +
            '<div class="signup-row"><input id="footer-email" type="email" required placeholder="name@example.com" autocomplete="email"' + (lang === "he" ? ' dir="ltr"' : "") + ">" +
            '<button type="submit" class="pill">' + F.btn + "</button></div>" +
          "</form>" +
          '<p class="signup-note">' + F.note + "</p>" +
          '<p class="form-msg circle-msg" role="status"></p>' +
        "</div>" +
      "</div>" +
      '<div class="wrap footer-bottom"><span>© ' + new Date().getFullYear() + " " + T.name + ". " + T.rights + "</span>" + moonHTML() + "</div>";
  }

  // ---------- Today's moon (computed from the date, no outside service) ----------
  function moonHTML() {
    var syn = 29.530588853;
    var age = ((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % syn;
    if (age < 0) age += syn;
    var f = age / syn; // 0 new, .5 full
    var names = lang === "en"
      ? ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"]
      : ["מולד הירח", "סהר מתמלא", "רבע ראשון", "ירח מתמלא", "ירח מלא", "ירח מתמעט", "רבע אחרון", "סהר מתמעט"];
    var idx = Math.floor(f * 8 + 0.5) % 8;
    // lit part drawn as two arcs: outer edge + terminator ellipse
    var r = 9, k = Math.cos(2 * Math.PI * f), wax = f < 0.5;
    var rx = Math.abs(k) * r, sweepOuter = wax ? 1 : 0;
    var sweepTerm = (k > 0) === wax ? 0 : 1;
    var path = idx === 0 ? "" : '<path d="M10 1 A' + r + " " + r + " 0 0 " + sweepOuter + " 10 19 A" + rx.toFixed(2) + " " + r + " 0 0 " + sweepTerm + ' 10 1 Z" fill="currentColor"/>';
    var svg = '<svg class="moon-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="0.8" opacity=".7"/>' + path + "</svg>";
    return '<span class="footer-moon">' + svg + '<span class="moon-label">' + (lang === "en" ? "Today's moon" : "הירח היום") + ':</span> <span class="moon-name">' + names[idx] + "</span></span>";
  }

  // ---------- Words that light up when the line comes into view ----------
  (function () {
    var lines = document.querySelectorAll(".glow-line");
    if (!lines.length) return;
    lines.forEach(function (p) {
      p.querySelectorAll(".gw").forEach(function (w, i) { w.style.transitionDelay = (0.35 + i * 0.45) + "s"; });
    });
    if (!("IntersectionObserver" in window)) { lines.forEach(function (p) { p.classList.add("lit"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("lit"); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    lines.forEach(function (p) { io.observe(p); });
  })();

  // ---------- Events ----------
  // link to the contact page that fills in the subject
  function contactFor(title) {
    return "contact.html?subject=" + encodeURIComponent((lang === "he" ? "פרטים והרשמה: " : "Details and booking: ") + title);
  }
  // the journey's own page: a dedicated page if it has one, otherwise journey.html#id
  function pageOf(e) { return e.page ? e.page : "journey.html#" + e.id; }
  function parse(d) { var p = d.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var events = (window.EVENTS || []).slice().sort(function (a, b) { return parse(a.date) - parse(b.date); });
  var upcoming = events.filter(function (e) { return parse(e.date) >= today; });
  var past = events.filter(function (e) { return parse(e.date) < today; }).reverse();

  function eventRow(e, isPast) {
    var dt = parse(e.date);
    return '<article class="event' + (isPast ? " past" : "") + '">' +
      '<div class="event-date"><span class="d">' + dt.getDate() + '</span><span class="m">' + T.months[dt.getMonth()] + " " + dt.getFullYear() + "</span></div>" +
      "<div><h3>" + e.title + '</h3><p class="where">' + e.place + (e.description ? " · " + e.description : "") + "</p></div>" +
      (isPast ? "" : '<a class="btn btn-ghost" href="' + (e.link && e.link !== "contact.html" ? e.link : contactFor(e.title)) + '">' + T.details + "</a>") +
      "</article>";
  }
  var IMG = (lang === "en" ? "../" : "") + "assets/img/";
  function paras(list) {
    return list.map(function (t) { return t.indexOf("## ") === 0 ? "<h4>" + t.slice(3) + "</h4>" : "<p>" + t + "</p>"; }).join("");
  }
  function moreBlock(rest) {
    if (!rest.length) return "";
    return '<details class="jr-more"><summary><span class="open">' + T.more2 + '</span><span class="shut">' + T.less + "</span></summary>" + paras(rest) + "</details>";
  }
  // Full journey with photo and story (used when an event has a body)
  function journeyFeature(e, i) {
    var dt = parse(e.date);
    var when = e.dates || (dt.getDate() + " " + T.months[dt.getMonth()] + " " + dt.getFullYear());
    return '<article class="jr-feature' + (i % 2 ? " flip" : "") + '">' +
      (e.photo ? '<figure class="jr-photo">' + (e.id ? '<a href="journey.html#' + e.id + '">' : "") + '<img src="' + IMG + e.photo + '.jpg" alt="" loading="lazy"' + (e.photoPos ? ' style="object-position:' + e.photoPos + '"' : "") + '>' + (e.id ? "</a>" : "") + '</figure>' : "") +
      '<div class="jr-text"><p class="jr-when">' + when + (e.place ? '<span class="sep">·</span>' + e.place : "") + "</p>" +
      "<h3>" + (e.id ? '<a class="jr-title-link" href="journey.html#' + e.id + '">' + e.title + "</a>" : e.title) + "</h3>" + paras(e.body) +
      '<div class="jr-actions"><a class="btn btn-ghost" href="' + (e.id ? pageOf(e) : (e.link && e.link !== "contact.html" ? e.link : contactFor(e.title))) + '">' + T.details + "</a></div></div></article>";
  }
  var upEl = document.getElementById("events-upcoming");
  if (upEl && upEl.hasAttribute("data-journeys")) {
    var ups = upcoming.filter(function (e) { return e.body; });
    upEl.className = "jr-features";
    upEl.innerHTML = ups.length ? ups.map(journeyFeature).join("")
      : '<div class="empty-note"><p>' + T.emptyEvents + '</p><a class="link-arrow" href="contact.html">' + T.emptyLink + "</a></div>";
    // wide photos get the full width above their text, uncropped
    upEl.querySelectorAll(".jr-photo img").forEach(function (im) {
      var mark = function () { if (im.naturalWidth > im.naturalHeight * 1.15) im.closest(".jr-feature").classList.add("wide"); };
      if (im.complete && im.naturalWidth) mark(); else im.addEventListener("load", mark);
    });
    upEl = null;
  }
  // ---------- Courses and workshops ----------
  var crs = window.COURSES || [];
  var clEl = document.getElementById("courses-long");
  if (clEl) {
    clEl.innerHTML = crs.filter(function (c) { return c.type === "course"; }).map(function (c, i) {
      return '<article class="cr-row"><div class="cr-head"><span class="cr-num">' + ("0" + (i + 1)).slice(-2) + "</span><h3>" + c.title + "</h3></div>" +
        '<div class="cr-body">' + paras(c.body.slice(0, 1)) + moreBlock(c.body.slice(1)) + "</div></article>";
    }).join("");
  }
  var wsEl = document.getElementById("courses-workshops");
  if (wsEl) {
    wsEl.innerHTML = crs.filter(function (c) { return c.type === "workshop"; }).map(function (c) {
      return '<article class="ws-card"><span class="ws-mark" aria-hidden="true"></span><h3>' + c.title + "</h3>" + paras(c.body.slice(0, 1)) + moreBlock(c.body.slice(1)) + "</article>";
    }).join("");
  }
  // ---------- Upcoming activities page ----------
  var actEl = document.getElementById("activities");
  if (actEl) {
    var actFilter = document.getElementById("act-filter");
    var types = [];
    upcoming.forEach(function (e) { var t = e.type || "event"; if (types.indexOf(t) < 0) types.push(t); });
    var actRow = function (e) {
      var dt = parse(e.date), t = e.type || "event";
      var href = t === "journey" ? (e.id ? pageOf(e) : "journeys.html") : (e.link && e.link !== "contact.html" ? e.link : contactFor(e.title));
      return '<article class="act-row" data-type="' + t + '">' +
        '<div class="act-date"><span class="d">' + dt.getDate() + '</span><span class="m">' + T.months[dt.getMonth()] + " " + dt.getFullYear() + "</span></div>" +
        '<div class="act-info"><span class="act-tag">' + (T.actTypes[t] || t) + "</span><h3>" + e.title + "</h3>" +
        '<p class="act-meta">' + (e.dates ? e.dates : "") + (e.dates && e.place ? '<span class="sep">·</span>' : "") + (e.place || "") + "</p>" +
        (e.description ? '<p class="act-desc">' + e.description + "</p>" : "") +
        (e.route ? '<p class="act-route">' + e.route + "</p>" : "") + "</div>" +
        '<a class="btn btn-ghost" href="' + href + '">' + T.details + "</a></article>";
    };
    actEl.innerHTML = upcoming.length ? upcoming.map(actRow).join("")
      : '<div class="empty-note"><p>' + T.emptyEvents + '</p><a class="link-arrow" href="contact.html">' + T.emptyLink + "</a></div>";
    var soonEl = document.getElementById("soon-list");
    if (soonEl) {
      var soon = window.SOON || [];
      if (soon.length) soonEl.innerHTML = soon.map(function (w) {
        return '<article class="soon-card"><span class="ws-mark" aria-hidden="true"></span><span class="act-tag">' + (T.actTypes[w.type] || "") + "</span><h3>" + w.title + "</h3>" +
          (w.description ? "<p>" + w.description + "</p>" : "") + '<p class="soon-note">' + (lang === "he" ? "פרטים מלאים ותאריכים בקרוב" : "Full details and dates coming soon") + "</p></article>";
      }).join("");
      else { var sw = document.getElementById("soon-wrap"); if (sw) sw.hidden = true; }
    }
    if (actFilter && types.length > 1) {
      actFilter.innerHTML = ['<button class="on" data-t="all">' + T.actAll + "</button>"].concat(types.map(function (t) {
        return '<button data-t="' + t + '">' + (T.actTypesPl[t] || t) + "</button>";
      })).join("");
      actFilter.addEventListener("click", function (ev) {
        var b = ev.target.closest("button"); if (!b) return;
        actFilter.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
        actEl.querySelectorAll(".act-row").forEach(function (r) { r.hidden = b.dataset.t !== "all" && r.dataset.type !== b.dataset.t; });
      });
    }
  }
  // ---------- 2027 program page ----------
  var pgEl = document.getElementById("program-journeys");
  if (pgEl) {
    var pg = upcoming.filter(function (e) { return e.type === "journey"; });
    pgEl.innerHTML = pg.map(function (e, i) {
      var stops = (e.route || "").split(" · ").filter(Boolean);
      return '<article class="pg-journey' + (i % 2 ? " flip" : "") + '">' +
        '<figure class="pg-photo"><img src="' + IMG + (e.cover || e.photo) + '.jpg" alt="" loading="lazy"><span class="pg-num">' + ("0" + (i + 1)).slice(-2) + "</span></figure>" +
        '<div class="pg-text"><p class="pg-dates">' + (e.dates || "") + "</p><h3>" + e.title + "</h3>" +
        (e.description ? '<p class="pg-lead">' + e.description + "</p>" : "") +
        (stops.length ? '<ul class="pg-stops">' + stops.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "") +
        '<div class="pg-actions"><a class="btn" href="' + (e.id ? pageOf(e) : contactFor(e.title)) + '">' + T.details + "</a></div></div></article>";
    }).join("");
    var pgSoon = document.getElementById("program-workshops");
    if (pgSoon) pgSoon.innerHTML = (window.SOON || []).map(function (w, i) {
      return '<article class="pg-ws"><span class="pg-ws-num">' + ("0" + (i + 1)).slice(-2) + "</span><h3>" + w.title + "</h3>" +
        '<p class="soon-note">' + (lang === "he" ? "פרטים מלאים ותאריכים בקרוב" : "Full details and dates coming soon") + "</p></article>";
    }).join("");
  }
  var PJ = window.PAST_JOURNEYS || [];
  var pjEl = document.getElementById("journeys-past");
  if (pjEl) {
    pjEl.innerHTML = PJ.map(function (j) {
      return '<a class="pj-card" href="journey.html#' + j.id + '">' +
        (j.photo ? '<figure class="pj-photo"><img src="' + IMG + j.photo + '.jpg" alt="" loading="lazy"></figure>' : '<div class="pj-photo pj-blank" aria-hidden="true"><span></span></div>') +
        '<div class="pj-text"><h3>' + j.title + "</h3>" + (j.sub ? '<p class="jr-when">' + j.sub + "</p>" : "") +
        '<p class="pj-excerpt">' + j.body[0] + '</p><span class="link-arrow">' + T.read + "</span></div></a>";
    }).join("");
  }
  // ---------- A single past journey (journey.html#id) ----------
  var jEl = document.getElementById("journey");
  var CJ = upcoming.filter(function (e) { return e.type === "journey" && e.id; });
  var galleryHTML = function (photos) {
    return '<section class="section band-soft jp-gallery-wrap"><div class="wrap"><div class="jp-gallery">' +
      photos.map(function (ph) { return '<button class="jp-shot" data-src="' + IMG + ph + '.jpg"><img src="' + IMG + ph + '.jpg" alt="" loading="lazy"></button>'; }).join("") +
      "</div></div></section>";
  };
  var wireBox = function () {
    var box = document.getElementById("jp-box");
    jEl.querySelectorAll(".jp-shot").forEach(function (b) {
      b.addEventListener("click", function () { box.querySelector("img").src = b.getAttribute("data-src"); box.showModal(); });
    });
    box.addEventListener("click", function () { box.close(); });
  };
  var showComing = function (e) {
    var k = CJ.indexOf(e), prev = CJ[(k - 1 + CJ.length) % CJ.length], next = CJ[(k + 1) % CJ.length];
    var hero = e.cover || e.photo;
    document.title = e.title + " | " + T.name;
    var stops = (e.route || "").split(" · ").filter(Boolean);
    var photos = e.photos || [];
    jEl.innerHTML =
      '<header class="jp-hero"' + (hero ? ' style="background-image:linear-gradient(180deg, rgba(14,18,24,0.15) 0%, rgba(14,18,24,0.25) 45%, rgba(14,16,20,0.78) 100%), url(\'' + IMG + hero + '.jpg\')' + (e.photoPos ? ";background-position:" + e.photoPos : "") + '"' : "") + '>' +
        '<div class="wrap"><span class="kicker">' + T.comingK + "</span><h1>" + e.title + '</h1><p class="lead">' + (e.dates || "") + (e.place ? '<span class="sep">·</span>' + e.place : "") + "</p>" +
        '<div class="hero-actions"><a class="btn" href="' + contactFor(e.title) + '">' + T.details + "</a></div></div></header>" +
      '<section class="section"><div class="wrap jp-body">' + paras(e.body || []) +
        (stops.length ? '<h2 class="jp-route-h">' + T.routeH + '</h2><ul class="pg-stops">' + stops.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "") +
      "</div></section>" +
      (photos.length ? galleryHTML(photos) : "") +
      '<section class="section quiet-line jp-join"><div class="wrap" style="display:grid;gap:18px;justify-items:center;text-align:center">' +
        '<span class="mark" aria-hidden="true"></span><h2>' + T.joinH + "</h2><p class=\"jp-join-meta\"><strong>" + e.title + "</strong>" + (e.dates ? "<span>" + e.dates + "</span>" : "") + "</p>" +
        '<a class="btn" href="' + contactFor(e.title) + '">' + T.details + "</a></div></section>" +
      (CJ.length > 1 ? '<nav class="wrap jp-nav"><a class="jp-prev" href="' + pageOf(prev) + '"><small>' + T.prevJ + "</small>" + prev.title + '</a>' +
        '<a class="jp-all" href="journeys.html">' + T.allJourneys + '</a>' +
        '<a class="jp-next" href="' + pageOf(next) + '"><small>' + T.nextJ + "</small>" + next.title + "</a></nav>" : "") +
      '<dialog class="jp-box" id="jp-box"><button class="jp-x" aria-label="' + T.close + '">×</button><img alt=""></dialog>';
    wireBox();
    window.scrollTo(0, 0);
  };
  if (jEl && (PJ.length || CJ.length)) {
    var showJ = function () {
      var id = location.hash.replace("#", "");
      var c = CJ.filter(function (x) { return x.id === id; })[0];
      if (c || !PJ.length) { showComing(c || CJ[0]); return; }
      var k = 0;
      PJ.forEach(function (x, n) { if (x.id === id) k = n; });
      var j = PJ[k], prev = PJ[(k - 1 + PJ.length) % PJ.length], next = PJ[(k + 1) % PJ.length];
      document.title = j.title + " | " + T.name;
      var photos = j.photos || (j.photo ? [j.photo] : []);
      jEl.innerHTML =
        '<header class="jp-hero"' + (j.photo ? ' style="background-image:linear-gradient(180deg, rgba(14,18,24,0.15) 0%, rgba(14,18,24,0.25) 45%, rgba(14,16,20,0.75) 100%), url(\'' + IMG + j.photo + '.jpg\')"' : "") + '>' +
          '<div class="wrap"><span class="kicker">' + T.pastK + "</span><h1>" + j.title + "</h1>" + (j.sub ? '<p class="lead">' + j.sub + "</p>" : "") + "</div></header>" +
        '<section class="section"><div class="wrap jp-body">' + paras(j.body) + "</div></section>" +
        (photos.length > 1 ? '<section class="section band-soft jp-gallery-wrap"><div class="wrap"><div class="jp-gallery">' +
          photos.map(function (ph) { return '<button class="jp-shot" data-src="' + IMG + ph + '.jpg"><img src="' + IMG + ph + '.jpg" alt="" loading="lazy"></button>'; }).join("") +
          "</div></div></section>" : "") +
        '<nav class="wrap jp-nav"><a class="jp-prev" href="journey.html#' + prev.id + '"><small>' + T.prevJ + "</small>" + prev.title + '</a>' +
          '<a class="jp-all" href="journeys.html">' + T.allJourneys + '</a>' +
          '<a class="jp-next" href="journey.html#' + next.id + '"><small>' + T.nextJ + "</small>" + next.title + "</a></nav>" +
        '<dialog class="jp-box" id="jp-box"><button class="jp-x" aria-label="' + T.close + '">×</button><img alt=""></dialog>';
      var box = document.getElementById("jp-box");
      jEl.querySelectorAll(".jp-shot").forEach(function (b) {
        b.addEventListener("click", function () { box.querySelector("img").src = b.getAttribute("data-src"); box.showModal(); });
      });
      box.addEventListener("click", function () { box.close(); });
      window.scrollTo(0, 0);
    };
    showJ();
    window.addEventListener("hashchange", showJ);
  }

  if (upEl) {
    upEl.innerHTML = upcoming.length
      ? upcoming.map(function (e) { return eventRow(e, false); }).join("")
      : '<div class="empty-note"><p>' + T.emptyEvents + '</p><a class="link-arrow" href="contact.html">' + T.emptyLink + "</a></div>";
  }
  var pastEl = document.getElementById("events-past");
  if (pastEl) pastEl.innerHTML = past.map(function (e) { return eventRow(e, true); }).join("");
  var pastWrap = document.getElementById("past-wrap");
  if (pastWrap && !past.length) pastWrap.hidden = true;

  var nextEl = document.getElementById("next-event");
  if (nextEl) {
    var journeysAhead = upcoming.filter(function (e) { return e.type === "journey"; });
    if (!journeysAhead.length) journeysAhead = upcoming.slice(0, 1);
    var bandImg = document.querySelector("#next-band .ph img");
    var ni = 0;
    var showNext = function (i, animate) {
      ni = (i + journeysAhead.length) % journeysAhead.length;
      var n = journeysAhead[ni];
      var nd = parse(n.date);
      var when = lang === "he"
        ? nd.getDate() + " " + T.inMonth + T.months[nd.getMonth()] + " " + nd.getFullYear()
        : T.months[nd.getMonth()] + " " + nd.getDate() + ", " + nd.getFullYear();
      var cover = n.cover || n.photo;
      var kick = ni === 0 ? T.next : (lang === "he" ? "מסעות נוספים בקרוב" : "Also coming up");
      var nav = journeysAhead.length > 1
        ? '<div class="next-nav">' +
            '<button type="button" class="next-arrow" data-dir="-1" aria-label="' + (lang === "he" ? "למסע הקודם" : "Previous journey") + '">' + (lang === "he" ? "→" : "←") + "</button>" +
            '<span class="next-dots">' + journeysAhead.map(function (_, k) { return '<button type="button" class="next-dot' + (k === ni ? " on" : "") + '" data-i="' + k + '" aria-label="' + (k + 1) + '"></button>'; }).join("") + "</span>" +
            '<button type="button" class="next-arrow" data-dir="1" aria-label="' + (lang === "he" ? "למסע הבא" : "Next journey") + '">' + (lang === "he" ? "←" : "→") + "</button>" +
          "</div>"
        : "";
      var render = function () {
        if (cover && bandImg) {
          if (animate) {
            // crossfade: new photo fades in on top of the old one
            var ph = bandImg.parentNode, layer = bandImg.cloneNode();
            layer.src = IMG + cover + ".jpg"; layer.alt = n.title; layer.className = "next-layer";
            ph.appendChild(layer);
            var go = function () { requestAnimationFrame(function () { layer.classList.add("in"); }); };
            if (layer.complete) go(); else { layer.onload = go; layer.onerror = go; }
            setTimeout(function () { bandImg.src = layer.src; bandImg.alt = n.title; setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 60); }, 950);
          } else { bandImg.src = IMG + cover + ".jpg"; bandImg.alt = n.title; }
        }
        nextEl.innerHTML =
          '<span class="kicker">' + kick + "</span><h2>" + n.title + "</h2>" +
          '<p class="feature-meta">' + when + " · " + n.place + "</p>" +
          "<p>" + (n.description || "") + "</p>" +
          '<div class="next-actions"><a class="btn" href="' + pageOf(n) + '">' + (lang === "he" ? "לפרטים על המסע" : "Journey details") + "</a>" +
          '<a class="link-arrow" href="journeys.html">' + T.allJourneys + "</a></div>" + nav;
        requestAnimationFrame(function () { nextEl.classList.remove("is-fading"); });
      };
      if (animate) {
        nextEl.classList.add("is-fading");
        setTimeout(render, 380);
      } else render();
    };
    if (journeysAhead.length) {
      showNext(0, false);
      nextEl.addEventListener("click", function (ev) {
        var t = ev.target.closest(".next-arrow, .next-dot");
        if (!t) return;
        showNext(t.hasAttribute("data-i") ? +t.getAttribute("data-i") : ni + +t.getAttribute("data-dir"), true);
      });
    } else {
      var band = document.getElementById("next-band");
      if (band) band.hidden = true;
    }
  }

  // ---------- Articles ----------
  var articles = window.ARTICLES || [];
  var listEl = document.getElementById("articles-list");
  if (listEl) {
    listEl.innerHTML = articles.map(function (a) {
      return '<a class="article-card" href="article.html#' + a.id + '">' +
        '<div class="path-frame"><div class="ph' + (a.photo ? " has-photo" : " tone-" + (a.tone || "sand")) + '" data-label="' + (a.image || a.title) + '">' + (a.photo ? '<img src="' + (lang === "en" ? "../" : "") + "assets/img/" + a.photo + '.jpg" alt="" loading="lazy">' : "") + "</div></div>" +
        "<h3>" + a.title + "</h3><p>" + a.excerpt + '</p><span class="link-arrow">' + T.read + "</span></a>";
    }).join("");
  }
  var artEl = document.getElementById("article");
  if (artEl) {
    var render = function () {
      var id = location.hash.replace("#", "");
      var a = articles.filter(function (x) { return x.id === id; })[0] || articles[0];
      if (!a) return;
      document.title = a.title + " | " + T.name;
      artEl.innerHTML = '<span class="kicker">' + T.articles + "</span><h1>" + a.title + "</h1>" +
        a.body.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
        '<p><a class="link-arrow" href="articles.html">' + T.allArticles + "</a></p>";
    };
    render();
    window.addEventListener("hashchange", render);
  }

  // ---------- Landscape placeholders (removed automatically once a real <img> is inside) ----------
  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  }
  function ridge(r, base, amp, steps) {
    var d = "M0,100";
    for (var i = 0; i <= steps; i++) {
      var x = (i / steps) * 100;
      var y = base - amp * (0.4 + 0.6 * r()) * (i % 2 ? 1 : 0.55);
      d += " L" + x.toFixed(1) + "," + y.toFixed(1);
    }
    return d + " L100,100 Z";
  }
  document.querySelectorAll(".ph").forEach(function (el) {
    if (el.querySelector("svg, img")) return;
    var r = rng(el.getAttribute("data-label") || "x");
    el.insertAdjacentHTML("beforeend",
      '<svg class="ridges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + ridge(r, 58, 30, 7) + '" fill="rgba(40,26,18,0.22)"/>' +
      '<path d="' + ridge(r, 74, 22, 9) + '" fill="rgba(40,26,18,0.32)"/>' +
      '<path d="' + ridge(r, 90, 14, 12) + '" fill="rgba(30,20,14,0.45)"/></svg>');
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", el.getAttribute("data-label") || T.image);
  });

  // ---------- Join the circle (to be connected to a mailing service) ----------
  document.querySelectorAll(".circle-form").forEach(function (f) {
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var msg = f.parentElement.querySelector(".circle-msg");
      var input = f.querySelector("input");
      if (!input.checkValidity()) { msg.textContent = lang === "he" ? "נא להזין כתובת אימייל תקינה." : "Please enter a valid email address."; return; }
      var b = f.querySelector("button"); if (b) b.disabled = true;
      msg.textContent = lang === "he" ? "שולח…" : "Sending…";
      sendForm({ email: input.value, "בקשה / request": lang === "he" ? "הצטרפות למעגל (רשימת תפוצה)" : "Join the circle (mailing list)" },
        lang === "he" ? "הצטרפות למעגל – מהאתר" : "Join the circle – from the website",
        function (ok) {
          if (b) b.disabled = false;
          msg.textContent = ok ? (lang === "he" ? "תודה! הצטרפת למעגל." : "Thank you! You've joined the circle.")
            : (lang === "he" ? "משהו השתבש. אפשר לכתוב ישירות ל־" + EMAIL : "Something went wrong. You can write directly to " + EMAIL);
          if (ok) f.reset();
        });
    });
  });

  // ---------- Contact form (to be connected to an email service) ----------
  var form = document.getElementById("contact-form");
  if (form) {
    var subj = new URLSearchParams(location.search).get("subject");
    if (subj) {
      var sf = document.getElementById("f-subject");
      if (sf) sf.value = subj;
      setTimeout(function () {
        form.scrollIntoView({ behavior: "smooth", block: "center" });
        var first = document.getElementById("f-first"); if (first) first.focus({ preventScroll: true });
      }, 250);
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var msg = document.getElementById("form-msg");
      if (!form.checkValidity()) { msg.textContent = T.formError; return; }
      var b = form.querySelector('button[type="submit"]'); if (b) b.disabled = true;
      msg.textContent = lang === "he" ? "שולח…" : "Sending…";
      var v = function (id) { var el = document.getElementById(id); return el ? el.value : ""; };
      sendForm({ name: v("f-first") + " " + v("f-last"), email: v("f-email"), "נושא / subject": v("f-subject"), "הודעה / message": v("f-msg") },
        (lang === "he" ? "פנייה מהאתר: " : "Website message: ") + v("f-subject"),
        function (ok) {
          if (b) b.disabled = false;
          msg.textContent = ok ? T.formThanks
            : (lang === "he" ? "משהו השתבש בשליחה. אפשר לכתוב ישירות ל־" + EMAIL + " או להתקשר." : "Something went wrong. You can write directly to " + EMAIL + " or call.");
          if (ok) form.reset();
        });
    });
  }
})();
