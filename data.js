window.CONVERGENCE_DATA = {
  serverName: "CONVERGENCE",
  serverIp: "COMING SOON",
  discordInvite: "https://discord.gg/XEqEVFF8G",
  liveTelemetryUrl: "live-telemetry.json",

  mapMarkers: [
    {
      name: "Port Oryn",
      tag: "SAFE HUB // OCF CAPITAL",
      xPct: 36.7,
      yPct: 45.9,
      thumb: "assets/thumbs/port-oryn.jpg",
      desc: "Primary OCF colonial spaceport, Phase Relay transit alcove, Reset Terminal, and safe-zone trade concourse."
    },
    {
      name: "The Gravitational Rift",
      tag: "EXTREME HAZARD // MOON SHADOW",
      xPct: 10.5,
      yPct: 67.6,
      thumb: "assets/thumbs/rift.jpg",
      desc: "Directly beneath the shattered moon. One of only two Gold & Platinum deposits—plagued by continuous hull-damaging lightning and Eye of the Storm battles."
    },
    {
      name: "Mount Ashen",
      tag: "VOLCANIC CRATER // LETHAL RADIATION",
      xPct: 28.7,
      yPct: 36.6,
      thumb: "assets/thumbs/mount-ashen.jpg",
      desc: "Active volcanic ash plume and lethal suit radiation. Closed cockpits and heavy cooling are mandatory to mine its rare Gold & Platinum veins."
    },
    {
      name: "Ironbowl Dunes",
      tag: "GLADIATOR ARENA // CREDITS-STAKED",
      xPct: 76.3,
      yPct: 69.4,
      thumb: "assets/thumbs/ironbowl.jpg",
      desc: "Enter from anywhere on Oryndis. Hulls snapshotted on entry—stake Space Credits and a 30% Supply Stake instead of risking your ship."
    },
    {
      name: "Copperhead Basin",
      tag: "FRONTIER TOWN // DESERT OASIS",
      xPct: 53,
      yPct: 71,
      thumb: "assets/thumbs/copperhead.jpg",
      desc: "Lush desert oasis linked to Port Oryn's Phase Relay network. Ideal starting hub with Store terminals and open dune access."
    },
    {
      name: "Rusthaven City",
      tag: "RUINED METROPOLIS // COMBINED ARMS",
      xPct: 94.4,
      yPct: 52.4,
      thumb: "assets/thumbs/rusthaven.jpg",
      desc: "Pre-Collapse skyscrapers and ruined highways built for heavy desert rovers and combined-arms street warfare."
    },
    {
      name: "Frostspire Outpost",
      tag: "POLAR CAPS // ICE INDUSTRY",
      xPct: 37.2,
      yPct: 88.1,
      thumb: "assets/thumbs/frostspire.jpg",
      desc: "A great towering industrial outpost, built to shelter ice miners and provide H2 supplies across the planet."
    },
    {
      name: "Urban Lockdown",
      tag: "INFANTRY // LOW STAKES",
      xPct: 45.6,
      yPct: 37.1,
      thumb: "assets/thumbs/lockdown.jpg",
      desc: "No-stakes infantry-only urban firefight, prove your worth and earn some early credits."
    },
    {
      name: "Canyon Raceway",
      tag: "RACING // AERIAL",
      xPct: 19.4,
      yPct: 59.0,
      thumb: "assets/thumbs/canyon.jpg",
      desc: "high-speed flight through deep canyons, rewarding agile fighters with sharp braking and high thrust-to-weight."
    },
    {
      name: "Dune Rally",
      tag: "RACING // ROVERS",
      xPct: 14.3,
      yPct: 18.5,
      thumb: "assets/thumbs/dunes.jpg",
      desc: "Cross-country wheeled rover rally across massive sand dunes, salt flats, and rocky passes."
    }
  ],

  heatConfig: {
    large: { capMult: 1.0, passivePctMin: 1.2, heatPerMw: 100, smallH2Mw: 1.0, largeH2Mw: 5.0, coldXferKg: 0.017, ventCool: 1300 },
    small: { capMult: 1.0, passivePctMin: 1.2, heatPerMw: 40, smallH2Mw: 0.12, largeH2Mw: 0.60, coldXferKg: 0.025, ventCool: 300 },
    weaponHeatPerSec: { gatling: 1100, assault: 1333, artillery: 2000, railgun: 1250 }
  },
  weaponsDatabase: [
    {
      id: "heavy-artillery",
      name: "Heavy Artillery Turret (Triple)",
      category: "Heavy Siege Turret (8.0 MW)",
      range: 2700,
      speed: "400 m/s",
      baseDmg: 26000,
      dmgLabel: "21,000 Pen + 5,000 Blast (5m)",
      baseDps: 1083,
      spread: "0.20°",
      heatPerSec: 4545,
      defaultQty: 0,
      role: "Long-range capital siege artillery built to crack heavy armor at extreme distance."
    },
    {
      id: "plasma-cannon",
      name: "Plasma Cannon Turret",
      category: "Heavy Energy Turret (5.0 MW)",
      range: 1500,
      speed: "250 → 450 m/s",
      baseDmg: 2000,
      dmgLabel: "2,000 Blast (12m • 4-burst)",
      baseDps: 667,
      spread: "0.50°",
      heatPerSec: 1400,
      defaultQty: 0,
      role: "Wide-radius plasma splash burst that strips surface turrets, wheels & armor."
    },
    {
      id: "sentry-pd",
      name: "Sentinel Point Defence Turret",
      category: "Point Defence Turret (1.0 MW)",
      range: 1200,
      speed: "1,000 m/s",
      baseDmg: 400,
      dmgLabel: "400 / shot (2x200 • 400 RPM)",
      baseDps: 2667,
      spread: "0.10°",
      heatPerSec: 1250,
      defaultQty: 1,
      role: "High-velocity dual-projectile point defence and close-range interceptor shredder."
    },
    {
      id: "railgun",
      name: "Railgun (Large / Small)",
      category: "Kinetic Sabot",
      range: 2300,
      speed: "1.3x Boost",
      baseDmg: 15000,
      dmgLabel: "15,000 Penetrating Sabot",
      baseDps: 1250,
      spread: "0.05°",
      heatPerSec: 1250,
      defaultQty: 0,
      role: "Precision armor-piercing sniper that demands careful capacitor heat management."
    },
    {
      id: "std-artillery",
      name: "Artillery (Turret / Fixed)",
      category: "Heavy Cannon",
      range: 2000,
      speed: "750 m/s (1.5x)",
      baseDmg: 8500,
      dmgLabel: "8,500 Heavy Shell",
      baseDps: 1415,
      spread: "0.15°",
      heatPerSec: 2000,
      defaultQty: 0,
      role: "Reliable mid-to-long range heavy cannon for hull breaching."
    },
    {
      id: "assault-cannon",
      name: "Assault Cannon (Medium Calibre)",
      category: "Medium Cannon",
      range: 1700,
      speed: "750 m/s (1.5x)",
      baseDmg: 2400,
      dmgLabel: "2,400 Medium Shell",
      baseDps: 1200,
      spread: "0.20°",
      heatPerSec: 1333,
      defaultQty: 2,
      role: "Versatile medium brawler cannon suited for gunships and medium crawlers."
    },
    {
      id: "torpedo",
      name: "Warfare 3 Torpedo Launcher",
      category: "Heavy Guided Ordnance",
      range: 3000,
      speed: "1.5x Boost",
      baseDmg: 19800,
      dmgLabel: "1.1x Dmg • 1.4x Lifetime",
      baseDps: 1980,
      spread: "0.25°",
      heatPerSec: 2143,
      defaultQty: 0,
      role: "Extreme-range capital anti-ship torpedo with boosted velocity and extended flight life."
    },
    {
      id: "homing-missile",
      name: "Homing Missile Pod",
      category: "Guided Ordnance",
      range: 1800,
      speed: "200 → 380 m/s",
      baseDmg: 3200,
      dmgLabel: "3,200 Blast (5m radius)",
      baseDps: 1280,
      spread: "0.35°",
      heatPerSec: 2000,
      defaultQty: 0,
      role: "Guided ordnance that accelerates mid-flight to track agile targets."
    },
    {
      id: "std-rocket",
      name: "Standard Rocket Launcher",
      category: "Unguided Ordnance",
      range: 1200,
      speed: "200 → 400 m/s",
      baseDmg: 3200,
      dmgLabel: "3,200 Blast (6m radius)",
      baseDps: 1280,
      spread: "0.45°",
      heatPerSec: 2000,
      defaultQty: 0,
      role: "Close-range unguided rocket salvo with wide blast radius."
    },
    {
      id: "gatling",
      name: "Gatling (Turret / Fixed)",
      category: "Suppressive Ballistic",
      range: 1800,
      speed: "600 m/s (1.5x)",
      baseDmg: 36,
      dmgLabel: "36 / rd (0.6x Dmg | 2.0x RPM)",
      baseDps: 840,
      spread: "0.45° (3x)",
      heatPerSec: 1100,
      defaultQty: 4,
      role: "High-rate-of-fire suppressive cannon tuned for sustained attrition."
    },
    {
      id: "autocannon",
      name: "Autocannon (Turret / Fixed)",
      category: "Rapid Ballistic",
      range: 800,
      speed: "600 m/s (1.5x)",
      baseDmg: 188,
      dmgLabel: "187.5 / rd (0.75x Dmg | 1.5x RPM)",
      baseDps: 703,
      spread: "0.25°",
      heatPerSec: 150,
      defaultQty: 0,
      role: "Low-heat close-quarters rotary cannon for fighters and light rovers."
    }
  ],

  sampleLiveTelemetry: {
    statusLabel: "UPLINK: AWAITING SERVER LINK (SAMPLE TELEMETRY)",
    tickerHeadlines: [
      "VANDAR DISPATCH: Weekly Uranium allocation drops via Eye of the Storm KotH — fuel your war rigs!",
      "ARENA CONTROL: Ironbowl King of the Core pot hits 14,500,000 SC — enter from your base with /ironbowl.",
      "WAR FRONT: OCF War Heroes hold a 62% sector control edge over VIS Raiders following the Battle for Rusthaven."
    ],
    eventBanner: [
      { label: "ACTIVE FRONTIER EVENT", value: "EYE OF THE STORM (KOTH)" },
      { label: "LUNAR ENCAMPMENT (24/7)", value: "CONTESTED // LUNAR SURFACE" },
      { label: "IRONBOWL ARENA MODE", value: "KING OF THE CORE (OPEN)" },
      { label: "OCF vs VIS WAR SCORE", value: "OCF 62%  //  VIS 38%" }
    ],
    globalMetrics: [
      { label: "CREDITS IN CIRCULATION", value: "418,500,000 SC" },
      { label: "SERVER URANIUM SUPPLY", value: "14,280 KG INGOTS" },
      { label: "ACTIVE GRIDS ON ORYNDIS", value: "133 GRIDS" },
      { label: "TOTAL WELDED BLOCKS", value: "284,910 BLOCKS" }
    ],
    apexTop10: [
      ["#1", "Kaelen_Voss", "[OCF]", "1,480 Apex", "OCF War Hero"],
      ["#2", "DrifterSeven", "[VIS]", "1,310 Apex", "VIS Enforcer"],
      ["#3", "DuneCrawler_UK", "[OCF]", "1,195 Apex", "OCF Vanguard"],
      ["#4", "RiftRunner", "[IND]", "980 Apex", "Freelance Ace"],
      ["#5", "IronSands", "[OCF]", "875 Apex", "OCF Engineer"]
    ],
    factionTop5: [
      ["#1", "[OCF] Oryndis Colonial", "4,820 Apex", "14 Members"],
      ["#2", "[VIS] Vandar Syndicate", "4,190 Apex", "11 Members"],
      ["#3", "[RIFT] Rift Prospectors", "2,940 Apex", "8 Members"],
      ["#4", "[DUNE] Sandviper Corp", "2,310 Apex", "6 Members"],
      ["#5", "[QUN] Lunar Outcasts", "1,650 Apex", "5 Members"]
    ],
    kdTop5: [
      ["#1", "Kaelen_Voss [OCF]", "4.67 K/D", "42 Kills / 9 Deaths"],
      ["#2", "DrifterSeven [VIS]", "3.17 K/D", "38 Kills / 12 Deaths"],
      ["#3", "DuneCrawler_UK [OCF]", "2.64 K/D", "29 Kills / 11 Deaths"],
      ["#4", "IronSands [OCF]", "1.90 K/D", "19 Kills / 10 Deaths"],
      ["#5", "RiftRunner [IND]", "1.50 K/D", "21 Kills / 14 Deaths"]
    ],
    gridDamageTop5: [
      ["#1", "OCF Sandviper MK-IV", "Kaelen_Voss", "1,420,500 DMG"],
      ["#2", "VIS Ashbringer", "DrifterSeven", "1,185,200 DMG"],
      ["#3", "Dune Bastion Heavy", "DuneCrawler_UK", "940,800 DMG"],
      ["#4", "Rift Stalker", "RiftRunner", "712,400 DMG"],
      ["#5", "Oryn Defender", "IronSands", "588,000 DMG"]
    ],
    commandWire: [
      { code: "[IRONBOWL CHAMPION]", note: "Kaelen_Voss claimed 8,400,000 SC in Demolition Derby piloting Heavy Crawler 'Sandviper'." },
      { code: "[TRACK RECORD]", note: "RiftRunner set a new Canyon Aerial Race record: 01:42.88 (+2,500,000 SC payout)." },
      { code: "[OUTLAW WARRANT]", note: "Vandar Security issued a 1,500,000 SC Tier-2 Warrant on DrifterSeven (5x PvP Streak)." },
      { code: "[LUNAR ENCAMPMENT]", note: "[OCF] secured 65% proportional Space Credit yield on the lunar surface." }
    ],
    outlawRows: [
      ["DrifterSeven", "Tier 2: Notorious Raider", "1,500,000 SC", "250m Radar Ping"],
      ["AshReaver", "Tier 1: Wanted Outlaw", "500,000 SC", "400m Radar Ping"]
    ],
    economyRows: [
      ["Canyon Aerial Race Record", "RiftRunner — 01:42.88"],
      ["Desert Dune Rally Record", "DuneCrawler_UK — 03:18.45"]
    ]
  },

  manualEntries: [
    {
      id: "system-lore",
      code: "CODEX-01 // CHRONICLES",
      category: "starter",
      title: "Vandar & Oryndis System Lore",
      summary: "Cut off from core space after the Gravitic Collapse, the scorched desert world of Oryndis lies shadowed by a fractured moon. Beneath its glowing debris ring, fierce faction rivalries and severe energy scarcity drive every expedition into the wasteland.",
      eventGallery: [
        {
          tag: "ERA 01 // THE SHATTERED SKY",
          title: "Oryndis & The Fractured Moon",
          thumb: "assets/lore/oryndis-qun.jpg",
          desc: "Catastrophic tidal forces tore Oryndis's moon apart, carving the storm-wracked Gravitational Rift across the surface and igniting Mount Ashen's toxic volcanic crater."
        },
        {
          tag: "ERA 02 // HARSH GEOGRAPHY",
          title: "Scorched Dunes, Poles & Lethal Veins",
          thumb: "assets/lore/vandar-system.jpg",
          desc: "Vast open deserts connect isolated frontier towns, while polar ice caps feed hydrogen refineries—and the rarest precious metals lie locked inside storm-lashed and radioactive craters."
        },
        {
          tag: "ERA 03 // THE COLD WAR",
          title: "OCF vs. Vandar Industrial Syndicate",
          thumb: "assets/lore/factions-war.jpg",
          desc: "The Oryndis Colonial Federation (OCF) defends Port Oryn and outer settlements, while the Vandar Industrial Syndicate (VIS) rules through corporate debt, mercenaries, and ruthless extraction."
        },
        {
          tag: "ERA 04 // THE AFTERMATH",
          title: "Energy Scarcity & Desert Crawlers",
          thumb: "assets/lore/aftermath.jpg",
          desc: "With fissile Uranium stripped from the crust and heavy atmospheric drag punishing sustained hover flight, prospectors rely on solar, wind, hydrogen, and armored ground crawlers."
        }
      ],
      notes: [
        { title: "Why Danger Is a Necessity", body: "Safe desert basins only yield basic building ores. To forge advanced military hardware and trade at the top tier, pilots must brave Mount Ashen's lethal radiation and the Gravitational Rift's continuous lightning strikes for Gold and Platinum." },
        { title: "The Battle for Scarce Uranium", body: "Refined Uranium cannot be mined anywhere on Oryndis. If your faction wants to power heavy reactors and capital warships, you must fight for control of the weekly supply won in competitive frontier battles." }
      ]
    },
    {
      id: "server-features",
      code: "CODEX-02 // LIVING FRONTIER",
      category: "starter",
      title: "Server Features & Player Hook Loop",
      summary: "Built on an efficient custom server engine designed from the ground up, Convergence delivers original gameplay systems, reactive AI, and live broadcasts you won't find on standard servers.",
      hoverFeatures: [
        {
          tag: "CORE ENGINE // BUILT FROM THE GROUND UP",
          title: "Custom Server Architecture",
          bg: "assets/features/custom-engine.jpg",
          desc: "Convergence runs on an efficient, purpose-built server engine that weaves events, combat physics, economy, and progression directly into the core world—delivering deep gameplay without bloated script lag."
        },
        {
          tag: "SIGNATURE ARENA // TECHNICAL MILESTONE",
          title: "The Ironbowl Snapshot Arena",
          bg: "assets/features/ironbowl-tech.jpg",
          desc: "A groundbreaking Space Engineers arena system: enter from anywhere on the planet, have your entire ship snapshotted and restored pristine afterward, and stake Space Credits instead of losing days of welding."
        },
        {
          tag: "ENGINEERING // NATURAL GRID BALANCE",
          title: "Dynamic Thermodynamics & Cooling",
          bg: "assets/features/thermal-system.jpg",
          desc: "Every watt of power, thruster burn, and weapon salvo generates hull heat. Balancing mass, active Heat Vents, and power budgets naturally ends identical meta-bricks and makes heavy desert rovers king."
        },
        {
          tag: "COMBAT // REBALANCED SANDBOX",
          title: "Tactical Weapons, Speed & Armor",
          bg: "assets/features/combat-balance.jpg",
          desc: "Range-scaled ballistics, high-speed cruise, atmospheric drag, and reinforced armor/wheel durability work together to create longer, more tactical engagements where positioning and engineering matter."
        },
        {
          tag: "LIVING WORLD // CONTEXTUAL AI",
          title: "Interactive AI Radio & Chatter",
          bg: "assets/features/reactive-ai.jpg",
          desc: "NPC patrols, security drones, and port controllers react dynamically to who you are—recognizing your ship class, hull damage, Outlaw notoriety, and faction allegiance in live radio chatter."
        },
        {
          tag: "BROADCASTS // LIVE VANDAR NEWS",
          title: "Dynamic Frontier News Network",
          bg: "assets/features/vandar-news.jpg",
          desc: "Everything that happens across the server ties into the Vandar News network—reporting PvP upsets, Outlaw sightings, track records, and war shifts as punchy live headlines on cockpit/base displays and the web."
        },
        {
          tag: "PROGRESSION // ENDLESS HOOK LOOP",
          title: "Interlocking Leaderboards & Events",
          bg: "assets/features/leaderboards.jpg",
          desc: "From zero-risk infantry skirmishes and time trials to 24/7 lunar territory control and high-stakes KotH, every playstyle feeds into persistent leaderboards—giving you another rank to climb every time you log in."
        }
      ],
      notes: [
        { title: "An Immersive, Event-Driven Frontier", body: "These systems are just the foundation of what Convergence brings to Space Engineers—uniting engineering trade-offs, player-driven economy, and non-stop dynamic events into a living sandbox that rewards every session." }
      ]
    },

    {
      id: "starter-guide",
      code: "CODEX-03 // ORIENTATION & PROGRESSION",
      category: "starter",
      title: "New Prospector & How Convergence Works",
      summary: "Your step-by-step path from arriving at Port Oryn with enough starting credits to buy your first ship to becoming a Vandar Legend—plus the interactive 6-Axis Hull Balance Hexagon showing how ship systems balance naturally.",
      hasHexBalancer: true,
      stepTimeline: [
        { step: "STEP 01 // ARRIVAL", title: "Spawn at Port Oryn With Starting Credits", desc: "You arrive at Port Oryn's safe spaceport with basic hand tools, rations, a rifle, and a modest Space Credit balance—enough to buy your first starter ship." },
        { step: "STEP 02 // RECON & RESET", title: "Explore Concourse & Reset Station", desc: "Look around Port Oryn to check the live frontier news and event schedules. If you ever have a bad start, use the Reset Station to wipe your grids and start fresh." },
        { step: "STEP 03 // TRANSIT OUT", title: "Shuttle or Phase Relay to a Frontier Town", desc: "Board a transport shuttle or step through a teleportation Phase Relay to travel out to your chosen starting town on Oryndis." },
        { step: "STEP 04 // FIRST BASE", title: "Buy Starter Utility Ship & Settle", desc: "Purchase a starter utility rover or flyer at your town's Store terminal, head out into the open desert, and establish your first base." },
        { step: "STEP 05 // POCKET MONEY", title: "No-Stakes Urban Lockdown Infantry", desc: "Jump into Urban Lockdown infantry combat—a zero-stakes firefight with no ship risk—to earn some quick pocket money." },
        { step: "STEP 06 // FIRST FIGHTER", title: "Buy Small Fighter & Enter Arena", desc: "Upgrade to your first small fighter and enter Outpost Cloudbreak aerial KotH or credits-staked Ironbowl Arena matches from your base." },
        { step: "STEP 07 // RACE CIRCUITS", title: "Compete in Races & Time Trials", desc: "Line up on the start grid for aerial canyon races or desert dune rallies—solo time trials or live rivals—to earn extra credits." },
        { step: "STEP 08 // DEEP MINING", title: "Develop Advanced Mining or Trade", desc: "Build heavily cooled mining rigs to brave hazardous craters and storms for rare Gold and Platinum, or trade with factions that specialize in them." },
        { step: "STEP 09 // HIGH STAKES", title: "Climb to High-Tier Events & Tournaments", desc: "Field heavy crawlers and warships in major KotH tournaments and 24/7 lunar territory battles to secure scarce weekly Uranium." },
        { step: "STEP 10 // VANDAR LEGEND", title: "Track Your Leaderboard Climb", desc: "Follow your progress across the live Vandar rankings—from Apex rating to K/D and grid damage—as you climb toward Vandar Legend." }
      ],
      notes: [
        { title: "Self-Policing World & Safe Zones", body: "Convergence replaces rigid admin walls with natural physics and economic consequences. Safe Zones are cheap to run once established, while attacking newer unprotected bases offline triggers warnings, Vandar fines, and Outlaw radar pings." },
        { title: "Power & Desert Survival", body: "Because Uranium cannot be mined naturally, start with solar arrays, wind turbines, and hydrogen engines—and travel to polar ice fields when you need bulk hydrogen fuel." }
      ]
    },
    {
      id: "combat-rebalance",
      code: "CODEX-04 // BALLISTICS & ARMORY",
      category: "combat",
      title: "Weapon Rebalance & Range Visualizer",
      summary: "Every weapon on Convergence has been tuned around tactical positioning and projectile speed. Aggressive pilots are rewarded for closing distance into point-blank range, while long-range siege turrets soften targets from afar before damage tapers off toward maximum trajectory.",
      items: [
        { code: "Close-Range Brawling Bonus", note: "Closing distance grants bonus point-blank damage, rewarding bold flanks and rover charges", copyable: false },
        { code: "Long-Range Trajectory Falloff", note: "Damage tapers smoothly toward maximum range so siege weapons don't instantly delete targets across the map", copyable: false },
        { code: "Heavy Turret Power Demands", note: "Capital turrets draw heavy megawatts—forcing real choices between firepower, thrust, and cooling", copyable: false }
      ],
      hasBallisticsVisualizer: true,
      tableHeaders: ["Weapon System", "Max Range", "Velocity", "Damage & Fire Rate", "Sustained DPS", "Spread", "Heat / Sec"],
      tableRows: [
        ["Heavy Artillery Turret (Triple)", "2,700 m", "400 m/s", "21,000 Pen + 5,000 Blast (5m) • 24s", "1,083 DPS", "0.20°", "4,545 HU/s"],
        ["Plasma Cannon Turret", "1,500 m", "250→450 m/s", "2,000 Blast (12m • 4-burst) • 12s", "667 DPS", "0.50°", "1,400 HU/s"],
        ["Sentinel Point Defence Turret", "1,200 m", "1,000 m/s", "400 / shot (2x200 • 400 RPM)", "2,667 DPS", "0.10°", "1,250 HU/s"],
        ["Railgun (Large / Small)", "2,300 m", "1.3x Boost", "15,000 Penetrating Sabot", "1,250 DPS", "0.05°", "1,250 L / 176 S"],
        ["Artillery (Turret / Fixed)", "2,000 m", "750 m/s (1.5x)", "8,500 Heavy Shell", "1,415 DPS", "0.15°", "2,000 L / 1,917 S"],
        ["Assault Cannon (Medium)", "1,700 m", "750 m/s (1.5x)", "2,400 Medium Shell", "1,200 DPS", "0.20°", "1,333 L / 250 S"],
        ["Warfare 3 Torpedoes", "3,000 m", "1.5x Boost", "1.1x Dmg • 1.4x Lifetime", "1,980 DPS", "0.25°", "2,143 L / 214 S"],
        ["Homing Missile Pod", "1,800 m", "200→380 m/s", "3,200 Blast (5m • 40 m/s²)", "1,280 DPS", "0.35°", "2,000 L / 280 S"],
        ["Standard Rocket Launcher", "1,200 m", "200→400 m/s", "3,200 Blast (6m • 50 m/s²)", "1,280 DPS", "0.45°", "2,000 L / 180 S"],
        ["Gatling (Turret / Fixed)", "1,800 m", "600 m/s (1.5x)", "36 / rd (0.6x Dmg | 2.0x RPM)", "840 DPS", "0.45° (3x)", "1,100 L / 140 S"],
        ["Autocannon (Turret / Fixed)", "800 m", "600 m/s (1.5x)", "187.5 / rd (0.75x Dmg | 1.5x RPM)", "703 DPS", "0.25°", "150 Tur / 138 Fix"]
      ],
      notes: [
        { title: "Built to Survive Sustained Firefights", body: "Armor plating, wheels, suspensions, cockpits, and thrusters all have significantly reinforced durability—turning battles into strategic attrition fights where subsystems matter rather than instant cockpit snipes." },
        { title: "Dune Jumps & Ground Mobility", body: "Collision deformation damage is heavily reduced and wheel propulsion is boosted so desert rovers can charge across steep dunes without shattering on landing." }
      ]
    },
    {
      id: "thermal-heat",
      code: "CODEX-05 // THERMODYNAMICS",
      category: "combat",
      title: "Thermal Heat & Capacitor Lockout",
      summary: "Every megawatt of power, thruster burn, industrial tool, and weapon shot pours heat into your hull. Install active Heat Vents and manage your power budget to keep your weapons online under sustained fire.",
      items: [
        { code: "/heat cool", note: "Toggle Active Heat Vents ON/OFF using spare grid power (or press Shift + C in cockpit)" },
        { code: "/heat debug", note: "Inspect live hull mass, power heat, weapon heat & vent cooling efficiency in chat" }
      ],
      visualType: "thermal-diagram",
      tableHeaders: ["Thermal Parameter", "Large Grid", "Small Grid", "Effect on Ship"],
      tableRows: [
        ["Hull Heat Capacity", "1.0 HU per kg", "1.0 HU per kg", "Warning at 80% • Overheat at 100% • Hard Cap 190%"],
        ["Passive Radiation", "1.2% Cap / min", "1.2% Cap / min", "Always active even with power off"],
        ["Power & H2 Heat", "100 HU / MW (5 MW L-H2)", "40 HU / MW (0.6 MW L-H2)", "Small grids generate 60% less heat per MW"],
        ["Active Heat Vents", "1,300 HU/s (3.0 MW)", "300 HU/s (0.5 MW)", "Decorative vents/exhausts act as active coolers"],
        ["Cold / Hot Transfer", "0.017 / 0.010 HU/s/kg", "0.025 / 0.0013 HU/s/kg", "5s rolling weapon burst window (2.0x max overload)"],
        ["Overheat Recovery", "70% Capacity", "70% Capacity", "Weapons, AI blocks & Programmable Blocks re-enable at 70%"]
      ],
      notes: [
        { title: "Power Budgeting: You Can't Run Everything at Once", body: "Active Heat Vents only draw spare megawatts left over after thrusters, gyros, welders, and turrets take their share. Running full hover thrust, self-repair welders, heavy gyro turns, and heavy artillery simultaneously will starve your vents and overheat your hull." },
        { title: "Why Heavy Rovers Are King on Oryndis", body: "Wheeled desert crawlers spend almost zero megawatts fighting gravity—leaving massive spare power for Heat Vents, heavy armor mass, and sustained heavy turret fire." }
      ]
    },

    {
      id: "relative-speed",
      code: "CODEX-06 // FLIGHT & DRAG",
      category: "combat",
      title: "Relative Speed, Mass & Atmospheric Drag",
      summary: "Travel across Oryndis's vast desert expanses at a free, zero-drag cruising speed, or burn extra fuel and power to push into high-speed overboost—where heavier warships fight growing atmospheric resistance while light interceptors sprint ahead.",
      items: [
        { code: "Zero-Drag Cruise Envelope", note: "Any ship accelerates freely to cruise speed and holds momentum with forward thrusters off", copyable: false },
        { code: "Overboost Drag & Coasting", note: "Pushing above cruise speed fights mass-proportional drag; releasing thrust bleeds speed smoothly back to cruise", copyable: false }
      ],
      hasSpeedVisualizer: true,
      tableHeaders: ["Flight Regime", "Speed Band", "Physics & Drag Behavior", "Tactical Impact"],
      tableRows: [
        ["Zero-Drag Cruise", "0 – 170 m/s", "Pure Thrust/Mass acceleration; holds 170 m/s coasting", "Ideal fuel-free transit & peak Heat Vent efficiency"],
        ["Heavy Hull Drag", "170 – 210 m/s", "High mass creates heavy drag resistance; slow asymptotic climb", "Dreadnoughts & bricks top out around 180–205 m/s"],
        ["High-TWR Sprint", "210 – 330 m/s", "Light high-thrust frames reach 310–325 m/s; fast initial coast-down", "Interceptors close distance fast, then bleed back to 170 m/s"]
      ],
      notes: [
        { title: "Why Overboost Costs Fuel & Heat", body: "Sustaining maximum sprint velocity requires burning continuous forward thrust against aerodynamic drag—draining hydrogen/power rapidly and heating your hull. Smart pilots cruise fuel-free for long hauls and save overboost for ambush intercepts or rapid disengagement." }
      ]
    },
    {
      id: "ironbowl-arena",
      code: "CODEX-07 // CREDITS-STAKED ARENA",
      category: "events",
      title: "The Ironbowl Arena (Low-Risk, Credits-Staked)",
      summary: "Enter from anywhere on Oryndis—even straight from your base. Your ship is snapshotted to disk on entry and restored pristine afterward, letting you test wild builds in real PvP by staking Space Credits instead of risking days of welding.",
      items: [
        { code: "/ironbowl", note: "Check the active Ironbowl mode, live prize pot, and your vehicle's entry fee & Supply Stake" },
        { code: "/ironbowl confirm", note: "Snapshot your rig from anywhere and beam straight into the Ironbowl Arena" },
        { code: "/tapout", note: "Withdraw early from the match and restore your pristine vehicle snapshot" }
      ],
      stepTimeline: [
        { step: "STEP 01 // ENTER ANYWHERE", title: "Snapshot From Your Base", desc: "Enter directly from your base or cockpit—your ship is saved safely to disk so you never risk losing your hard-built rig." },
        { step: "STEP 02 // STAKE & SUPPLY", title: "Base Entry Fee + 30% Supply Stake", desc: "You put down a Base Entry Fee plus a 30% Supply Stake on loaded ammo, Uranium, and battery charge. Everything you don't fire or burn is refunded in full." },
        { step: "STEP 03 // SURVIVAL REBATE", title: "Earn Back Up to 50% of Entry Fee", desc: "The longer you survive in the arena (up to 15 minutes), the more of your Base Entry Fee you earn back—up to half refunded on top of prize winnings." },
        { step: "STEP 04 // FAIR SETTLEMENT", title: "Only Fired Rounds & Burn Count", desc: "If a turret, cargo box, or reactor gets blown off your ship, its unspent contents are never charged—only rounds fired and active reactor/battery output count." }
      ],
      tableHeaders: ["Ironbowl Cost / Reward Element", "How It Is Calculated", "What Happens at Match End"],
      tableRows: [
        ["Base Entry Fee", "Scaled by your ship's weapon & thruster heat class", "Up to 50% refunded proportionally over 15 mins survival; unclaimed portion feeds the Prize Pot"],
        ["30% Supply Stake", "30% of market value for loaded Ammo, Uranium & Battery charge (Ice/H2/O2 free)", "Unspent supply stake refunded 100%; spent ammo & fuel value flows directly into the Prize Pot"],
        ["Battle Damage & Hull Loss", "Zero permanent hull risk (grid restored from entry snapshot)", "Your ship is returned completely intact after elimination, /tapout, or match finish"],
        ["Winner Prize Pot", "Base Arena Pot + Unclaimed Entry Fees + Spent Supply Stakes", "Split among top podium finishers and paid straight into Faction / Pilot accounts"]
      ],
      eventGallery: [
        {
          tag: "MODE 01 // KING OF THE CORE",
          title: "King of the Core",
          thumb: "assets/events/ib-core.jpg",
          desc: "Battle for control of the central Core dome to multiply your score rate—hold the ring against rival fighters and crawlers while staying active in the fight."
        },
        {
          tag: "MODE 02 // DEMOLITION DERBY",
          title: "Demolition Derby (Rovers Only)",
          thumb: "assets/events/ib-derby.jpg",
          desc: "Thrusters are locked out—bring a heavy desert crawler, fire weapons, and smash your opponents off the dunes to rack up elimination and ramming points."
        },
        {
          tag: "MODE 03 // BATTLE ROYALE",
          title: "Ironbowl Battle Royale",
          thumb: "assets/events/ib-royale.jpg",
          desc: "A shrinking containment zone forces close-quarters survival—stay inside the closing ring and outlast every rival entrant to claim the crown."
        },
        {
          tag: "MODE 04 // CARNAGE",
          title: "Carnage (All-Out Combat)",
          thumb: "assets/events/ib-carnage.jpg",
          desc: "Anything goes—ships and rovers clash with no restrictions, scoring points purely for raw combat damage dished out to enemy hulls."
        }
      ],
      notes: [
        { title: "Low Hull Risk, Medium Reward", body: "The Ironbowl is almost always profitable if you play smart, manage your ammo and battery burn, and survive deep into the match—without ever risking your hard-earned ship." }
      ]
    },


    {
      id: "koth-tournaments",
      code: "CODEX-08 // SURVIVAL & TERRITORY",
      category: "events",
      title: "High-Stakes KotH & Lunar Encampments",
      summary: "Scarcity drives the frontier. Winning scheduled KotH battles is the only way to secure each week's limited supply of Uranium to fuel your war rigs—backed by reactive AI drones and NPCs that taunt or fear you based on your reputation.",
      items: [
        { code: "[TL-SCHEDULE-LCD]", note: "Base LCD Tag: View exact countdowns to the next scheduled KotH battle" },
        { code: "[HUD-OPS]", note: "Cockpit LCD Tag: Live capture progress, Lunar Encampment share & active zone telemetry" }
      ],
      eventGallery: [
        {
          tag: "24/7 TERRITORIAL // LUNAR SURFACE",
          title: "Lunar Encampment",
          thumb: "assets/events/lunar-encampment.jpg",
          desc: "A continuous 24/7 territorial control zone on the lunar surface generating passive Space Credits. Form a peaceful alliance and split the proportional share—or wipe out rivals and claim the entire haul."
        },
        {
          tag: "KOTH // URBAN WARFARE",
          title: "Battle for Rusthaven",
          thumb: "assets/events/koth-rusthaven.jpg",
          desc: "Heavy desert rovers and tanks brawling through ruined city streets and collapsed highways—control central capture zones while dodging rooftop ambushes and close-range cannon fire."
        },
        {
          tag: "KOTH // RIFT ANOMALY",
          title: "Eye of the Storm",
          thumb: "assets/events/koth-storm.jpg",
          desc: "High-risk endurance battle directly beneath the shattered moon amidst violent lightning storms that batter hulls while factions fight over scarce weekly Uranium."
        },
        {
          tag: "KOTH // INFANTRY ONLY",
          title: "Urban Lockdown (Zero Gear Required)",
          thumb: "assets/events/koth-lockdown.jpg",
          desc: "No-stakes infantry-only firefight where new prospectors can drop in with zero ship risk to earn starting Space Credits and test their aim."
        },
        {
          tag: "KOTH // FLOATING SKY OUTPOST",
          title: "Outpost Cloudbreak",
          thumb: "assets/events/koth-skyfall.jpg",
          desc: "Intense aerial dogfighting around a floating sky outpost—battle for airspace control outside while infantry board the interior decks to secure contested bonus resources."
        }
      ],
      notes: [
        { title: "Play to Survive & Fuel Your Fleet", body: "There is no infinite Uranium mine on Oryndis. Weekly event allocations are strictly limited—you fight to survive, fuel your capital reactors, and trade credits for ships, ammo, or Uranium." },
        { title: "Reactive AI Garrisons & Solo Action", body: "Every KotH and Lunar Encampment is guarded by heavily armed drones and NPCs—making events exciting even for solo pilots. NPCs dynamically taunt rookies or broadcast fear over radio when high-tier Outlaws or War Heroes arrive." }
      ]
    },
    {
      id: "adhoc-events",
      code: "CODEX-09 // AD-HOC OPERATIONS",
      category: "events",
      title: "Resource Surges & Extraction Contracts",
      summary: "Play-whenever-you-want open-world operations. Chase dynamic Resource Surges across the dunes or launch Easy, Moderate, or Hard Faction Extraction Contracts from hub terminals on your own schedule.",
      items: [
        { code: "[CONTRACT-BTN-EASY]", note: "Hub Terminal Tag: Launch an Easy (Tier I) Faction Extraction Contract anytime" },
        { code: "[CONTRACT-BTN-MED]", note: "Hub Terminal Tag: Launch a Moderate (Tier II) Faction Extraction Contract anytime" },
        { code: "[CONTRACT-BTN-HARD]", note: "Hub Terminal Tag: Launch a Hard (Tier III) Faction Extraction Contract anytime" }
      ],
      eventGallery: [
        {
          tag: "AD-HOC // CONVOY HAUL",
          title: "Dynamic Resource Surges",
          thumb: "assets/events/resource-surge.jpg",
          desc: "Time-limited high-value ore, component, and supply drops across the desert. Load up the cargo and haul it to the drop-off hub before raiders intercept."
        },
        {
          tag: "AD-HOC // EASY • MODERATE • HARD",
          title: "Faction Extraction Contracts",
          thumb: "assets/events/extraction-contract.jpg",
          desc: "Triggered on demand at Faction Kiosks: assault an NPC outpost, hack the extraction beacon, and defend the perimeter for Space Credit & supply payouts."
        }
      ],
      notes: [
        { title: "Solo or Squad Friendly", body: "Easy Extraction Contracts are tuned for solo prospectors in light rovers or fighters, while Hard Contracts reward coordinated faction squads." }
      ]
    },
    {
      id: "race-events",
      code: "CODEX-10 // TELEMETRY RACING",
      category: "events",
      title: "Racing Events & Time Trials",
      summary: "Compete against live rivals during organised race events or run solo time trials any time of day—with millisecond split telemetry, persistent track records, and podium Space Credit payouts.",
      items: [
        { code: "[TL-SCHEDULE-LCD]", note: "Base LCD Tag: View upcoming scheduled Canyon Aerial Races & Desert Dune Rallies" },
        { code: "[VANDAR-EVENTS]", note: "Base LCD Tag: View all-time track record holders and fastest lap times" }
      ],
      stepTimeline: [
        { step: "STEP 01 // GRID LINEUP", title: "Line Up & Hit Race Start", desc: "Enter against rivals or solo time-trial any time of day or during organised race events—line up on the start grid, press the Race Start button for automated entry detection, and wait for the race timer to start." },
        { step: "STEP 02 // RING CHECKPOINTS", title: "Hit Every Sequential Gate", desc: "Follow the highlighted GPS/ring gates through canyons or dunes—each checkpoint logs your split time and points you to the next gate." },
        { step: "STEP 03 // CHEQUERED FINISH", title: "Millisecond Finish & Records", desc: "Crossing the chequered Finish Line broadcasts your official time and crowns a new All-Time Track Record holder if you beat the best run." },
        { step: "STEP 04 // PODIUM PAYOUT", title: "Automatic Space Credits", desc: "Podium finishers and solo record breakers automatically receive Space Credit prize payouts directly to their accounts." }
      ],
      eventGallery: [
        {
          tag: "AERIAL CIRCUIT // HIGH-G SLALOM",
          title: "Canyon Aerial Race",
          thumb: "assets/events/race-canyon.jpg",
          desc: "Low-altitude high-speed flight through jagged desert canyon walls and illuminated checkpoint rings. Rewards agile fighters with sharp braking and high thrust-to-weight."
        },
        {
          tag: "GROUND CIRCUIT // ENDURANCE RALLY",
          title: "Desert Dune Rally",
          thumb: "assets/events/race-dune.jpg",
          desc: "Cross-country wheeled rally across massive sand dunes, salt flats, and rocky passes—testing suspension tuning, weight distribution, and jump survival."
        }
      ],
      notes: [
        { title: "Tuning for Track Records", body: "Lightweight streamlined racers with strong braking thrusters dominate Canyon Aerial runs, while low-center-of-gravity crawlers own the Desert Dune Rally." }
      ]
    },


    {
      id: "factions-bounties",
      code: "CODEX-11 // OUTLAW LAW & ALLEGIANCE",
      category: "events",
      title: "Outlaw Warrants & Faction Allegiance",
      summary: "Every PvP kill streak and offline raid is tracked by Vandar Security. High-threat Outlaws trigger server-wide radar pings, while 30-day combat shapes your OCF vs. VIS allegiance.",
      items: [
        { code: "/paydebt", note: "Pay off outstanding Vandar criminal fines (otherwise 100% of event earnings are garnished)" },
        { code: "[BOUNTY-BTN]", note: "Hub Terminal Tag: Place custom Space Credit bounties or inspect active Outlaw warrants" }
      ],
      tableHeaders: ["Outlaw Tier", "Trigger Threshold", "Vandar Warrant", "Radar Ping Interval", "Ping Precision"],
      tableRows: [
        ["Tier 1: Wanted Outlaw", "3 PvP Streak or 6k Offline Dmg", "500,000 SC", "Every 15 mins", "Within 400m jitter"],
        ["Tier 2: Notorious Raider", "5 PvP Streak or 18k Offline Dmg", "1,500,000 SC", "Every 10 mins", "Within 250m jitter"],
        ["Tier 3: Apex Menace", "10 PvP Streak or 40k Offline Dmg", "3,500,000 SC", "Every 6 mins", "Within 100m jitter"],
        ["Tier 4: Public Enemy #1", "15 PvP Streak or 75k Offline Dmg", "7,500,000 SC", "Every 3 mins", "Within 25m jitter"]
      ],
      notes: [
        { title: "How Outlaw Bounties Tie Into Faction Allegiance", body: "Your 30-day rolling combat record determines whether OCF or VIS views you as an ally or hostile. Eliminating VIS raiders and hunting Outlaws builds OCF War Hero standing—unlocking friendly ATC greetings, forgiving minor OCF infractions, and awarding bonus bounty payouts." },
        { title: "Consequence-Based Offline Raid Deterrence", body: "Safe Zones are cheap to run once your base is established. For newer bases without a Safe Zone yet, offline raiding after the grace window triggers warnings, automatic Vandar fines, and Outlaw radar pings." }
      ]
    },
    {
      id: "world-rules",
      code: "CODEX-12 // MISC FRONTIER SYSTEMS",
      category: "starter",
      title: "Misc: Limits, Shuttles & Phase Relays",
      summary: "Essential frontier transit and build rules across Oryndis: teleportation Phase Relays, scheduled transport shuttles, clean grid limits for smooth performance, and automatic trash cleanup.",
      items: [
        { code: "/limits", note: "Display your current Small, Large, and Static grid counts vs. server limits" }
      ],
      tableHeaders: ["Grid / Block Category", "Per Player Cap", "Per Faction Cap", "Grid & Zone Exclusion Rules"],
      tableRows: [
        ["Small Grids (Rovers/Fighters)", "5 Max", "20 Max", "Mechanical subgrids count as one root grid"],
        ["Large Grids (Ships)", "3 Max", "10 Max", "No Large Grids within 4 km of Port Oryn (8 km Rusthaven)"],
        ["Static Grids (Bases)", "3 Max", "10 Max", "No Safe Zones within 8 km of Port Oryn (11 km Rusthaven)"],
        ["Safe Zone Generators", "1 Max", "2 Max", "0 Small | 1 Large | 1 Static max per grid"],
        ["Railguns / Drills / Welders / Refineries", "6 / 8 / 6 / 4", "16 / 20 / 15 / 10", "Sub-caps per grid enforced automatically"]
      ],
      notes: [
        { title: "Teleportation Phase Relays & Transport Shuttles", body: "Need to travel across Oryndis quickly? Use the teleportation Phase Relay terminals stationed at major towns for instant on-foot transit, or board automated transport shuttles flying scheduled routes between frontier hubs." },
        { title: "Reset Terminal & Trash Cleanup", body: "Stranded early? Double-press Port Oryn's Reset button to wipe your grids and start fresh. Abandoned, unpowered debris grids are automatically cleaned up to keep the frontier running smoothly." }
      ]
    },
    {
      id: "chat-commands",
      code: "CODEX-13 // CHAT TERMINAL",
      category: "commands",
      title: "Player Chat Commands",
      summary: "Complete line-by-line reference of every player chat command available on Convergence. Click COPY on any command to paste directly into in-game chat.",
      items: [
        { code: "/stats", note: "View your PvP K/D, active kill streak, Event Points, and 30-day Apex championship rating" },
        { code: "/limits", note: "Check your current Small, Large, and Static grid counts against server build caps" },
        { code: "/paydebt", note: "Pay off outstanding Vandar criminal fines from your Space Credit balance" },
        { code: "/unstuck", note: "Safely nudge your character upward if trapped on foot (cooldown applies)" },
        { code: "/pay <Player> <Amount>", note: "Transfer Space Credits directly to another online player" },
        { code: "/ironbowl", note: "Preview Base Entry Fee + 30% Supply Stake (Ammo, Uranium & Battery charge)" },
        { code: "/ironbowl confirm", note: "Snapshot your current ship/rover and enter the active Ironbowl match" },
        { code: "/tapout", note: "Exit an active Ironbowl match early and restore your pristine vehicle snapshot" },
        { code: "/heat cool", note: "Toggle Active Heat Vent cooling loop ON/OFF (also bound to Shift + C)" },
        { code: "/heat debug", note: "Print detailed hull dry mass, power heat, weapon heat & vent efficiency in chat" }
      ],
      notes: [
        { title: "Hotkeys & Cockpit Shortcuts", body: "Pressing Shift + C while seated in any cockpit or rover seat toggles Active Heat Vent cooling without needing to open chat." }
      ]
    },


    {
      id: "lcd-tags",
      code: "CODEX-14 // SMART DISPLAYS",
      category: "commands",
      title: "Smart LCD & Cockpit Display Tags",
      summary: "Add any tag below into a Cockpit or LCD Panel's Custom Name to render live telemetry. Click COPY next to any tag to paste it into your terminal.",
      items: [
        { code: "[HUD-SYSTEMS]", note: "Cockpit/LCD: Rotary dials for Power MW, Thermal %, Hydrogen %, plus Cargo/O2/Battery bars" },
        { code: "[HUD-COMBAT]", note: "Cockpit/LCD: Hull integrity %, Lift TWR, Weapons %, subsystem priority & 1h combat log" },
        { code: "[HUD-THERMAL]", note: "Cockpit/LCD: 24-segment radial thermal gauge with live heat/sec & cooling breakdown" },
        { code: "[HUD-DIAG]", note: "Cockpit/LCD: Pre-flight atmospheric hover lift & sustained weapon fire overheat calculator" },
        { code: "[HUD-LOGISTICS]", note: "Base/Ship LCD: Ore/Ingot/Component/Ammo silo fill % & active Refinery/Assembler queues" },
        { code: "[HUD-WEATHER]", note: "Cockpit/LCD: Live outside temperature, oxygen level, radiation hazard & wind speed" },
        { code: "[HUD-OPS]", note: "Cockpit/LCD: Live tactical feed of active KotH zones, Lunar Encampment & Ironbowl Supply Stake" },
        { code: "[HUD-DOSSIER]", note: "Base LCD: Your personal 5-trait pilot archetype, 30d Apex score & faction allegiance" },
        { code: "[HUD-EXTREMES]", note: "Base LCD: Server-wide record holders for longest kill, highest streak & richest pilot" },
        { code: "[NEWS-TICKER]", note: "Base LCD: Rotating Frontier Dispatch headlines & breaking server events" },
        { code: "[NEWS-WIRE]", note: "Base LCD: Live rolling telemetry wire of recent PvP kills, bounties & contracts" },
        { code: "[VANDAR-ECON]", note: "Base LCD: Server-wide credit circulation, faction treasuries & market telemetry" },
        { code: "[VANDAR-IND]", note: "Base LCD: Strategic ingot stockpiles, active fleet census & grid MW output" },
        { code: "[VANDAR-WAR]", note: "Base LCD: Faction war kill/death breakdown, killer grid classes & Outlaw warrants" },
        { code: "[VANDAR-EVENTS]", note: "Base LCD: Contract completion rates, Ironbowl champions & all-time race records" },
        { code: "[EVENT-LIVE-CLOCK]", note: "Arena/Base LCD: Large-font live countdown clock for the active or next scheduled event" },
        { code: "[TL-SCHEDULE-LCD]", note: "Base LCD: Full chronological schedule board of upcoming weekly events & surges" },
        { code: "[IRONBOWL-BOARD]", note: "Staging LCD: Live Ironbowl mode, 30% Supply Stake & 15-min rebate rules, pot size & standings" }
      ],
      bottomNotes: [
        { title: "Multi-Screen Cockpit Targeting (:0, :1, :2)", body: "Cockpits with multiple built-in screens (such as a Fighter Cockpit or Industrial Cockpit) number their displays starting at :0 from left to right. Append :0, :1, or :2 inside the tag brackets in the cockpit's Custom Name—for example: Fighter Cockpit [HUD-SYSTEMS:0] [HUD-DIAG:1]" }
      ]
    },
    {
      id: "auto-inventory",
      code: "CODEX-15 // AUTOMATED LOGISTICS",
      category: "commands",
      title: "Auto-Inventory & Autocraft Guide",
      summary: "Lag-free server-side conveyor sorting, refinery feeding, and automated Assembler quota crafting—no Programmable Blocks or workshop scripts required.",
      stepTimeline: [
        { step: "QUICK STEP 01", title: "Tag One Master Block", desc: "Add [INV-MASTER] to any block on your base or ship to activate the automated logistics network on that grid." },
        { step: "QUICK STEP 02", title: "Tag Category Containers", desc: "Add [ORE], [INGOT], [COMP], [AMMO], or [TOOL] to Cargo Containers—items sort automatically every cycle." },
        { step: "QUICK STEP 03", title: "Dock & Auto-Unload", desc: "Docking a miner to a base with [INV-MASTER] pulls all ore into [ORE] containers and feeds idle Refineries." },
        { step: "QUICK STEP 04", title: "Enable Autocraft Quotas", desc: "Add [AUTOCRAFT] to an Assembler to automatically queue components up to the quotas written in its Custom Data." }
      ],
      items: [
        { code: "[INV-MASTER]", note: "Master Tag: Add to ANY block on your base or ship to activate automated sorting on that grid" },
        { code: "[ORE]", note: "Cargo Tag: Automatically pulls all raw ores from drills, connectors, and general storage" },
        { code: "[INGOT]", note: "Cargo Tag: Automatically pulls refined ingots out of refineries into designated storage" },
        { code: "[COMP]", note: "Cargo Tag: Automatically pulls welded construction components out of assemblers" },
        { code: "[AMMO]", note: "Cargo Tag: Routes magazines, shells, and missiles here and tops up connected turrets" },
        { code: "[TOOL]", note: "Cargo Tag: Routes hand tools, welders, grinders, rifles, and oxygen/hydrogen bottles" },
        { code: "[AUTOCRAFT]", note: "Assembler Tag: Automatically queues missing components up to your Custom Data quotas" }
      ],
      bottomNotes: [
        { title: "Splitting Specific Ores Into Separate Containers", body: "Want Iron in Cargo 1 and Gold or Platinum in Cargo 2? Once you add [ORE] to a Cargo Container, open its Custom Data box—the system automatically lists every ore type inside. Simply delete the ores you don't want (or set them to 0) so each container only pulls the exact materials you choose." },
        { title: "Dedicated Refineries & Autocraft Stock Quotas", body: "Refineries automatically draw from [ORE] containers and send finished ingots to [INGOT] storage, and you can filter a Refinery's Custom Data if you want it processing specific ores only. On an [AUTOCRAFT] Assembler, open its Custom Data and type the exact stock levels you want maintained (such as SteelPlate=2000)—the Assembler will automatically craft items whenever your base drops below that target." }
      ]
    }
  ]
};
