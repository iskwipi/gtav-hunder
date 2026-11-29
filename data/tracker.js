// GTA V Enhanced 100% tracker: hobbies, random events, miscellaneous. Extracted 2026-11-29.
window.GTAV = window.GTAV || {};
window.GTAV.tracker = {
  _meta: {
    extracted: "2026-11-29",
    sources: [
      "https://gta.fandom.com/wiki/100%25_Completion_in_GTA_V",
      "https://www.gtabase.com/grand-theft-auto-v/guides/gta-5-100-completion-guide-checklist/",
      "https://www.powerpyx.com/gta-v-100-completion-checklist-guide/",
      "https://www.ign.com/wikis/gta-5/Hobbies_%26_Pastimes",
      "https://www.ign.com/wikis/gta-5/Miscellaneous_Activities",
      "https://vandal.elespanol.com/en/grand-theft-auto-v/all-gta-5-hobbies-and-pastimes.html",
      "https://gamefaqs.gamespot.com/boards/634491-grand-theft-auto-v/67611072",
      "https://gta.fandom.com/wiki/Random_Events_in_GTA_V"
    ],
    conflicts: "HOBBIES TOTAL: 61 (PC/Enhanced; fandom, GTABase, IGN numbered list) vs 59 (PowerPyx, IGN headline) vs 60 (Steam guide). Resolved: 61 for PC/Enhanced - version totals are 58 on PS3/360, 59 with Special Edition content, 61 on PC/PS4/Xbox One+ (Vandal breakdown; the 59/60 figures are console/Special-Edition countings). WHAT '42' COUNTS: raw challenges (18 shooting + 12 flight school + 13 jumps + 18 races + singles) sum to 65, exceeding 42. Resolution: the tracker counts the Shooting Range as 6 weapon-category entries (3 challenges each, medal in each sub-category, not all 18) and Parachuting as 2 group entries (all 5 Base Jumps + all 8 Heli Jumps). Checklist-entry arithmetic: 6+12+5+6+4+3+2+1+1+1+1 = 42. Vandal and IGN's 61-item list confirm: 42 required + 19 optional entries (5 Arms Air, 5 Arms Ground, 4 Bail Bonds, Hunting, Yoga, Wildlife Photography, Stunt Plane Trials, Stock Car Races). EVENTS: required = 14 in all sources (fandom, GTABase, PowerPyx, IGN, GameFAQs); the '16' figure refers to the Miscellaneous category, not events. Total events: 57 in base game, 60 in Enhanced (adds Duel, Sea Plane, Monkey Mosaic - fandom, GTABase); Enhanced uses 60. Any 14 count. MISC: IGN/Social Club say '16 of 30' implying any 16; GameFAQs, GTABase and fandom agree only the same specific 16 tasks count (clothing, car mods, haircuts, tattoos, weapons, TV, stocks, cable car, car wash, fairground, submarine parts, nuclear waste and golf/tennis friend activities do NOT count). GameFAQs poster lists '24 stunt jumps' - typo, four sources say 25 of 50."
  },
  hobbies: {
    required: 42,
    total: 61,
    items: [
      { id: "shooting-range", name: "Shooting Range", detail: "Win a medal in 3 challenges in each of 6 weapon categories (18 challenges total), bronze or better - counts as 6 tracker entries", count: 6, tip: "Bronze is enough; no need to repeat challenges across weapons within a category" },
      { id: "flight-school", name: "Flight School", detail: "All 12 lessons (Training Take Off through Earn Your Wings), bronze or better", count: 12, tip: null },
      { id: "street-races", name: "Hao Street Races", detail: "All 5 races (South Los Santos, City Circuit, Airport, Freeway, Vespucci Canals), 3rd place or better", count: 5, tip: "Franklin only; Hao texts after 20:00 - races run 20:00-05:00" },
      { id: "offroad-races", name: "Off-Road Races", detail: "All 6 races (Canyon Cliffs, Ridge Run, Mineward Spiral, Valley Trail, Lakeside Splash, Eco Friendly), 3rd place or better", count: 6, tip: null },
      { id: "sea-races", name: "Sea Races", detail: "All 4 races (East Coast, North East Coast, Raton Canyon, Los Santos), 3rd place or better", count: 4, tip: null },
      { id: "triathlons", name: "Triathlons", detail: "All 3 (Vespucci Canals, Alamo Sea, Coyote Cross Country), 3rd place or better", count: 3, tip: null },
      { id: "parachuting", name: "Parachuting", detail: "Complete all 13 jumps: 5 Base Jumps + 8 Heli Jumps - counts as 2 tracker entries", count: 2, tip: null },
      { id: "tennis", name: "Tennis", detail: "Win 1 tennis match (a single game is enough)", count: 1, tip: "Set match length to 1 game in the rules; Franklin cannot play tennis" },
      { id: "golf", name: "Golf", detail: "Play 9 holes and finish even or below par", count: 1, tip: null },
      { id: "darts", name: "Darts", detail: "Win 1 complete game of darts", count: 1, tip: null },
      { id: "strip-club", name: "Strip Club", detail: "Get 1 private dance at the Vanilla Unicorn", count: 1, tip: "$40 per dance" }
    ]
  },
  events: {
    required: 14,
    total: 60,
    items: [
      { id: "getaway-driver", name: "Getaway Driver", location: "Strawberry Ave & Forum Dr, Strawberry", recommended: true, tip: "No combat - and helping the crooks pays $1,000 plus unlocks Packie McReary as a heist gunman; killing them loses him permanently" },
      { id: "atm-robbery", name: "ATM Robbery", location: "Various ATMs around San Andreas", recommended: true, tip: "Short chase on foot or by bike; repeats continuously" },
      { id: "mugging", name: "Mugging", location: "Chamberlain Hills; Meteor St, Hawick; Vespucci Blvd, Pillbox Hill", recommended: true, tip: "Kill or run over the mugger to complete" },
      { id: "drunk-driver", name: "Drunk Driver", location: "Aguja St, La Puerta; Armadillo Ave, Sandy Shores", recommended: true, tip: "Simple drive home; keep the car intact" },
      { id: "bike-thief-city", name: "Bike Thief (City)", location: "Little Bighorn Ave, Rancho; Bridge St, Hawick", recommended: true, tip: "Returning the bike pays +3 Stamina and, from the Little Bighorn owner, $100,000 in Animal Ark stocks - a quiet money event" },
      { id: "sport-bike-thief", name: "Sport Bike Thief", location: "North Rockford Dr, Richman", recommended: true, tip: "Rewards a Bati 801 or +5 Driving skill" },
      { id: "chase-thieves-city", name: "Chase Thieves (City)", location: "Hawick Ave, Hawick; San Andreas Ave, Textile City", recommended: true, tip: "Chase pickpockets on foot - no combat needed" },
      { id: "luring-girl", name: "Luring Girl Into Alley", location: "Supply St, La Mesa", recommended: true, tip: "Kill the two ambushers; quick fight" },
      { id: "domestic", name: "Domestic", location: "Didion Dr, Vinewood Hills", recommended: true, tip: "Talk the man down or let him drive off - resolves in seconds" },
      { id: "rogue-altruists", name: "Rogue Altruists", location: "Baytree Canyon Rd, Grand Senora Desert", recommended: true, tip: "Kill 2-3 cultists and drive the victim home" },
      { id: "stag-do", name: "Stag Do Running Man", location: "Route 68, Great Chaparral", recommended: true, tip: "Chase down the naked runner - cannot be killed, just stop him" },
      { id: "car-theft", name: "Car Theft", location: "Great Ocean Hwy, North Chumash; Exceptionalists Way, LSIA", recommended: true, tip: "Keep-the-car rewards: a unique pink Peyote (North Chumash) or a unique dark-red modified Rocoto (LSIA) - both available to any protagonist; returning pays +5 Driving instead" },
      { id: "escape-paparazzi", name: "Escape Paparazzi", location: "Vinewood Blvd, Downtown Vinewood", recommended: true, tip: "Just lose the paparazzo in a short drive" },
      { id: "simeon-yetarian", name: "Simeon Yetarian", location: "Adam's Apple Blvd & Power St, Strawberry", recommended: true, tip: "Destroy Simeon's car - any weapon works" },
      { id: "arrests", name: "Arrests", location: "Grapeseed (O'Neil farm); Senora Freeway; near Rex's Diner", recommended: false, tip: null },
      { id: "border-patrol", name: "Border Patrol", location: "Mount Haan Rd; Tataviam Mountains; Raton Canyon", recommended: false, tip: null },
      { id: "burial", name: "Burial", location: "North Point, Paleto Bay", recommended: false, tip: "Kill the attackers and the victim's family pays $60,000 later (plus up to $600 per enemy); Trevor can instead take the woman to the Altruist Cult for only $1,000" },
      { id: "bus-tour", name: "Bus Tour", location: "Alta St, Downtown Vinewood", recommended: false, tip: "Trivial but slow - ride the bus until the tour ends" },
      { id: "chase-thieves-country", name: "Chase Thieves (Country)", location: "Grapeseed Main St; Route 68, Grand Senora Desert", recommended: false, tip: null },
      { id: "crash-rescue", name: "Crash Rescue", location: "Great Ocean Hwy, Mount Chiliad", recommended: false, tip: "Reach the crashed car fast and save the driver: Taliana Martinez, the best-value heist driver, becomes available; arriving too late kills her" },
      { id: "construction-accident", name: "Construction Accident", location: "Calais Ave, Little Seoul", recommended: false, tip: null },
      { id: "countryside-gang-fight", name: "Countryside Gang Fight", location: "Marina Dr, Alamo Sea", recommended: false, tip: null },
      { id: "countryside-robbery", name: "Countryside Robbery", location: "Route 68, Harmony", recommended: false, tip: "Up to $10,000 in dropped money ($5,000 per briefcase) if you help the criminals; a three-star wanted level follows until lost" },
      { id: "deal-gone-wrong", name: "Deal Gone Wrong", location: "Chiliad Mountain State Wilderness", recommended: false, tip: "Grab the $25,000 briefcase plus up to $1,000 dropped from the pursuers" },
      { id: "drug-shootout", name: "Drug Shootout", location: "Mount Chiliad, Blaine County", recommended: false, tip: "Trevor-only briefcase worth $10,000-$70,000 at Braddock Farm; spawns only once (a patch removed replayability), and the wiki lists no weekday requirement" },
      { id: "gang-intimidation", name: "Gang Intimidation", location: "El Rancho Blvd & Fudge Ln, El Burro Heights", recommended: false, tip: null },
      { id: "hitch-lift", name: "Hitch Lift", location: "Ineseno Rd, Banham Canyon; North Calafia Way; East Joshua Rd; Route 68", recommended: false, tip: "One variant passenger is a killer - watch him" },
      { id: "prisoner-lift", name: "Prisoner Lift", location: "Grand Senora Desert, near Bolingbroke Penitentiary", recommended: false, tip: "Guards will shoot - lose the wanted level after pickup" },
      { id: "security-van", name: "Security Van", location: "10 locations incl. La Puerta, Little Seoul, Paleto Bay, Vespucci Canals", recommended: false, tip: "$3,000-$8,000 per van; repeatable after a 2-3 in-game day cooldown - shoot the rear doors open without killing the guards to avoid a wanted level" },
      { id: "shop-robbery", name: "Shop Robbery", location: "Eastbourne Way, Rockford Hills; Prosperity St Promenade, Del Perro", recommended: false, tip: null },
      { id: "snatched", name: "Snatched", location: "South Mo Milton Dr, Vinewood Hills", recommended: false, tip: null },
      { id: "abandoned-vehicle", name: "Abandoned Vehicle", location: "Smoke Tree Rd, Grand Senora Desert; RON Alternates Wind Farm", recommended: false, tip: null },
      { id: "altruist-cult", name: "Altruist Cult Shootout", location: "Altruist Camp, Chiliad Mountain State Wilderness", recommended: false, tip: "Deliver 4 hitchhikers as Trevor to trigger the shootout: $100,000 total in four briefcases plus a respawning RPG; Trevor-only and it does NOT count toward the 14-event total" },
      { id: "duel", name: "Duel (Enhanced)", location: "Route 68, Grand Senora Desert", recommended: false, tip: "Win the duel and the Duke O' Death is yours - two of them spawn permanently (El Burro Heights and Grand Senora Desert); unlocked after Pulling Favors" },
      { id: "sea-plane", name: "Sea Plane (Enhanced)", location: "Cove east of RON Alternates Wind Farm", recommended: false, tip: "Rewards two Dodo seaplanes (Vinewood Hills lake and Galilee, Alamo Sea); afterward the Dodo is purchasable on Elitas Travel for $500,000; unlocked after Nervous Ron" },
      { id: "monkey-mosaic", name: "Monkey Mosaic (Enhanced)", location: "Near Los Santos Customs, Burton", recommended: false, tip: "Enhanced edition exclusive; photograph the masked street artist to unlock the Go Go Monkey Blista (killing him forfeits the car)" }
    ]
  },
  misc: {
    items: [
      { id: "properties-5", name: "Purchase any 5 Properties", count: 5, detail: "Income-generating properties only - Vanilla Unicorn and vehicle-storage properties (garages, helipads, docks) do not count", tip: "Cheapest route: smoke shops, car washes and similar small businesses" },
      { id: "vehicle-website", name: "Purchase a Vehicle from a Website", detail: "Buy any vehicle from an in-game website (Southern San Andreas Super Autos, Legendary Motorsport, Warstock, Elitas Travel)", tip: "Cheapest is the $500 BMX from Pedal and Metal Cycles" },
      { id: "chop-fetch", name: "Walk and Play Fetch with Chop", detail: "Take Chop for a walk from Franklin's house and throw his ball", tip: null },
      { id: "booty-call", name: "Complete a Booty Call", detail: "Fill a stripper's like meter and ask her home (Ursula or Liz via encounters/taxis also work)", tip: "Sapphire at the Vanilla Unicorn is a confirmed easy option" },
      { id: "prostitute", name: "Receive a Prostitute Service", detail: "Pick up a prostitute at night and accept a service ($50-$100)", tip: null },
      { id: "store-holdup", name: "Hold Up a Store", detail: "Aim a gun at any convenience store clerk and take the cash", tip: null },
      { id: "cinema-solo", name: "Visit the Cinema", detail: "Watch a movie alone at Tivoli Cinema, Ten Cent Theater or Oriental Theater", tip: "You can quit any time and it still counts" },
      { id: "fa-cinema", name: "Friend Activity: Visit the Cinema", detail: "Phone a friend, start a friend activity and watch a movie together", tip: null },
      { id: "fa-bar", name: "Friend Activity: Visit a Bar", detail: "Phone a friend, start a friend activity and visit a bar", tip: null },
      { id: "fa-strip-club", name: "Friend Activity: Visit the Strip Club", detail: "Phone a friend, start a friend activity and visit the Vanilla Unicorn together", tip: null },
      { id: "fa-darts", name: "Friend Activity: Play Darts", detail: "Phone a friend, start a friend activity and play darts together", tip: null },
      { id: "spaceship-parts", name: "Collect all 50 Spaceship Parts", count: 50, ref: "spaceship-parts", detail: "Unlocked by Omega's 'Far Out' Strangers and Freaks mission", tip: "Turning all 50 in unlocks the Space Docker" },
      { id: "letter-scraps", name: "Collect all 50 Letter Scraps", count: 50, ref: "letter-scraps", detail: "Collect all scraps to expose Peter Dreyfuss ('A Starlet in Vinewood' thread)", tip: null },
      { id: "stunt-jumps", name: "Stunt Jumps", count: 25, ref: "stunt-jumps", detail: "Complete 25 of 50 stunt jumps", tip: null },
      { id: "under-the-bridge", name: "Under the Bridge", count: 25, ref: "under-the-bridge", detail: "Fly under 25 of 50 bridges", tip: null },
      { id: "knife-flights", name: "Knife Flights", count: 8, ref: "knife-flights", detail: "Complete 8 of 15 knife flights", tip: null }
    ]
  }
};
