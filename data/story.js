// GTA V Enhanced story missions - merged canonical list. Extracted 2026-11-29.
// Flat wiki order: 70 non-ending rows + 3 ending variants (one ending slot counts).
// briefing rows (Blitz Play Intro) and alternative-approach setups are flagged and
// excluded from the official per-save checklist (65 canonical missions + 1 ending = 66).
// unlocks[] = side content that opens (or money moves) right after the mission, from
// the wiki's Rewards columns and verified company/event pages.
window.GTAV = window.GTAV || {};
window.GTAV.story = {
  "_meta": {
    "extracted": "2026-11-29",
    "parts": "story-a (1-35) + story-b (36-69) merged; Driller/Sidetracked added from dedicated wiki fetches",
    "sources": [
      "https://gta.fandom.com/wiki/Missions_in_GTA_V",
      "https://www.ign.com/wikis/gta-5/Walkthrough",
      "https://gta.fandom.com/wiki/100%25_Completion_in_GTA_V",
      "https://gta.fandom.com/wiki/The_Big_Score_(GTA_V)",
      "https://gta.fandom.com/wiki/Driller",
      "https://gta.fandom.com/wiki/Sidetracked"
    ]
  },
  "missions": [
    {
      "id": "prologue",
      "n": 1,
      "name": "Prologue",
      "chars": [
        "M",
        "T"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [],
      "note": "IGN lists no gold requirements for this mission.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Prologue",
      "wiki": "https://gta.fandom.com/wiki/Prologue"
    },
    {
      "id": "franklin-and-lamar",
      "n": 2,
      "name": "Franklin and Lamar",
      "chars": [
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Not a Scratch - Deliver the repo car with minimal damage",
        "Focused - Use Franklin's special ability for 7 seconds",
        "Winner - Win the race against Lamar",
        "We Come In Peace - Avoid hitting the aliens at the movie studio"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Franklin_and_Lamar",
      "wiki": "https://gta.fandom.com/wiki/Franklin_and_Lamar",
      "unlocks": [
        "Franklin becomes playable; Ammu-Nation, Los Santos Customs, barbers, cinemas, the strip club, stunt jumps, taxi fares, the stock markets and Monkey Mosaics (Enhanced) unlock."
      ]
    },
    {
      "id": "repossession",
      "n": 3,
      "name": "Repossession",
      "chars": [
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 6:30",
        "Trail Blazer - Shoot the gasoline trail",
        "Headshots - Kill 6 enemies with headshots",
        "Accuracy - Finish with 70% or more"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Repossession",
      "wiki": "https://gta.fandom.com/wiki/Repossession",
      "unlocks": [
        "Letter Scraps become collectible and Monkey Mosaics are properly introduced; Lamar becomes available for friend activities."
      ]
    },
    {
      "id": "complications",
      "n": 4,
      "name": "Complications",
      "chars": [
        "F",
        "M"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 5:00",
        "Can't Touch This - Take no damage during the fight with Simeon",
        "Dirt Nap - Knock out the gardener with a stealth attack"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Complications",
      "wiki": "https://gta.fandom.com/wiki/Complications",
      "unlocks": [
        "Michael becomes playable; golf, tennis and cinemas unlock; the Epsilon Program website evaluation opens afterwards."
      ]
    },
    {
      "id": "father-son",
      "n": 5,
      "name": "Father/Son",
      "chars": [
        "M",
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Quick Catch - Rescue Jimmy within 10 seconds",
        "Not a Scratch - Deliver Amanda's car with no damage"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Father_Son",
      "wiki": "https://gta.fandom.com/wiki/Father/Son",
      "unlocks": [
        "Vehicle-storage properties (garages, helipads, marina slips) become purchasable - the $30,000 garages are the cheapest route through the misc 5-properties task."
      ]
    },
    {
      "id": "marriage-counseling",
      "n": 6,
      "name": "Marriage Counseling",
      "chars": [
        "M",
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Not a Scratch - Complete with little damage done to the Bison",
        "Mission Time - Complete within 5:30",
        "Drive-By Killer - Kill 3 enemies while in a vehicle"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Marriage_Counseling",
      "wiki": "https://gta.fandom.com/wiki/Marriage_Counseling"
    },
    {
      "id": "daddys-little-girl",
      "n": 7,
      "name": "Daddy's Little Girl",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Fastest Speed - Reach top speed on the Seashark",
        "Stabilizer - Don't fall off the bicycle",
        "Faster Than Fish - Swim to the boat within 1 minute"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Daddy%27s_Little_Girl",
      "wiki": "https://gta.fandom.com/wiki/Daddy%27s_Little_Girl"
    },
    {
      "id": "chop",
      "n": 8,
      "name": "Chop",
      "chars": [
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Not a Scratch - Keep Lamar's van largely undamaged",
        "Homedog - View the world from Chop's perspective for 10 seconds",
        "Advanced Reflexes - Activate Franklin's special ability for 7 seconds"
      ],
      "note": "Gold objectives from the wiki page - IGN's Chop page covers the Chop-cam feature and lists no gold section.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Chop",
      "wiki": "https://gta.fandom.com/wiki/Chop_(mission)"
    },
    {
      "id": "the-long-stretch",
      "n": 9,
      "name": "The Long Stretch",
      "chars": [
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Accuracy - Finish with an accuracy of at least 60%",
        "Headshots - Kill 10 enemies with headshots",
        "Unmarked - Complete with minimal damage to health and armor",
        "Mission Time - Finish within 10:30"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Long_Stretch",
      "wiki": "https://gta.fandom.com/wiki/The_Long_Stretch"
    },
    {
      "id": "friend-request",
      "n": 10,
      "name": "Friend Request",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete the mission within 8:30",
        "Popups Clear - Clear all pop-ups within 32 seconds"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Friend_Request",
      "wiki": "https://gta.fandom.com/wiki/Friend_Request",
      "unlocks": [
        "Rickie Lukens becomes hirable as a heist hacker - the cheapest pick for the crew cuts."
      ]
    },
    {
      "id": "casing-the-jewel-store",
      "n": 11,
      "name": "Casing the Jewel Store",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": "approach",
      "choiceNote": "Choose Smart - the Bugstars + BZ Gas setups are quick and IGN calls the Loud route more dangerous for no listed extra reward.",
      "gold": [
        "Mission Time - Complete within 8 minutes",
        "Perfect Picture - Capture all 3 security features in 1 picture"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Casing_the_Jewel_Store",
      "wiki": "https://gta.fandom.com/wiki/Casing_the_Jewel_Store",
      "unlocks": [
        "First heist crew selection: a cheap crew keeps the largest cut; Packie McReary is the skilled gunman alternative if unlocked from the Getaway Driver event."
      ]
    },
    {
      "id": "carbine-rifles",
      "n": 12,
      "name": "Carbine Rifles",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": "approach",
      "choiceNote": "Loud-approach setup only; skip it if you picked Smart at Casing the Jewel Store.",
      "gold": [
        "Swift Getaway - Lose the wanted level within 2 minutes"
      ],
      "note": "Alternative (Loud) approach setup for the Jewel Store Job - skipped on the recommended Smart path.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Carbine_Rifles",
      "wiki": "https://gta.fandom.com/wiki/Carbine_Rifles",
      "alt": true
    },
    {
      "id": "bugstars-equipment",
      "n": 13,
      "name": "Bugstars Equipment",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": "approach",
      "choiceNote": "Smart-approach setup - required if you chose Smart at Casing the Jewel Store.",
      "gold": [
        "Sneaky Pest - Steal the Bugstars van without being detected"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Bugstars_Equipment",
      "wiki": "https://gta.fandom.com/wiki/Bugstars_Equipment"
    },
    {
      "id": "bz-gas-grenades",
      "n": 14,
      "name": "BZ Gas Grenades",
      "chars": [
        "M"
      ],
      "act": 1,
      "choice": "approach",
      "choiceNote": "Smart-approach setup - required if you chose Smart at Casing the Jewel Store.",
      "gold": [
        "Loose Cargo - Shoot open the back doors to release the cargo"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/BZ_Gas_Grenades",
      "wiki": "https://gta.fandom.com/wiki/BZ_Gas_Grenades"
    },
    {
      "id": "the-jewel-store-job",
      "n": 15,
      "name": "The Jewel Store Job",
      "chars": [
        "M",
        "F"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Quick Grab - Steal the jewelry within 50 seconds",
        "Protege Protected - Protect Franklin during the LS River chase",
        "Clean Sweep - Steal the jewelry from all 20 glass cabinets"
      ],
      "note": "Gold medals (Quick Grab, Protege Protected, Clean Sweep) apply to both approaches per the wiki; the Mission Time within 10:30 target on this row is IGN walkthrough guidance, not a medal.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Jewel_Store_Job_-_Smart",
      "wiki": "https://gta.fandom.com/wiki/The_Jewel_Store_Job",
      "unlocks": [
        "Vangelico (VAG, LCN) plummets after this robbery - buy the dip on all protagonists and sell after Minor Turbulence (~42.57% rebound)."
      ]
    },
    {
      "id": "mr-philips",
      "n": 16,
      "name": "Mr. Philips",
      "chars": [
        "T"
      ],
      "act": 1,
      "choice": "kill",
      "choiceNote": "Shooting Ortega or walking away has no reward impact either way; gold requires killing Terry and Clay during the chase.",
      "gold": [
        "No Survivors - Kill all fleeing bikers",
        "Headshots - Kill 12 enemies with headshots",
        "Mission Time - Complete within 12 minutes",
        "Trailer Trashed - Cause $5000 damage to Ortega's trailer",
        "Lost and Damned - Kill Terry and Clay during the chase"
      ],
      "note": "Michael and Franklin appear in the opening cutscene only - the mission is played as Trevor; newer versions do not allow shooting Ashley.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Mr._Philips",
      "wiki": "https://gta.fandom.com/wiki/Mr._Philips",
      "unlocks": [
        "Trevor becomes playable; Maude's bail-bond strand and the five Rampages unlock afterwards."
      ]
    },
    {
      "id": "nervous-ron",
      "n": 17,
      "name": "Nervous Ron",
      "chars": [
        "T"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Headshots - Kill 5 enemies with headshots",
        "Mission Time - Complete within 12:30",
        "Nervous Twitch - Win the race against Ron",
        "6 Bridges, 1 Plane - Fly under 6 bridges along the flight path",
        "Death on a Wing - Kill all bikers while laying on the plane wing"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Nervous_Ron",
      "wiki": "https://gta.fandom.com/wiki/Nervous_Ron",
      "unlocks": [
        "Sandy Shores Airfield is granted to Trevor free; property purchasing unlocks; the Sea Plane event (Dodo) becomes available."
      ]
    },
    {
      "id": "trevor-philips-industries",
      "n": 18,
      "name": "Trevor Philips Industries",
      "chars": [
        "T"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Body Count - Kill 32 enemies",
        "Unmarked - Complete with minimal damage to health and armor",
        "Scrap Man - Destroy 6 vehicles",
        "Mission Time - Complete within 4:30"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Trevor_Philips_Industries",
      "wiki": "https://gta.fandom.com/wiki/Trevor_Philips_Industries"
    },
    {
      "id": "crystal-maze",
      "n": 19,
      "name": "Crystal Maze",
      "chars": [
        "T"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Headshots - Kill 10 enemies with headshots",
        "Unmarked - Complete with minimal damage to health and armor",
        "2 Birds, 1 Stone - Kill 2 enemies with one shot",
        "Accuracy - Finish with at least 80% accuracy"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Crystal_Maze",
      "wiki": "https://gta.fandom.com/wiki/Crystal_Maze"
    },
    {
      "id": "friends-reunited",
      "n": 20,
      "name": "Friends Reunited",
      "chars": [
        "T"
      ],
      "act": 1,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Headshots - Kill 5 enemies with headshots",
        "Mystery Gift - Destroy the trailers without being detected",
        "Unmarked - Complete with minimal damage to health and armor",
        "Perfect Gift - Destroy all trailers at once"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Friends_Reunited",
      "wiki": "https://gta.fandom.com/wiki/Friends_Reunited"
    },
    {
      "id": "fame-or-shame",
      "n": 21,
      "name": "Fame or Shame",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Fastest Speed - Reach top speed in the Phantom",
        "Bearing Down - Stay close to Lazlow throughout the chase",
        "No, I Can Park Here - Knock out the event coordinator",
        "All Hooked Up - Don't unhook the trailer"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Fame_or_Shame",
      "wiki": "https://gta.fandom.com/wiki/Fame_or_Shame_(mission)",
      "unlocks": [
        "The Hotel Assassination unlocks - play it next and invest every protagonist's cash first (see Money & Assets)."
      ]
    },
    {
      "id": "dead-man-walking",
      "n": 22,
      "name": "Dead Man Walking",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Accuracy - Finish with an accuracy of at least 70%",
        "Headshots - Kill 14 enemies with headshots",
        "Mission Time - Complete within 9:30",
        "Focused Killer - Take out 4 enemies while Michael's special ability is active",
        "Unmarked - Finish with hardly any damage to health and armor"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Dead_Man_Walking",
      "wiki": "https://gta.fandom.com/wiki/Dead_Man_Walking"
    },
    {
      "id": "threes-company",
      "n": 23,
      "name": "Three's Company",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 7:30",
        "Accuracy - Finish with an accuracy of at least 60%",
        "Headshots - Kill 10 enemies with headshots"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Three%27s_Company",
      "wiki": "https://gta.fandom.com/wiki/Three%27s_Company"
    },
    {
      "id": "by-the-book",
      "n": 24,
      "name": "By the Book",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Don't Stop Me Now - Finish without letting Mr. K's heart stop",
        "Electrocutioner - Electrocute Mr. K",
        "The Tooth Hurts - Pull out Mr. K's tooth",
        "Wrenched - Hit Mr. K with the wrench",
        "It's Legal! - Use waterboarding on Mr. K"
      ],
      "note": "Torture tools can be used in any order; IGN suggests electrocution last to get gold in one pass.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/By_the_Book",
      "wiki": "https://gta.fandom.com/wiki/By_the_Book"
    },
    {
      "id": "scouting-the-port",
      "n": 25,
      "name": "Scouting the Port",
      "chars": [
        "T"
      ],
      "act": 2,
      "choice": "approach",
      "choiceNote": "This is where you pick the Merryweather approach: Freighter (one setup - the Minisub) or Offshore (two setups - the Cargobob airlifts the Minisub). No cash reward either way.",
      "gold": [
        "Mission Time - Complete within 20:00",
        "Employee of the Month - Complete without damaging the containers",
        "Perfect Surveillance - Snap all 3 photographs of the boat as instructed",
        "An Honest Day's Work - Complete without causing a disturbance at the docks"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Scouting_the_Port",
      "wiki": "https://gta.fandom.com/wiki/Scouting_the_Port"
    },
    {
      "id": "minisub",
      "n": 26,
      "name": "Minisub",
      "chars": [
        "T"
      ],
      "act": 2,
      "choice": "approach",
      "choiceNote": "Setup mission for BOTH Merryweather approaches - the Offshore route airlifts the Minisub with the Cargobob, so you play it either way.",
      "gold": [
        "Mission Time - Complete within 8:30",
        "No Boarding - Steal the submersible without boarding the boat"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Minisub",
      "wiki": "https://gta.fandom.com/wiki/Minisub"
    },
    {
      "id": "cargobob",
      "n": 27,
      "name": "Cargobob",
      "chars": [
        "T"
      ],
      "act": 2,
      "choice": "approach",
      "choiceNote": "Offshore-approach setup only - skipped when you pick the recommended Freighter route.",
      "gold": [
        "Mission Time - Complete within 5:30"
      ],
      "note": "Offshore-only Merryweather setup (the Cargobob airlifts the Minisub to open water) - skipped on the recommended Freighter path.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Cargobob",
      "wiki": "https://gta.fandom.com/wiki/Cargobob_(mission)",
      "alt": true
    },
    {
      "id": "the-merryweather-heist",
      "n": 28,
      "name": "The Merryweather Heist",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": "approach",
      "choiceNote": "Freighter for the simplest route (one setup mission); Offshore needs the extra Cargobob airlift. No monetary take for this heist either way - it pays no cash at all.",
      "gold": [
        "Headshots",
        "Accuracy",
        "Ninja",
        "No Alarms",
        "Container Hunter"
      ],
      "note": "Gold medals shown are the Freighter approach's (thresholds on the wiki page); the Offshore approach swaps in Show No Mercenary, Salvager (container within 2:00), Mission Time (within 14:30) and Weathering The Storm. Freighter variant IGN page: https://www.ign.com/wikis/grand-theft-auto-5/The_Merryweather_Heist_(Freighter)",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Merryweather_Heist_(Off-shore)",
      "wiki": "https://gta.fandom.com/wiki/The_Merryweather_Heist",
      "unlocks": [
        "The Sonar Collections Dock ($250,000, any protagonist) becomes purchasable - owning it unlocks the 30 Nuclear Waste barrels."
      ]
    },
    {
      "id": "did-somebody-say-yoga",
      "n": 29,
      "name": "Did Somebody Say Yoga?",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 15:00",
        "Warrior - Complete the first yoga pose without fault",
        "Triangle - Complete the second pose without fault",
        "Praise the Sun! - Complete the third pose without fault"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Did_Somebody_Say_Yoga",
      "wiki": "https://gta.fandom.com/wiki/Did_Somebody_Say_Yoga%3F"
    },
    {
      "id": "hood-safari",
      "n": 30,
      "name": "Hood Safari",
      "chars": [
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 7:00",
        "Accuracy - Finish with an accuracy of 70% or higher",
        "Headshots - Kill 12 enemies with headshots"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Hood_Safari",
      "wiki": "https://gta.fandom.com/wiki/Hood_Safari"
    },
    {
      "id": "the-hotel-assassination",
      "n": 31,
      "name": "The Hotel Assassination",
      "chars": [
        "F"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Sniper Boy - Kill the target using a Sniper Rifle"
      ],
      "note": "Invest all three protagonists' cash in Betta Pharmaceuticals on BAWSAQ before starting, sell at about 50% gain, then reinvest in Bilkinton Research for over 100%.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Hotel_Assassination",
      "wiki": "https://gta.fandom.com/wiki/The_Hotel_Assassination"
    },
    {
      "id": "blitz-play-intro",
      "n": 32,
      "name": "Blitz Play Intro",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [],
      "note": "Briefing-only cutscene at Murrieta Oil Field - no gameplay or gold medal.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/Blitz_Play_Intro",
      "briefing": true
    },
    {
      "id": "masks",
      "n": 33,
      "name": "Masks",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Face Time - Purchase all masks within 20 seconds",
        "Cliche - Purchase a white hockey mask for each character"
      ],
      "note": "Blitz Play setup, playable as any protagonist.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Masks",
      "wiki": "https://gta.fandom.com/wiki/Masks"
    },
    {
      "id": "boiler-suits",
      "n": 34,
      "name": "Boiler Suits",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Quick Shopper - Purchase all outfits within 30 seconds",
        "United Colors - Purchase a different color for each character"
      ],
      "note": "Blitz Play setup, playable as any protagonist.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Boiler_Suits",
      "wiki": "https://gta.fandom.com/wiki/Boiler_Suits"
    },
    {
      "id": "trash-truck",
      "n": 35,
      "name": "Trash Truck",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time - Complete within 5:00",
        "Undented - Deliver the Trashmaster with no damage",
        "In The Dust - Reach top speed in the Trashmaster"
      ],
      "note": "Blitz Play setup, playable as any protagonist.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Trash_Truck",
      "wiki": "https://gta.fandom.com/wiki/Trash_Truck"
    },
    {
      "id": "tow-truck",
      "n": 36,
      "name": "Tow Truck",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 03:00",
        "Not A Scratch — deliver the Tow Truck with no damage",
        "Truckin' — reach top speed in the tow truck"
      ],
      "note": "Blitz Play prep — steal the tow truck and deliver it to the FIB lot.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Tow_Truck",
      "wiki": "https://gta.fandom.com/wiki/Tow_Truck_(mission)"
    },
    {
      "id": "blitz-play",
      "n": 37,
      "name": "Blitz Play",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Hawk Down — shoot down the helicopter as Trevor",
        "Headshots — kill 12 enemies with headshots",
        "Accuracy — finish with at least 60% accuracy",
        "Switcher — switch characters 10 times"
      ],
      "note": "Fixed-approach FIB ambush of a security van — no heist choice to make.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Blitz_Play",
      "wiki": "https://gta.fandom.com/wiki/Blitz_Play",
      "unlocks": [
        "Abigail's Death at Sea strand can begin once the Sonar Collections Dock is owned (purchasable after The Merryweather Heist)."
      ]
    },
    {
      "id": "i-fought-the-law",
      "n": 38,
      "name": "I Fought the Law...",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Tight Squeeze — race between two trucks side by side",
        "Bus Passed — drive between a bus and a Dashound",
        "Follow the Leader — follow Trevor through the Braddock Tunnel",
        "Time — finish within 12:00",
        "Split Seconds — use Franklin's special ability during the race"
      ],
      "note": "Devin Weston's car-steal race; unlocks the optional Vice Assassination.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/I_Fought_the_Law...",
      "unlocks": [
        "Unlocks the optional Vice Assassination - on Enhanced PC it pays no stock profit, so run it for the checklist only."
      ]
    },
    {
      "id": "eye-in-the-sky",
      "n": 39,
      "name": "Eye in the Sky",
      "chars": [
        "T",
        "F"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Not A Scratch — deliver the Z-Type undamaged",
        "Eavesdropper — listen in on 3 conversations",
        "I See You — locate Chad on the first thermal scan attempt"
      ],
      "note": null,
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Eye_in_the_Sky",
      "wiki": "https://gta.fandom.com/wiki/Eye_in_the_Sky"
    },
    {
      "id": "mr-richards",
      "n": 40,
      "name": "Mr. Richards",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time — complete within 10:00",
        "Silent Assassin — stealth-kill 3 of the workers",
        "Can't Touch This 2.0 — take no damage in the Rocco fight",
        "Perfect Touchdown — land the Frogger undamaged"
      ],
      "note": "Solomon Richards' counterattack on Rocco Pelosi at the film studio.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Mr._Richards",
      "wiki": "https://gta.fandom.com/wiki/Mr._Richards"
    },
    {
      "id": "caida-libre",
      "n": 41,
      "name": "Caida Libre",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Floor It — reach top speed on the Sanchez",
        "Glued to the Seat — don't fall off the Sanchez",
        "One Two Three — shoot down the plane with 3 shots",
        "Time — complete within 09:45"
      ],
      "note": "Trevor's kidnapping of Patricia Madrazo afterward drives the Madrazo storyline.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Caida_Libre",
      "wiki": "https://gta.fandom.com/wiki/Caida_Libre"
    },
    {
      "id": "deep-inside",
      "n": 42,
      "name": "Deep Inside",
      "chars": [
        "F"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Not A Scratch — deliver the JB 700 undamaged",
        "Fastest Speed — reach top speed in the JB 700",
        "Stealthy Recasting — knock out the actor with a silent attack",
        "Premature Ejector — use the ejector seat within 10 seconds",
        "Second Strike — run over the actor while escaping"
      ],
      "note": "Steals the JB 700 for Devin Weston via Molly.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Deep_Inside",
      "wiki": "https://gta.fandom.com/wiki/Deep_Inside"
    },
    {
      "id": "minor-turbulence",
      "n": 43,
      "name": "Minor Turbulence",
      "chars": [
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Accuracy — finish with at least 80% accuracy",
        "Four Wheel Flier — drive the Mesa out of the cargo plane's hatch"
      ],
      "note": "Trevor steals a Merryweather cargo plane and parachutes out before it is shot down.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Minor_Turbulence",
      "wiki": "https://gta.fandom.com/wiki/Minor_Turbulence",
      "unlocks": [
        "Sell the Vangelico dip here (~42.57% rebound); Dom's Risk Assessment and the Civil Border Patrol strand unlock afterwards."
      ]
    },
    {
      "id": "paleto-score-setup",
      "n": 44,
      "name": "Paleto Score Setup",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": "gunman",
      "choiceNote": "Pick the end-of-mission gunman (Packie McReary or Chef); IGN notes the pick affects the Paleto Score payout.",
      "gold": [
        "Leisurely Drive — reach the Paleto Bay bus stop within 03:30",
        "Winner — beat your partner in the race back to the lab"
      ],
      "note": "Lester plans the Paleto Bay bank job at Trevor's lab.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Paleto_Score_Setup",
      "wiki": "https://gta.fandom.com/wiki/Paleto_Score_Setup",
      "unlocks": [
        "Heist crew selection for The Paleto Score - cheap crew works; Packie McReary is available if unlocked from his event."
      ]
    },
    {
      "id": "military-hardware",
      "n": 45,
      "name": "Military Hardware",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Head Hunter — kill 5 enemies with headshots",
        "Sticky Strategist — stop the convoy with a sticky bomb"
      ],
      "note": "Paleto Score setup — ambush the convoy and deliver the military truck to Trevor's lab.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Military_Hardware",
      "wiki": "https://gta.fandom.com/wiki/Military_Hardware"
    },
    {
      "id": "predator",
      "n": 46,
      "name": "Predator",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Accuracy — finish with at least 70% accuracy",
        "Time — complete within 09:00",
        "Headshots — kill 3 enemies with headshots",
        "Thin the Herd — don't kill any animals"
      ],
      "note": "O'Neill farmhouse siege — shooting wildlife (including the Sasquatch) fails a gold.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Predator",
      "wiki": "https://gta.fandom.com/wiki/Predator_(mission)"
    },
    {
      "id": "the-paleto-score",
      "n": 47,
      "name": "The Paleto Score",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Let it Rain — fire over 4,000 bullets",
        "Accuracy — finish with at least 50% accuracy",
        "Mission Time — complete within 16:00",
        "Collateral Damage — cause $1,000,000 damage in Paleto Bay"
      ],
      "note": "Ram the bank with the military truck and fight out in armor — the score is fixed with no approach choice.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Paleto_Score",
      "wiki": "https://gta.fandom.com/wiki/The_Paleto_Score"
    },
    {
      "id": "derailed",
      "n": 48,
      "name": "Derailed",
      "chars": [
        "T",
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time — complete within 11:30",
        "Fastest Speed — reach top speed on the Sanchez",
        "Better than CJ — make the first dirt-road jump onto the moving train"
      ],
      "note": "Trevor boards the moving train, then Michael handles the ambush.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Derailed",
      "wiki": "https://gta.fandom.com/wiki/Derailed"
    },
    {
      "id": "monkey-business",
      "n": 49,
      "name": "Monkey Business",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Stunner — stun 8 enemies with the stun gun",
        "Headshots — kill 15 enemies with headshots",
        "Accuracy — finish with at least 70% accuracy",
        "Mission Time — complete within 13:30"
      ],
      "note": "Trevor flies the stolen container home and returns Patricia Madrazo.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Monkey_Business",
      "wiki": "https://gta.fandom.com/wiki/Monkey_Business"
    },
    {
      "id": "hang-ten",
      "n": 50,
      "name": "Hang Ten",
      "chars": [
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time — complete within 04:00"
      ],
      "note": "Ends with Trevor taking over the Vanilla Unicorn strip club.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Hang_Ten",
      "wiki": "https://gta.fandom.com/wiki/Hang_Ten",
      "unlocks": [
        "Trevor takes over the Vanilla Unicorn as his safehouse while Michael and Franklin receive club perks - the misc strip-club dance and friend activities become trivial from here."
      ]
    },
    {
      "id": "surveying-the-score",
      "n": 51,
      "name": "Surveying the Score",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Perfect Distance — tail the vans without a proximity warning",
        "Cavity Search — locate the construction hole within 20 seconds",
        "Under the Bridge — fly under the bridge while tailing",
        "Tunnel Flight — follow the vans through the tunnel",
        "Mission Time — complete within 11:00"
      ],
      "note": "Casing of the Union Depository from a Frogger helicopter.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Surveying_the_Score",
      "wiki": "https://gta.fandom.com/wiki/Surveying_the_Score"
    },
    {
      "id": "bury-the-hatchet",
      "n": 52,
      "name": "Bury the Hatchet",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 11:00",
        "Headshot — get 20 headshots",
        "Accuracy — finish with at least 80% accuracy"
      ],
      "note": "Michael and Trevor uncover Brad's grave in North Yankton.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Bury_the_Hatchet",
      "wiki": "https://gta.fandom.com/wiki/Bury_the_Hatchet"
    },
    {
      "id": "pack-man",
      "n": 53,
      "name": "Pack Man",
      "chars": [
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time — complete within 12:00",
        "Not A Scratch — deliver the JB 700 undamaged",
        "Shredder — disable 3 police cars with the spike strip"
      ],
      "note": "Devin Weston car-delivery job ending with Molly at Procopio Beach.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Pack_Man",
      "wiki": "https://gta.fandom.com/wiki/Pack_Man"
    },
    {
      "id": "fresh-meat",
      "n": 54,
      "name": "Fresh Meat",
      "chars": [
        "F",
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Switch Limiter — switch characters no more than 3 times",
        "Accuracy — finish with at least 70% accuracy",
        "Headshots — kill 10 enemies with headshots",
        "Swift Rescue — rescue Michael within 03:30",
        "Sense of Direction — don't set a waypoint"
      ],
      "note": "Franklin rescues Michael from the Triads' Cypress Flats slaughterhouse.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Fresh_Meat",
      "wiki": "https://gta.fandom.com/wiki/Fresh_Meat_(mission)"
    },
    {
      "id": "cleaning-out-the-bureau",
      "n": 55,
      "name": "Cleaning out the Bureau",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Eagle Eye — photograph every license plate leaving the garage",
        "He Missed a Spot — follow the janitor without being spotted",
        "Cleaned Out — complete within 09:00"
      ],
      "note": "Bureau Raid setup — tail the janitor to steal his access.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Cleaning_Out_the_Bureau",
      "wiki": "https://gta.fandom.com/wiki/Cleaning_out_the_Bureau"
    },
    {
      "id": "architects-plans",
      "n": 56,
      "name": "Architect's Plans",
      "chars": [
        "F"
      ],
      "act": 2,
      "choice": "approach",
      "choiceNote": "Both Bureau Raid approaches pay the same; Rooftop boosts crew stats 25% more, while Covert adds the Fire Truck setup.",
      "gold": [
        "Quick Getaway — leave the construction yard within 00:45"
      ],
      "note": "Bureau Raid setup — steal the architect's briefcase, then pick the raid approach.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Architect%27s_Plans",
      "wiki": "https://gta.fandom.com/wiki/Architect%27s_Plans"
    },
    {
      "id": "fire-truck",
      "n": 57,
      "name": "Fire Truck",
      "chars": [
        "M",
        "F"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "What is your Emergency? — call 911 for the fire department, then steal the truck",
        "Not A Scratch — deliver the fire truck undamaged"
      ],
      "note": "Covert-approach setup only — the Rooftop approach skips it.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Firetruck_(Firetruck_Access)",
      "wiki": "https://gta.fandom.com/wiki/Fire_Truck_(mission)"
    },
    {
      "id": "reuniting-the-family",
      "n": 58,
      "name": "Reuniting the Family",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 10:30"
      ],
      "note": "Michael rounds up Amanda and Tracey (Lazlow makeover included) before the endgame.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Reuniting_the_Family",
      "wiki": "https://gta.fandom.com/wiki/Reuniting_the_Family"
    },
    {
      "id": "the-bureau-raid",
      "n": 59,
      "name": "The Bureau Raid",
      "chars": [
        "M",
        "F"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 18:00",
        "Out of Breath — finish the escape with at least 40% oxygen",
        "You Missed a Spot — finish all mopping within 03:00",
        "Abseiler — Abseil down the elevator shaft within 30 seconds"
      ],
      "note": "FIB Building heist — golds above are the Firetruck approach; a gunman dies there only if a weak gunman is chosen, so bring an experienced one. The Rooftop approach swaps in Time (within 19:00), No Innocents, Headshots (kill 20), Accuracy (at least 70%), Perfect Drop and Hacker (unlock within 45 seconds).",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Bureau_Raid",
      "wiki": "https://gta.fandom.com/wiki/The_Bureau_Raid"
    },
    {
      "id": "the-wrap-up",
      "n": 60,
      "name": "The Wrap Up",
      "chars": [
        "M",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mission Time — complete within 07:00",
        "Headshots — kill 18 enemies with headshots",
        "Buzz Off — take down the pursuing helicopter"
      ],
      "note": "Dave Norton's Kortz Center meeting turns into an ambush; escape with Trevor.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Wrap_Up",
      "wiki": "https://gta.fandom.com/wiki/The_Wrap_Up",
      "unlocks": [
        "During the getaway after the last wave, off-road Mesas, a Carbonizzare, a Dominator and a Vacca can be stolen and kept (destroy the Buzzard first)."
      ]
    },
    {
      "id": "lamar-down",
      "n": 61,
      "name": "Lamar Down",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Headshots — kill 18 enemies with headshots",
        "Accuracy — finish with at least 70% accuracy",
        "Three Way — kill one enemy with each character",
        "Time — complete within 13:30"
      ],
      "note": "The trio raids the Triads' farm near Paleto to rescue Lamar.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Lamar_Down",
      "wiki": "https://gta.fandom.com/wiki/Lamar_Down"
    },
    {
      "id": "the-ballad-of-rocco",
      "n": 62,
      "name": "The Ballad of Rocco",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 03:00"
      ],
      "note": "Michael protects Solomon Richards from Rocco Pelosi.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Ballad_of_Rocco",
      "wiki": "https://gta.fandom.com/wiki/The_Ballad_of_Rocco"
    },
    {
      "id": "legal-trouble",
      "n": 63,
      "name": "Legal Trouble",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 05:30",
        "Floor It — reach top speed in any car",
        "Clean Escape — lose the wanted level within 02:00",
        "News Hound — watch the Weazel News camera for 15 seconds"
      ],
      "note": "Michael recovers Devin Weston's stolen film for Solomon and escapes by private jet.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Legal_Trouble",
      "wiki": "https://gta.fandom.com/wiki/Legal_Trouble",
      "unlocks": [
        "FlyUS (FUS, LCN) drops ~50.2% after this mission - buy on all protagonists and sell after Meltdown."
      ]
    },
    {
      "id": "meltdown",
      "n": 64,
      "name": "Meltdown",
      "chars": [
        "M"
      ],
      "act": 2,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Time — complete within 06:30",
        "Pedal To The Metal — reach top speed in any vehicle",
        "Tier One Operator — kill 12 enemies with headshots",
        "Headshot Rescue — rescue Amanda and Tracey with a headshot"
      ],
      "note": "Buy the Tuxedo at the Rockford Hills Ponsonbys before starting; Merryweather attacks the premiere.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Meltdown",
      "wiki": "https://gta.fandom.com/wiki/Meltdown_(GTA_V)",
      "unlocks": [
        "Sell FlyUS (FUS) here (~100%); the murder mystery's final letter can be read in Solomon's office at night after this mission."
      ]
    },
    {
      "id": "planning-the-big-score",
      "n": 65,
      "name": "Planning the Big Score",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 3,
      "choice": "approach+crew",
      "choiceNote": "Obvious nets the max take (~$41.66M vs ~$35.56M per protagonist) but requires Driller + Sidetracked setups; use experienced crew — Taliana driving, Karim only as second driver.",
      "gold": [],
      "note": "Lester's planning meeting at the Vanilla Unicorn — locks the heist approach and crew.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/Planning_the_Big_Score",
      "unlocks": [
        "Before this meeting, unlock Taliana Martinez (save her fast in the Crash Rescue event) and Packie McReary (help the crooks in Getaway Driver) - the Obvious approach with Taliana driving and Karim second pays ~$41.66M per protagonist."
      ]
    },
    {
      "id": "stingers",
      "n": 66,
      "name": "Stingers",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 3,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Escapee — steal the Police Transporter and escape within 02:00",
        "Not A Scratch — deliver the Police Transporter undamaged"
      ],
      "note": "Subtle-approach setup for The Big Score - skipped on the recommended Obvious path, which pays ~$41.66M vs ~$35.56M per protagonist.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Stingers",
      "wiki": "https://gta.fandom.com/wiki/Stingers",
      "alt": true
    },
    {
      "id": "gauntlet",
      "n": 67,
      "name": "Gauntlet",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 3,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Mapped — deliver the exact Gauntlets listed in Lester's email",
        "Not A Scratch — deliver each Gauntlet undamaged",
        "Pimped Out — spend $17,000 on modifications"
      ],
      "note": "Subtle-approach setup for The Big Score - skipped on the recommended Obvious path.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/Gauntlet_(mission)",
      "alt": true
    },
    {
      "id": "driller",
      "n": 68,
      "name": "Driller",
      "chars": [
        "F",
        "M",
        "T"
      ],
      "act": 3,
      "choice": "approach",
      "choiceNote": "Obvious-approach setup - the recommended path for a money-max run.",
      "gold": [
        "Sneak Thief - Steal the Cutter without being detected",
        "Time - Complete within 05:00"
      ],
      "note": "Steal the drill cutter from a guarded warehouse in East Los Santos; stealth avoids heat.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/Driller"
    },
    {
      "id": "sidetracked",
      "n": 69,
      "name": "Sidetracked",
      "chars": [
        "F",
        "M",
        "T"
      ],
      "act": 3,
      "choice": "approach",
      "choiceNote": "Obvious-approach setup - the recommended path for a money-max run.",
      "gold": [
        "Time - Complete within 04:30",
        "Undetected - Steal the train without being detected"
      ],
      "note": "Divert a freight train at Davis Quartz, then lift the engine and a flatbed to Trevor's airfield with the Skylift.",
      "ign": null,
      "wiki": "https://gta.fandom.com/wiki/Sidetracked"
    },
    {
      "id": "the-big-score",
      "n": 70,
      "name": "The Big Score",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 3,
      "choice": null,
      "choiceNote": null,
      "gold": [
        "Headshots — kill 20 enemies with headshots",
        "Signal Man — make fewer than 10 traffic light changes",
        "Accuracy — finish with at least 60% accuracy"
      ],
      "note": "Union Depository heist, $201.6M gross in gold; the Obvious approach swaps in Time (16:00) and Cha-Ching (30-second gold drop) objectives.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Big_Score",
      "wiki": "https://gta.fandom.com/wiki/The_Big_Score_(GTA_V)"
    },
    {
      "id": "something-sensible",
      "n": 71,
      "name": "Something Sensible",
      "chars": [
        "F"
      ],
      "act": 3,
      "choice": "ending",
      "choiceNote": "Ending A kills Trevor and forfeits his assets and share — pick The Third Way instead; only ONE ending is required for 100%.",
      "gold": [
        "Judas! — kill Trevor"
      ],
      "note": "Chosen by phone option A after The Big Score; non-canon.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/Something_Sensible",
      "wiki": "https://gta.fandom.com/wiki/Something_Sensible",
      "unlocks": [
        "Permanently removes Trevor from the save - his strand, properties and collectibles become unreachable on this file."
      ]
    },
    {
      "id": "the-times-come",
      "n": 71,
      "name": "The Time's Come",
      "chars": [
        "F"
      ],
      "act": 3,
      "choice": "ending",
      "choiceNote": "Ending B kills Michael and loses his cinemas, vehicles and missions — pick The Third Way instead; only ONE ending is required for 100%.",
      "gold": [
        "Surpassed the Mentor — kill Michael"
      ],
      "note": "Chosen by phone option B after The Big Score; non-canon.",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Time%27s_Come",
      "wiki": "https://gta.fandom.com/wiki/The_Time%27s_Come",
      "unlocks": [
        "Permanently removes Michael from the save - his strand, properties and collectibles become unreachable on this file."
      ]
    },
    {
      "id": "the-third-way",
      "n": 71,
      "name": "The Third Way",
      "chars": [
        "M",
        "F",
        "T"
      ],
      "act": 3,
      "choice": "ending",
      "choiceNote": "Recommended (Deathwish, option C): all three protagonists survive, the crew keeps the full Big Score money, and it is the canon ending; only ONE ending is required for 100%.",
      "gold": [
        "Time — complete within 21:30",
        "Headshots — kill 20 enemies with headshots",
        "Accuracy — finish with at least 70% accuracy",
        "Stick, Tick... Boom! — kill Wei Cheng with a sticky bomb",
        "Lead Lobotomy — kill Steve Haines with a headshot",
        "Stretched Out — kill Stretch with a melee attack"
      ],
      "note": "Ties up Cheng, Stretch, Haines and Devin; unlocks the Gusenberg Sweeper (Enhanced).",
      "ign": "https://www.ign.com/wikis/grand-theft-auto-5/The_Third_Way",
      "wiki": "https://gta.fandom.com/wiki/The_Third_Way",
      "unlocks": [
        "AuguryInsurance (AUG, LCN) rises ~101.49% after this ending - have all three protagonists fully invested beforehand; 100% completion then unlocks The Last One, the golden peyote chain and the UFOs."
      ]
    }
  ]
};
