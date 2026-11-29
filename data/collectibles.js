// GTA V Enhanced collectibles and challenge sets. Extracted 2026-11-29.
// Note: "Movie Props" could NOT be verified as a story-mode set — the GTA Wiki
// page (fetched 2026-11-29) lists it as GTA Online only (10 props, Solomon
// Richards, GTA$ + Space Interloper outfit). It is therefore omitted here.
window.GTAV = window.GTAV || {};
window.GTAV.collectibles = {
  _meta: {
    extracted: "2026-11-29",
    sources: [
      "https://gta.fandom.com/wiki/Spaceship_Parts",
      "https://gta.fandom.com/wiki/Letter_Scraps",
      "https://gta.fandom.com/wiki/Peyote_Plants_in_GTA_V",
      "https://gta.fandom.com/wiki/Monkey_Mosaics",
      "https://gta.fandom.com/wiki/Epsilon_Tract",
      "https://gta.fandom.com/wiki/Murder_Mystery",
      "https://gta.fandom.com/wiki/Wildlife_Photography_Challenge",
      "https://gta.fandom.com/wiki/Stunt_Jump",
      "https://gta.fandom.com/wiki/Under_the_Bridge",
      "https://gta.fandom.com/wiki/Knife_Flights",
      "https://gta.fandom.com/wiki/Stock_Car_Racing",
      "https://gta.fandom.com/wiki/100%25_Completion_in_GTA_V",
      "https://gta.fandom.com/wiki/Grand_Theft_Auto_V:_Enhanced_Edition",
      "https://www.powerpyx.com/gta-v-collectibles-guide-all-collectible-locations",
      "https://www.powerpyx.com/gta-v-all-spaceship-parts-locations",
      "https://www.powerpyx.com/gta-v-all-letter-scraps-locations",
      "https://www.powerpyx.com/gta-v-all-monster-stunt-jump-locations/",
      "https://www.powerpyx.com/gta-v-all-nuclear-waste-locations/",
      "https://www.gamesradar.com/gta-5-monkey-mosaics-location-guide",
      "https://www.pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades"
    ]
  },
  groups: [
    {
      id: "spaceship-parts",
      name: "Spaceship Parts",
      count: 50,
      char: "F",
      counts100: true,
      counts100Note: "All 50 = one of the 16 Miscellaneous 100% tasks; Omega's \"The Final Frontier\" finale is also among the 20 required Strangers and Freaks strands",
      unlock: "Space Docker vehicle + Omega strand finale (\"The Final Frontier\") + \"From Beyond the Stars\" achievement",
      howto: "After \"Fame or Shame\", meet Omega in the Grand Senora Desert to start \"Far Out\", collect all 50 parts, then return to Omega.",
      tip: "Wiki lists Franklin as the only collector; PowerPyx reports any protagonist can pick parts up once \"Far Out\" is active. Parts only appear after \"Far Out\" begins.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-spaceship-parts-locations" }
      ]
    },
    {
      id: "letter-scraps",
      name: "Letter Scraps",
      count: 50,
      char: null,
      counts100: true,
      counts100Note: "All 50 = one of the 16 Miscellaneous 100% tasks; Franklin's \"A Starlet in Vinewood\" finale is also among the required Strangers and Freaks strands",
      unlock: "\"A Mystery, Solved\" achievement + Franklin-only killer finale (\"A Starlet in Vinewood\" — kill Peter Dreyfuss, Leonora Johnson's murderer)",
      howto: "Collect all 50 scraps (available after \"Repossession\"), then switch to Franklin and follow the green \"Killer\" question mark to confront Dreyfuss.",
      tip: "Chop can sniff out the nearest scrap for Franklin.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-letter-scraps-locations" }
      ]
    },
    {
      id: "peyote-plants",
      name: "Peyote Plants",
      count: 27,
      char: null,
      counts100: false,
      counts100Note: null,
      unlock: "All 21 land plants unlock every animal as Director Mode characters + \"Cryptozoologist\" achievement; golden peyote chain (needs 100% + The Last One + all 27) gives the Sasquatch transformation, and the follow-up Beast fight unlocks Sasquatch and Beast in Director Mode",
      howto: "Eat the 27 plants to hallucinate into animals; after 100% completion, all 27, and \"The Last One\" done, eat the 7 golden peyote in weekday order to become the Sasquatch and fight the Beast at Thomson Scrapyard.",
      tip: "Golden peyote (7 plants, Blaine County) only spawns on its own weekday, 5:30-8:00 AM, in snowy or foggy weather, and must be eaten Sunday through Saturday.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" }
      ]
    },
    {
      id: "monkey-mosaics",
      name: "Monkey Mosaics",
      count: 50,
      char: null,
      counts100: false,
      counts100Note: null,
      unlock: "12 Space Monkey outfit pieces delivered to Trevor's wardrobe + \"Monkey Mosaic\" random event (photograph the masked artist near Burton) which grants the Go Go Monkey Blista",
      howto: "After an early Lamar text to Franklin, photograph all 50 mosaics (13 designs) with any protagonist's Snapmatic, then snap the street artist in the random event.",
      tip: "Killing the street artist forfeits the Go Go Monkey Blista. Sources place the unlock text after \"Repossession\" (wiki) or \"Complications\" (GamesRadar); both are early Franklin/Michael story missions.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "GamesRadar", url: "https://www.gamesradar.com/gta-5-monkey-mosaics-location-guide" }
      ]
    },
    {
      id: "epsilon-tracts",
      name: "Epsilon Tracts",
      count: 10,
      char: "M",
      counts100: false,
      counts100Note: null,
      unlock: "Epilogue to Michael's Epsilon Program strand: all 10 tracts unlock the full text of \"The Epsilon Tract of the 9th Paradigm\" via a link in Marnie's email (epsilonprogram.com/tract)",
      howto: "Finish the Epsilon strand through \"Unknowing the Truth\", then collect the 10 tracts one at a time in a fixed order using Marnie's clue emails to Michael.",
      tip: "Any protagonist can pick a tract up, but only Michael receives Marnie's clue emails. Deleting the final email locks the complete tract text; a bug can hide tract 2 — reload to fix.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" }
      ]
    },
    {
      id: "murder-mystery",
      name: "Murder Mystery",
      count: 6,
      char: "M",
      counts100: false,
      counts100Note: null,
      unlock: "Two Noir filters for Snapmatic (usable as photo filters or a gameplay overlay) + Isaac added as a phone contact for all three protagonists",
      howto: "As Michael, find the 4 carved messages (Gentry Manor Hotel pool, Galileo Observatory, Los Santos City Hall, Oriental Theater), the sunken body off Fort Zancudo (needs Submersible, Kraken, or scuba suit), then read the letter in Solomon's office at night after \"Meltdown\" and blast open the Great Chaparral mine.",
      tip: "Richards Majestic is enterable 21:00-06:00 (yellow corona visible all day); the mine's boarded door needs explosives or a heavy weapon. Clue discovery is confirmed by a background sound.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" }
      ]
    },
    {
      id: "wildlife-photography",
      name: "Wildlife Photography Challenge",
      count: 20,
      char: "F",
      counts100: false,
      counts100Note: null,
      unlock: "Kraken submersible — after the 20th valid photo Franklin gets a congratulatory email and the sub spawns at the jetty at Cape Catfish",
      howto: "After completing Beverly's first Strangers and Freaks mission \"Paparazzo\", email the LS Tourist Board a clean, unobstructed Snapmatic close-up of each of the 20 listed animals.",
      tip: "Wiki notes the challenge targets players with a save migrated from a previous-gen version; living animals only, no filters or selfies, and the Stun Gun can stop fleeing species.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" }
      ]
    },
    {
      id: "stunt-jumps",
      name: "Stunt Jumps",
      count: 50,
      char: null,
      counts100: true,
      counts100Note: "25/50 counts under Miscellaneous",
      unlock: "\"Show Off\" achievement for clearing all 50",
      howto: "Clear any 25 of the 50 marked stunt jump ramps for 100% (all 50 for the achievement) in a fast, stable vehicle.",
      tip: "Franklin's special ability (slowing time) steadies the trickiest landings; any protagonist can complete jumps.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-monster-stunt-jump-locations/" }
      ]
    },
    {
      id: "under-the-bridge",
      name: "Under the Bridge",
      count: 50,
      char: null,
      counts100: true,
      counts100Note: "25/50 counts under Miscellaneous",
      unlock: "\"Close Shave\" achievement for all 50 (shared with all 15 Knife Flights)",
      howto: "Fly an aircraft or helicopter under all 50 marked bridges in story mode (25 needed for 100%).",
      tip: "Flights during mission replays do not count — do them in free roam; any protagonist works.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-under-the-bridge-locations/" }
      ]
    },
    {
      id: "knife-flights",
      name: "Knife Flights",
      count: 15,
      char: null,
      counts100: true,
      counts100Note: "8/15 counts under Miscellaneous",
      unlock: "\"Close Shave\" achievement (requires all 15 knife flights plus all 50 Under the Bridge)",
      howto: "Fly a fixed-wing plane banked sideways (knife edge) through all 15 marked gaps — any 8 count toward 100%.",
      tip: "Helicopters cannot perform a knife flight; only fixed-wing planes qualify.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-knife-flight-locations/" }
      ]
    },
    {
      id: "nuclear-waste",
      name: "Nuclear Waste Barrels",
      count: 30,
      char: null,
      counts100: false,
      counts100Note: null,
      unlock: "\"Waste Management\" achievement + $23,000 per barrel and a $250,000 completion bonus",
      howto: "Buy the Sonar Collections Dock for $250,000 (unlocked after \"The Merryweather Heist\") and recover all 30 underwater barrels using the dock's submarine.",
      tip: "The dock is purchasable by any protagonist (Death at Sea, its associated strand, remains Michael-only), and any protagonist can collect the barrels once it is owned.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" },
        { name: "PowerPyx", url: "https://www.powerpyx.com/gta-v-all-nuclear-waste-locations/" }
      ]
    },
    {
      id: "stock-car-races",
      name: "Stock Car Races",
      count: 5,
      char: null,
      counts100: false,
      counts100Note: null,
      unlock: "Five liveried reward vehicles, one per race win: Burger Shot Stallion, Redwood Gauntlet, Pißwasser Dominator, Sprunk Buffalo, and the Cheval Marshall monster truck (delivered from the protagonist's hangar)",
      howto: "After \"Mr. Philips\", Ron texts Trevor about the track by the Yellow Jack Inn in the Grand Senora Desert; win each of the five 5-lap races (all three protagonists can enter).",
      tip: "Prizes cycle back to the Stallion after the fifth win; only limited car classes may enter and supercars are banned. No achievement is tied to the races.",
      guides: [
        { name: "MapGenie", url: "https://gta-5-map.com" }
      ]
    }
  ]
};
