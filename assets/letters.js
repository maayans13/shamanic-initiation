// "Draw a letter" card. Names, values and the traditional picture-meaning of each letter.
// Card pictures are assets/img/cards/01.jpg (Aleph) to 22.jpg (Tav); the back is cards/back.jpg.
// The short teaching lines (he/en) are not shown at the moment; they can return when the texts from "סוד האותיות" arrive.
(function () {
  var L = [
    ["א", "אלף", "Aleph", 1, "אחדות, ההתחלה של הכל", "Oneness, the beginning of all"],
    ["ב", "בית", "Bet", 2, "בית, מקום שבו האור שוכן", "A house, where the light dwells"],
    ["ג", "גימל", "Gimel", 3, "גמילות חסד, תנועה של נתינה", "Kindness, the movement of giving"],
    ["ד", "דלת", "Dalet", 4, "דלת, פתח למה שמעבר", "A door, an opening to what lies beyond"],
    ["ה", "הא", "Hei", 5, "נשימה, נוכחות הרוח", "Breath, the presence of spirit"],
    ["ו", "וו", "Vav", 6, "חיבור בין שמיים לארץ", "The link between heaven and earth"],
    ["ז", "זין", "Zayin", 7, "זיכרון ושבת, זמן קדוש", "Remembrance, sacred time"],
    ["ח", "חית", "Chet", 8, "חיים, כוח החיות", "Life, the vital force"],
    ["ט", "טית", "Tet", 9, "טוב נסתר, אור המכוסה", "Hidden goodness, light within"],
    ["י", "יוד", "Yod", 10, "נקודה, ניצוץ הבריאה", "A point, the spark of creation"],
    ["כ", "כף", "Kaf", 20, "כף יד, יכולת לקבל ולהגשים", "The palm, the power to receive and fulfill"],
    ["ל", "למד", "Lamed", 30, "למידה, השאיפה כלפי מעלה", "Learning, reaching upward"],
    ["מ", "מם", "Mem", 40, "מים, זרימה וחוכמה", "Water, flow and wisdom"],
    ["נ", "נון", "Nun", 50, "נשמה, אמונה וצמיחה", "Soul, faith and growth"],
    ["ס", "סמך", "Samech", 60, "תמיכה, מעגל שלם", "Support, the full circle"],
    ["ע", "עין", "Ayin", 70, "עין, ראייה פנימית", "The eye, inner sight"],
    ["פ", "פא", "Pei", 80, "פה, כוחה של המילה", "The mouth, the power of the word"],
    ["צ", "צדי", "Tsadi", 90, "צדיק, יושר ונאמנות לדרך", "The righteous, truth to the path"],
    ["ק", "קוף", "Kuf", 100, "קדושה, התעלות", "Holiness, transcendence"],
    ["ר", "ריש", "Resh", 200, "ראש, ראשית ותודעה", "The head, beginnings and awareness"],
    ["ש", "שין", "Shin", 300, "אש, שינוי והתחדשות", "Fire, change and renewal"],
    ["ת", "תו", "Tav", 400, "סימן, השלמה וחותם", "The mark, completion and seal"]
  ];
  var card = document.getElementById("letter-card");
  var btn = document.getElementById("draw-btn");
  if (!card || !btn) return;
  var en = (document.documentElement.lang || "").slice(0, 2) === "en";
  var last = -1;
  var base = (en ? "../" : "") + "assets/img/";
  var cap = document.createElement("p");
  cap.className = "card-caption"; cap.setAttribute("aria-live", "polite");
  card.parentNode.insertBefore(cap, card.nextSibling);
  new Image().src = base + "cards/back.jpg";
  function draw() {
    var i;
    do { i = Math.floor(Math.random() * L.length); } while (i === last);
    last = i;
    var x = L[i];
    var front = card.querySelector(".card-front");
    var show = function () {
      front.innerHTML = '<img src="' + base + "cards/" + ("0" + (i + 1)).slice(-2) + '.jpg" alt="' + (en ? x[2] + " – " : "") + x[1] + '">';
      if (cap) cap.innerHTML = '<span class="cap-name">' + (en ? x[2] + ' · <span lang="he">' + x[1] + "</span>" : x[1]) + '</span><span class="cap-value">' + (en ? "Numerical value " : "ערך מספרי ") + x[3] + "</span>";
      card.classList.add("flipped");
      btn.textContent = en ? "Draw again" : "משכו קלף נוסף";
    };
    if (card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      setTimeout(show, 450);
    } else show();
  }
  btn.addEventListener("click", draw);
  card.addEventListener("click", draw);
  card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); draw(); } });
})();
