// GTA V Enhanced (PC) money maximization. Extracted 2026-11-29.
window.GTAV = window.GTAV || {};
window.GTAV.money = {
  _meta: {
    extracted: "2026-11-29",
    bawsaqStatus: "BAWSAQ is permanently offline on GTA V Enhanced PC: GTAForums (2024) reports it broken since ~2014 with the client stuck on \"down for maintenance\", the wiki notes the Enhanced versions removed BAWSAQ stock visibility from Social Club entirely, and the only community fix (Nexus mod 2750, updated 2026-11-23) explicitly supports GTA V Legacy 1.0.2372.0 only and is incompatible with Enhanced.",
    sources: [
      "https://www.gosunoob.com/gta-5/assassination-missions-stock-market-guide/",
      "https://gta.fandom.com/wiki/Lester%27s_Assassinations",
      "https://gta.fandom.com/wiki/The_Hotel_Assassination",
      "https://gta.fandom.com/wiki/Liberty_City_National_Exchange",
      "https://gta.fandom.com/wiki/Properties_in_GTA_V",
      "https://gta.fandom.com/wiki/Bawsaq.com",
      "https://gtaforums.com/topic/995991-is-it-now-impossible-to-use-the-bawsaq",
      "https://www.nexusmods.com/gta5/mods/2750",
      "https://gaming.stackexchange.com/questions/132169/does-replaying-an-assassination-still-affect-stocks",
      "https://gta.fandom.com/wiki/Vangelico",
      "https://gta.fandom.com/wiki/FlyUS",
      "https://gta.fandom.com/wiki/Augury_Insurance",
      "https://gta.fandom.com/wiki/Unknowing_the_Truth"
    ]
  },
  rules: [
    "Do The Hotel Assassination the moment it unlocks (after Fame or Shame) and invest all three protagonists' full cash; hold the other four assassinations until after The Big Score so their returns multiply the heist take.",
    "Start every assassination on an in-game Monday because the market is dormant on weekends.",
    "Buy the tipped stock with all three characters before starting the mission and sell only after watching for the peak.",
    "Save in a separate manual slot before each assassination so a bad swing can be rolled back without losing the mission.",
    "Bed sleeps advance the clock 6 in-game hours as Michael or Franklin and 12 as Trevor while phone quicksaving advances nothing, so quicksave, sleep, check the ticker, and reload to sell at the top.",
    "BAWSAQ is dead on GTA V Enhanced PC, so trade only LCN stocks: Dollar Pills for Hotel, Debonaire and Redwood for Multi Target, Gold Coast for Construction.",
    "The Vice and Bus assassinations yield no stock profit on Enhanced PC because Fruit, Facade, and Vapid trade only on BAWSAQ; run them anyway for 100% completion.",
    "Replaying an assassination from the pause menu does not re-trigger its stock swing on your save, so the stock ladder is one-shot per playthrough.",
    "Assassination income tops out near the 32-bit integer limit ($2,147,483,648 max income per the wiki), and each character can hold over $2.1 billion after the Construction Assassination.",
    "Do not spend during the assassination ladder since every unspent dollar compounds through the five missions.",
    "Buy at least five properties for 100% completion; the cheap break-even leaders are Smoke on the Water (~22 weeks) and the $30,000 garages, while the $150,000,000 Golf Club (568-week break-even) is only affordable after The Big Score.",
    "Michael's Epsilon strand nets ~$2,100,000: donations total $15,500 plus a $50,000 final payment, and betraying the cult at Unknowing the Truth (options 3 or 4) lets Michael keep the $2,100,000 in the Tailgater.",
    "Invest all three protagonists in AuguryInsurance right before starting The Third Way ending - it rises ~101.49% afterward."
  ],
  storyStocks: [
    {
      id: "vangelico",
      label: "Vangelico (VAG, LCN)",
      buy: "all cash on all protagonists immediately after completing The Jewel Store Job - the stock plummets after the robbery",
      sell: "after completing Minor Turbulence, which triggers the partial rebound",
      ret: "~42.57% rebound",
      tip: "The wiki gives no percentage for the initial drop, only the rebound; buy the dip and sell after the recovery."
    },
    {
      id: "flyus",
      label: "FlyUS (FUS, LCN)",
      buy: "all cash after completing Legal Trouble, which drops FlyUS ~50.2% after Molly's destructive episode at Los Santos International",
      sell: "after completing Meltdown - the stock more than recovers",
      ret: "~100%",
      tip: null
    },
    {
      id: "auguryinsurance",
      label: "AuguryInsurance (AUG, LCN)",
      buy: "all cash on all three protagonists right before starting The Third Way ending (the final mission)",
      sell: "after completing The Third Way - the gold bullion theft disrupts financial markets and AUG rises",
      ret: "~101.49%",
      tip: "One-shot: replays do not re-trigger the move, and this only applies to the Option C ending."
    }
  ],
  assassinations: [
    {
      id: "hotel-assassination",
      mission: "The Hotel Assassination",
      timing: "Do it as soon as it unlocks (after Fame or Shame) because it is mandatory for the story and is the only chance to multiply early-game cash.",
      stocks: [
        { name: "Betta Pharmaceuticals", ticker: "BET", market: "BAWSAQ", buy: "all cash on Monday before starting the mission", sell: "at ~50% return within 24 in-game hours (sell by Tuesday)", ret: "~50%" },
        { name: "Dollar Pills", ticker: "DOP", market: "LCN", buy: "all cash on Monday before starting the mission - the LCN fallback while BAWSAQ is offline", sell: "same window as Betta, within ~24 in-game hours", ret: "~100%" },
        { name: "Bilkinton Research", ticker: "BIL", market: "LCN", buy: "after selling Betta/Dollar Pills, by Friday - buy the post-assassination dip", sell: "after the following Monday (~72h recovery, matures after ~72h more)", ret: "~100%+ (the wiki says Bilkinton can easily surpass 100%)" }
      ],
      who: ["F", "M", "T"],
      tip: "On Enhanced PC replace Betta with Dollar Pills on LCN since BAWSAQ is offline; keep a separate save slot before the mission."
    },
    {
      id: "multi-target-assassination",
      mission: "The Multi Target Assassination",
      timing: "Wait until after The Big Score so the ~50-80% and ~300% returns multiply endgame cash - this is the biggest PC-viable payout.",
      stocks: [
        { name: "Debonaire", ticker: "DEB", market: "LCN", buy: "all cash before starting the mission", sell: "at ~50% return (post-patch potentially 60%+), one sleep to a couple of in-game days later", ret: "~50-60%" },
        { name: "Redwood", ticker: "RWC", market: "LCN", buy: "reinvest all proceeds immediately after selling Debonaire", sell: "48-96 in-game hours later at the ~300% peak (quicksave-reload to time it)", ret: "~300% (up to 350%+)" }
      ],
      who: ["F", "M", "T"],
      tip: "Both stocks are LCN, so this mission works fully on Enhanced PC."
    },
    {
      id: "vice-assassination",
      mission: "The Vice Assassination",
      timing: "After The Big Score, alongside the other optional assassinations.",
      stocks: [
        { name: "Fruit", ticker: "FRT", market: "BAWSAQ", buy: "before starting the mission", sell: "6-8 in-game hours later", ret: "~25%" },
        { name: "Facade", ticker: "FAC", market: "BAWSAQ", buy: "after the mission, with the Fruit proceeds", sell: "48 in-game hours later", ret: "~33%" }
      ],
      who: ["F", "M", "T"],
      tip: "No LCN play exists - Fruit and Facade are BAWSAQ-only, so on Enhanced PC this mission yields no stock profit."
    },
    {
      id: "bus-assassination",
      mission: "The Bus Assassination",
      timing: "After The Big Score; invest nothing beforehand because the play only exists after the target dies.",
      stocks: [
        { name: "Vapid", ticker: "VAP", market: "BAWSAQ", buy: "with all cash immediately after the mission", sell: "~48 in-game hours later at the ~100% peak", ret: "~100%" }
      ],
      who: ["F", "M", "T"],
      tip: "Vapid is BAWSAQ-only, so no stock profit on Enhanced PC; finish the mission quickly or the target's stock rebounds."
    },
    {
      id: "construction-assassination",
      mission: "The Construction Assassination",
      timing: "Do it last, after The Big Score, to apply Gold Coast's final LCN boost (~50%, potentially 60%+) to all remaining cash.",
      stocks: [
        { name: "Gold Coast", ticker: "GCD", market: "LCN", buy: "all cash before starting the mission", sell: "~24 in-game hours later at ~50% (potentially 60%+)", ret: "~50-60%" }
      ],
      who: ["F", "M", "T"],
      tip: "Gold Coast is LCN, so the final and second-largest boost (~50%, potentially 60%+) works fully on Enhanced PC."
    }
  ],
  properties: [
    { id: "lspd-auto-impound", name: "LSPD Auto Impound", price: 150000, income: "$500 per towed car", char: "F", perk: "Provides Franklin a Tow Truck", note: "Available after all Tonya missions and Friends Reunited" },
    { id: "downtown-cab-co", name: "Downtown Cab Co.", price: 200000, income: "$2,000 per in-game week", char: "F", perk: "Franklin rides taxis free", note: "Breaks even after ~100 weeks" },
    { id: "mckenzie-field-hangar", name: "McKenzie Field Hangar", price: 150000, income: "$7,000 per air mission, $5,000 per ground mission", char: "T", perk: "Arms trafficking missions plus a Cuban 800 and Dune Buggy during missions; a BF Injection always spawns", note: "Profit-minimal condition: ~21 air or 30 ground missions" },
    { id: "sonar-collections-dock", name: "Sonar Collections Dock", price: 250000, income: "$23,000 per nuclear waste collected (plus $250,000 for collecting all)", char: "any", perk: "Dinghy and Submersible; unlocks Michael's Death at Sea mission and the Nuclear Waste collectible", note: "Available after The Merryweather Heist; profit-minimal at 11 nuclear wastes" },
    { id: "los-santos-customs", name: "Los Santos Customs (Route 68)", price: 349000, income: "$1,600 per in-game week", char: "F", perk: "Free car modifications at the owned branch, and Franklin can modify the other characters' vehicles during hangouts", note: "Breaks even only after ~219 weeks - buy for the perk, not the income" },
    { id: "doppler-cinema", name: "Doppler Cinema", price: 10000000, income: "$132,200 per in-game week", char: "M", perk: "Accessible to watch movies", note: "Breaks even after ~76 weeks" },
    { id: "ten-cent-theater", name: "Ten Cent Theater", price: 20000000, income: "$264,000 per in-game week", char: "M", perk: null, note: "Breaks even after ~76 weeks - the strongest theater per dollar" },
    { id: "tivoli-cinema", name: "Tivoli Cinema", price: 30000000, income: "$142,300 per in-game week", char: "M", perk: "Accessible to watch movies", note: "Breaks even after ~211 weeks - worse return per dollar than Ten Cent" },
    { id: "los-santos-golf-club", name: "Los Santos Golf Club", price: 150000000, income: "$264,500 per in-game week", char: "any", perk: "Free golf and any clothing on the course", note: "568-week break-even - only reachable with post-The-Big-Score assassination money" },
    { id: "car-scrapyard", name: "Car Scrapyard", price: 275000, income: "$150 per destroyed car", char: "any", perk: null, note: "Profit-minimal condition: 1,834 destroyed cars (minimum ~55 weeks)" },
    { id: "smoke-on-the-water", name: "Smoke on the Water", price: 204000, income: "$9,300 per in-game week", char: "F", perk: null, note: "Breaks even after ~22 weeks - the best weekly return among the cheap properties" },
    { id: "tequi-la-la", name: "Tequi-la-la", price: 2000000, income: "$16,500 per in-game week", char: "any", perk: null, note: "Available only after Vinewood Souvenirs - Willy; ~122-week break-even" },
    { id: "pitchers", name: "Pitchers", price: 750000, income: "$7,100 per in-game week", char: "any", perk: null, note: "Breaks even after ~106 weeks" },
    { id: "the-hen-house", name: "The Hen House", price: 80000, income: "$920 per in-game week", char: "any", perk: null, note: "Cheapest business; breaks even after ~87 weeks" },
    { id: "hookies", name: "Hookies", price: 600000, income: "$4,700 per in-game week", char: "F or M", perk: null, note: "Breaks even after ~128 weeks" },
    { id: "vanilla-unicorn", name: "Vanilla Unicorn", price: 0, income: "$5,000 per in-game week", char: "T", perk: "Free private dances for all characters plus free drinks for Trevor; doubles as Trevor's safehouse", note: "Not purchased - granted by the story mission Hang Ten" },
    { id: "puerto-del-sol-marina", name: "Puerto Del Sol Marina", price: 75000, income: null, char: "any", perk: "Boat storage (slip)", note: "Each character can own a slip simultaneously" },
    { id: "vespucci-helipad", name: "Vespucci Helipad", price: 419850, income: null, char: "F or M", perk: "Helicopter storage", note: null },
    { id: "lsia-hangar", name: "Los Santos International Hangar", price: 1378600, income: null, char: "F or M", perk: "Airplane storage (Warstock vehicles included) and wanted-level-free tarmac access for the purchasing character", note: "Each character must buy their own hangar for safe tarmac entry" },
    { id: "sandy-shores-airfield", name: "Sandy Shores Airfield", price: 0, income: null, char: "T", perk: "Airplane and helicopter storage", note: "Not purchased - granted by completing Nervous Ron" },
    { id: "grove-street-garage", name: "Grove Street Garage", price: 30000, income: null, char: "F", perk: "Four-car garage plus an unlimited Special Vehicles menu", note: "Unlocked for purchase after Father/Son on Enhanced" },
    { id: "pillbox-hill-garage", name: "Pillbox Hill Garage", price: 30000, income: null, char: "T", perk: "Four-car garage plus an unlimited Special Vehicles menu", note: "Unlocked for purchase after Father/Son on Enhanced" },
    { id: "vinewood-garage", name: "Vinewood Garage", price: 30000, income: null, char: "M", perk: "Four-car garage plus an unlimited Special Vehicles menu", note: "Unlocked for purchase after Father/Son on Enhanced" }
  ]
};
