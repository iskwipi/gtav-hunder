// GTA V Enhanced Strangers and Freaks. Extracted 2026-11-29.
window.GTAV = window.GTAV || {};
window.GTAV.snf = {
  _meta: {
    extracted: "2026-11-29",
    sources: [
      "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      "https://gta.fandom.com/wiki/100%25_Completion_in_GTA_V",
      "https://gta.fandom.com/wiki/Paparazzo",
      "https://gta.fandom.com/wiki/Barry_(GTA_V)",
      "https://gta.fandom.com/wiki/Nigel_and_Mrs._Thornhill",
      "https://gta.fandom.com/wiki/The_Last_One",
      "https://gta.fandom.com/wiki/Rampages_in_GTA_V",
      "https://gta.fandom.com/wiki/Death_at_Sea",
      "https://gta.fandom.com/wiki/Unknowing_the_Truth",
      "https://gta.fandom.com/wiki/Maude_Eccles",
      "https://gta.fandom.com/wiki/Extra_Commission",
      "https://gta.fandom.com/wiki/Bail_Bond",
      "https://gta.fandom.com/wiki/Achievements_in_GTA_V"
    ],
    trackerNote: "The 100% checklist counts 20 Strangers and Freaks MISSIONS, all Franklin's, worth 0.5% each (10% total). Franklin's pre-100% S&F missions total 24; 4 of them are no-percentage prerequisites (Paparazzo and Paparazzo - The Highness in Beverly's strand; Grass Roots - The Pickup and Grass Roots - The Drag in Barry's strand) that unlock later missions but add nothing: 24 - 4 = 20 counted. Source quotes (100% Completion in GTA V): intro \"the player must complete 69 storyline missions, 20 strangers and freaks missions (Franklin only), 14 random events\"; task list \"Complete all 24 of Franklin's Strangers and Freaks missions.\" with the four prerequisites annotated \"(no percentage increase, but necessary to proceed ...)\". Michael's S&F (12 missions) and Trevor's (29, including all 5 Rampages) sit under Non-Required Tasks and add no percentage; note the wiki's stated 12/29 totals do not exactly match its per-strand mission lists (Michael's strands total 12: Barry 1 + Mary-Ann 1 + Abigail 2 + Epsilon 8; Trevor's listed strands total 26 S&F-listed missions plus 4 bail-bond hunts that Rockstar's checklist files under Hobbies and Pastimes)."
  },
  strands: [
    {
      id: "abigail-mathers",
      name: "Abigail Mathers",
      contact: "Abigail Mathers",
      char: "M",
      required: false,
      note: "Michael only. Unlocked after Blitz Play plus purchase of the Sonar Collections Dock; Death at Sea requires finding all 30 submarine pieces, and What Lies Beneath triggers on collecting the last piece. Related achievement: Waste Management.",
      wiki: "https://gta.fandom.com/wiki/Death_at_Sea",
      missions: [
        { name: "Death at Sea", required: false },
        { name: "What Lies Beneath", required: false }
      ]
    },
    {
      id: "barry",
      name: "Barry",
      contact: "Barry",
      char: "M/F/T",
      required: true,
      note: "Separate strand per protagonist (Franklin meets Barry in Textile City; Michael and Trevor in Legion Square). Only Franklin's missions count toward 100%; The Pickup and The Drag add no percentage but gate The Smoke-In. Michael's and Trevor's variants unlock after Three's Company.",
      wiki: "https://gta.fandom.com/wiki/Barry_(GTA_V)",
      missions: [
        { name: "Grass Roots - Michael", required: false },
        { name: "Grass Roots - Franklin", required: true },
        { name: "Grass Roots - The Pickup", required: false },
        { name: "Grass Roots - The Drag", required: false },
        { name: "Grass Roots - The Smoke-In", required: true },
        { name: "Grass Roots - Trevor", required: false }
      ]
    },
    {
      id: "beverly-felton",
      name: "Paparazzo (Beverly Felton)",
      contact: "Beverly Felton",
      char: "F",
      required: true,
      note: "Franklin only. Unlocked after Pulling Favors; later missions gate on prior Paparazzo missions and story progress. Paparazzo and Paparazzo - The Highness add no percentage but are necessary to reach the rest.",
      wiki: "https://gta.fandom.com/wiki/Paparazzo",
      missions: [
        { name: "Paparazzo", required: false },
        { name: "Paparazzo - The Sex Tape", required: true },
        { name: "Paparazzo - The Partnership", required: true },
        { name: "Paparazzo - The Meltdown", required: true, note: "No formal reward; Mitchell's unique pink Cognoscenti Cabrio (plate P0PPYM15) can be stolen right after she is arrested and kept in a garage." },
        { name: "Paparazzo - The Highness", required: false },
        { name: "Paparazzo - Reality Check", required: true }
      ]
    },
    {
      id: "civil-border-patrol",
      name: "Civil Border Patrol",
      contact: "Joe and Josef",
      char: "T",
      required: false,
      note: "Trevor only. The Civil Border Patrol unlocks after Minor Turbulence; the rest chain sequentially. After the mariachi chase in An American Welcome, the unique Tornado with band equipment can be stored.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "The Civil Border Patrol", required: false },
        { name: "An American Welcome", required: false },
        { name: "Minute Man Blues", required: false }
      ]
    },
    {
      id: "cletus-ewing",
      name: "Cletus Ewing",
      contact: "Cletus Ewing",
      char: "T",
      required: false,
      note: "Trevor only. Target Practice unlocks after Nervous Ron.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Target Practice", required: false },
        { name: "Fair Game", required: false }
      ]
    },
    {
      id: "dom-beasley",
      name: "Dom Beasley",
      contact: "Dom Beasley",
      char: "F",
      required: true,
      note: "Franklin only. Risk Assessment unlocks after Minor Turbulence; Uncalculated Risk requires completing all 13 parachute jumps first.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Risk Assessment", required: true },
        { name: "Liquidity Risk", required: true },
        { name: "Targeted Risk", required: true },
        { name: "Uncalculated Risk", required: true }
      ]
    },
    {
      id: "peter-dreyfuss",
      name: "Peter Dreyfuss",
      contact: "Peter Dreyfuss",
      char: "F",
      required: true,
      note: "Franklin only. A Starlet in Vinewood unlocks after collecting all 50 letter scraps. Related achievement: A Mystery, Solved.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "A Starlet in Vinewood", required: true }
      ]
    },
    {
      id: "epsilon-program",
      name: "Epsilon Program",
      contact: "Cris Formage",
      char: "M",
      required: false,
      note: "Michael only. Started via the Epsilon website evaluation after Complications; requires $500 (Accepting), $5,000 (Assuming), $10,000 (Bearing) donations and wearing the Epsilon robes for 10 cumulative days; Unknowing the Truth requires the robes and $50,000 on hand. Betraying the cult in Unknowing the Truth (options 3 or 4) lets Michael keep the $2,100,000 carried in the Tailgater. Completing Unknowing the Truth awards the Kifflom! achievement (30G: \"Complete your path to enlightenment... or not.\") and spawns the Epsilon Tracts collectibles. Not required for 100%.",
      wiki: "https://gta.fandom.com/wiki/Unknowing_the_Truth",
      missions: [
        { name: "Seeking the Truth", required: false },
        { name: "Accepting the Truth", required: false },
        { name: "Assuming the Truth", required: false },
        { name: "Chasing the Truth", required: false },
        { name: "Bearing the Truth", required: false },
        { name: "Delivering the Truth", required: false },
        { name: "Exercising the Truth", required: false },
        { name: "Unknowing the Truth", required: false }
      ]
    },
    {
      id: "hao",
      name: "Hao",
      contact: "Hao",
      char: "F",
      required: true,
      note: "Franklin only. Shift Work unlocks after Pulling Favors. Winning pays $200; Hao's modified Maibatsu Penumbra is obtainable only through a tow-truck glitch, not as a reward.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Shift Work", required: true }
      ]
    },
    {
      id: "josh-bernstein",
      name: "Sold (Josh Bernstein)",
      contact: "Josh Bernstein",
      char: "T",
      required: false,
      note: "Trevor only. Extra Commission unlocks after Hang Ten; the missions chain sequentially.",
      wiki: "https://gta.fandom.com/wiki/Extra_Commission",
      missions: [
        { name: "Extra Commission", required: false },
        { name: "Closing the Deal", required: false },
        { name: "Surreal Estate", required: false },
        { name: "Breach of Contract", required: false }
      ]
    },
    {
      id: "mary-ann-quinn",
      name: "Mary-Ann Quinn",
      contact: "Mary-Ann Quinn",
      char: "M/F/T",
      required: true,
      note: "One encounter per protagonist: Michael's unlocks after Complications, Franklin's after Predator, Trevor's after Reuniting the Family. Only Franklin's counts toward 100%.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Exercising Demons - Michael", required: false },
        { name: "Exercising Demons - Franklin", required: true },
        { name: "Exercising Demons - Trevor", required: false }
      ]
    },
    {
      id: "maude-eccles",
      name: "Bail Bonds (Maude Eccles)",
      contact: "Maude Eccles",
      char: "T",
      required: false,
      note: "Trevor only. Special Bonds unlocks after Mr. Philips; the four bounty hunts then arrive by email and are filed under Hobbies and Pastimes on Rockstar's own checklist. Capturing at least one target alive earns the Wanted: Alive or Alive achievement; pays $5,000 per kill and $10,000 per alive capture - $40,000 for all four alive.",
      wiki: "https://gta.fandom.com/wiki/Maude_Eccles",
      missions: [
        { name: "Special Bonds", required: false },
        { name: "Ralph Ostrowski", required: false },
        { name: "Larry Tupper", required: false },
        { name: "Glenn Scoville", required: false },
        { name: "Curtis Weaver", required: false }
      ]
    },
    {
      id: "mrs-philips",
      name: "Mrs. Philips",
      contact: "Mrs. Philips",
      char: "T",
      required: false,
      note: "Trevor only. Unlocks after the story's ending (The Time's Come or The Third Way).",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Mrs. Philips", required: false },
        { name: "Damaged Goods", required: false }
      ]
    },
    {
      id: "nigel",
      name: "Nigel and Mrs. Thornhill",
      contact: "Nigel",
      char: "T",
      required: false,
      note: "Trevor only. Nigel and Mrs. Thornhill unlocks after Friends Reunited; the Vinewood Souvenirs chain follows. Completing the first mission unlocks Mrs. Thornhill for Director Mode.",
      wiki: "https://gta.fandom.com/wiki/Nigel_and_Mrs._Thornhill",
      missions: [
        { name: "Nigel and Mrs. Thornhill", required: false },
        { name: "Vinewood Souvenirs - Willie", required: false },
        { name: "Vinewood Souvenirs - Tyler", required: false },
        { name: "Vinewood Souvenirs - Kerry", required: false },
        { name: "Vinewood Souvenirs - Mark", required: false },
        { name: "Vinewood Souvenirs - Al Di Napoli", required: false },
        { name: "Vinewood Souvenirs - The Last Act", required: false }
      ]
    },
    {
      id: "omega",
      name: "Omega",
      contact: "Omega",
      char: "F",
      required: true,
      note: "Franklin only. Far Out unlocks after Fame or Shame; The Final Frontier requires collecting all 50 spaceship parts. Related achievement: From Beyond the Stars.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Far Out", required: true },
        { name: "The Final Frontier", required: true }
      ]
    },
    {
      id: "rampages",
      name: "Rampages",
      contact: null,
      char: "T",
      required: false,
      note: "Trevor only. Five rampage challenges; the first unlocks after Trevor Philips Industries (pre-May 2014 patch: as soon as Trevor became playable), and Rampage: Vagos also requires Friends Reunited. Completing all five awards the Red Mist achievement (\"Complete all Rampages\"). Do not count toward 100%.",
      wiki: "https://gta.fandom.com/wiki/Rampages_in_GTA_V",
      missions: [
        { name: "Rampage: Rednecks", required: false },
        { name: "Rampage: Vagos", required: false },
        { name: "Rampage: Ballas", required: false },
        { name: "Rampage: Military", required: false },
        { name: "Rampage: Hipsters", required: false }
      ]
    },
    {
      id: "sasquatch-hunter",
      name: "Sasquatch Hunter",
      contact: null,
      char: "F",
      required: false,
      note: "Franklin only. The Last One unlocks by achieving 100% completion itself (may take time to spawn; briefly entering GTA Online and returning can force it). In the Enhanced edition it spawns golden peyote plants if all 27 regular peyote were collected.",
      wiki: "https://gta.fandom.com/wiki/The_Last_One",
      missions: [
        { name: "The Last One", required: false }
      ]
    },
    {
      id: "tonya-wiggins",
      name: "Pulling Favors (Tonya Wiggins)",
      contact: "Tonya Wiggins",
      char: "F",
      required: true,
      note: "Franklin only. Pulling Favors unlocks after Repossession and also gates Hao's Shift Work and Beverly's Paparazzo strand; all five Tonya missions count toward 100%.",
      wiki: "https://gta.fandom.com/wiki/Strangers_and_Freaks",
      missions: [
        { name: "Pulling Favors", required: true },
        { name: "Pulling Another Favor", required: true },
        { name: "Pulling Favors Again", required: true },
        { name: "Still Pulling Favors", required: true },
        { name: "Pulling One Last Favor", required: true }
      ]
    }
  ]
};
