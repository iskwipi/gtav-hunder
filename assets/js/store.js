/* State store: registry of trackable items + persisted check state.
   All progress math lives here; app.js renders. */
(function () {
  "use strict";

  var LS_KEY = "gtav-hunder-tracker-v1";

  var store = {
    data: {},      // window.GTAV payloads, assigned by app.js before init
    items: {},     // id -> item descriptor
    order: [],     // canonical item order for suggestions
    state: { v: 1, checks: {}, updatedAt: null },
    listeners: [],
  };

  /* ---------- persistence ---------- */

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.v === 1 && parsed.checks) store.state = parsed;
      }
    } catch (e) {
      /* corrupted or unavailable storage: keep defaults */
    }
  }

  function save() {
    store.state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(store.state));
    } catch (e) {
      /* storage full or blocked: state stays in memory */
    }
  }

  /* Setup (the chosen route) persists with the state; reset keeps it. */
  function setSetup(setup) {
    store.state.setup = setup || null;
    save();
    emit();
  }

  /* Mission rows excluded by the chosen route. Null setup = undecided = show all.
     Merryweather: the Minisub setup serves BOTH approaches (Offshore airlifts it with
     the Cargobob), so only the Cargobob row is skippable (Freighter route). */
  function excludedBySetup(m) {
    var s = store.state.setup;
    if (!s) return false;
    if (s.jewel === "smart" && m.id === "carbine-rifles") return true;
    if (s.jewel === "loud" && (m.id === "bugstars-equipment" || m.id === "bz-gas-grenades")) return true;
    if ((s.merryweather === "freighter" || s.merryweather === "cargobob") && m.id === "cargobob") return true;
    if (s.bigscore === "obvious" && (m.id === "stingers" || m.id === "gauntlet")) return true;
    if (s.bigscore === "subtle" && (m.id === "driller" || m.id === "sidetracked")) return true;
    return false;
  }

  function get(id) { return store.state.checks[id] || 0; }

  function set(id, val) {
    if (val <= 0) delete store.state.checks[id];
    else store.state.checks[id] = val;
    save();
    emit();
  }

  function toggle(id) { set(id, get(id) > 0 ? 0 : 1); }

  function resetAll() {
    /* reset clears progress but keeps the chosen route (clear it separately on the Plan page) */
    store.state = { v: 1, checks: {}, updatedAt: null, setup: store.state.setup || null };
    save();
    emit();
  }

  function replaceState(obj) {
    if (!obj || obj.v !== 1 || typeof obj.checks !== "object") return false;
    var setup = (obj.setup && typeof obj.setup === "object") ? obj.setup : store.state.setup;
    store.state = { v: 1, checks: obj.checks, updatedAt: obj.updatedAt || null, setup: setup };
    save();
    emit();
    return true;
  }

  function exportState() {
    var payload = JSON.stringify(store.state, null, 2);
    var blob = new Blob([payload], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "gtav-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function importState(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var ok = false, err = null;
      try {
        ok = replaceState(JSON.parse(reader.result));
        if (!ok) err = "File is not a valid tracker export (expected {\"v\":1,\"checks\":{...}}).";
      } catch (e) {
        err = "File is not valid JSON.";
      }
      cb(err);
    };
    reader.onerror = function () { cb("File could not be read."); };
    reader.readAsText(file);
  }

  /* ---------- registry ---------- */

  function addItem(item) {
    if (!item || !item.id) return;
    if (store.items[item.id]) return; // refs register once
    store.items[item.id] = item;
    store.order.push(item.id);
  }

  function item(id) { return store.items[id]; }

  /* Builds one flat registry from all data sections.
     Types: mission, snf, hobby, event, misc, collectible, achievement, assassination, property */
  function buildRegistry() {
    store.items = {};
    store.order = [];
    var d = store.data;

    (d.missions || []).forEach(function (m) {
      addItem({ id: "m." + m.id, type: "mission", name: m.name, count: 1,
                n: m.n, chars: m.chars, act: m.act, ending: !!m.ending, gold: !!m.gold });
    });
    (d.snf || []).forEach(function (s) {
      (s.missions || []).forEach(function (mm, i) {
        addItem({ id: "s." + s.id + "." + i, type: "snf", name: mm.name, count: 1,
                  strand: s.name, char: s.char, required: !!mm.required, note: mm.note || null });
      });
    });
    (d.hobbies || []).forEach(function (h) {
      addItem({ id: "h." + h.id, type: "hobby", name: h.name, count: h.count || 1,
                detail: h.detail || null, tip: h.tip || null });
    });
    (d.events || []).forEach(function (e) {
      addItem({ id: "e." + e.id, type: "event", name: e.name, count: 1,
                location: e.location || null, recommended: !!e.recommended, tip: e.tip || null });
    });
    (d.misc || []).forEach(function (x) {
      addItem({ id: "x." + x.id, type: "misc", name: x.name, count: x.count || 1,
                ref: x.ref || null, detail: x.detail || null, tip: x.tip || null });
    });
    (d.collectibles || []).forEach(function (c) {
      addItem({ id: "c." + c.id, type: "collectible", name: c.name, count: c.count || 1,
                refTarget: c.refTarget || null, unlock: c.unlock || null,
                howto: c.howto || null, tip: c.tip || null, guides: c.guides || [] });
    });
    (d.achievements || []).forEach(function (a) {
      addItem({ id: "a." + a.id, type: "achievement", name: a.name, count: 1,
                group: a.group || null, desc: a.desc || null, missable: a.missable,
                tip: a.tip || null });
    });
    (d.assassinations || []).forEach(function (as) {
      addItem({ id: "mo." + as.id, type: "assassination", name: as.mission, count: 1 });
    });
    (d.storyStocks || []).forEach(function (ss) {
      addItem({ id: "ss." + ss.id, type: "money", name: ss.label, count: 1 });
    });
    (d.properties || []).forEach(function (p) {
      addItem({ id: "p." + p.id, type: "property", name: p.name, count: 1,
                char: p.char || null, price: p.price || null, income: p.income || null,
                perk: p.perk || null, note: p.note || null });
    });

    /* Misc items that reference a collectible share its state id: one source of truth. */
    (d.misc || []).forEach(function (x) {
      if (x.ref && store.items["c." + x.ref]) {
        store.items["x." + x.id].refTarget = "c." + x.ref;
      }
    });
    /* The 5-properties misc objective derives from owned p.* items. */
    if (store.items["x.properties-5"]) {
      store.items["x.properties-5"].autoProps = true;
    }
  }

  /* ---------- progress ---------- */

  function countOf(id) {
    var it = store.items[id];
    if (!it) return 0;
    if (it.autoProps) {
      var owned = 0;
      Object.keys(store.items).forEach(function (k) {
        if (k.indexOf("p.") === 0 && get(k) > 0) owned++;
      });
      return Math.min(owned, it.count);
    }
    if (it.refTarget) return get(it.refTarget);
    return Math.min(get(id), it.count);
  }

  /* A category = list of item ids + total weight. */
  function catProgress(ids) {
    var done = 0, total = 0;
    ids.forEach(function (id) {
      var it = store.items[id];
      if (!it) return;
      total += it.count;
      done += countOf(id);
    });
    return { done: done, total: total, pct: total ? (done / total) * 100 : 0 };
  }

  /* Official 100% = the five in-game tracker categories, adapted to the chosen route. */
  function officialCategories() {
    var d = store.data;
    var s = store.state.setup;
    var missionIds = [], endingAny = false, endingDone = false;
    (d.missions || []).forEach(function (m) {
      if (m.ending) {
        /* with a plan, only the chosen ending fills the single slot */
        if (s && s.ending) {
          if (m.id === s.ending) { endingAny = true; if (get("m." + m.id) > 0) endingDone = true; }
        } else { endingAny = true; if (get("m." + m.id) > 0) endingDone = true; }
        return;
      }
      if (m.briefing) return;
      if (s ? excludedBySetup(m) : m.alt) return;
      missionIds.push("m." + m.id);
    });
    var snfIds = [];
    (d.snf || []).forEach(function (s) {
      (s.missions || []).forEach(function (mm, i) {
        if (mm.required) snfIds.push("s." + s.id + "." + i);
      });
    });
    var hobbyIds = (d.hobbies || []).map(function (h) { return "h." + h.id; });
    var eventIds = (d.events || []).map(function (e) { return "e." + e.id; });
    var miscIds = (d.misc || []).map(function (x) { return "x." + x.id; });

    var missionP = catProgress(missionIds);
    missionP.done += endingDone ? 1 : 0;
    missionP.total += endingAny ? 1 : 0;
    if (missionP.total) missionP.pct = (missionP.done / missionP.total) * 100;

    var events = catProgress(eventIds);
    /* any-N counts: cap contribution at required */
    var evRequired = d.eventsRequired || events.total;
    events.done = Math.min(events.done, evRequired);
    events.total = Math.min(events.total, evRequired) || events.total;
    events.pct = events.done / (evRequired || 1) * 100;
    events.capNote = evRequired < eventIds.length;

    var hobbies = catProgress(hobbyIds);
    var hobRequired = d.hobbiesRequired || hobbies.total;
    hobbies.done = Math.min(hobbies.done, hobRequired);
    hobbies.total = hobRequired;
    hobbies.pct = hobbies.done / (hobRequired || 1) * 100;

    return {
      missions: { label: "Story Missions", done: missionP.done, total: missionP.total, pct: missionP.pct },
      snf: { label: "Strangers & Freaks", done: catProgress(snfIds).done, total: catProgress(snfIds).total, pct: catProgress(snfIds).pct },
      hobbies: { label: "Hobbies & Pastimes", done: hobbies.done, total: hobbies.total, pct: hobbies.pct },
      events: { label: "Random Events", done: events.done, total: events.total, pct: events.pct },
      misc: { label: "Miscellaneous", done: catProgress(miscIds).done, total: catProgress(miscIds).total, pct: catProgress(miscIds).pct },
    };
  }

  function officialPct() {
    var cats = officialCategories();
    var vals = Object.keys(cats).map(function (k) { return cats[k]; });
    var sum = 0, n = 0;
    vals.forEach(function (c) {
      if (c.total > 0) { sum += c.pct; n++; }
    });
    return n ? sum / n : 0;
  }

  /* Beyond-100% track. */
  function beyondStats() {
    var d = store.data;
    var colIds = (d.collectibles || []).map(function (c) { return "c." + c.id; });
    var achIds = (d.achievements || []).map(function (a) { return "a." + a.id; });
    var moneyIds = (d.assassinations || []).map(function (a) { return "mo." + a.id; })
      .concat((d.storyStocks || []).map(function (s) { return "ss." + s.id; }))
      .concat((d.properties || []).map(function (p) { return "p." + p.id; }));
    var golds = 0, goldPossible = 0;
    var s = store.state.setup;
    (d.missions || []).forEach(function (m) {
      if (m.ending || m.briefing || m.gold === false) return;
      if (s ? excludedBySetup(m) : false) return;
      goldPossible++;
      if (get("g." + m.id) > 0) golds++;
    });
    (d.snf || []).forEach(function (s) {
      (s.missions || []).forEach(function (mm, i) {
        goldPossible++;
        if (get("gs." + s.id + "." + i) > 0) golds++;
      });
    });
    return {
      collectibles: catProgress(colIds),
      achievements: catProgress(achIds),
      money: catProgress(moneyIds),
      golds: golds,
      goldPossible: goldPossible,
      goldTarget: Math.min(d.goldTarget || 70, goldPossible),
    };
  }

  /* ---------- events ---------- */

  function emit() { store.listeners.forEach(function (fn) { fn(); }); }
  function onChange(fn) { store.listeners.push(fn); }

  window.GTAVStore = {
    load: load, save: save, get: get, set: set, toggle: toggle,
    resetAll: resetAll, replaceState: replaceState,
    exportState: exportState, importState: importState,
    setSetup: setSetup, excludedBySetup: excludedBySetup,
    setData: function (d) {
      store.data = d || {};
      /* mirror for renderer access (app.js reads GTAVStore.data.*) */
      if (window.GTAVStore) window.GTAVStore.data = store.data;
    },
    buildRegistry: buildRegistry, item: item, countOf: countOf,
    officialCategories: officialCategories, officialPct: officialPct,
    beyondStats: beyondStats,
    onChange: onChange,
    state: function () { return store.state; },
  };
})();
