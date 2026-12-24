// Shared development news, newest first.
const developmentNews = [
  ["December 24, 2026 — RC Crawler Unleashed: Workshop, Multiplayer and Terrain Update", "Development of RC Crawler Unleashed continues with an expanded Professional RC Tuning Workshop, functional motor pinion gearing, additional wheel and tire customization, anodized beadlock finishes and adjustable suspension setups. A Jeep Wrangler joins our expanding vehicle fleet. Successful two-computer multiplayer testing has demonstrated remote vehicle visibility, synchronized customization and cooperative winch recovery, alongside substantial performance improvements. Multiplayer lighting synchronization has also received further development. Mountain Valley now features an expanded technical crawling course with realistic sand interaction, progressive tire sinkage, reduced traction and terrain contamination, alongside refined mud effects. Our next planned obstacle is the Deadwood Crossing, featuring crossed logs, branches and split firewood, followed by a mud section and a return trail designed to form a continuous crawling circuit. RC Crawler Unleashed remains in active development. The free playable FPV Horizons demo is available through our official website. Thank you for supporting JJF Studios!"],
  ["December 19, 2026 — Expanding the future of RC simulation", "Development continues at JJF Studios as RC Crawler Unleashed receives improvements to its Professional RC Tuning Workshop, including functional drivetrain gearing, graphical component selection and expanded vehicle customization. We are also excited to announce our next planned Windows PC simulator: electric radio-controlled powerboat racing. Our vision includes realistic high-speed boat physics, multiple racing hull designs, functional mechanical tuning, open-water driving, physical launching and retrieval, and competitive buoy racing. More information will be revealed as development progresses. Thank you for supporting JJF Studios."],
  ["December 19, 2026 — RC Crawler Unleashed: Major Development Update", "RC Crawler Unleashed has reached another major development milestone. The Professional RC Tuning Workshop now features interchangeable tires, shocks, bumpers and winch assemblies. The fully functional winch has passed gameplay testing, allowing players to recover stuck vehicles and tackle challenging rock formations while retaining full camera control. The detailed SCX10-style chassis features functional steering, live-axle suspension, working shock absorbers, articulated driveshafts and permanently locked differentials. The updated Mountain Valley environment features natural, murky freshwater and interactive water effects: RC trucks and boats create surface ripples, and tires become visibly wet when driving through water. Vehicle lighting has been refined, including the KC roof lights. Electric motor sound development continues. Upcoming features include functional motor pinion gearing, realistic mud effects, additional aftermarket components, visual bumper selection and new technical crawling challenges. Our latest gameplay development video showcases many of these improvements. RC Crawler Unleashed remains in active development. The free playable FPV Horizons demo remains available through our official website. Thank you for supporting JJF Studios!"],
  ["December 12, 2026 — FPV Horizons free demo released", "The free playable FPV Horizons demo is now available for Windows! Fly the Blue Raven, TBS Chupito, ZOHD Dart 250G and ATOMRC Dolphin in Woodland FPV Park with no flight time limit. Experience analog and digital FPV, GPS-assisted flight modes and F8 line-of-sight flying after launch. Additional aircraft, environments and multiplayer are reserved for the full version. Please calibrate your transmitter before flying and read the included README."],
  ["December 11, 2026", "FPV Horizons has received a major development update, including an upgraded Unity engine, redesigned aircraft and environment selection menus, dedicated graphics and transmitter settings, customizable keyboard and mouse controls, and independent motor and environmental audio controls. Authentic RC motor recordings, improved power-off gliding, third-person camera tracking and crash behavior bring greater realism to flight. Analog and digital FPV reception are now implemented, with ground-pilot line-of-sight flying available in Five Islands and Long Range Wilderness. Sky rendering has been refined across all four existing environments, with additional terrain, forest and water improvements in Long Range Wilderness and Mountain Valley. Aircraft model and texture refinements continue across our fourteen-aircraft fleet. Our official fleet cinematic showcase is now available, alongside a new development update video being published. Work has also begun on Heartland, a fifth environment featuring 225 square miles of agricultural terrain, farm roads and a central grass airstrip. Its initial terrain foundation is complete; flight integration, scenery and testing remain ahead. Development and testing continue toward the planned free playable demo."],
  ["December 8, 2026", "FPV Horizons has received a major simulation update featuring digital FPV reception with progressive image degradation, signal loss and video recovery during GPS Return to Home. Battery consumption, low-voltage motor cutoff, power-off gliding, battery replacement and GPS home positioning have been refined. Adjustable wind strength, aircraft handling and water landing behavior have also received improvements. A new gameplay showcase demonstrates digital reception, GPS navigation and line-of-sight flying over Five Islands. Testing continues across all four environments, with transmitter setup, navigation modes and interface refinements among our priorities ahead of the planned free playable demo."],
  ["December 6, 2026", "The HEEWING F-01 Little Ripper joins the FPV Horizons fleet, bringing the total to fourteen aircraft. The compact flying wing features a custom eagle-and-flame design and realistic white foam finish. Today’s development priorities include refining NAV LOITER and Return to Home behavior, implementing ANGLE mode, expanding adjustable wind settings and continuing menu and interface polish. Testing and refinement continue ahead of the planned free playable demo."],
  ["December 5, 2026", "Long Range Wilderness replaces Red Rock Canyon as our fourth environment, offering 400 square miles of mountains, forests, valleys, lakes, rivers and a waterfall. The TBS Chupito joins the fleet, bringing the total to thirteen aircraft. GPS-assisted flight modes are undergoing testing, and improvements to the OSD speed display and third-person aircraft stability have passed in-game testing. A unified aircraft and map selection interface is now in development ahead of the planned free playable demo."],
  ["December 4, 2026", "The ZOHD Alpha Strike MKIII joins the FPV Horizons fleet, bringing the total to twelve aircraft. The enhanced hand-launch system has been implemented and tested, including aircraft pickup, walking, throttle control and running launches. A new gameplay showcase is available on YouTube. Environmental polishing and testing continue ahead of the planned free playable demo."],
  ["December 3, 2026 — Evening Update", "JJF Studios has developed JJF Terrain Studio, our own terrain texturing technology designed to reduce repetitive patterns, texture stretching and unnatural ground surfaces. Mountain Valley, Five Islands and Woodland FPV Park have received significant visual improvements and successfully passed gameplay testing. Our first successful two-computer multiplayer flight test has been completed, with additional networking refinements implemented and further testing planned. All eleven aircraft have received flight physics improvements, including more realistic power-off gliding, acceleration during dives and refined VTOL takeoff and landing behavior. Development continues on an enhanced hand-launch system and the upcoming free playable demo. New gameplay footage is planned."],
  ["December 3, 2026", "Red Rock Canyon, our fourth environment, is now in development and undergoing in-game flight testing. Its 10-by-10-mile terrain foundation features branching canyons, layered cliffs and a plateau launch area. The revised fixed-wing hand-launch system introduces a natural overhead pickup and release, improved camera tracking and pilot-controlled retrieval after landing. GPS is ready at startup. Mountain Valley has received further lighting and fog refinements, and collision issues have been addressed. The OMPHobby ZMO Z3 joins our eleven-aircraft fleet, alongside improved VTOL handling for the Flywing X-Wing. A free demo is targeted for release before Christmas."],
  [
    "December 2, 2026",
    "Mountain Valley has received expanded forest coverage, refined lighting and cloud improvements. Updated gameplay screenshots showcase our three current environments: Five Islands, Mountain Valley and Woodland FPV Park. Three additional environments are planned. Alpine Wilderness has been retired from the current map lineup."
  ],
  [
    "December 1, 2026",
    "The new FPV On-Screen Display has been successfully implemented and tested in both the Unity Editor and the standalone Windows build. The official OSD gameplay showcase is now available on YouTube. Development now continues with a realistic fixed-wing hand-launch system, alongside ongoing environmental improvements and performance optimization."
  ],
  [
    "November 30, 2026",
    "The ZOHD Dart 250G, ZOHD Dart XL Extreme and Talon GT bring our showcased fleet to ten aircraft. Work is also underway on Woodland FPV Park, a new woodland flying environment, with improvements to ground textures and vegetation. Aircraft visuals and flight characteristics continue to be refined."
  ]
];
(() => {
  const root = document.getElementById('news-entries');
  if (!root) return;
  const makeEntry = ([date, body]) => {
    const article = document.createElement('article');
    article.className = 'news-entry';
    const heading = document.createElement('h3');
    heading.textContent = date;
    const paragraph = document.createElement('p');
    paragraph.textContent = body;
    if (date === "December 12, 2026 — FPV Horizons free demo released") {
      const link = document.createElement('a');
      link.href = 'index.html#demo';
      link.textContent = 'Download the free demo.';
      paragraph.append(' ', link);
    }
    article.append(heading, paragraph);
    return article;
  };
  // Limit the homepage only; other news pages retain their full history.
  if (!root.closest('#news') || !document.getElementById('home')) {
    const fpvTitles = new Set(["December 12, 2026 — FPV Horizons free demo released", "December 11, 2026", "December 8, 2026", "December 6, 2026", "December 5, 2026", "December 4, 2026", "December 3, 2026 — Evening Update", "December 3, 2026", "December 2, 2026", "December 1, 2026", "November 30, 2026"]);
    const entries = developmentNews.filter(([date]) => fpvTitles.has(date));
    root.replaceChildren(...entries.map(makeEntry));
    return;
  }
  root.replaceChildren(...developmentNews.slice(0, 2).map(makeEntry));
  if (developmentNews.length > 2) {
    const archive = document.createElement('details');
    archive.className = 'news-archive';
    const summary = document.createElement('summary');
    summary.textContent = 'View Past News';
    const entries = document.createElement('div');
    entries.className = 'news-archive-entries';
    entries.append(...developmentNews.slice(2).map(makeEntry));
    archive.append(summary, entries);
    root.append(archive);
  }
})();
