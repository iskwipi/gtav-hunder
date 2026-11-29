/* Renderers + interactions. Depends on store.js (GTAVStore) and window.GTAV data files. */
(function () {
  "use strict";

  var S = window.GTAVStore;
  var T = window.GTAV || {};
  var qa = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var byId = function (id) { return document.getElementById(id); };

  /* ---------- data assembly ---------- */

  var missions = (T.story && T.story.missions) || [];
  missions.forEach(function (m) { if (m.choice === "ending") m.ending = true; });
  missions.sort(function (a, b) { return (a.n || 0) - (b.n || 0); });

  S.setData({
    missions: missions,
    snf: (T.snf && T.snf.strands) || [],
    hobbies: (T.tracker && T.tracker.hobbies && T.tracker.hobbies.items) || [],
    hobbiesRequired: (T.tracker && T.tracker.hobbies && T.tracker.hobbies.required) || null,
    events: (T.tracker && T.tracker.events && T.tracker.events.items) || [],
    eventsRequired: (T.tracker && T.tracker.events && T.tracker.events.required) || null,
    misc: (T.tracker && T.tracker.misc && T.tracker.misc.items) || [],
    collectibles: (T.collectibles && T.collectibles.groups) || [],
    achievements: (T.achievements && T.achievements.items) || [],
    assassinations: (T.money && T.money.assassinations) || [],
    storyStocks: (T.money && T.money.storyStocks) || [],
    properties: (T.money && T.money.properties) || [],
    moneyRules: (T.money && T.money.rules) || [],
    bawsaq: (T.money && T.money._meta && T.money._meta.bawsaqStatus) || null,
    resources: T.resources || null,
    goldTarget: 70,
  });

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function safeUrl(u) {
    return typeof u === "string" && /^https?:\/\//i.test(u) ? u : null;
  }

  function pctStr(p) { return Math.round(p) + "%"; }

  function fmtMoney(n) {
    return typeof n === "number" ? "$" + n.toLocaleString("en-US") : null;
  }

  var ICON_EXT = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.5 3.5H3.5A1.5 1.5 0 0 0 2 5v7.5A1.5 1.5 0 0 0 3.5 14H11a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2H14v4.5M14 2L7.5 8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_MEDAL = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="10" r="3.6" stroke="currentColor" stroke-width="1.4"/><path d="M5.2 2.2 7 6.6M10.8 2.2 9 6.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var ICON_WARN = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5 15 14H1L8 1.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 6v3.4M8 11.6v.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var ICON_SEARCH = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.4"/><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

  function extLink(url, label) {
    var u = safeUrl(url);
    if (!u) return "";
    return '<a class="icon-link" href="' + esc(u) + '" target="_blank" rel="noopener" title="' + esc(label) + '" aria-label="' + esc(label) + '">' + ICON_EXT + "</a>";
  }

  /* ---------- plan (setup) ---------- */

  var PLAN_GROUPS = [
    { key: "ending", title: "The Ending", rec: "the-third-way", options: [
      { value: "the-third-way", label: "The Third Way (Deathwish)", desc: "Recommended. All three protagonists survive and keep their cut; the canon ending; unlocks the AuguryInsurance play and the Sasquatch chain." },
      { value: "something-sensible", label: "Something Sensible (A)", desc: "Kills Trevor permanently - his strand, properties and collectibles become unreachable on this save." },
      { value: "the-times-come", label: "The Time's Come (B)", desc: "Kills Michael permanently - his strand, properties and collectibles become unreachable on this save." }
    ] },
    { key: "jewel", title: "Jewel Store Job approach", rec: "smart", options: [
      { value: "smart", label: "Smart", desc: "Recommended. Uses Bugstars Equipment + BZ Gas Grenades setups (2 missions)." },
      { value: "loud", label: "Loud", desc: "Uses the Carbine Rifles setup (1 mission). IGN calls it more dangerous for no extra reward." }
    ] },
    { key: "merryweather", title: "Merryweather Heist approach", rec: "freighter", options: [
      { value: "freighter", label: "Freighter", desc: "Recommended - the simplest route: one setup mission (Minisub). The heist pays no cash either way; only the gold medal list differs." },
      { value: "offshore", label: "Offshore", desc: "Two setup missions (Minisub plus the Cargobob that airlifts it). Zero cash either way; the Offshore gold list replaces the Freighter one." }
    ] },
    { key: "bureau", title: "Bureau Raid approach", rec: "firetruck", options: [
      { value: "firetruck", label: "Firetruck", desc: "Recommended. The verified gold objectives on the site are for this approach; the Rooftop route shares the same mission rows." },
      { value: "rooftop", label: "Rooftop", desc: "Same mission rows; IGN lists no gold objectives for this approach, so the medal sweep follows the Firetruck list." }
    ] },
    { key: "bigscore", title: "The Big Score approach", rec: "obvious", options: [
      { value: "obvious", label: "Obvious", desc: "Recommended for money: ~$41.66M vs ~$35.56M per protagonist, with Taliana Martinez driving and Karim Denz second. Uses Driller + Sidetracked setups." },
      { value: "subtle", label: "Subtle", desc: "The gold-medal objectives on this site are verified for this approach (~$35.56M per protagonist). Uses Stingers + Gauntlet setups." }
    ] },
    { key: "goal", title: "Goal scope", rec: "everything", options: [
      { value: "everything", label: "100% and everything", desc: "Recommended. Keeps the Beyond 100% sections (collectibles, money ladder, achievements) in the sidebar." },
      { value: "official", label: "Official 100% only", desc: "Simplifies the site: Beyond 100% sections are hidden until you switch back." }
    ] }
  ];

  function rSetup() {
    var cur = S.state().setup || {};
    var out = sectionHead("Plan", "Plan Your Run",
      "Decide every branching route once; the site then shows only your path - alternative setups, the two endings you did not pick, and the gold lists follow your choices. Recommended picks come from the sourced money-max strategy.");
    PLAN_GROUPS.forEach(function (g) {
      out += '<div class="panel"><h3>' + esc(g.title) + "</h3>";
      g.options.forEach(function (o) {
        var checked = (cur[g.key] || g.rec) === o.value;
        out += '<div class="row" style="border-bottom:none;"><div class="row-main">' +
          '<input type="radio" name="plan-' + g.key + '" value="' + esc(o.value) + '"' + (checked ? " checked" : "") + ' class="row-check" style="border-radius:50%;" aria-label="' + esc(o.label) + '">' +
          '<div class="row-body"><div class="row-name">' + esc(o.label) +
          (o.value === g.rec ? ' <span class="chip is-100">recommended</span>' : "") + "</div>" +
          '<div class="row-note">' + esc(o.desc) + "</div></div></div></div>";
      });
      out += "</div>";
    });
    out += '<div class="btn-row"><button class="btn" id="btn-plan-apply">Apply plan</button>' +
      '<button class="btn btn-danger" id="btn-plan-clear">Clear plan (show all routes)</button></div>';
    return out;
  }

  function applyPlan() {
    var setup = {};
    var incomplete = [];
    PLAN_GROUPS.forEach(function (g) {
      var sel = document.querySelector('input[name="plan-' + g.key + '"]:checked');
      if (sel) setup[g.key] = sel.value; else incomplete.push(g.title);
    });
    if (incomplete.length) { toast("Choose an option for: " + incomplete.join(", ")); return; }
    S.setSetup(setup);
    toast("Plan applied - the site now shows only your route.");
    setSection("dashboard");
  }

  /* ---------- roadmap (editorial synthesis of the researched strategy) ---------- */

  var ROADMAP = [
    { when: "Before anything", title: "Create a clean save and stay cheat-free",
      body: "Cheats disable achievements for the session they are used in, so keep this save clean. Turn autosave on and let the game save normally; keep one manual save slot you never overwrite as a safety net." },
    { when: "As soon as it unlocks", title: "Do The Hotel Assassination and invest everything",
      body: "It is the only Lester assassination the story requires (it unlocks after Fame or Shame). Before completing it, move every protagonist's cash per the Money & Assets table - on Enhanced the viable play is LCN-only, because BAWSAQ has been permanently offline." },
    { when: "Story playthrough", title: "Play your 66-mission story checklist in order; invest nothing, buy nothing",
      body: "Complete mission choices with the money-maximizing picks noted on each mission row (approaches, crew, kill/spare). Finish with the ending your plan chose - The Third Way keeps all three protagonists alive and the full Big Score cut. Before Planning the Big Score, unlock the best heist crew from random events: save Taliana Martinez fast in Crash Rescue and help the crooks in Getaway Driver (Packie McReary). Each mission row's Details lists the side content that unlocks right after it." },
    { when: "After The Big Score", title: "Run the remaining four assassinations, then buy properties",
      body: "With tens of millions per character, complete Multi Target (the ~300% Redwood play is the biggest payout), Vice, Bus and Construction. Vice and Bus ride BAWSAQ stocks, so on Enhanced they pay nothing - do them for the checklist, not the money. Construction's Gold Coast and the LCN plays take each character past $2 billion. Then buy income properties - see Money & Assets." },
    { when: "Free roam", title: "Clear Strangers & Freaks, collectibles and the official misc list",
      body: "Omega's and Dreyfuss's strands need the spaceship parts and letter scraps first. Dom's strand needs all 13 parachute jumps. Work the Collectibles sets and the Miscellaneous list together - several misc objectives count sets you are collecting anyway." },
    { when: "Any time", title: "Hobbies & Pastimes and random events",
      body: "The tracker wants the full shooting range, flight school, parachute jumps, races, golf, tennis, darts, triathlons and one Vanilla Unicorn dance. For random events, any 14 count - the easiest ones are flagged in the list." },
    { when: "Endgame", title: "Gold-medal sweep for Solid Gold, Baby!",
      body: "70 gold medals are needed for the achievement; mission replays from the pause menu award medals. The gold objectives for every mission are listed on its row. Not required for 100%, but it is the last grind of the run." },
    { when: "Whenever", title: "Beyond-100% sets",
      body: "Peyote plants, monkey mosaics, movie props, the murder mystery and the rest of the Enhanced extras do not count toward 100% but are tracked here for a fully complete save." },
  ];

  /* ---------- section registry ---------- */

  var SECTIONS = {
    dashboard:    { title: "Dashboard",     nav: "Dashboard" },
    setup:        { title: "Plan Your Run", nav: "Plan" },
    roadmap:      { title: "Roadmap",       nav: "Roadmap" },
    missions:     { title: "Story Missions", nav: "Story Missions", cat: "missions" },
    snf:          { title: "Strangers & Freaks", nav: "Strangers & Freaks", cat: "snf" },
    hobbies:      { title: "Hobbies & Pastimes", nav: "Hobbies", cat: "hobbies" },
    events:       { title: "Random Events", nav: "Random Events", cat: "events" },
    misc:         { title: "Miscellaneous", nav: "Miscellaneous", cat: "misc" },
    collectibles: { title: "Collectibles",  nav: "Collectibles", cat: "collectibles" },
    money:        { title: "Money & Assets", nav: "Money & Assets", cat: "money" },
    achievements: { title: "Achievements",  nav: "Achievements", cat: "achievements" },
    resources:    { title: "Resources",     nav: "Resources" },
  };

  var NAV_GROUPS = [
    { label: "Overview", items: ["dashboard", "setup", "roadmap"] },
    { label: "Official 100%", items: ["missions", "snf", "hobbies", "events", "misc"] },
    { label: "Beyond 100%", items: ["collectibles", "money", "achievements"], scope: "everything" },
    { label: "Reference", items: ["resources"] },
  ];

  var ui = { section: "dashboard", query: "", char: "all", status: "all", recOnly: false, achGroup: "all" };

  function missingPanel(file) {
    return '<div class="data-missing"><h3>Data file not loaded</h3>' +
      "<p>Expected <code>" + esc(file) + "</code> with this section's data. The checklist for this section is unavailable until the file is present.</p></div>";
  }

  function sectionHead(eyebrow, title, text) {
    return '<div class="section-head"><div class="eyebrow">' + esc(eyebrow) + "</div><h2>" + esc(title) + "</h2>" +
      (text ? "<p>" + text + "</p>" : "") + "</div>";
  }

  function routeSummary(setup) {
    var jewel = { smart: "Smart", loud: "Loud" }[setup.jewel] || setup.jewel;
    var merry = { offshore: "Offshore", cargobob: "Cargobob" }[setup.merryweather] || setup.merryweather;
    var bureau = { firetruck: "Firetruck", rooftop: "Rooftop" }[setup.bureau] || setup.bureau;
    var big = { obvious: "Obvious", subtle: "Subtle" }[setup.bigscore] || setup.bigscore;
    var end = { "the-third-way": "The Third Way", "something-sensible": "Ending A", "the-times-come": "Ending B" }[setup.ending] || setup.ending;
    return esc(jewel + " Jewel Store, " + merry + " Merryweather, " + bureau + " Bureau Raid, " + big + " Big Score, " + end + " ending");
  }

  /* ---------- row builders ---------- */

  function checkRow(o) {
    var done = S.get(o.id) > 0;
    var meta = [];
    (o.chips || []).forEach(function (c) {
      meta.push('<span class="chip' + (c.cls ? " " + c.cls : "") + '">' + esc(c.text) + "</span>");
    });
    var links = (o.links || []).map(function (l) { return extLink(l.url, l.label); }).join("");
    var detail = o.detailHtml || "";
    var name = '<div class="row-name">' + esc(o.name) + "</div>";
    if (o.note) name += '<div class="row-note">' + o.note + "</div>"; // note is pre-escaped HTML
    if (meta.length || links || o.medal || o.stepper) {
      var right = "";
      if (o.stepper) right += o.stepper;
      var goldId = o.medalId || o.id;
      if (o.medal) right += '<button class="medal" data-medal="' + esc(goldId) + '" aria-pressed="' + (S.get(goldId) > 0) + '" title="Toggle gold medal" aria-label="Gold medal for ' + esc(o.name) + '">' + ICON_MEDAL + "</button>";
      if (links) right += '<span class="row-links">' + links + "</span>";
      var metaHtml = meta.length || o.note ? '<div class="row-meta">' + meta.join("") + "</div>" : "";
      return '<div class="row' + (done ? " is-done" : "") + '" data-row="' + esc(o.id) + '"><div class="row-main">' +
        '<input type="checkbox" class="row-check" data-id="' + esc(o.id) + '" data-max="' + (o.max || 1) + '" ' + (done ? "checked" : "") + ' aria-label="Mark ' + esc(o.name) + ' complete">' +
        '<div class="row-body">' + name + metaHtml + "</div>" + right + "</div>" + detail + "</div>";
    }
    return '<div class="row' + (done ? " is-done" : "") + '" data-row="' + esc(o.id) + '"><div class="row-main">' +
      '<input type="checkbox" class="row-check" data-id="' + esc(o.id) + '" data-max="' + (o.max || 1) + '" ' + (done ? "checked" : "") + ' aria-label="Mark ' + esc(o.name) + ' complete">' +
      '<div class="row-body">' + name + "</div></div>" + detail + "</div>";
  }

  function stepperHtml(id, count) {
    var v = S.countOf(id);
    return '<div class="stepper" data-stepper="' + esc(id) + '">' +
      '<button class="step-btn" data-step="-1" data-id="' + esc(id) + '" aria-label="Decrease ' + esc(id) + '" ' + (v <= 0 ? "disabled" : "") + ">-</button>" +
      '<input class="step-num" type="number" min="0" max="' + count + '" value="' + v + '" data-num="' + esc(id) + '" aria-label="Count for ' + esc(id) + '">' +
      '<button class="step-btn" data-step="1" data-id="' + esc(id) + '" aria-label="Increase ' + esc(id) + '" ' + (v >= count ? "disabled" : "") + ">+</button>" +
      '<span class="step-total">/ ' + count + "</span></div>";
  }

  function matches(q, parts) {
    if (!q) return true;
    return parts.some(function (p) { return p && String(p).toLowerCase().indexOf(q) !== -1; });
  }

  function groupHead(title, progressKey) {
    return '<div class="group-head"><h3>' + esc(title) + '</h3><span class="g-val" data-progress="' + esc(progressKey) + '" data-format="done-total"></span></div>';
  }

  function noResults(q) {
    return '<div class="no-results">No items match "' + esc(q) + '". Clear the search or switch filters.</div>';
  }

  /* ---------- renderers ---------- */

  function barRow(label, key, cls) {
    return '<div class="cat-row"><div class="cat-top"><span class="cat-name">' + esc(label) + '</span>' +
      '<span class="cat-val" data-progress="' + key + '" data-format="done-total"></span></div>' +
      '<div class="bar"><div class="bar-fill' + (cls ? " " + cls : "") + '" data-bar="' + key + '"></div></div></div>';
  }

  function rDashboard() {
    var d = S.data;
    var out = sectionHead("Overview", "Completion Dashboard",
      "Everything tracked for a GTA V Enhanced story-mode completion run. The gold ring is the official 100% checklist; the panels below cover the beyond-100% extras.");

    var enhanced = d.resources && d.resources.enhanced;
    if (!S.state().setup) {
      out += '<div class="warn">' + ICON_WARN + '<div><p><strong>Plan your run first.</strong> Decide the ending, heist approaches and goal scope once on the <a class="ext" href="#setup">Plan page</a> - the site then hides every route you did not pick. No plan set: all routes are currently shown.</p></div></div>';
    }
    if (enhanced && enhanced.cheats) {
      out += '<div class="warn">' + ICON_WARN + "<div><p><strong>Keep this save cheat-free.</strong> " +
        esc(enhanced.cheats) + "</p></div></div>";
    }

    out += '<div class="kpis">' +
      '<div class="kpi"><div class="kpi-label">Official 100%</div><div class="kpi-value" data-progress="official" data-format="pct">0%</div><div class="kpi-sub">five tracker categories</div></div>' +
      '<div class="kpi"><div class="kpi-label">Missions</div><div class="kpi-value" data-progress="missions" data-format="done-total"></div><div class="kpi-sub">per-save story checklist</div></div>' +
      '<div class="kpi"><div class="kpi-label">Gold Medals</div><div class="kpi-value" data-progress="gold" data-format="done-total"></div><div class="kpi-sub">70 needed for the achievement</div></div>' +
      '<div class="kpi"><div class="kpi-label">Achievements</div><div class="kpi-value" data-progress="achievements" data-format="done-total"></div><div class="kpi-sub">Enhanced PC set</div></div>' +
      "</div>";

    var r = Math.min(1, S.officialPct() / 100);
    var C = 2 * Math.PI * 76;
    out += '<div class="dash-grid"><div class="donut-panel">' +
      '<div class="donut-wrap"><svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Official completion percentage">' +
      '<circle class="donut-track" cx="84" cy="84" r="76" fill="none" stroke-width="10"/>' +
      '<circle class="donut-fill" data-donut="official" cx="84" cy="84" r="76" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg>' +
      '<div class="donut-num" data-progress="official" data-format="pct">0%</div></div>' +
      '<div class="donut-cap">Official 100%<br>checklist</div></div>' +
      '<div class="cats panel" style="padding:6px 18px;">';

    var cats = S.officialCategories();
    out += barRow(cats.missions.label, "missions") + barRow(cats.snf.label, "snf") +
      barRow(cats.hobbies.label, "hobbies") + barRow(cats.events.label, "events") + barRow(cats.misc.label, "misc");
    out += "</div></div>";

    var b = S.beyondStats();
    if ((S.state().setup || {}).goal !== "official") {
      out += '<div class="panel"><h3>Beyond 100%</h3><div class="cat-row">' +
        '<div class="cat-top"><span class="cat-name">Collectible &amp; challenge sets</span><span class="cat-val" data-progress="collectibles" data-format="done-total"></span></div>' +
        '<div class="bar"><div class="bar-fill" data-bar="collectibles"></div></div></div>' +
        '<div class="cat-row"><div class="cat-top"><span class="cat-name">Money ladder (assassinations + properties)</span><span class="cat-val" data-progress="money" data-format="done-total"></span></div>' +
        '<div class="bar"><div class="bar-fill" data-bar="money"></div></div></div>' +
        '<div class="cat-row"><div class="cat-top"><span class="cat-name">Achievements</span><span class="cat-val" data-progress="achievements" data-format="done-total"></span></div>' +
        '<div class="bar"><div class="bar-fill" data-bar="achievements"></div></div></div>' +
        "</div>";
    }

    if (d.bawsaq) {
      out += '<div class="panel"><h3>Enhanced notes</h3><p class="panel-note">' + esc(d.bawsaq) + "</p>" +
        (enhanced && enhanced.hswStory ? '<p class="panel-note">' + esc(enhanced.hswStory) + "</p>" : "") +
        (enhanced && enhanced.summary ? '<p class="panel-note">' + esc(enhanced.summary) + "</p>" : "") +
        "</div>";
    }

    out += '<div class="panel"><h3>Up next</h3><p class="panel-note">First open items per category, in recommended order.</p><div id="next-up"></div></div>';
    out += dataPanel();
    return out;
  }

  function dataPanel() {
    var ts = S.state().updatedAt;
    return '<div class="panel"><h3>Your progress data</h3>' +
      '<p class="panel-note">Saved in this browser (localStorage)' + (ts ? " - last change " + esc(new Date(ts).toLocaleString()) : "") +
      '. Export a JSON backup before switching browsers or clearing site data.</p>' +
      '<div class="btn-row"><button class="btn" id="btn-export">Export JSON</button>' +
      '<button class="btn" id="btn-import">Import JSON</button>' +
      '<button class="btn btn-danger" id="btn-reset">Reset all progress</button>' +
      '<input type="file" id="file-import" accept="application/json,.json" class="visually-hidden"></div></div>';
  }

  function rRoadmap() {
    var setup = S.state().setup || {};
    var endName = { "the-third-way": "The Third Way (all three survive)", "something-sensible": "Ending A (Trevor dies)", "the-times-come": "Ending B (Michael dies)" }[setup.ending] || "The Third Way ending";
    var out = sectionHead("Plan", "Recommended Roadmap",
      "The order of operations for a money-maximizing run, synthesized from the strategy guides linked in Resources." +
      (setup.ending ? " Your plan ends with " + esc(endName) + "." : ""));
    out += '<div class="steps">';
    ROADMAP.forEach(function (st) {
      out += '<div class="step"><div class="step-when">' + esc(st.when) + "</div><h3>" + esc(st.title) + "</h3><p>" + esc(st.body) + "</p></div>";
    });
    out += "</div>";
    return out;
  }

  /* story missions */

  function rMissions() {
    var d = S.data;
    if (!d.missions.length) return sectionHead("Official 100%", "Story Missions", "") + missingPanel("data/story.js");
    var setup = S.state().setup;
    var out = sectionHead("Official 100%", "Story Missions",
      setup
        ? "Your planned route: " + routeSummary(setup) + ". Only the missions on your path are shown."
        : "All main-story rows in flat wiki order (70 + 3 ending variants). Your playthrough covers 66 of them: one approach branch per heist, one ending. Rockstar's official figure is 69 missions; the difference is alternative heist setups, which are marked <em>alternative</em> and excluded from the checklist. Only one of the three endings is required.");
    out += filterBar(["missions"]);
    var q = ui.query.toLowerCase();
    var acts = {};
    var endings = [];
    d.missions.forEach(function (m) {
      if (m.choice !== "ending" && S.excludedBySetup(m)) return; // not on the planned route
      if (m.choice === "ending" && setup && setup.ending && m.id !== setup.ending) return;
      if (setup && m.briefing) return; // briefing noise once a route is chosen
      if (!matches(q, [m.name, m.choiceNote, (m.note || "") + " " + (m.gold || []).join(" ") + " " + (m.unlocks || []).join(" ")])) return;
      if (ui.char !== "all" && (m.chars || []).indexOf(ui.char) === -1) return;
      var done = S.get("m." + m.id) > 0;
      if (ui.status === "open" && done) return;
      if (ui.status === "done" && !done) return;
      if (m.ending) { endings.push(m); return; }
      var k = "Part " + ({ 1: "I", 2: "II", 3: "III" }[m.act] || "?");
      (acts[k] = acts[k] || []).push(m);
    });

    Object.keys(acts).forEach(function (k) {
      var items = acts[k];
      out += groupHead(k, "missions");
      out += '<div class="rows">';
      items.forEach(function (m) { out += missionRow(m); });
      out += "</div>";
    });
    if (endings.length) {
      out += groupHead(setup && setup.ending ? "The Ending" : "The Endings - any one completes the story", "missions");
      out += '<div class="rows">';
      endings.forEach(function (m) { out += missionRow(m); });
      out += "</div>";
    }
    if (!Object.keys(acts).length && !endings.length) out += noResults(q);
    return out;
  }

  function missionRow(m) {
    var chips = (m.chars || []).map(function (c) {
      return { text: c === "F" ? "Franklin" : c === "M" ? "Michael" : "Trevor", cls: "is-char-" + c.toLowerCase() };
    });
    if (m.gold && m.gold.length) chips.push({ text: m.gold.length + " gold objectives", cls: "is-gold" });
    if (m.choice && m.choice !== "ending") chips.push({ text: m.choice, cls: "is-choice" });
    if (m.briefing) chips.push({ text: "briefing - no gameplay", cls: "is-choice" });
    if (m.alt) chips.push({ text: "alternative approach", cls: "is-choice" });

    var det = "";
    if ((m.unlocks && m.unlocks.length) || (m.gold && m.gold.length) || m.choiceNote || m.note) {
      det = '<details class="row-detail"><summary style="cursor:pointer;color:var(--muted);font-size:13px;">Details</summary>';
      if (m.unlocks && m.unlocks.length) {
        det += '<div class="dt-title">Side content unlocked / do before</div><ul>';
        m.unlocks.forEach(function (u) { det += "<li>" + esc(u) + "</li>"; });
        det += "</ul>";
      }
      if (m.gold && m.gold.length) {
        det += '<div class="dt-title">Gold medal objectives</div><ul>';
        m.gold.forEach(function (g) { det += "<li>" + esc(g) + "</li>"; });
        det += "</ul>";
      }
      if (m.choiceNote) det += '<div class="dt-title">Recommended choice</div><ul><li>' + esc(m.choiceNote) + "</li></ul>";
      if (m.note) det += '<div class="dt-title">Note</div><ul><li>' + esc(m.note) + "</li></ul>";
      det += "</details>";
    }

    return checkRow({
      id: "m." + m.id, name: "# " + m.n + " " + m.name, chips: chips,
      medal: !m.ending && !m.briefing && m.gold !== false,
      medalId: "g." + m.id,
      links: [{ url: m.ign, label: "IGN: " + m.name }, { url: m.wiki, label: "Wiki: " + m.name }],
      detailHtml: det,
    });
  }

  /* strangers & freaks */

  function rSnf() {
    var d = S.data;
    if (!d.snf.length) return sectionHead("Official 100%", "Strangers & Freaks", "") + missingPanel("data/snf.js");
    var meta = T.snf && T.snf._meta && T.snf._meta.trackerNote;
    var out = sectionHead("Official 100%", "Strangers & Freaks",
      "Every strand across the three protagonists. The strands that count toward the official 100% are flagged." +
      (meta ? " How the tracker counts: " + esc(meta) : ""));
    out += filterBar(["snf"]);
    var q = ui.query.toLowerCase();
    var renderedAny = false;
    d.snf.forEach(function (s) {
      var rows = [];
      (s.missions || []).forEach(function (mm, i) {
        var id = "s." + s.id + "." + i;
        var done = S.get(id) > 0;
        if (ui.status === "open" && done) return;
        if (ui.status === "done" && !done) return;
        if (!matches(q, [mm.name, s.name, s.contact, mm.note])) return;
        var chips = [];
        if (mm.required) chips.push({ text: "counts for 100%", cls: "is-100" });
        rows.push(checkRow({ id: id, name: mm.name, chips: chips, note: mm.note ? esc(mm.note) : null, medal: true, medalId: "gs." + s.id + "." + i }));
      });
      if (!rows.length) return;
      renderedAny = true;
      out += groupHead(s.name + " - " + s.contact + (s.required ? " (required)" : ""), "snf");
      if (s.note) out += '<div class="row-note" style="padding:0 6px 8px;">' + esc(s.note) + "</div>";
      out += '<div class="rows">' + rows.join("") + "</div>";
    });
    if (!renderedAny) out += noResults(q);
    return out;
  }

  /* hobbies / events / misc */

  function rHobbies() {
    var d = S.data;
    if (!d.hobbies.length) return sectionHead("Official 100%", "Hobbies & Pastimes", "") + missingPanel("data/tracker.js");
    var req = d.hobbiesRequired;
    var out = sectionHead("Official 100%", "Hobbies & Pastimes",
      "The activities the official tracker requires" + (req ? " (" + req + " items total)" : "") + ". Use the counters for multi-part objectives like the shooting range challenges.");
    var q = ui.query.toLowerCase();
    var rows = [];
    d.hobbies.forEach(function (h) {
      if (!matches(q, [h.name, h.detail, h.tip])) return;
      var id = "h." + h.id;
      var done = S.countOf(id) >= (h.count || 1);
      if (ui.status === "open" && done) return;
      if (ui.status === "done" && !done) return;
      rows.push(checkRow({
        id: id, name: h.name, max: (h.count || 1),
        note: h.detail ? esc(h.detail) : null,
        stepper: (h.count || 1) > 1 ? stepperHtml(id, h.count) : null,
        detailHtml: h.tip ? '<div class="row-detail"><div class="dt-title">Tip</div><ul><li>' + esc(h.tip) + "</li></ul></div>" : "",
      }));
    });
    if (!rows.length) return out + noResults(q);
    out += groupHead("Required activities", "hobbies");
    out += '<div class="rows">' + rows.join("") + "</div>";
    return out;
  }

  function rEvents() {
    var d = S.data;
    if (!d.events.length) return sectionHead("Official 100%", "Random Events", "") + missingPanel("data/tracker.js");
    var req = d.eventsRequired;
    var total = d.events.length;
    var out = sectionHead("Official 100%", "Random Events",
      "Any " + (req || "14") + " of the " + total + " random events count toward 100%. The most reliable ones are flagged <em>recommended</em>.");
    out += filterBar(["events"]);
    var q = ui.query.toLowerCase();
    var rows = [];
    d.events.forEach(function (e) {
      if (ui.recOnly && !e.recommended) return;
      if (!matches(q, [e.name, e.location, e.tip])) return;
      var id = "e." + e.id;
      var done = S.get(id) > 0;
      if (ui.status === "open" && done) return;
      if (ui.status === "done" && !done) return;
      rows.push(checkRow({
        id: id, name: e.name,
        note: e.location ? esc(e.location) : null,
        chips: e.recommended ? [{ text: "recommended", cls: "is-100" }] : [],
        detailHtml: e.tip ? '<div class="row-detail"><div class="dt-title">Tip</div><ul><li>' + esc(e.tip) + "</li></ul></div>" : "",
      }));
    });
    if (!rows.length) return out + noResults(q);
    out += groupHead("Events", "events");
    out += '<div class="rows">' + rows.join("") + "</div>";
    return out;
  }

  function rMisc() {
    var d = S.data;
    if (!d.misc.length) return sectionHead("Official 100%", "Miscellaneous", "") + missingPanel("data/tracker.js");
    var out = sectionHead("Official 100%", "Miscellaneous",
      "The final tracker category. Items linked to a collectible set update automatically when you progress the set in Collectibles.");
    var q = ui.query.toLowerCase();
    var rows = [];
    d.misc.forEach(function (x) {
      if (!matches(q, [x.name, x.detail, x.tip])) return;
      var regIt = S.item("x." + x.id);
      var refId = (regIt && regIt.refTarget) || ("x." + x.id);
      var it = S.item(refId) || { count: x.count || 1 };
      var count = x.count || it.count || 1;
      var done = S.countOf(refId) >= count;
      if (ui.status === "open" && done) return;
      if (ui.status === "done" && !done) return;
      var chips = x.ref && regIt && regIt.refTarget ? [{ text: "linked to Collectibles", cls: "is-100" }] : [];
      if (regIt && regIt.autoProps) {
        /* auto-derived from owned properties: no checkbox, live count chip */
        var owned = Math.min(S.countOf(refId), count);
        var autoNote = '<div class="row-note">Auto-tracked: tick properties you buy in <a class="ext" href="#money">Money &amp; Assets</a>.</div>';
        rows.push('<div class="row' + (done ? " is-done" : "") + '" data-row="x.' + esc(x.id) + '"><div class="row-main">' +
          '<div class="row-body"><div class="row-name">' + esc(x.name) + "</div>" + autoNote + "</div>" +
          '<span class="chip' + (done ? " is-100" : "") + '">' + owned + " / " + count + " owned</span></div></div>");
        return;
      }
      rows.push(checkRow({
        id: refId, name: x.name, chips: chips, max: count,
        note: x.detail ? esc(x.detail) : null,
        stepper: count > 1 ? stepperHtml(refId, count) : null,
        detailHtml: x.tip ? '<div class="row-detail"><div class="dt-title">Tip</div><ul><li>' + esc(x.tip) + "</li></ul></div>" : "",
      }));
    });
    if (!rows.length) return out + noResults(q);
    out += groupHead("Miscellaneous objectives", "misc");
    out += '<div class="rows">' + rows.join("") + "</div>";
    return out;
  }

  /* collectibles */

  function rCollectibles() {
    var d = S.data;
    if (!d.collectibles.length) return sectionHead("Beyond 100%", "Collectibles", "") + missingPanel("data/collectibles.js");
    var out = sectionHead("Beyond 100%", "Collectibles & Challenge Sets",
      "None of these count toward the official 100% except where flagged - they are tracked here for a fully complete save. Links open interactive maps and location guides.");
    var q = ui.query.toLowerCase();
    var rows = [];
    d.collectibles.forEach(function (c) {
      if (!matches(q, [c.name, c.unlock, c.howto, c.tip])) return;
      var id = "c." + c.id;
      var done = S.countOf(id) >= (c.count || 1);
      if (ui.status === "open" && done) return;
      if (ui.status === "done" && !done) return;
      var chips = [];
      if (c.char) chips.push({ text: c.char === "F" ? "Franklin" : c.char === "M" ? "Michael" : c.char === "T" ? "Trevor" : c.char, cls: "is-char-" + String(c.char).toLowerCase() });
      if (c.counts100) chips.push({ text: "feeds official 100%", cls: "is-100" });
      var links = (c.guides || []).map(function (g) { return { url: g.url, label: g.name || "Guide" }; });
      var det = "";
      if (c.howto || c.tip || c.counts100Note || c.unlock) {
        det = '<div class="row-detail">';
        if (c.howto) det += '<div class="dt-title">How</div><ul><li>' + esc(c.howto) + "</li></ul>";
        if (c.counts100Note) det += '<div class="dt-title">100% status</div><ul><li>' + esc(c.counts100Note) + "</li></ul>";
        if (c.unlock) det += '<div class="dt-title">Unlocks</div><ul><li>' + esc(c.unlock) + "</li></ul>";
        if (c.tip) det += '<div class="dt-title">Tip</div><ul><li>' + esc(c.tip) + "</li></ul>";
        det += "</div>";
      }
      rows.push(checkRow({
        id: id, name: c.name, chips: chips, max: (c.count || 1),
        note: c.unlock ? esc("Rewards: " + c.unlock) : null,
        stepper: (c.count || 1) > 1 ? stepperHtml(id, c.count) : null,
        links: links, detailHtml: det,
      }));
    });
    if (!rows.length) return out + noResults(q);
    out += groupHead("Sets", "collectibles");
    out += '<div class="rows">' + rows.join("") + "</div>";
    return out;
  }

  /* money */

  function rMoney() {
    var d = S.data;
    if (!d.assassinations.length && !d.properties.length) return sectionHead("Beyond 100%", "Money & Assets", "") + missingPanel("data/money.js");
    var out = sectionHead("Beyond 100%", "Money & Assets",
      "The assassination-investment ladder that takes each character past a billion dollars, plus the income properties worth owning." +
      (d.bawsaq ? " BAWSAQ status: " + esc(d.bawsaq) : ""));
    if (d.moneyRules.length) {
      out += '<div class="panel"><h3>Money rules</h3><ul class="row-detail" style="padding-left:18px;">';
      d.moneyRules.forEach(function (r) { out += "<li>" + esc(r) + "</li>"; });
      out += "</ul></div>";
    }
    var q = ui.query.toLowerCase();
    if (d.storyStocks.length) {
      out += groupHead("Story-driven stock moves", "money:storyStocks");
      out += '<div class="rows">';
      d.storyStocks.forEach(function (ss) {
        if (!matches(q, [ss.label, ss.buy, ss.sell, ss.tip])) return;
        var det = '<div class="row-detail"><div class="dt-title">Play</div><ul>' +
          "<li>" + esc(ss.buy) + "</li><li>" + esc(ss.sell) + " (" + esc(ss.ret) + ")</li></ul></div>";
        if (ss.tip) det += '<div class="row-detail"><div class="dt-title">Tip</div><ul><li>' + esc(ss.tip) + "</li></ul></div>";
        out += checkRow({ id: "ss." + ss.id, name: ss.label, note: esc(ss.ret), detailHtml: det });
      });
      out += "</div>";
    }
    if (d.assassinations.length) {
      out += groupHead("Lester's assassinations", "money:assassinations");
      out += '<div class="rows">';
      d.assassinations.forEach(function (a) {
        if (!matches(q, [a.mission, a.timing, a.tip])) return;
        var det = "";
        if (a.stocks && a.stocks.length) {
          det = '<div class="row-detail"><div class="dt-title">Stock plays</div><ul>';
          a.stocks.forEach(function (st) {
            det += "<li>" + esc(st.name + (st.ticker ? " (" + st.ticker + ", " + (st.market || "?") + ")" : "")) +
              " - buy " + esc(st.buy || "?") + ", sell " + esc(st.sell || "?") + (st.ret ? " (" + esc(st.ret) + ")" : "") + "</li>";
          });
          det += "</ul>";
          if (a.tip) det += '<div class="dt-title">Tip</div><ul><li>' + esc(a.tip) + "</li></ul>";
          det += "</div>";
        }
        out += checkRow({ id: "mo." + a.id, name: a.mission, note: a.timing ? esc(a.timing) : null, detailHtml: det });
      });
      out += "</div>";
    }
    if (d.properties.length) {
      out += groupHead("Properties", "money:properties");
      out += '<div class="table-wrap panel" style="padding:4px 0 0;"><table><thead><tr><th>Own</th><th>Property</th><th>Character</th><th class="num">Price</th><th>Income</th><th>Perk</th></tr></thead><tbody id="prop-body"></tbody></table></div>';
    }
    return out;
  }

  function rAchievements() {
    var d = S.data;
    if (!d.achievements.length) return sectionHead("Beyond 100%", "Achievements", "") + missingPanel("data/achievements.js");
    var groups = { story: "Story", activities: "Activities", collectibles: "Collectibles", money: "Money", online: "GTA Online (out of scope)" };
    var out = sectionHead("Beyond 100%", "Achievements",
      "The full " + d.achievements.length + "-achievement Enhanced PC set. Story-mode achievements are the ones this run earns naturally; the Online ones are listed for completeness.");
    out += '<div class="filters" role="group" aria-label="Achievement group filter">';
    ["all", "story", "activities", "collectibles", "money", "online"].forEach(function (g) {
      out += '<button class="fbtn" data-ach="' + g + '" aria-pressed="' + (ui.achGroup === g) + '">' + esc(g === "all" ? "All" : groups[g]) + "</button>";
    });
    out += '<span class="spacer"></span><span class="mini-note" data-progress="achievements" data-format="done-total"></span></div>';
    var q = ui.query.toLowerCase();
    var shown = 0;
    Object.keys(groups).forEach(function (g) {
      if (ui.achGroup !== "all" && ui.achGroup !== g) return;
      var rows = [];
      d.achievements.forEach(function (a) {
        if (a.group !== g) return;
        if (!matches(q, [a.name, a.desc, a.tip])) return;
        var done = S.get("a." + a.id) > 0;
        if (ui.status === "open" && done) return;
        if (ui.status === "done" && !done) return;
        shown++;
        var chips = [];
        if (a.missable === true) chips.push({ text: "missable", cls: "is-choice" });
        rows.push(checkRow({
          id: "a." + a.id, name: a.name,
          note: a.desc ? esc(a.desc) : null,
          chips: chips,
          detailHtml: a.tip ? '<div class="row-detail"><div class="dt-title">Tip</div><ul><li>' + esc(a.tip) + "</li></ul></div>" : "",
        }));
      });
      if (!rows.length) return;
      out += groupHead(groups[g], "achievements:" + g);
      out += '<div class="rows">' + rows.join("") + "</div>";
    });
    if (!shown) out += noResults(q);
    return out;
  }

  function rResources() {
    var d = S.data.resources;
    var out = sectionHead("Reference", "Resources",
      "The external guides this checklist was built from, verified links for playing alongside.");
    if (!d) return out + missingPanel("data/resources.js");
    var e = d.enhanced || {};
    if (e.summary) out += '<div class="panel"><h3>GTA V Enhanced (PC) notes</h3><p class="panel-note">' + esc(e.summary) + "</p>" +
      (e.hswStory ? '<p class="panel-note">' + esc(e.hswStory) + "</p>" : "") +
      (e.achievementDelta ? '<p class="panel-note">' + esc(e.achievementDelta) + "</p>" : "") + "</div>";
    var types = { walkthrough: "Walkthroughs", map: "Interactive maps", video: "Video guides", wiki: "Wikis", official: "Official", reference: "Reference" };
    Object.keys(types).forEach(function (t) {
      var links = (d.links || []).filter(function (l) { return l.type === t && safeUrl(l.url); });
      if (!links.length) return;
      out += groupHead(types[t], "none");
      out += '<div class="rows">';
      links.forEach(function (l) {
        out += '<div class="row"><div class="row-main"><div class="row-body"><div class="row-name"><a class="ext" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.name) + '</a></div>' +
          (l.note ? '<div class="row-note">' + esc(l.note) + "</div>" : "") +
          '</div><span class="row-links">' + extLink(l.url, l.name) + "</span></div></div>";
      });
      out += "</div>";
    });
    return out;
  }

  /* ---------- property table body ---------- */

  function renderPropertyRows() {
    var body = byId("prop-body");
    if (!body) return;
    var q = ui.query.toLowerCase();
    var html = "";
    S.data.properties.forEach(function (p) {
      if (!matches(q, [p.name, p.perk, p.income])) return;
      var id = "p." + p.id;
      var owned = S.get(id) > 0;
      if (ui.status === "open" && owned) return;
      if (ui.status === "done" && !owned) return;
      html += "<tr" + (owned ? ' style="color:var(--muted)"' : "") + '><td><input type="checkbox" class="row-check" data-id="' + esc(id) + '" ' + (owned ? "checked" : "") + ' aria-label="Mark ' + esc(p.name) + ' owned"></td>' +
        "<td>" + esc(p.name) + "</td><td>" + esc(p.char ? (p.char === "F" ? "Franklin" : p.char === "M" ? "Michael" : "Trevor") : "Any") + "</td>" +
        '<td class="num">' + (fmtMoney(p.price) || "-") + "</td><td>" + esc(p.income || "-") + "</td><td>" + esc(p.perk || "-") + "</td></tr>";
    });
    body.innerHTML = html || '<tr><td colspan="6" class="no-results">No properties match.</td></tr>';
  }

  /* ---------- filters ---------- */

  function filterBar(kinds) {
    var out = '<div class="filters" role="group" aria-label="Filters">';
    if (kinds.indexOf("missions") !== -1 || kinds.indexOf("snf") !== -1) {
      out += '<button class="fbtn is-char-f" data-char="F" aria-pressed="' + (ui.char === "F") + '">Franklin</button>' +
        '<button class="fbtn is-char-m" data-char="M" aria-pressed="' + (ui.char === "M") + '">Michael</button>' +
        '<button class="fbtn is-char-t" data-char="T" aria-pressed="' + (ui.char === "T") + '">Trevor</button>';
    }
    if (kinds.indexOf("events") !== -1) {
      out += '<button class="fbtn" data-rec="1" aria-pressed="' + ui.recOnly + '">Recommended only</button>';
    }
    out += '<button class="fbtn" data-status="open" aria-pressed="' + (ui.status === "open") + '">Open</button>' +
      '<button class="fbtn" data-status="done" aria-pressed="' + (ui.status === "done") + '">Done</button>' +
      '<span class="spacer"></span><span class="mini-note">Search filters this list</span></div>';
    return out;
  }

  /* ---------- progress binding ---------- */

  function catProgressByKey(key) {
    var d = S.data;
    var map = {
      missions: function () { var c = S.officialCategories().missions; return { done: c.done, total: c.total, pct: c.pct }; },
      snf: function () { var c = S.officialCategories().snf; return { done: c.done, total: c.total, pct: c.pct }; },
      hobbies: function () { var c = S.officialCategories().hobbies; return { done: c.done, total: c.total, pct: c.pct }; },
      events: function () { var c = S.officialCategories().events; return { done: c.done, total: c.total, pct: c.pct }; },
      misc: function () { var c = S.officialCategories().misc; return { done: c.done, total: c.total, pct: c.pct }; },
      official: function () { var p = S.officialPct(); return { done: 0, total: 0, pct: p }; },
      collectibles: function () { var b = S.beyondStats(); return { done: b.collectibles.done, total: b.collectibles.total, pct: b.collectibles.pct }; },
      achievements: function () { var b = S.beyondStats(); return { done: b.achievements.done, total: b.achievements.total, pct: b.achievements.pct }; },
      money: function () { var b = S.beyondStats(); return { done: b.money.done, total: b.money.total, pct: b.money.pct }; },
      gold: function () { var b = S.beyondStats(); return { done: Math.min(b.golds, b.goldTarget), total: b.goldTarget, pct: b.golds / (b.goldTarget || 1) * 100 }; },
    };
    if (map[key]) return map[key]();
    var m = key.match(/^(achievements|money):(.+)$/);
    if (m) {
      var d = S.data;
      var ids = [];
      if (m[1] === "money") {
        ids = (m[2] === "assassinations" ? d.assassinations.map(function (a) { return "mo." + a.id; })
          : m[2] === "storyStocks" ? d.storyStocks.map(function (s) { return "ss." + s.id; })
          : d.properties.map(function (p) { return "p." + p.id; }));
      } else {
        ids = d.achievements.filter(function (a) { return a.group === m[2]; }).map(function (a) { return "a." + a.id; });
      }
      var done = 0;
      ids.forEach(function (id) { if (S.get(id) > 0) done++; });
      return { done: done, total: ids.length, pct: ids.length ? done / ids.length * 100 : 0 };
    }
    return { done: 0, total: 0, pct: 0 };
  }

  function updateProgressUI() {
    qa("[data-progress]").forEach(function (el) {
      var key = el.getAttribute("data-progress");
      var c = catProgressByKey(key);
      var fmt = el.getAttribute("data-format");
      if (fmt === "pct") el.textContent = pctStr(c.pct);
      else if (c.total) el.textContent = c.done + " / " + c.total;
      else el.textContent = "";
    });
    qa("[data-bar]").forEach(function (el) {
      var c = catProgressByKey(el.getAttribute("data-bar"));
      el.style.width = Math.max(0, Math.min(100, c.pct)) + "%";
    });
    var donut = qa("[data-donut]")[0];
    if (donut) {
      var C = 2 * Math.PI * 76;
      donut.setAttribute("stroke-dashoffset", (C * (1 - Math.max(0, Math.min(1, S.officialPct() / 100)))).toFixed(1));
    }
    qa("[data-row]").forEach(function (el) {
      var cb = el.querySelector(".row-check");
      if (!cb) return;
      var done = S.get(cb.getAttribute("data-id")) > 0;
      el.classList.toggle("is-done", done);
    });
  }

  /* ---------- next-up suggestions ---------- */

  function renderNextUp() {
    var el = byId("next-up");
    if (!el) return;
    var cats = S.officialCategories();
    var rows = [];
    var order = [
      { key: "missions", label: "Story Missions", hash: "#missions", ids: function () { return S.data.missions.filter(function (m) { return !m.ending && !m.briefing && !S.excludedBySetup(m); }).map(function (m) { return "m." + m.id; }); } },
      { key: "snf", label: "Strangers & Freaks", hash: "#snf", ids: function () {
        var ids = [];
        S.data.snf.forEach(function (s) { (s.missions || []).forEach(function (mm, i) { if (mm.required) ids.push("s." + s.id + "." + i); }); });
        return ids;
      } },
      { key: "hobbies", label: "Hobbies", hash: "#hobbies", ids: function () { return S.data.hobbies.map(function (h) { return "h." + h.id; }); } },
      { key: "events", label: "Random Events", hash: "#events", ids: function () { return S.data.events.map(function (e) { return "e." + e.id; }); } },
      { key: "misc", label: "Miscellaneous", hash: "#misc", ids: function () { return S.data.misc.map(function (x) { return "x." + x.id; }); } },
    ];
    order.forEach(function (o) {
      var c = cats[o.key];
      if (!c || c.total === 0 || c.done >= c.total) return;
      var ids = o.ids();
      for (var i = 0; i < ids.length; i++) {
        var it = S.item(ids[i]);
        if (it && S.countOf(ids[i]) < it.count) {
          rows.push('<div class="cat-row"><div class="cat-top"><span class="cat-name">' + esc(o.label) + "</span>" +
            '<a class="ext" href="' + o.hash + '" style="font-size:13px;">' + esc(it.name) + "</a></div></div>");
          break;
        }
      }
    });
    el.innerHTML = rows.length ? rows.join("") : '<p class="panel-note">Official 100% checklist is complete. Finish the beyond-100% sets and achievements.</p>';
  }

  /* ---------- nav & router ---------- */

  function renderNav() {
    var goal = (S.state().setup || {}).goal;
    var html = "";
    NAV_GROUPS.forEach(function (g) {
      if (g.scope && goal === "official") return;
      html += '<div class="nav-group"><div class="nav-label">' + esc(g.label) + '</div><nav class="nav" aria-label="' + esc(g.label) + '">';
      g.items.forEach(function (id) {
        var sec = SECTIONS[id];
        html += '<a href="#' + id + '"' + (ui.section === id ? ' aria-current="page"' : "") + ">" + esc(sec.nav) +
          (sec.cat ? '<span class="nav-pct" data-progress="' + sec.cat + '" data-format="pct"></span>' : "") + "</a>";
      });
      html += "</nav></div>";
    });
    byId("side-nav").innerHTML = html;
  }

  function renderTopbar() {
    byId("view-title").textContent = SECTIONS[ui.section].title;
    document.title = SECTIONS[ui.section].title + " - GTA V Enhanced Tracker";
  }

  function render() {
    var view = byId("view");
    var fn = { dashboard: rDashboard, setup: rSetup, roadmap: rRoadmap, missions: rMissions, snf: rSnf, hobbies: rHobbies,
      events: rEvents, misc: rMisc, collectibles: rCollectibles, money: rMoney, achievements: rAchievements, resources: rResources }[ui.section];
    view.innerHTML = fn();
    if (ui.section === "money") renderPropertyRows();
    if (ui.section === "dashboard") renderNextUp();
    renderNav();
    renderTopbar();
    updateProgressUI();
  }

  function setSection(id) {
    var goal = (S.state().setup || {}).goal;
    if (!SECTIONS[id] || (goal === "official" && ["collectibles", "money", "achievements"].indexOf(id) !== -1)) id = "dashboard";
    ui.section = id;
    ui.query = "";
    byId("q").value = "";
    render();
    byId("main-content").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- toast ---------- */

  var toastTimer = null;
  function toast(msg) {
    var el = byId("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  /* ---------- global events (delegated) ---------- */

  document.addEventListener("change", function (ev) {
    var t = ev.target;
    if (t.classList && t.classList.contains("row-check")) {
      var id = t.getAttribute("data-id");
      var max = parseInt(t.getAttribute("data-max"), 10) || 1;
      if (max > 1) {
        /* multi-part objective: ticking marks it fully complete for this row's requirement */
        var alreadyDone = S.countOf(id) >= max;
        S.set(id, alreadyDone ? 0 : max);
      } else {
        S.toggle(id);
      }
      return;
    }
    if (t.classList && t.classList.contains("step-num")) {
      var id = t.getAttribute("data-num");
      var it = S.item(id);
      var max = it ? it.count : 99;
      var v = Math.max(0, Math.min(max, parseInt(t.value, 10) || 0));
      S.set(id, v);
      return;
    }
  });

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("button, a") : null;
    if (!t) return;
    if (t.hasAttribute("data-medal")) {
      var gid = t.getAttribute("data-medal");
      S.set(gid, S.get(gid) > 0 ? 0 : 1);
      t.setAttribute("aria-pressed", S.get(gid) > 0);
      return;
    }
    if (t.hasAttribute("data-step")) {
      var id = t.getAttribute("data-id");
      var delta = parseInt(t.getAttribute("data-step"), 10);
      var it = S.item(id);
      var max = it ? it.count : 99;
      S.set(id, Math.max(0, Math.min(max, S.get(id) + delta)));
      return;
    }
    if (t.hasAttribute("data-char")) {
      ui.char = ui.char === t.getAttribute("data-char") ? "all" : t.getAttribute("data-char");
      render(); return;
    }
    if (t.hasAttribute("data-status")) {
      ui.status = ui.status === t.getAttribute("data-status") ? "all" : t.getAttribute("data-status");
      render(); return;
    }
    if (t.hasAttribute("data-rec")) {
      ui.recOnly = !ui.recOnly;
      render(); return;
    }
    if (t.hasAttribute("data-ach")) {
      ui.achGroup = t.getAttribute("data-ach");
      render(); return;
    }
    if (t.id === "btn-plan-apply") { applyPlan(); return; }
    if (t.id === "btn-plan-clear") {
      S.setSetup(null);
      toast("Plan cleared - all routes shown.");
      render();
      return;
    }
    if (t.id === "btn-export") { S.exportState(); toast("Progress exported as JSON."); return; }
    if (t.id === "btn-import") { byId("file-import").click(); return; }
    if (t.id === "btn-reset") {
      if (window.confirm("Reset ALL tracked progress? This cannot be undone.")) {
        S.resetAll();
        render();
        toast("Progress reset.");
      }
      return;
    }
  });

  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.id === "file-import") {
      var f = ev.target.files[0];
      if (!f) return;
      S.importState(f, function (err) {
        if (err) toast(err); else { render(); toast("Progress imported."); }
        ev.target.value = "";
      });
    }
  });

  byId("q").addEventListener("input", function () {
    ui.query = this.value.trim();
    render();
  });

  window.addEventListener("hashchange", function () {
    setSection(location.hash.replace("#", "") || "dashboard");
  });

  /* ---------- init ---------- */

  S.onChange(function () {
    updateProgressUI();
    if (ui.section === "dashboard") { renderNextUp(); }
    if (ui.section === "money") renderPropertyRows();
    /* sync visible checkboxes/steppers after store change */
    qa(".row-check[data-id]").forEach(function (cb) {
      var id = cb.getAttribute("data-id");
      var checked = S.get(id) > 0;
      if (cb.checked !== checked) cb.checked = checked;
    });
    qa("[data-stepper]").forEach(function (st) {
      var id = st.getAttribute("data-stepper");
      var it = S.item(id);
      var max = it ? it.count : 99;
      var v = Math.min(S.get(id), max);
      var num = st.querySelector(".step-num");
      if (num && parseInt(num.value, 10) !== v) num.value = v;
      var btns = st.querySelectorAll(".step-btn");
      btns[0].disabled = v <= 0;
      btns[1].disabled = v >= max;
    });
  });

  S.load();
  S.buildRegistry();
  setSection(location.hash.replace("#", "") || "dashboard");
})();
