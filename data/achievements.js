// GTA V Enhanced (PC) achievements - Steam App 3240220. Extracted 2026-11-29.
// Descriptions verbatim from the official Steam achievement schema (community global stats page).
window.GTAV = window.GTAV || {};
window.GTAV.achievements = {
  _meta: {
    extracted: "2026-11-29",
    total: 77,
    sources: [
      "https://steamcommunity.com/stats/3240220/achievements",
      "https://www.trueachievements.com/game/Grand-Theft-Auto-V-Enhanced-Windows/achievements",
      "https://www.powerpyx.com/gta-v-trophy-guide-roadmap",
      "https://gta.fandom.com/wiki/Peyote_Plants_in_GTA_V"
    ],
    note: "Count 77 verified by two sources: Steam community stats page (77 achievements, 37 rare) and TrueAchievements GTA V Enhanced Windows page (77 achievements, 1750 gamerscore). SteamHunters and the TrueAchievements direct page blocked WebFetch (403); TrueAchievements was fetched via web reader and Steam via the embedded official schema JSON. Steam legacy App 271590 (fetched this session) also currently lists 77 achievements with an identical name set, so a Legacy 79 -> Enhanced 77 delta could not be verified against Steam today; community sources still cite legacy at 79. Missable flags: PowerPyx flags exactly 6 story achievements as missable (TP Industries Arms Race, Red Mist, Kifflom!, Three Man Army, Altruist Acolyte, Wanted: Alive or Alive), all tied to finishing side content before the finale and choosing Option C (The Third Way) at the last mission. Online achievements get missable: null (not assessed, out of scope).",
    groups: { story: 13, activities: 24, collectibles: 4, money: 2, online: 34 },
    hiddenCount: 19,
    missableCount: 6
  },
  items: [
    {
      id: "welcome-to-los-santos",
      name: "Welcome to Los Santos",
      desc: "You repo'd a car and raced it through the heart of a sun-soaked metropolis.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "a-friendship-resurrected",
      name: "A Friendship Resurrected",
      desc: "With friends like this who needs enemies?",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "a-fair-days-pay",
      name: "A Fair Day's Pay",
      desc: "It's time for a little getaway.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "the-moment-of-truth",
      name: "The Moment of Truth",
      desc: "You have uncovered the truth about Brad.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "to-live-or-die-in-los-santos",
      name: "To Live or Die in Los Santos",
      desc: "Completed the final mission.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "diamond-hard",
      name: "Diamond Hard",
      desc: "You cleaned out Vangelico to pay back Martin Madrazo.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "subversive",
      name: "Subversive",
      desc: "You stole an experimental super weapon from Merryweather... and gave it back.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "small-town-big-job",
      name: "Small Town, Big Job",
      desc: "You made a big impression at the Paleto Bay Chicken Festival.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "the-government-gimps",
      name: "The Government Gimps",
      desc: "You recovered sensitive information from a highly defended federal building.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "the-big-one",
      name: "The Big One!",
      desc: "This ain't no dream no more.",
      hidden: true,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "solid-gold-baby",
      name: "Solid Gold, Baby!",
      desc: "Earn any 70 Gold Medals on Missions, Strangers and Freaks.",
      hidden: false,
      group: "story",
      missable: false,
      tip: "PowerPyx: need any 70 of 115 gold medals (69 story missions + 46 Strangers and Freaks), so 45 can be skipped; Strangers and Freaks are generally shorter and easier, and gold criteria can accumulate across replayed missions."
    },
    {
      id: "career-criminal",
      name: "Career Criminal",
      desc: "Attain 100% Game Completion.",
      hidden: false,
      group: "story",
      missable: false,
      tip: "PowerPyx: 100% requires all Strangers and Freaks (Franklin's 20-mission chain needs all 50 spaceship parts and 50 letter scraps), 50 stunt jumps, 50 Under the Bridge, 15 Knife Flights, 30 nuclear waste, hobby gold medals and more; link Rockstar Social Club to use the detailed in-game checklist, since the in-game stats page lacks detail."
    },
    {
      id: "alls-fare-in-love-and-war",
      name: "All's Fare in Love and War",
      desc: "Purchase Downtown Cab Co. and complete a private fare.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "tp-industries-arms-race",
      name: "TP Industries Arms Race",
      desc: "Purchase McKenzie Field Hangar and win the arms race.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: buy the McKenzie Field Hangar and win the arms race before the finale, and pick Option C (The Third Way) at the last mission so everything stays available."
    },
    {
      id: "multi-disciplined",
      name: "Multi-Disciplined",
      desc: "Attain a gold medal in all applicable hobbies and pastimes.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: "PowerPyx: one gold per hobby counts; the shooting range is the hardest (hit the yellow centers fast), flight school's first tutorial time trial is easy, and Hao's street race (Franklin, 8pm-5am) also counts."
    },
    {
      id: "from-beyond-the-stars",
      name: "From Beyond the Stars",
      desc: "Collect and return all spaceship parts.",
      hidden: false,
      group: "collectibles",
      missable: false,
      tip: "PowerPyx: all 50 spaceship parts feed Franklin's Strangers and Freaks chain, which is required for Career Criminal's 100%."
    },
    {
      id: "a-mystery-solved",
      name: "A Mystery, Solved",
      desc: "Solve the mystery of Leonora Johnson.",
      hidden: false,
      group: "collectibles",
      missable: false,
      tip: "PowerPyx: all 50 letter scraps are on the 100% completion path, so this is required for Career Criminal."
    },
    {
      id: "waste-management",
      name: "Waste Management",
      desc: "Purchase the old dock and collect all nuclear waste.",
      hidden: false,
      group: "collectibles",
      missable: false,
      tip: "PowerPyx 100% checklist: 30 nuclear waste barrels; buy the Sonar Collections Dock first, per the achievement text."
    },
    {
      id: "red-mist",
      name: "Red Mist",
      desc: "Complete all Rampages.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: complete every Trevor rampage before the finale; choosing Option C (The Third Way) keeps it available afterward."
    },
    {
      id: "show-off",
      name: "Show Off",
      desc: "Complete all Stunt Jumps.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: "PowerPyx: all 50 stunt jumps also count toward Career Criminal's 100%."
    },
    {
      id: "kifflom",
      name: "Kifflom!",
      desc: "Complete your path to enlightenment... or not.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: Michael-only Epsilon strand; bring ~$90,500 for donations and robes, wear the robes 10 cumulative in-game days (sleep repeatedly), and keep a manual save before starting because the step-7 vehicle-collection email can glitch; finishing can repay $2,100,000."
    },
    {
      id: "three-man-army",
      name: "Three Man Army",
      desc: "Survive 3 minutes on at least a 3 star Wanted Level with all three characters together off mission.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: after Mr. Philips, gather all three characters in a 4-door car and drive into Los Santos International Airport for an instant 3-star wanted level, then keep driving between the ends of the airfield; do it before the last five story missions."
    },
    {
      id: "out-of-your-depth",
      name: "Out of Your Depth",
      desc: "You're gonna need a bigger boat...",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "altruist-acolyte",
      name: "Altruist Acolyte",
      desc: "Deliver an unsuspecting victim to the Altruist Cult.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: as Trevor, deliver a hitchhiker from a random event to the cult compound (big 'A' west of Mount Chiliad) instead of their destination; if no event spawns, drive about a quarter mile away and return."
    },
    {
      id: "a-lot-of-cheddar",
      name: "A Lot of Cheddar",
      desc: "Spend a total of $200 million across all three characters.",
      hidden: false,
      group: "money",
      missable: false,
      tip: "PowerPyx: after the story invest all your cash on the LCN stock site and sell immediately to churn spending without loss; track the total under Stats > Cash (commenters report this may no longer work on Enhanced - unconfirmed)."
    },
    {
      id: "trading-pure-alpha",
      name: "Trading Pure Alpha",
      desc: "Make a profit over your total investments in the stock market.",
      hidden: false,
      group: "money",
      missable: false,
      tip: "PowerPyx: one profitable sale counts; the guaranteed route is investing in Lester's assassination-target stocks before each mission and selling after."
    },
    {
      id: "pimp-my-sidearm",
      name: "Pimp My Sidearm",
      desc: "Fully mod a weapon.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "wanted-alive-or-alive",
      name: "Wanted: Alive or Alive",
      desc: "Deliver a bail bond target alive.",
      hidden: false,
      group: "activities",
      missable: true,
      tip: "PowerPyx flags this as missable: shoot the target's tires, then injure him lightly with a car bump or stun gun (do not kill him) so he auto-enters your car, and drive him back to Maude; there are 4 targets, so kill all 4 and this is unobtainable."
    },
    {
      id: "los-santos-customs",
      name: "Los Santos Customs",
      desc: "Fully mod a vehicle.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "close-shave",
      name: "Close Shave",
      desc: "Complete all Under the Bridge and Knife Flight challenges.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: "PowerPyx: all 50 Under the Bridge and 15 Knife Flight challenges, both also on the 100% completion path."
    },
    {
      id: "off-the-plane",
      name: "Off the Plane",
      desc: "GTA Online: Complete the Introduction.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "three-bit-gangster",
      name: "Three-Bit Gangster",
      desc: "GTA Online: Reach Rank 25.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "making-moves",
      name: "Making Moves",
      desc: "GTA Online: Reach Rank 50.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "above-the-law",
      name: "Above the Law",
      desc: "GTA Online: Reach Rank 100.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "numero-uno",
      name: "Numero Uno",
      desc: "GTA Online: Obtain first place in all competitive game types.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "the-midnight-club",
      name: "The Midnight Club",
      desc: "GTA Online: Use custom vehicles to win 5 races.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "unnatural-selection",
      name: "Unnatural Selection",
      desc: "GTA Online: Complete all 10 waves of a Survival.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "backseat-driver",
      name: "Backseat Driver",
      desc: "GTA Online: Direct a driver to 1st place as co-driver in Rally Mode.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "run-like-the-wind",
      name: "Run Like The Wind",
      desc: "GTA Online: Survive for a day with a Bounty on your head.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "clean-sweep",
      name: "Clean Sweep",
      desc: "GTA Online: Finish a Gang Attack without dying and kill at least 10 enemies.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "decorated",
      name: "Decorated",
      desc: "GTA Online: Earn 30 Platinum Awards.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "blitzed",
      name: "Blitzed",
      desc: "You performed a classic blitz play.",
      hidden: false,
      group: "story",
      missable: false,
      tip: null
    },
    {
      id: "stick-up-kid",
      name: "Stick Up Kid",
      desc: "GTA Online: Hold up all 20 Stores.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "enjoy-your-stay",
      name: "Enjoy Your Stay",
      desc: "GTA Online: Participate in everything Los Santos has to offer.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "crew-cut",
      name: "Crew Cut",
      desc: "GTA Online: Complete a Job as a member of a Crew.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "full-refund",
      name: "Full Refund",
      desc: "GTA Online: Kill the thief that mugged you.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "dialling-digits",
      name: "Dialling Digits",
      desc: "GTA Online: Call for a Backup Helicopter for the first time.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "american-dream",
      name: "American Dream",
      desc: "GTA Online: Own an Apartment, Garage and an Insured Vehicle.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "san-andreas-sightseer",
      name: "San Andreas Sightseer",
      desc: "Explore all of Los Santos and Blaine County.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: "PowerPyx: fly a Fort Zancudo jet along the coastline first, then sweep parallel lines to reveal land; nuclear waste collection reveals most of the ocean area."
    },
    {
      id: "a-new-perspective",
      name: "A New Perspective",
      desc: "You played GTA V in first person mode for 15 hours.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "be-prepared",
      name: "Be Prepared",
      desc: "GTA Online: You completed a Heist Setup mission.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "in-the-name-of-science",
      name: "In the Name of Science",
      desc: "GTA Online: You completed The Humane Labs Raid and Series A Funding as Heist Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "dead-presidents",
      name: "Dead Presidents",
      desc: "GTA Online: You completed The Fleeca Job and The Pacific Standard Job as Heist Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "parole-day",
      name: "Parole Day",
      desc: "GTA Online: You completed The Prison Break as Heist Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "shot-caller",
      name: "Shot Caller",
      desc: "GTA Online: Invest your hard earned cash to set up a Heist.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "four-way",
      name: "Four Way",
      desc: "GTA Online: As Heist Leader set the finale cut as 25% across all players.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "live-a-little",
      name: "Live a Little",
      desc: "GTA Online: Spend a total of $8,000,000 purchasing vehicles included as part of The Heists Update.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "cant-touch-this",
      name: "Can't Touch This",
      desc: "GTA Online: Complete a Heist finale without taking any damage.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "mastermind",
      name: "Mastermind",
      desc: "GTA Online: Earn 25 platinum medals across Heist Setups and Finales.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "vinewood-visionary",
      name: "Vinewood Visionary",
      desc: "Create and export a video using the Rockstar Editor or enter Director Mode 5 times.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "majestic",
      name: "Majestic",
      desc: "Create and export 10 videos using the Rockstar Editor or enter Director Mode 10 times.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "humans-of-los-santos",
      name: "Humans of Los Santos",
      desc: "Unlock all Special Characters and enter Director Mode as an actor from this category.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "first-time-director",
      name: "First Time Director",
      desc: "Enter Director Mode for the first time as an unlocked actor.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "animal-lover",
      name: "Animal Lover",
      desc: "Enter Director Mode as an unlocked animal actor for the first time.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "ensemble-piece",
      name: "Ensemble Piece",
      desc: "Unlock all Story Characters and enter Director Mode as an actor from this category.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "cult-movie",
      name: "Cult Movie",
      desc: "Enter Director Mode as Cris Formage.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "location-scout",
      name: "Location Scout",
      desc: "Visit all Locations in Director Mode.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "method-actor",
      name: "Method Actor",
      desc: "Enter Director Mode using any of your own GTA Online characters.",
      hidden: false,
      group: "activities",
      missable: false,
      tip: null
    },
    {
      id: "cryptozoologist",
      name: "Cryptozoologist",
      desc: "You unlocked all animals for use in Director Mode...  or did you?",
      hidden: true,
      group: "collectibles",
      missable: false,
      tip: "GTA wiki: eat the 21 land-based peyote plants to unlock all controllable Director Mode animals and the achievement; the 'or did you?' teases Sasquatch, unlocked via golden peyote that only appears after 100% completion including The Last One, 5:30-8:00am in snowy or foggy weather, eaten in order Sunday to Saturday."
    },
    {
      id: "getting-started",
      name: "Getting Started",
      desc: "GTA Online: Set up The Doomsday Heist.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "the-data-breaches",
      name: "The Data Breaches",
      desc: "GTA Online: You completed Act I of The Doomsday Heist as Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "the-bogdan-problem",
      name: "The Bogdan Problem",
      desc: "GTA Online: You completed Act II of The Doomsday Heist as Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "the-doomsday-scenario",
      name: "The Doomsday Scenario",
      desc: "GTA Online: You completed Act III of The Doomsday Heist as Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "a-world-worth-saving",
      name: "A World Worth Saving",
      desc: "GTA Online: You completed The Doomsday Heist as Leader or Crew.",
      hidden: true,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "orbital-obliteration",
      name: "Orbital Obliteration",
      desc: "GTA Online: Kill another player with the Orbital Cannon.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "elitist",
      name: "Elitist",
      desc: "GTA Online: Complete all 3 Elite Challenges in The Doomsday Heist.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    },
    {
      id: "masterminds",
      name: "Masterminds",
      desc: "GTA Online: Complete all 3 Criminal Mastermind challenges in The Doomsday Heist.",
      hidden: false,
      group: "online",
      missable: null,
      tip: "Out of scope: GTA Online only - this checklist site covers story mode."
    }
  ]
};
