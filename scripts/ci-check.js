#!/usr/bin/env node
/* CI gate: syntax-checks the engine, loads the data files, asserts every
   structural invariant the site relies on. Exits non-zero on any failure. */
"use strict";
const { execFileSync } = require("child_process");
const path = require("path");

const failures = [];
function check(name, cond, detail) {
  if (cond) console.log("OK   " + name);
  else {
    console.log("FAIL " + name + (detail ? " - " + detail : ""));
    failures.push(name);
  }
}

// 1. Syntax: every JS file must compile (no execution).
["assets/js/store.js", "assets/js/app.js", "data/story.js", "data/snf.js", "data/tracker.js",
  "data/collectibles.js", "data/achievements.js", "data/money.js", "data/resources.js",
  "scripts/ci-check.js"].forEach(f => {
  try {
    execFileSync(process.execPath, ["--check", path.join(__dirname, "..", f)], { stdio: "pipe" });
    check("syntax " + f, true);
  } catch (e) {
    check("syntax " + f, false, String(e.stderr || e.message).slice(0, 120));
  }
});

// 2. Data invariants.
global.window = {};
["story", "snf", "tracker", "collectibles", "achievements", "money", "resources"].forEach(f => {
  try {
    require(path.join(__dirname, "..", "data", f + ".js"));
    check("loads  data/" + f + ".js", true);
  } catch (e) {
    check("loads  data/" + f + ".js", false, String(e.message).slice(0, 120));
  }
});
const T = (global.window && window.GTAV) || {};
const story = (T.story && T.story.missions) || [];
const play = story.filter(m => m.choice !== "ending");
const canon = play.filter(m => !m.briefing && !m.alt);
check("story: 73 entries", story.length === 73, String(story.length));
check("story: 65 canonical", canon.length === 65, String(canon.length));
check("story: unique ids", new Set(story.map(m => m.id)).size === story.length);
check("story: gold arrays complete", play.every(m => Array.isArray(m.gold) && m.gold !== null));
check("story: all rows have wiki links", story.every(m => typeof m.wiki === "string" && m.wiki.startsWith("https://")));

const snf = (T.snf && T.snf.strands) || [];
const snfMissions = snf.reduce((a, s) => a + s.missions.length, 0);
check("snf: 18 strands / 67 missions / 20 required",
  snf.length === 18 && snfMissions === 67 && snf.reduce((a, s) => a + s.missions.filter(m => m.required).length, 0) === 20,
  snf.length + "/" + snfMissions);

const tr = (T.tracker && T.tracker) || {};
const hobbies = (tr.hobbies && tr.hobbies.items) || [];
check("tracker: hobbies sum 42", hobbies.reduce((a, h) => a + (h.count || 1), 0) === 42);
check("tracker: 36 event types", ((tr.events && tr.events.items) || []).length === 36);
check("tracker: 16 misc", ((tr.misc && tr.misc.items) || []).length === 16);
check("tracker: 5 misc linked", ((tr.misc && tr.misc.items) || []).filter(x => x.ref).length === 5);

const col = (T.collectibles && T.collectibles.groups) || [];
check("collectibles: 12 groups / 363 units", col.length === 12 && col.reduce((a, c) => a + c.count, 0) === 363,
  col.length + "/" + col.reduce((a, c) => a + c.count, 0));
check("collectibles: every set has guides", col.every(c => c.guides && c.guides.length));

const ach = (T.achievements && T.achievements.items) || [];
check("achievements: 77 with descriptions", ach.length === 77 && ach.every(a => a.desc), String(ach.length));
check("achievements: unique ids", new Set(ach.map(a => a.id)).size === ach.length);

const money = (T.money && T.money) || {};
check("money: 5 assassinations / 3 story stocks / 23 properties",
  ((money.assassinations) || []).length === 5 && ((money.storyStocks) || []).length === 3 && ((money.properties) || []).length === 23);

const res = (T.resources && T.resources) || {};
check("resources: 20 verified links", ((res.links) || []).length === 20, String(((res.links) || []).length));
check("resources: no dead GameSpot link", !((res.links) || []).some(l => l.url.includes("gamespot")));

// 3. index.html wires every data file and the versioned stylesheet.
const fs = require("fs");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
["story.js", "snf.js", "tracker.js", "collectibles.js", "achievements.js", "money.js", "resources.js"].forEach(f => {
  check("index.html loads data/" + f, html.includes('data/' + f));
});
check("index.html stylesheet is versioned", html.includes("style.css?v="));

if (failures.length) {
  console.error("\n" + failures.length + " check(s) failed");
  process.exit(1);
}
console.log("\nAll checks passed");
