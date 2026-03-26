// ========== CHARACTER FOLLOWS MOUSE (THROTTLED) ==========
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let rafPending = false;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (rafPending) return;
  rafPending = true;

  requestAnimationFrame(() => {
    rafPending = false;
    const character = document.querySelector(".character-img");
    if (!character) return;

    const rect = character.parentElement.getBoundingClientRect();
    const charCenterX = rect.left + rect.width / 2;
    const charCenterY = rect.top + rect.height / 2;

    const angle = Math.atan2(mouseY - charCenterY, mouseX - charCenterX);
    character.style.transform = `rotate(${(angle * 180) / Math.PI}deg)`;
  });
});

// Character laughs every 5 minutes
setInterval(() => {
  const character = document.querySelector(".character-img");
  if (!character) return;
  character.classList.remove("laughing");
  void character.offsetWidth;
  character.classList.add("laughing");
  setTimeout(() => character.classList.remove("laughing"), 2500);
}, 5 * 60 * 1000);

// ========== TEAMS DATA ==========
const teamsData = {
  "Manchester United": { owner: "@Teariso", league: "Premier League", motivation: "Rise from the shadows and reclaim your throne. Manchester United thrives on glory, tradition, and pure determination. Every trophy won here echoes through eternity." },
  "Manchester City":   { owner: "@TDB", league: "Premier League", motivation: "Dominance isn't luck—it's excellence perfected through relentless pursuit. With City's tactical mastery, every title is within reach. Make history together." },
  "Liverpool":         { owner: "@alec", league: "Premier League", motivation: "This Merseyside club doesn't just compete—it conquers. Feel the fire of the Kop, embrace the legacy, and lead Liverpool to unprecedented glory." },
  "Chelsea":           { owner: "@Yagami", league: "Premier League", motivation: "Chelsea's ambition is relentless. With the right mentality and collective power, the trophy cabinet awaits. Your winning era starts now." },
  "Real Madrid":       { owner: "@jailbreakfanforlove", league: "La Liga", motivation: "The most decorated club in European football. Real Madrid doesn't settle for second—champions are made here." },
  "Barcelona":         { owner: "TBD", league: "La Liga", motivation: "Barcelona's legacy is built on beautiful football and unwavering excellence. Rise again and restore the Blaugrana to their rightful place atop Europe." },
  "Villarreal":        { owner: "@ari", league: "La Liga", motivation: "The Yellow Submarine sails toward greatness. Against all odds, Villarreal can prove that passion and unity conquer all." },
  "Atletico Madrid":   { owner: "TBD", league: "La Liga", motivation: "Atlético's fighting spirit is legendary. With grit, tactics, and heart, no opponent can stop you." },
  "AC Milan":          { owner: "@LostCore", league: "Serie A", motivation: "The Rossoneri carry centuries of pride. Return AC Milan to European dominance and remind the world why they once ruled football." },
  "Inter Milan":       { owner: "TBD", league: "Serie A", motivation: "Nerazzurri strength runs deep. Lead Inter through battles and lift trophies that cement your legacy in Serie A." },
  "Juventus":          { owner: "TBD", league: "Serie A", motivation: "The Bianconeri empire demands excellence. Embrace the pressure, deliver the titles, and maintain the throne." },
  "Atalanta":          { owner: "@PARZIVAL", league: "Serie A", motivation: "The Bergamo miracle continues. Against elite teams, Atalanta punches above weight through tactical brilliance." },
  "Bayern Munich":     { owner: "@The Unknown", league: "Bundesliga", motivation: "Bayern's domestic dominance is absolute. Now push further—conquer Europe with the precision and power the Bavarian giants demand." },
  "Borussia Dortmund": { owner: "@Cantchatbryulo", league: "Bundesliga", motivation: "Signal Iduna Park roars with your name. BVB doesn't fear greatness—they embrace it." },
  "RB Leipzig":        { owner: "@SebastianIoan4", league: "Bundesliga", motivation: "The young guns of German football rise. Leipzig's ambition knows no limits. Transform talent into titles." },
  "Leverkusen":        { owner: "@EYAD", league: "Bundesliga", motivation: "Combine precision with passion and watch trophies flow into Leverkusen." },
  "Santos":            { owner: "Owner Shota", league: "Brazil Serie A", motivation: "Santos gave the world Pelé. Bring glory back to the birthplace of Brazilian football excellence." },
  "Las Palmeras":      { owner: "Owner TBD", league: "Brazil Serie A", motivation: "The Palmeiras roar with passion. Transform dreams into the most beautiful football in the world." },
  "Sao Paulo":         { owner: "Owner TBD", league: "Brazil Serie A", motivation: "Tricolores' tradition runs through Brazil's veins. With grit and artistry, São Paulo can crown itself again." },
  "Flamengo":          { owner: "V3X", league: "Brazil Serie A", motivation: "Flamengo's passion is legendary across Brazil. Lead the Rubro-negro to glory." }
};

// ========== MODAL ==========
function openTeamModal(teamName, league, owner) {
  const modal = document.getElementById("team-modal");
  const teamData = teamsData[teamName];
  if (!teamData) return;
  document.getElementById("modal-team-name").textContent = teamName;
  document.getElementById("modal-team-league").textContent = league;
  document.getElementById("modal-team-owner").textContent = owner;
  document.getElementById("modal-team-motivation").textContent = teamData.motivation;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeTeamModal() {
  document.getElementById("team-modal").style.display = "none";
  document.body.style.overflow = "auto";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeTeamModal();
});

// ========== SECTION VISIBILITY ==========
// IDs that should never be hidden (nav bar, modal, etc.)
const PERSISTENT_SECTIONS = new Set(['social-links']);

function hideSections() {
  document.querySelectorAll('.section').forEach(s => {
    // Never hide the nav button bar (the first .section with no id, or id in persistent list)
    if (!s.id || PERSISTENT_SECTIONS.has(s.id)) return;
    // Never hide the element that contains only nav buttons (has no heading)
    if (s.querySelector('button.slide-in, button.btn') && !s.querySelector('h2')) return;
    s.style.display = 'none';
  });
}

function showSection(sectionId) {
  hideSections();

  const section = document.getElementById(sectionId);
  if (section) {
    section.style.display = 'block';
    history.pushState({ section: sectionId }, "", "#" + sectionId);
  } else {
    console.error('Section not found:', sectionId);
  }
}

// REAL back/forward support
window.addEventListener("popstate", (event) => {
  const sectionId = event.state?.section || "home";
  hideSections();
  const section = document.getElementById(sectionId);
  if (section) section.style.display = 'block';
});

// ========== EFFICIENT TABLE POPULATION ==========
function populateTable(tbodyId, rows, cols) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  const frag = document.createDocumentFragment();
  rows.forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = cols.map(c => `<td>${row[c] ?? ''}</td>`).join('');
    frag.appendChild(tr);
  });
  tbody.appendChild(frag);
}

// ========== DOM READY ==========
document.addEventListener("DOMContentLoaded", () => {

  const premierLeague = [
    { team: "Manchester United", mp: 1, w: 1, d: 0, l: 0, pts: 3 },
    { team: "Manchester City",   mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Liverpool",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Chelsea",           mp: 1, w: 0, d: 0, l: 1, pts: 0 }
  ];
  const laLiga = [
    { team: "Real Madrid",     mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Barcelona",       mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Villarreal",      mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Atletico Madrid", mp: 0, w: 0, d: 0, l: 0, pts: 0 }
  ];
  const serieA = [
    { team: "AC Milan",    mp: 1, w: 1, d: 0, l: 0, pts: 3 },
    { team: "Atalanta",    mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Juventus",    mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Inter Milan", mp: 1, w: 0, d: 0, l: 1, pts: 0 }
  ];
  const bundesliga = [
    { team: "Dortmund",      mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Bayern Munich", mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "RB Leipzig",    mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Leverkusen",    mp: 0, w: 0, d: 0, l: 0, pts: 0 }
  ];
  const brazilSerieA = [
    { team: "Santos",       mp: 1, w: 0, d: 1, l: 0, pts: 1 },
    { team: "Flamengo",     mp: 1, w: 0, d: 1, l: 0, pts: 1 },
    { team: "Las Palmeras", mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Sao Paulo",    mp: 0, w: 0, d: 0, l: 0, pts: 0 }
  ];

  const cols = ['team','mp','w','d','l','pts'];
  populateTable('premier-body',    premierLeague, cols);
  populateTable('laliga-body',     laLiga,        cols);
  populateTable('seriea-body',     serieA,        cols);
  populateTable('bundesliga-body', bundesliga,    cols);
  populateTable('brazil-body',     brazilSerieA,  cols);

  // UCL Groups (from official draw)
  const uclGroupA = [
    { team: "Chelsea",          mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Flamengo",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Santos",           mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Liverpool",        mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Leverkusen",       mp: 0, w: 0, d: 0, l: 0, pts: 0 },
  ];
  const uclGroupB = [
    { team: "Las Palmeras",     mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "RB Leipzig",       mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Barcelona",        mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Juventus",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Sao Paulo",        mp: 0, w: 0, d: 0, l: 0, pts: 0 },
  ];
  const uclGroupC = [
    { team: "Real Madrid",      mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Atalanta",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Inter Milan",      mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Manchester United",mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Atletico Madrid",  mp: 0, w: 0, d: 0, l: 0, pts: 0 },
  ];
  const uclGroupD = [
    { team: "AC Milan",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Bayern Munich",    mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Manchester City",  mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Villarreal",       mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Borussia Dortmund",mp: 0, w: 0, d: 0, l: 0, pts: 0 },
  ];
  const uclGroupE = [
    { team: "Santos",           mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Las Palmeras",     mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Juventus",         mp: 0, w: 0, d: 0, l: 0, pts: 0 },
    { team: "Sao Paulo",        mp: 0, w: 0, d: 0, l: 0, pts: 0 },
  ];
  populateTable('ucl-groupA-body', uclGroupA, cols);
  populateTable('ucl-groupB-body', uclGroupB, cols);
  populateTable('ucl-groupC-body', uclGroupC, cols);
  populateTable('ucl-groupD-body', uclGroupD, cols);

  // Top scorers
  const scorers = [
    { name: "robsxionv",      club: "Santos",            goals: 5 },
    { name: "Saskinhagivagi", club: "Manchester United", goals: 4 },
    { name: "proje7k",        club: "Manchester United", goals: 3 },
    { name: "Sandrexxa",      club: "Flamengo",          goals: 3 },
    { name: "croxyzz",        club: "Santos",            goals: 3 },
    { name: "Salcam",         club: "Flamengo",          goals: 3 },
    { name: "Gvenexa",        club: "Chelsea",           goals: 3 },
    { name: "Shota",          club: "Santos",            goals: 1 },
    { name: "Cxada",          club: "Flamengo",          goals: 1 },
    { name: "Yagami",         club: "Chelsea",           goals: 1 },
    { name: "Kyo",            club: "Chelsea",           goals: 1 },
    { name: "Vini Jr",        club: "Flamengo",          goals: 1 },
    { name: "Krmalasa",       club: "Manchester United", goals: 1 },
  ];
  scorers.sort((a, b) => b.goals - a.goals);
  populateTable('scorers-body', scorers, ['name','club','goals']);

  // Top scorers toggle button
  const topScorersBtn  = document.getElementById("top-scorers-btn");
  const scorersSection = document.getElementById("scorers-section");
  if (topScorersBtn && scorersSection) {
    topScorersBtn.addEventListener("click", () => {
      hideSections();
      scorersSection.style.display = "block";
      topScorersBtn.classList.add("active");
      history.pushState({ section: "scorers-section" }, "", "#scorers-section");
    });
  }

  // Navbar active state
  const navButtons = document.querySelectorAll(".navbar button");
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      navButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  console.log("✅ JS WORKING - All Leagues Loaded");
});