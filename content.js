// EDIT EVERYTHING HERE. Put your pictures in the photos folder, then change the file names (example: "photos/coffee.jpg").
const CONTENT = {
  title: "Happy 22nd, Jericha\nMy Langling",
  intro: "My co-penguin, I packed a bag for you. Open every item. The wallet is last, no cheating HAHAHA",
  cover: "photos/us.png",
  coverLeft: "photos/us2.jpeg",
  coverRight: "photos/us3.png",
  items: [
    { icon:"coffee", name:"Coffee", episode:"Vlog ep. 1: The Hesitation", photo:"photos/coffee.png  ",
      text:"Our first coffee date (patago paka pic ha HAHAHAHA mao rajud tawn ni ang pic satong pinaka una), where you hesitated HAHAHA. 16 months later, look who's still here with me." },
    { icon:"midnight", name:"Midnight order", episode:"Vlog ep. 2: She's Hungry Again", photo:"photos/midnight.png",
      text:"Breaking news! HAHAHAHA it's midnight and my langling is gutom napud. Again. Late night Jollibee with you is still one of my favorite things." },
    { icon:"workout", name:"Workout plan", episode:"Vlog ep. 3: The Sabotage", photo:"photos/workout.png",
      text:"Me: trying to tone my body. You: ordering Jollibee. My abs never had a chance, and honestly I'm not even mad." },
    { icon:"fiesta", name:"Fiesta invite", episode:"Vlog ep. 4: First Time in the House", photo:"photos/fiesta.png",
      text:"Fiesta, the first time you came into our house. I'm happy that day is part of our story. (isa sa rason kay naka hugas kas amoa eyyy)" },
    { icon:"smell", name:"Do not smell", episode:"Vlog ep. 5: The Smell Test", photo:"photos/haha.png",
      text:"You touched something. You smelled it. It's stinky. So of course I have to smell it too.\n\n\"Baho na gani ipa simhot pajud\" HAHAHHAHAHA" }
  ],
  letter: "Happy birthday, Langling, my co-penguin.\n\n22 najud ka (23 kay hilig man ka mag add og 1, ambot nalang jud ani niya). Thank you for 16 months of coffee, midnight cravings, laughs, and even the stinky things you make me smell HAHAHAHAHA.\n\nI love you. I'll keep choosing you, bisan imo pirme barawon akong pag workout.\n\nI'm so proud of you, and I hope you achieve everything you've planned for in life. Unta di mabag o imong kagara and ka jolly (Jollibee yarnnn?), bitaw, unta tagaan kag grabe nga blessings ni Lord. I know how good, supportive, and caring you are. You always say you're not that sweet, pero para nako sweet na kaayo ka (late nako na realize nga sweet man jud diay ka, OA lang jud ko HAHAHAHAHA).\n\nMore years and more birthdays with you, my love. Stay safe always, and I hope you enjoy your day! Love yahh!",
  receipt: [["Coffee date (with hesitation)","1"],["Midnight Jollibee","∞"],["Ruined workouts","many"],["Forced smell tests","too many"],["Months together","16"]],
  signoff: "Love, Urvin"
};

const ICONS = {
  coffee: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M22 10c0 4 4 4 4 8M32 8c0 4 4 4 4 8M42 10c0 4 4 4 4 8" fill="none" stroke="#c47d4e" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 26h5a6 6 0 0 1 0 12h-5" fill="none" stroke="#24122d" stroke-width="4" stroke-linecap="round"/>
    <path d="M14 24h32v17a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12V24Z" fill="#fff6eb" stroke="#24122d" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M17 31h26v10a9 9 0 0 1-9 9h-8a9 9 0 0 1-9-9V31Z" fill="#c68b59"/>
    <ellipse cx="30" cy="54" rx="20" ry="4" fill="#24122d" opacity="0.14"/>
  </svg>`,
  midnight: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M38 10a18 18 0 1 0 16 26A14 14 0 0 1 38 10Z" fill="#ffd966" stroke="#24122d" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="48" cy="16" r="3" fill="#ff8fc4"/>
    <circle cx="54" cy="24" r="2" fill="#fff"/>
    <rect x="14" y="34" width="24" height="20" rx="4" fill="#e8368f" stroke="#24122d" stroke-width="3.2"/>
    <path d="M20 34v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#24122d" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="20" y="42" width="12" height="4" rx="2" fill="#ffd966"/>
  </svg>`,
  workout: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="16" y="28" width="32" height="8" rx="4" fill="#b8a9c9" stroke="#24122d" stroke-width="3.2"/>
    <rect x="8" y="18" width="10" height="28" rx="5" fill="#ff66b2" stroke="#24122d" stroke-width="3.2"/>
    <rect x="46" y="18" width="10" height="28" rx="5" fill="#ff66b2" stroke="#24122d" stroke-width="3.2"/>
    <rect x="17" y="22" width="6" height="20" rx="3" fill="#6d35a8" stroke="#24122d" stroke-width="2.8"/>
    <rect x="41" y="22" width="6" height="20" rx="3" fill="#6d35a8" stroke="#24122d" stroke-width="2.8"/>
  </svg>`,
  fiesta: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M6 12q26 12 52 0" fill="none" stroke="#24122d" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M12 15l6 10 6-11z" fill="#ff66b2" stroke="#24122d" stroke-width="2"/>
    <path d="M26 17l6 10 6-10z" fill="#ffd966" stroke="#24122d" stroke-width="2"/>
    <path d="M40 16l6 10 6-11z" fill="#6d35a8" stroke="#24122d" stroke-width="2"/>
    <path d="M14 38l18-13 18 13v16H14V38Z" fill="#fff6fb" stroke="#24122d" stroke-width="3.2" stroke-linejoin="round"/>
    <rect x="27" y="42" width="10" height="12" rx="2" fill="#e8368f" stroke="#24122d" stroke-width="2.5"/>
  </svg>`,
  smell: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M18 48c-6 0-10-4-10-9 0-4 3-8 7-9 1-7 7-12 14-12 5 0 9 2 12 6 2-1 4-1 6 0 5 2 8 7 8 13 0 6-5 11-11 11H18Z" fill="#b7f09a" stroke="#24122d" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M22 14c-2-3 2-5 0-8M32 12c-2-3 2-5 0-8M42 14c-2-3 2-5 0-8" fill="none" stroke="#4d9a2a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="26" cy="35" r="2.5" fill="#24122d"/>
    <circle cx="38" cy="35" r="2.5" fill="#24122d"/>
    <path d="M27 42q5-3 10 0" fill="none" stroke="#24122d" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  check: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="3"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`
};

const $ = (id) => document.getElementById(id);
const C = CONTENT;
const seen = new Set();

$("title").textContent = C.title;
$("intro").textContent = C.intro;
$("cover").src = C.cover;
$("cover-left").src = C.coverLeft;
$("cover-right").src = C.coverRight;
$("count").textContent = `0 / ${C.items.length}`;
$("bag-badge").textContent = `${C.items.length} memories inside`;

function launchConfetti(count = 28) {
  const layer = $("confetti");
  const colors = ["#ff8fc4", "#e8368f", "#6d35a8", "#f5c96b", "#fff6fb", "#b388ff"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.animationDuration = `${1.3 + Math.random() * 0.8}s`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
}

function showModal(html) {
  $("body").innerHTML = html;
  $("box").showModal();
  $("box").scrollTop = 0;
}

function splitEpisode(episode) {
  const parts = episode.split(":");
  if (parts.length >= 2) {
    return { badge: parts[0].trim(), title: parts.slice(1).join(":").trim() };
  }
  return { badge: "Memory", title: episode };
}

function addItemButton(iconKey, name, sub, index, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `item item-${iconKey}`;
  btn.style.animationDelay = `${index * 0.06}s`;
  btn.innerHTML =
    `<span class="check-badge" aria-hidden="true">${ICONS.check}</span>` +
    `<span class="item-icon">${ICONS[iconKey] || ""}</span>` +
    `<span class="item-text">` +
      `<span class="item-name">${name}</span>` +
      (sub ? `<span class="item-sub">${sub}</span>` : "") +
    `</span>`;
  btn.addEventListener("click", () => onClick(btn));
  $("items").append(btn);
  return btn;
}

C.items.forEach((it, i) => {
  $("nails").append(document.createElement("i"));
  const { badge } = splitEpisode(it.episode);
  addItemButton(it.icon, it.name, badge, i, (btn) => {
    const { badge: epBadge, title } = splitEpisode(it.episode);
    showModal(
      `<div class="ep-badge">${epBadge}</div>` +
      `<h2>${title}</h2>` +
      `<div class="modal-photo-frame"><img src="${it.photo}" alt="${it.name}"></div>` +
      `<p>${it.text}</p>`
    );

    const wasAllDone = seen.size === C.items.length;
    seen.add(i);
    btn.classList.add("done");

    $("count").textContent = `${seen.size} / ${C.items.length}`;
    [...$("nails").children].forEach((nail, idx) => {
      nail.classList.toggle("done", idx < seen.size);
    });

    if (seen.size === C.items.length) {
      wallet.classList.add("unlocked");
      wallet.innerHTML = `<span class="item-icon">${ICONS.wallet}</span><span>Open the wallet</span>`;
      $("hint").textContent = "All painted! The wallet is unlocked.";
      $("bag-badge").textContent = "Wallet unlocked!";
      if (!wasAllDone) launchConfetti(32);
    } else {
      const left = C.items.length - seen.size;
      $("hint").textContent = `${left} nail${left === 1 ? "" : "s"} left to paint.`;
    }
  });
});

const wallet = addItemButton("lock", "Wallet (open the others first)", "", C.items.length, () => {
  if (seen.size < C.items.length) {
    const left = C.items.length - seen.size;
    $("hint").textContent = `${left} more to go, co-penguin.`;
    wallet.classList.remove("shake");
    void wallet.offsetWidth;
    wallet.classList.add("shake");
    return;
  }
  launchConfetti(38);
  const receiptRows = C.receipt
    .map((r) => `<div class="receipt-row"><span>${r[0]}</span><span>${r[1]}</span></div>`)
    .join("");

  showModal(
    `<div class="ep-badge">Secret Wallet</div>` +
    `<h2>For my co-penguin</h2>` +
    `<p class="letter-text">${C.letter}</p>` +
    `<div class="receipt">` +
      `<div class="receipt-head">Official Couple Receipt</div>` +
      receiptRows +
      `<div class="receipt-foot">THANK YOU FOR 16 MONTHS</div>` +
    `</div>` +
    `<p class="signoff">${C.signoff}</p>`
  );
});
wallet.classList.add("wallet");

$("open").addEventListener("click", () => {
  $("bag").classList.add("on");
  $("bag-badge").textContent = "Tap every item";
});

$("close").addEventListener("click", () => $("box").close());
$("box").addEventListener("click", (e) => {
  if (e.target === $("box")) $("box").close();
});
