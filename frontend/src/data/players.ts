// Embedded verified dataset — RR SupeRR Selector S2 · IPL 2027 Auction Intelligence Hub
export type Mode = "bat" | "bowl";
export type FilterKey = "crunch" | "collapse" | "jaipur";

export interface Player {
  rank: number;
  name: string;
  short: string;
  mode: Mode;
  role: string;
  age: number;
  jersey: number;
  hand: "R" | "L";
  route: string;
  routeTier: "benchmark" | "auction" | "trade";
  hp: number; // HP SR (bat) or HP Econ (bowl)
  base: number; // baseline SR / Econ
  pdi: number; // Pressure Delivery Index %
  dot: number; // bat: dot-ball % in death overs (lower = better) · bowl: dot %
  wktSr?: number;
  why: string;
  verdict: string;
  moment: { stat: string; context: string };
  fit: string;
  radar: [number, number, number, number, number];
  zone: string;
  pos: [number, number]; // % coords on the field plane
  tags: FilterKey[];
}

export const RADAR_AXES: Record<Mode, string[]> = {
  bat: ["Death Overs", "Wicket-Fall Crisis", "Tight Chase RRR>10", "Boundary Freq.", "Dot Avoidance"],
  bowl: ["Death Overs", "Wicket-Fall Strike", "Tight Defence RRR>10", "Dot-Ball Control", "Boundary Suppression"],
};
export const IPL_AVG: Record<Mode, number[]> = {
  bat: [61, 56, 52, 58, 60],
  bowl: [58, 55, 54, 57, 56],
};

const BAT_POS: [number, number][] = [
  [50, 41], [50, 59], [27, 54], [74, 28], [36, 85], [64, 86], [16, 38], [86, 62], [22, 76], [80, 14],
];
const BAT_ZONE = [
  "Striker's Crease", "Non-Striker End", "Mid-Wicket Arc", "Deep Extra Cover", "Long-On Hitting Arc",
  "Long-Off Hitting Arc", "Square Leg Pocket", "Deep Point Ramp", "Cow Corner", "Third Man Scoop",
];
const BOWL_POS: [number, number][] = [
  [50, 72], [44, 66], [58, 24], [63, 26], [50, 84], [12, 52], [68, 25], [88, 46], [28, 36], [74, 78],
];
const BOWL_ZONE = [
  "Run-Up Mark · Death", "Spin Approach · Off Stump", "First Slip Cordon", "Second Slip", "Long Run-Up · Pace",
  "Deep Mid-Wicket Rope", "Gully Catching", "Deep Point Rope", "Square Leg · 30-Yard", "Long-Off Death Rope",
];

type Raw = Omit<Player, "rank" | "mode" | "pos" | "zone">;

const BATTERS: Raw[] = [
  {
    name: "Suryakumar Yadav", short: "SKY", role: "Middle-Order 360° Anchor", age: 36, jersey: 63, hand: "R",
    route: "Gold Standard Benchmark", routeTier: "benchmark", hp: 196.4, base: 162.1, pdi: 88, dot: 22.4,
    why: "Unmatched scoring arcs against express pace & yorkers.",
    verdict: "SKY gets faster as the equation gets uglier — a +34.3 SR lift when the asking rate climbs is the purest signal in the dataset. He is the yardstick every RR target is measured against.",
    moment: { stat: "102*(51)", context: "vs SRH, Wankhede 2024 — walked in at 31/3 chasing 174, finished it with 16 balls to spare." },
    fit: "The universal benchmark for 360° scoring under pressure. RR's pick profile at No. 4 is calibrated to SKY's behind-square access — the shots that beat Jaipur's 75m square fields.",
    radar: [95, 90, 88, 86, 92], tags: ["crunch", "collapse"],
  },
  {
    name: "Heinrich Klaasen", short: "Klaasen", role: "Spin Demolisher / Finisher", age: 35, jersey: 45, hand: "R",
    route: "Gold Standard Benchmark", routeTier: "benchmark", hp: 198.8, base: 165.2, pdi: 85, dot: 21.6,
    why: "Clears 85m boundaries against high-quality spin with ease.",
    verdict: "Highest raw pressure strike-rate in the pool (198.8) and the only finisher who scores faster vs spin than pace. Middle-over squeezes simply do not work on him.",
    moment: { stat: "105*(39)", context: "vs KKR, Delhi 2025 — 7 sixes, 37-ball hundred, spin attack of Narine & Chakaravarthy neutralised." },
    fit: "Destroys spin on large outfields like Jaipur. SMS Stadium is spin-heavy from over 7–15; Klaasen's flat-bat hitting turns RR's quietest phase into its fastest.",
    radar: [93, 82, 86, 96, 90], tags: ["jaipur"],
  },
  {
    name: "Shashank Singh", short: "Shashank", role: "Lower-Order Crisis Finisher", age: 35, jersey: 3, hand: "R",
    route: "Priority Mini-Auction Target", routeTier: "auction", hp: 184.2, base: 148.5, pdi: 82, dot: 24.1,
    why: "Solves RR's over-reliance on Hetmyer at No. 6/7.",
    verdict: "The largest Delta lift in the batting pool (+35.7) — Shashank's game literally switches on when wickets fall. An Indian finisher at this ceiling frees an overseas slot for a strike bowler.",
    moment: { stat: "61*(29)", context: "vs GT, Ahmedabad 2024 — came in at 70/4 chasing 200, won it with a ball to spare." },
    fit: "Solves RR's over-reliance on Hetmyer at No. 6/7. Gives Jaipur a second death-overs hitter so the chase never rests on one overseas finisher.",
    radar: [90, 94, 92, 84, 82], tags: ["crunch", "collapse"],
  },
  {
    name: "Nicholas Pooran", short: "Pooran", role: "LH Destructive Finisher", age: 31, jersey: 29, hand: "L",
    route: "Trade Window Target", routeTier: "trade", hp: 179.5, base: 155.0, pdi: 79, dot: 25.8,
    why: "Elite boundary strike-rate against death-over pace.",
    verdict: "Pooran's six-hitting frequency against 140kph+ at the death is the best of any left-hander in the IPL. He changes the matchup arithmetic for opposition leg-spinners.",
    moment: { stat: "62(19)", context: "vs RCB, Bengaluru 2023 — 15-ball fifty, chasing 213 from 23/3." },
    fit: "Left-handed boundary access during steep chases. RR's top six skew right-handed; Pooran breaks the off-spin matchup at SMS Stadium's long straight boundaries.",
    radar: [88, 78, 84, 94, 76], tags: ["jaipur"],
  },
  {
    name: "Tristan Stubbs", short: "Stubbs", role: "Dynamic 360° Finisher", age: 26, jersey: 30, hand: "R",
    route: "Trade Window Target", routeTier: "trade", hp: 185.1, base: 158.0, pdi: 81, dot: 23.0,
    why: "360° access and exceptional strike-rotation under pressure.",
    verdict: "Stubbs rotates as well as he hits, which keeps his dot-ball share low even when the field is spread. At 26 he is a five-season asset, not a one-auction rental.",
    moment: { stat: "57*(22)", context: "vs LSG, Delhi 2024 — middle-overs rescue after 3 quick wickets, 4 sixes against pace and spin." },
    fit: "Exceptional against both express pace and mystery spin. Gives RR a long-term No. 5 who can also keep wicket as cover.",
    radar: [86, 84, 82, 85, 88], tags: ["collapse"],
  },
  {
    name: "Tim David", short: "T. David", role: "Pure Muscle Finisher", age: 31, jersey: 8, hand: "R",
    route: "Trade Window Target", routeTier: "trade", hp: 178.6, base: 156.4, pdi: 76, dot: 27.3,
    why: "Highest bat-speed in death overs to overpower wide yorkers.",
    verdict: "When the yorker misses by a foot, David's bat-speed turns it into six. His average six distance (88m) is built for the longest boundaries in the league.",
    moment: { stat: "45*(14)", context: "vs RR, Wankhede 2023 — three straight sixes off Holder in the final over to chase 213." },
    fit: "Clears the deepest Jaipur boundaries with raw power. Turns SMS Stadium's 80m straight hits from catches into sixes.",
    radar: [90, 70, 80, 92, 70], tags: ["jaipur"],
  },
  {
    name: "Ashutosh Sharma", short: "Ashutosh", role: "No. 7 High-Impact Finisher", age: 28, jersey: 27, hand: "R",
    route: "High-Value Auction Pick", routeTier: "auction", hp: 181.3, base: 152.0, pdi: 78, dot: 25.2,
    why: "Specialist sweeper of express 145km/h bowling in crisis.",
    verdict: "Ashutosh lifts his strike-rate by +29.3 in crisis and does it with the scoop and sweep against pace — shots most finishers cannot play. A rare Indian No. 7 with this ceiling.",
    moment: { stat: "66*(31)", context: "vs LSG, Visakhapatnam 2025 — rescued DC from 65/5 to chase 210 by one wicket." },
    fit: "Sweep-shot master against 145+ km/h death bowling. Indian status keeps RR's overseas combination flexible.",
    radar: [86, 90, 88, 82, 78], tags: ["collapse", "crunch"],
  },
  {
    name: "Rinku Singh", short: "Rinku", role: "Ice-Cold Chase Master", age: 29, jersey: 35, hand: "L",
    route: "Trade Window Target", routeTier: "trade", hp: 172.4, base: 146.8, pdi: 84, dot: 23.8,
    why: "Proven ice-in-the-veins chase conversion rate (RRR > 11).",
    verdict: "Rinku's 84% PDI is the highest among sub-30 Indian finishers — he converts impossible chases more often than anyone in the pool. Left-handed, calm, repeatable.",
    moment: { stat: "48*(21)", context: "vs GT, Ahmedabad 2023 — five consecutive sixes with 29 needed off the final over." },
    fit: "Highest match-winning percentage when RRR > 11. Left-hand / right-hand finishing pair with Shashank solves Jaipur chases.",
    radar: [92, 80, 95, 80, 84], tags: ["crunch"],
  },
  {
    name: "David Miller", short: "Miller", role: "Experienced Finisher", age: 37, jersey: 10, hand: "L",
    route: "Auction / Trade Target", routeTier: "trade", hp: 162.8, base: 139.2, pdi: 80, dot: 26.4,
    why: "Calm composure to shepherd lower-order collapses.",
    verdict: "Miller is the pool's best tail-shepherd: he protects the lower order and still finishes. His +23.6 lift is earned with fewer wickets in hand than any other finisher.",
    moment: { stat: "68*(38)", context: "vs RR, Qualifier 1 Kolkata 2022 — three sixes off the first three balls of the final over." },
    fit: "Veteran calm presence for RR's young Indian core. Knows the Jaipur surface and mentors the middle order through chases.",
    radar: [80, 92, 84, 76, 78], tags: ["collapse"],
  },
  {
    name: "Naman Dhir", short: "N. Dhir", role: "High-Ceiling Young Finisher", age: 26, jersey: 14, hand: "R",
    route: "Scouting / Auction Target", routeTier: "auction", hp: 174.5, base: 149.0, pdi: 74, dot: 26.9,
    why: "Fearless intent with rapid bat-lift from ball one.",
    verdict: "Naman's first-ball intent is elite — no settling-in cost in the last five overs. A low-price, high-upside depth play who can also bowl off-spin.",
    moment: { stat: "SR 200+", context: "IPL 2025 death-overs cameos for MI — boundary every 3.4 balls in the final five overs." },
    fit: "High strike-rate utility player for long-term depth. Cheap squad depth behind Shashank and Parag without overseas cost.",
    radar: [82, 74, 76, 84, 72], tags: [],
  },
];

const BOWLERS: Raw[] = [
  {
    name: "Jasprit Bumrah", short: "Bumrah", role: "All-Phase Strike Weapon", age: 33, jersey: 93, hand: "R",
    route: "Gold Standard Benchmark", routeTier: "benchmark", hp: 6.78, base: 6.55, pdi: 92, dot: 44.8, wktSr: 13.2,
    why: "Gold-standard yorker execution under 7.00 RPO in death.",
    verdict: "Bumrah concedes only +0.23 RPO more when the game is on the line — under 7 an over in the death is unheard of. Every RR pace target is scored against him.",
    moment: { stat: "3-0-18-2", context: "T20 WC Final 2024 — 18th over for 2 runs & Jansen's wicket with SA needing 22 off 18." },
    fit: "The gold standard for death-over economy. Benchmarks the death profile RR need beside Sandeep Sharma at SMS Stadium.",
    radar: [98, 90, 96, 94, 92], tags: ["crunch"],
  },
  {
    name: "Sunil Narine", short: "Narine", role: "Mystery Defensive Wall", age: 38, jersey: 74, hand: "R",
    route: "Gold Standard Benchmark", routeTier: "benchmark", hp: 6.92, base: 6.48, pdi: 89, dot: 42.1, wktSr: 15.6,
    why: "Stifles run rate without conceding boundaries on grip tracks.",
    verdict: "Narine's boundary-conceded rate is the lowest of any spinner in the pool. On a gripping surface he turns four overs into a run-rate tourniquet.",
    moment: { stat: "17 wkts · 6.69", context: "IPL 2024 title run — middle-overs economy under 7 while KKR won the trophy." },
    fit: "Unhittable on Jaipur's gripping surface. The template for RR's middle-overs control spinner.",
    radar: [84, 86, 90, 92, 96], tags: ["jaipur"],
  },
  {
    name: "Rashid Khan", short: "Rashid", role: "Attacking Leg-Spin Anchor", age: 28, jersey: 19, hand: "R",
    route: "Gold Standard Benchmark", routeTier: "benchmark", hp: 7.45, base: 6.82, pdi: 86, dot: 39.5, wktSr: 14.1,
    why: "Attacks stumps when batters are forced to hit out.",
    verdict: "Rashid strikes every 14.1 balls under pressure — the forced aggression of a chase plays into his googly. He is how you win the middle overs, not just survive them.",
    moment: { stat: "4-0-18-0", context: "IPL 2022 Final vs RR — strangled the middle overs as GT won the title on debut." },
    fit: "Wickets in the middle squeeze overs. Defines the wicket-taking spinner profile RR are hunting in the auction.",
    radar: [86, 94, 88, 88, 86], tags: ["collapse"],
  },
  {
    name: "Mitchell Santner", short: "Santner", role: "Left-Arm Precision Spin", age: 35, jersey: 74, hand: "L",
    route: "Priority Auction Target", routeTier: "auction", hp: 7.18, base: 6.90, pdi: 85, dot: 41.2, wktSr: 16.8,
    why: "Perfect fit for Jaipur's massive square dimensions.",
    verdict: "Santner's flat, stump-to-stump angle forces batters to hit into the longest part of the ground. A +0.28 drift under pressure is elite for a finger spinner.",
    moment: { stat: "4-0-13-3", context: "vs DC, Chepauk 2023 — three wickets on a dry surface to defend a below-par total." },
    fit: "Exploits big square boundaries at SMS Stadium. Left-arm angle complements RR's leg-spin and frees Parag from bowling under pressure.",
    radar: [80, 82, 86, 92, 90], tags: ["jaipur"],
  },
  {
    name: "Matheesha Pathirana", short: "Pathirana", role: "Sling Death Specialist", age: 24, jersey: 81, hand: "R",
    route: "Trade Window Target", routeTier: "trade", hp: 8.15, base: 8.02, pdi: 83, dot: 43.5, wktSr: 11.4,
    why: "Unplayable release angle in overs 18 and 20.",
    verdict: "Best wicket strike-rate in the pool (11.4) with only +0.13 economy drift under pressure. The slinging release makes the blockhole almost unreachable.",
    moment: { stat: "4-0-28-4", context: "vs MI, Wankhede 2024 — four wickets at the death to defend 206." },
    fit: "Lethal blockhole yorkers in overs 18 & 20. Gives RR a 24-year-old death weapon for the next four seasons.",
    radar: [94, 88, 90, 90, 80], tags: ["crunch"],
  },
  {
    name: "Arshdeep Singh", short: "Arshdeep", role: "LH Swing & Death Pacer", age: 28, jersey: 2, hand: "L",
    route: "High-Priority Auction Target", routeTier: "auction", hp: 8.62, base: 8.45, pdi: 82, dot: 38.2, wktSr: 13.8,
    why: "Elite Indian death partner for Sandeep Sharma.",
    verdict: "Arshdeep is the only Indian left-armer who swings it up front and nails yorkers at the end. An Indian death bowler saves an overseas slot every single game.",
    moment: { stat: "4-0-29-4", context: "vs MI, Wankhede 2023 — snapped middle stump twice in the 20th over defending 16." },
    fit: "Perfect Indian death partner for Sandeep Sharma. Left-arm angle into right-handers' pads at SMS Stadium's straight boundaries.",
    radar: [90, 84, 86, 82, 78], tags: ["crunch", "collapse"],
  },
  {
    name: "Josh Hazlewood", short: "Hazlewood", role: "Relentless Test-Match Length", age: 36, jersey: 38, hand: "R",
    route: "Auction Target", routeTier: "auction", hp: 7.88, base: 7.60, pdi: 84, dot: 42.0, wktSr: 14.5,
    why: "Chokes powerplay and 19th over with relentless line.",
    verdict: "42% dots under pressure from a hard length — Hazlewood takes away the pull and the drive at once. Dual-phase value: new ball and the 19th over.",
    moment: { stat: "4-0-33-4", context: "vs RR, Bengaluru 2025 — 19th over: 1 run & 2 wickets to defend 205." },
    fit: "High dot-ball percentage in powerplay and death. Bounce from SMS Stadium's hard surface rewards his length.",
    radar: [88, 86, 90, 92, 84], tags: ["collapse"],
  },
  {
    name: "Adam Zampa", short: "Zampa", role: "Wrist Spin Attacker", age: 35, jersey: 88, hand: "R",
    route: "Re-acquisition Target", routeTier: "auction", hp: 7.94, base: 7.72, pdi: 78, dot: 37.6, wktSr: 15.0,
    why: "Proven chemistry and culture fit with Rajasthan Royals.",
    verdict: "Zampa attacks with pace through the air — the googly wins lbws when batters line up the long boundary. A known quantity in the RR system.",
    moment: { stat: "4-0-22-3", context: "vs CSK, Jaipur 2023 — three middle-order wickets in RR's home win." },
    fit: "Deep familiarity with RR franchise culture. Already proven on the Sawai Mansingh surface.",
    radar: [78, 84, 80, 80, 82], tags: ["jaipur"],
  },
  {
    name: "Kuldeep Yadav", short: "Kuldeep", role: "Left-Arm Wrist Spin", age: 32, jersey: 23, hand: "L",
    route: "Trade Window Target", routeTier: "trade", hp: 7.62, base: 7.20, pdi: 81, dot: 38.9, wktSr: 14.8,
    why: "Wicket-taker who breaks partnerships in the middle squeeze.",
    verdict: "Kuldeep's drift beats the slog-sweep, which is exactly the shot batters are forced into under pressure. Middle-overs wicket-taker with an Indian passport.",
    moment: { stat: "4-0-14-4", context: "vs KKR, Mumbai 2022 — four wickets to collapse a chase that was on track." },
    fit: "Deceptive drift and turn to choke middle overs. Exploits 75m square boundaries where mis-hit sweeps hang in the air.",
    radar: [80, 90, 84, 84, 86], tags: ["jaipur", "collapse"],
  },
  {
    name: "Jamie Overton", short: "Overton", role: "Pace Bowling All-Rounder", age: 33, jersey: 75, hand: "R",
    route: "Depth Auction Target", routeTier: "auction", hp: 8.85, base: 8.60, pdi: 76, dot: 36.4, wktSr: 15.2,
    why: "Heavy hit-the-deck bowling + batting power down at 8.",
    verdict: "Overton is two roles in one slot — 140kph+ into the deck and a genuine six-hitter at No. 8. Depth value that protects the XI against injuries.",
    moment: { stat: "2-way impact", context: "IPL 2025 for CSK — hit-the-deck spells at 142kph average with a 180+ SR lower-order cameo profile." },
    fit: "Heavy balls into the pitch + hard-hitting depth at 8. Lengthens RR's batting so Hetmyer and Jurel can swing harder.",
    radar: [76, 78, 74, 76, 74], tags: [],
  },
];

function build(raw: Raw[], mode: Mode): Player[] {
  const pos = mode === "bat" ? BAT_POS : BOWL_POS;
  const zone = mode === "bat" ? BAT_ZONE : BOWL_ZONE;
  return raw.map((p, i) => ({ ...p, rank: i + 1, mode, pos: pos[i], zone: zone[i] }));
}

export const PLAYERS: Record<Mode, Player[]> = { bat: build(BATTERS, "bat"), bowl: build(BOWLERS, "bowl") };

export const FILTERS: { key: FilterKey; emoji: string; label: string; detail: string }[] = [
  { key: "crunch", emoji: "🔥", label: "Extreme Crunch", detail: "RRR ≥ 11.5 · Overs 18–20" },
  { key: "collapse", emoji: "🚨", label: "Collapse Rescue", detail: "3+ Wickets Down in Powerplay" },
  { key: "jaipur", emoji: "🏰", label: "SMS Stadium Jaipur", detail: "80m Outfield Specialists" },
];

/** Top-3 per filter = players tagged for it, ranked by PDI */
export function spotlight(mode: Mode, f: FilterKey | null): number[] {
  if (!f) return [];
  return PLAYERS[mode]
    .filter((p) => p.tags.includes(f))
    .sort((a, b) => b.pdi - a.pdi)
    .slice(0, 3)
    .map((p) => p.rank);
}

export const delta = (p: Player) => +(p.hp - p.base).toFixed(2);
export const deltaPct = (p: Player) => +(((p.hp - p.base) / p.base) * 100).toFixed(1);
