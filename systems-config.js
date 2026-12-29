// ============================================================================
// SEMESTER CONTROL PANEL — Edit this file each semester to enable/hide systems
// ============================================================================

const SITE_SETTINGS = {
  courseTitle: "TTRPG Character Creation Studio",
  courseSubtitle: "Select an active game system below to walk through character creation and print your dossier.",
  semesterLabel: "Spring 2027",
  // Set to false to completely hide systems where enabled: false
  // Set to true to show them dimmed as "Inactive This Semester"
  showLockedSystems: false
};

const TTRPG_SYSTEMS = [
  // ---- ACTIVE SYSTEMS ----
  {
    id: "blade-runner",
    name: "Blade Runner: The RPG",
    tagline: "Neon-noir LAPD detective investigations in 2037 Los Angeles.",
    genre: "Cyberpunk Noir",
    category: "Sci-Fi & Cyberpunk",
    href: "blade-runner.html",
    enabled: true,
    accent: "#00e5ff",
    secondary: "#ff6b35",
    bgGradient: "linear-gradient(135deg, #0b132b 0%, #1c2541 55%, #3a1c2e 100%)",
    icon: "👁️"
  },

  // ---- WORLD OF DARKNESS ----
  {
    id: "hunter",
    name: "Hunter: The Reckoning",
    tagline: "Ordinary mortals taking a stand against monsters in the shadows.",
    genre: "Urban Fantasy / Horror",
    category: "World of Darkness",
    href: "hunter.html",
    enabled: false,
    accent: "#e63946",
    secondary: "#f4a261",
    bgGradient: "linear-gradient(135deg, #1a0b0e 0%, #3d0c11 60%, #1b1b22 100%)",
    icon: "🔥"
  },
  {
    id: "vampire",
    name: "Vampire: The Masquerade",
    tagline: "Personal and political horror among the immortal Kindred.",
    genre: "Gothic-Punk Horror",
    category: "World of Darkness",
    href: "vampire.html",
    enabled: false,
    accent: "#b5173b",
    secondary: "#7209b7",
    bgGradient: "linear-gradient(135deg, #14050a 0%, #450616 60%, #19091a 100%)",
    icon: "🩸"
  },
  {
    id: "changeling",
    name: "Changeling: The Dreaming",
    tagline: "Fae souls defending wonder and glamour against creeping Banality.",
    genre: "Modern Fairy Tale",
    category: "World of Darkness",
    href: "changeling.html",
    enabled: false,
    accent: "#a78bfa",
    secondary: "#2dd4bf",
    bgGradient: "linear-gradient(135deg, #1e1038 0%, #2e1d5c 55%, #123c42 100%)",
    icon: "🦋"
  },
  {
    id: "demon",
    name: "Demon: The Fallen",
    tagline: "Escaped fallen angels navigating faith, torment, and humanity.",
    genre: "Apocalyptic Noir",
    category: "World of Darkness",
    href: "demon.html",
    enabled: false,
    accent: "#f97316",
    secondary: "#dc2626",
    bgGradient: "linear-gradient(135deg, #1c0d08 0%, #4a170c 55%, #1a1114 100%)",
    icon: "🪽"
  },
  {
    id: "mage",
    name: "Mage: The Ascension",
    tagline: "Awakened willworkers reshaping consensus reality itself.",
    genre: "Metaphysical Urban Fantasy",
    category: "World of Darkness",
    href: "mage.html",
    enabled: false,
    accent: "#c084fc",
    secondary: "#facc15",
    bgGradient: "linear-gradient(135deg, #170d2e 0%, #3b1c63 55%, #1e1b2e 100%)",
    icon: "✦"
  },
  {
    id: "werewolf",
    name: "Werewolf: The Apocalypse",
    tagline: "Fierce Garou guardians fighting spiritual decay and rage.",
    genre: "Eco-Horror / Urban Fantasy",
    category: "World of Darkness",
    href: "werewolf.html",
    enabled: false,
    accent: "#84cc16",
    secondary: "#dc2626",
    bgGradient: "linear-gradient(135deg, #0d1a0f 0%, #1d361f 55%, #2b1414 100%)",
    icon: "🐺"
  },

  // ---- MYSTERY, HORROR & WEIRD ----
  {
    id: "call-of-cthulhu",
    name: "Call of Cthulhu",
    tagline: "1920s investigators confronting cosmic mysteries beyond comprehension.",
    genre: "Investigative Cosmic Horror",
    category: "Mystery & Horror",
    href: "call-of-cthulhu.html",
    enabled: false,
    accent: "#34d399",
    secondary: "#d4af37",
    bgGradient: "linear-gradient(135deg, #071b18 0%, #0f3831 55%, #1c221d 100%)",
    icon: "🐙"
  },
  {
    id: "kids-on-bikes",
    name: "Kids on Bikes",
    tagline: "Small-town secrets, coming-of-age friendships, and strange powers.",
    genre: "Rules-Light Mystery",
    category: "Mystery & Horror",
    href: "kids-on-bikes.html",
    enabled: false,
    accent: "#f43f5e",
    secondary: "#38bdf8",
    bgGradient: "linear-gradient(135deg, #1f1029 0%, #3b183e 55%, #142847 100%)",
    icon: "🚲"
  },
  {
    id: "kult",
    name: "KULT: Divinity Lost",
    tagline: "Existential horror piercing the thin veil of an illusory reality.",
    genre: "Dark Existential Horror",
    category: "Mystery & Horror",
    href: "kult.html",
    enabled: false,
    accent: "#ef4444",
    secondary: "#a1a1aa",
    bgGradient: "linear-gradient(135deg, #09090b 0%, #27090b 60%, #18181b 100%)",
    icon: "🗝️"
  },
  {
    id: "monster-of-the-week",
    name: "Monster of the Week",
    tagline: "Episodic supernatural mystery hunting in the style of Buffy & Supernatural.",
    genre: "Action Urban Fantasy",
    category: "Mystery & Horror",
    href: "monster-of-the-week.html",
    enabled: false,
    accent: "#fbbf24",
    secondary: "#ef4444",
    bgGradient: "linear-gradient(135deg, #18181b 0%, #2e2018 55%, #1e293b 100%)",
    icon: "🔦"
  },
  {
    id: "fleshpit",
    name: "Mystery Flesh Pit National Park",
    tagline: "Retro 1970s–2000s geological tourism inside a subterranean superorganism.",
    genre: "Weird Eco-Horror",
    category: "Mystery & Horror",
    href: "fleshpit.html",
    enabled: false,
    accent: "#f59e0b",
    secondary: "#be123c",
    bgGradient: "linear-gradient(135deg, #27150c 0%, #4d1c17 55%, #2b2416 100%)",
    icon: "⛰️"
  },
  {
    id: "triangle-agency",
    name: "Triangle Agency",
    tagline: "Corporate-surreal reality stabilization and bureaucratic anomalies.",
    genre: "Corporate Weird / Satire",
    category: "Mystery & Horror",
    href: "triangle-agency.html",
    enabled: false,
    accent: "#ef4444",
    secondary: "#3b82f6",
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #3b0f18 100%)",
    icon: "🔺"
  },

  // ---- FANTASY & NARRATIVE ----
  {
    id: "blades-in-the-dark",
    name: "Blades in the Dark",
    tagline: "Daring scoundrels pulling scores in the haunted industrial city of Doskvol.",
    genre: "Gaslamp Heist / Fiction-First",
    category: "Fantasy & Narrative",
    href: "blades-in-the-dark.html",
    enabled: false,
    accent: "#fb923c",
    secondary: "#94a3b8",
    bgGradient: "linear-gradient(135deg, #121417 0%, #262930 55%, #331e16 100%)",
    icon: "🗡️"
  },
  {
    id: "witcher",
    name: "The Witcher TRPG",
    tagline: "Gritty dark fantasy monster-slaying and moral grey zones on the Continent.",
    genre: "Dark Low Fantasy",
    category: "Fantasy & Narrative",
    href: "witcher.html",
    enabled: false,
    accent: "#cbd5e1",
    secondary: "#b91c1c",
    bgGradient: "linear-gradient(135deg, #141619 0%, #2a2422 55%, #3d1212 100%)",
    icon: "⚔️"
  },
  {
    id: "pendragon",
    name: "Pendragon",
    tagline: "Generational Arthurian romance, passions, chivalry, and legend.",
    genre: "Arthurian Drama",
    category: "Fantasy & Narrative",
    href: "pendragon.html",
    enabled: false,
    accent: "#eab308",
    secondary: "#2563eb",
    bgGradient: "linear-gradient(135deg, #0f1c38 0%, #1e3a5f 55%, #3b2a10 100%)",
    icon: "🛡️"
  },
  {
    id: "the-one-ring",
    name: "The One Ring",
    tagline: "Fellowship, perilous journeys, and hope against the Shadow in Middle-earth.",
    genre: "Classic High Fantasy",
    category: "Fantasy & Narrative",
    href: "the-one-ring.html",
    enabled: false,
    accent: "#d4af37",
    secondary: "#15803d",
    bgGradient: "linear-gradient(135deg, #122117 0%, #213826 55%, #362a12 100%)",
    icon: "💍"
  },
  {
    id: "sorcerer",
    name: "Sorcerer",
    tagline: "Intense character-driven drama about ambition, humanity, and bound demons.",
    genre: "Indie Narrative Drama",
    category: "Fantasy & Narrative",
    href: "sorcerer.html",
    enabled: false,
    accent: "#ec4899",
    secondary: "#8b5cf6",
    bgGradient: "linear-gradient(135deg, #1c0c1c 0%, #3b1332 55%, #1d1633 100%)",
    icon: "🕯️"
  },
  {
    id: "fate-core",
    name: "Fate Core",
    tagline: "Flexible, aspect-driven storytelling adaptable to any genre or concept.",
    genre: "Universal Narrative",
    category: "Fantasy & Narrative",
    href: "fate-core.html",
    enabled: false,
    accent: "#38bdf8",
    secondary: "#818cf8",
    bgGradient: "linear-gradient(135deg, #0c1f38 0%, #163a63 55%, #232252 100%)",
    icon: "🎲"
  },

  // ---- SCI-FI, POST-APOC & CYBERPUNK ----
  {
    id: "dune",
    name: "Dune: Adventures in the Imperium",
    tagline: "Noble house intrigue, spice politics, and desert survival on Arrakis.",
    genre: "Space Opera / Intrigue",
    category: "Sci-Fi & Cyberpunk",
    href: "dune.html",
    enabled: false,
    accent: "#f59e0b",
    secondary: "#38bdf8",
    bgGradient: "linear-gradient(135deg, #2b1a0c 0%, #5c3718 55%, #1a2636 100%)",
    icon: "🏜️"
  },
  {
    id: "fallout",
    name: "Fallout: The Roleplaying Game",
    tagline: "Retro-futuristic survival, factions, and rebuilding in the Wasteland.",
    genre: "Post-Apocalyptic Atompunk",
    category: "Sci-Fi & Cyberpunk",
    href: "fallout.html",
    enabled: false,
    accent: "#4ade80",
    secondary: "#facc15",
    bgGradient: "linear-gradient(135deg, #0a1f14 0%, #143b24 55%, #2c2b12 100%)",
    icon: "☢️"
  },
  {
    id: "shadowrun-anarchy",
    name: "Shadowrun: Anarchy",
    tagline: "Rules-light cyberpunk meets urban magic in the neon Sixth World.",
    genre: "Cyberpunk Fantasy",
    category: "Sci-Fi & Cyberpunk",
    href: "shadowrun-anarchy.html",
    enabled: false,
    accent: "#e879f9",
    secondary: "#22d3ee",
    bgGradient: "linear-gradient(135deg, #1b0c29 0%, #37124d 55%, #0c2f42 100%)",
    icon: "⚡"
  }
];
