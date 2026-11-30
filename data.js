// ─────────────────────────────────────────────────────────────────────────────
//  PELLICONI TIGERS — DATA
//  This is the only file you edit each week. Everything else is calculated.
// ─────────────────────────────────────────────────────────────────────────────

const TEAM = {
  name: 'Pelliconi Tigers',
  short: 'Tigers',
  leagueName: 'Los Tiger',   // what the league site (TeamSideline) calls us
  city: 'Orlando, FL',
  season: 'Fall 2026',
  logo: 'assets/logo.png',
  rosterImage: 'assets/roster.jpg'
};

const LEAGUE = {
  name: 'Liga Hispana de Orlando',
  division: 'City of Orlando Adult Fall Softball · Fri Modified League',
  sourceUrl: 'https://teamsideline.com/sites/orlando/schedule/734165/Fri-Modified-League',
  regularSeasonGames: 16,    // per team
  playoffTeams: 6,           // 1st & 2nd get a bye to Dec 18; 3rd–6th play Dec 11
  playoffMinGames: null,     // set a number (e.g. 8) to show playoff-eligibility bars on the roster
  playoffMinGamesPitcher: null,
  inningsPerGame: 7,         // used for ERA (earned runs per 7 innings)
  forfeitScore: [7, 0],      // the league scores a forfeit as 7–0
  playoffNote: 'Round 1 (Fri Dec 11): 4th vs 5th on Field #1 and 3rd vs 6th on Field #4, best of 3 at 6:45, 7:45 and 8:45 PM. ' +
               'Round 2 (Fri Dec 18): the 4/5 winner plays 1st on Field #1 and the 3/6 winner plays 2nd on Field #4. ' +
               '7th and 8th play a best-of-3 on Fri Jan 8, Field #4.',
  // All 9 teams, as the league lists them (we're "Pelliconi Tigers" here = "Los Tiger" there)
  teams: [
    'Team Lego', 'Buffalo', 'Los Bravos', 'Pelliconi Tigers', 'Team Acere',
    'Empires', 'Los Mercenarios', 'RPD', 'Los Caribeños'
  ]
};

// Fields. Fill in the address so "Directions" works.
const FIELDS = {
  f1: { name: 'Lee Rd. · Field #1', address: '', mapsUrl: '' },
  f2: { name: 'Lee Rd. · Field #2', address: '', mapsUrl: '' },
  f3: { name: 'Lee Rd. · Field #3', address: '', mapsUrl: '' },
  f4: { name: 'Lee Rd. · Field #4', address: '', mapsUrl: '' }
};

// ─── SCHEDULE (Tigers games) ─────────────────────────────────────────────────
// One entry per GAME (a doubleheader night = 2 entries with num: 1 and num: 2).
//   home:    true = we're home, false = away, null = not known yet
//   time:    "7:00 PM" or "TBD"
//   score:   null until played, then { us: 8, them: 5 }
//   forfeit: true if the game was a forfeit (league scores it 7–0)
//   line:    optional inning-by-inning runs, e.g. { us: [2,0,1,3,0,2,0], them: [0,1,0,0,4,0,0] }
// From the league site. Weeks 3, 4, 8, 9 and 15 were rained out; week 6 and 12 were rentals; week 16 was Thanksgiving.
const GAMES = [
  { id: '2026-08-14-g1', date: '2026-08-14', num: 1, time: '7:00 PM', field: 'f3', opponent: 'Team Acere',      home: false, score: { us: 1,  them: 0 } },
  { id: '2026-08-14-g2', date: '2026-08-14', num: 2, time: '8:15 PM', field: 'f3', opponent: 'Team Acere',      home: true,  score: { us: 8,  them: 7 } },
  { id: '2026-08-21-g1', date: '2026-08-21', num: 1, time: '7:00 PM', field: 'f2', opponent: 'Los Bravos',      home: false, score: { us: 2,  them: 1 } },
  { id: '2026-08-21-g2', date: '2026-08-21', num: 2, time: '8:15 PM', field: 'f2', opponent: 'Los Bravos',      home: true,  score: { us: 6,  them: 8 } },
  { id: '2026-09-11-g1', date: '2026-09-11', num: 1, time: '7:00 PM', field: 'f2', opponent: 'Buffalo',         home: true,  score: { us: 7,  them: 8 } },
  { id: '2026-09-11-g2', date: '2026-09-11', num: 2, time: '8:15 PM', field: 'f2', opponent: 'Buffalo',         home: false, score: { us: 3,  them: 15 } },
  { id: '2026-09-25-g1', date: '2026-09-25', num: 1, time: '7:00 PM', field: 'f2', opponent: 'Los Mercenarios', home: false, score: { us: 8,  them: 7 } },
  { id: '2026-09-25-g2', date: '2026-09-25', num: 2, time: '8:15 PM', field: 'f2', opponent: 'Los Mercenarios', home: true,  score: { us: 13, them: 1 } },
  { id: '2026-10-16-g1', date: '2026-10-16', num: 1, time: '7:00 PM', field: 'f1', opponent: 'Team Lego',       home: false, score: { us: 1,  them: 14 } },
  { id: '2026-10-16-g2', date: '2026-10-16', num: 2, time: '8:15 PM', field: 'f1', opponent: 'Team Lego',       home: true,  score: { us: 0,  them: 14 } },
  { id: '2026-10-23-g1', date: '2026-10-23', num: 1, time: '7:00 PM', field: 'f4', opponent: 'Los Caribeños',   home: true,  score: { us: 7,  them: 0 }, forfeit: true },
  { id: '2026-10-23-g2', date: '2026-10-23', num: 2, time: '8:15 PM', field: 'f4', opponent: 'Los Caribeños',   home: false, score: { us: 7,  them: 0 }, forfeit: true },
  { id: '2026-11-13-g1', date: '2026-11-13', num: 1, time: '7:00 PM', field: 'f3', opponent: 'Empires',         home: true,  score: { us: 7,  them: 0 }, forfeit: true,
    notes: 'Empires forfeited and were removed from the league.' },
  { id: '2026-11-13-g2', date: '2026-11-13', num: 2, time: '8:15 PM', field: 'f3', opponent: 'Empires',         home: false, score: { us: 7,  them: 0 }, forfeit: true },
  { id: '2026-12-04-g1', date: '2026-12-04', num: 1, time: '7:00 PM', field: 'f4', opponent: 'RPD',             home: true,  score: null, notes: 'Last regular-season night.' },
  { id: '2026-12-04-g2', date: '2026-12-04', num: 2, time: '8:15 PM', field: 'f4', opponent: 'RPD',             home: false, score: null },
];

// ─── OTHER LEAGUE RESULTS (games the Tigers weren't in) ──────────────────────
// Only needed for the standings table. { date, away, awayScore, home, homeScore }.
// Forfeits: add forfeit: true and use 7–0 (that's how the league counts runs).
const F = 7; // forfeit runs
const OTHER_RESULTS = [
  // Week 1 · Aug 14 (Team Lego bye)
  { date: '2026-08-14', away: 'Los Mercenarios', awayScore: F,  home: 'Los Caribeños',   homeScore: 0,  forfeit: true },
  { date: '2026-08-14', away: 'Buffalo',         awayScore: 8,  home: 'RPD',             homeScore: 0 },
  { date: '2026-08-14', away: 'Los Bravos',      awayScore: 6,  home: 'Empires',         homeScore: 10 },
  { date: '2026-08-14', away: 'Los Caribeños',   awayScore: 0,  home: 'Los Mercenarios', homeScore: F,  forfeit: true },
  { date: '2026-08-14', away: 'RPD',             awayScore: 1,  home: 'Buffalo',         homeScore: 11 },
  { date: '2026-08-14', away: 'Empires',         awayScore: 15, home: 'Los Bravos',      homeScore: 5 },
  // Week 2 · Aug 21 (Team Acere bye)
  { date: '2026-08-21', away: 'Buffalo',         awayScore: 7,  home: 'Los Mercenarios', homeScore: 2 },
  { date: '2026-08-21', away: 'Los Caribeños',   awayScore: 0,  home: 'RPD',             homeScore: 8 },
  { date: '2026-08-21', away: 'Team Lego',       awayScore: 10, home: 'Empires',         homeScore: 5 },
  { date: '2026-08-21', away: 'Los Mercenarios', awayScore: 6,  home: 'Buffalo',         homeScore: 7 },
  { date: '2026-08-21', away: 'RPD',             awayScore: 2,  home: 'Los Caribeños',   homeScore: 4 },
  { date: '2026-08-21', away: 'Empires',         awayScore: 4,  home: 'Team Lego',       homeScore: 8 },
  // Week 5 · Sep 11 (RPD bye)
  { date: '2026-09-11', away: 'Empires',         awayScore: 10, home: 'Los Caribeños',   homeScore: 2 },
  { date: '2026-09-11', away: 'Los Bravos',      awayScore: 6,  home: 'Team Lego',       homeScore: 7 },
  { date: '2026-09-11', away: 'Los Mercenarios', awayScore: 10, home: 'Team Acere',      homeScore: 5 },
  { date: '2026-09-11', away: 'Los Caribeños',   awayScore: 0,  home: 'Empires',         homeScore: 8 },
  { date: '2026-09-11', away: 'Team Lego',       awayScore: 11, home: 'Los Bravos',      homeScore: 6 },
  { date: '2026-09-11', away: 'Team Acere',      awayScore: 5,  home: 'Los Mercenarios', homeScore: 4 },
  // Week 7 · Sep 25 (Empires bye)
  { date: '2026-09-25', away: 'RPD',             awayScore: 0,  home: 'Team Acere',      homeScore: F,  forfeit: true },
  { date: '2026-09-25', away: 'Team Lego',       awayScore: 3,  home: 'Buffalo',         homeScore: 5 },
  { date: '2026-09-25', away: 'Los Caribeños',   awayScore: 0,  home: 'Los Bravos',      homeScore: 4 },
  { date: '2026-09-25', away: 'Team Acere',      awayScore: F,  home: 'RPD',             homeScore: 0,  forfeit: true },
  { date: '2026-09-25', away: 'Buffalo',         awayScore: 1,  home: 'Team Lego',       homeScore: 0 },
  { date: '2026-09-25', away: 'Los Bravos',      awayScore: 11, home: 'Los Caribeños',   homeScore: 0 },
  // Week 10 · Oct 16 (Los Bravos bye)
  { date: '2026-10-16', away: 'Team Acere',      awayScore: 2,  home: 'Empires',         homeScore: 14 },
  { date: '2026-10-16', away: 'Los Mercenarios', awayScore: 0,  home: 'RPD',             homeScore: 5 },
  { date: '2026-10-16', away: 'Buffalo',         awayScore: F,  home: 'Los Caribeños',   homeScore: 0,  forfeit: true },
  { date: '2026-10-16', away: 'Empires',         awayScore: 4,  home: 'Team Acere',      homeScore: 6 },
  { date: '2026-10-16', away: 'RPD',             awayScore: 9,  home: 'Los Mercenarios', homeScore: 13 },
  { date: '2026-10-16', away: 'Los Caribeños',   awayScore: 3,  home: 'Buffalo',         homeScore: 14 },
  // Week 11 · Oct 23 (Buffalo bye)
  { date: '2026-10-23', away: 'RPD',             awayScore: 0,  home: 'Empires',         homeScore: F,  forfeit: true },
  { date: '2026-10-23', away: 'Los Bravos',      awayScore: 9,  home: 'Team Acere',      homeScore: 6 },
  { date: '2026-10-23', away: 'Team Lego',       awayScore: 12, home: 'Los Mercenarios', homeScore: 4 },
  { date: '2026-10-23', away: 'Empires',         awayScore: F,  home: 'RPD',             homeScore: 0,  forfeit: true },
  { date: '2026-10-23', away: 'Team Acere',      awayScore: 3,  home: 'Los Bravos',      homeScore: 12 },
  { date: '2026-10-23', away: 'Los Mercenarios', awayScore: 2,  home: 'Team Lego',       homeScore: 3 },
  // Week 13 · Nov 6 (Tigers bye)
  { date: '2026-11-06', away: 'Empires',         awayScore: 0,  home: 'Los Mercenarios', homeScore: F,  forfeit: true },
  { date: '2026-11-06', away: 'RPD',             awayScore: 1,  home: 'Los Bravos',      homeScore: 4 },
  { date: '2026-11-06', away: 'Team Acere',      awayScore: 3,  home: 'Buffalo',         homeScore: 2 },
  { date: '2026-11-06', away: 'Los Caribeños',   awayScore: 7,  home: 'Team Lego',       homeScore: 16 },
  { date: '2026-11-06', away: 'Los Mercenarios', awayScore: F,  home: 'Empires',         homeScore: 0,  forfeit: true },
  { date: '2026-11-06', away: 'Los Bravos',      awayScore: 8,  home: 'RPD',             homeScore: 1 },
  { date: '2026-11-06', away: 'Buffalo',         awayScore: 1,  home: 'Team Acere',      homeScore: 5 },
  { date: '2026-11-06', away: 'Team Lego',       awayScore: 11, home: 'Los Caribeños',   homeScore: 6 },
  // Week 14 · Nov 13 (Los Mercenarios bye)
  { date: '2026-11-13', away: 'Los Bravos',      awayScore: 8,  home: 'Buffalo',         homeScore: 5 },
  { date: '2026-11-13', away: 'Team Acere',      awayScore: F,  home: 'Los Caribeños',   homeScore: 0,  forfeit: true },
  { date: '2026-11-13', away: 'Team Lego',       awayScore: 10, home: 'RPD',             homeScore: 2 },
  { date: '2026-11-13', away: 'Buffalo',         awayScore: 9,  home: 'Los Bravos',      homeScore: 10 },
  { date: '2026-11-13', away: 'Los Caribeños',   awayScore: 0,  home: 'Team Acere',      homeScore: F,  forfeit: true },
  { date: '2026-11-13', away: 'RPD',             awayScore: 6,  home: 'Team Lego',       homeScore: 8 },
];

// ─── LEAGUE RULES ────────────────────────────────────────────────────────────
// Leave empty to hide the Rules tab. Each rule: { es: '...', en: '...' }
const RULES = [];

// ─── ROSTER ──────────────────────────────────────────────────────────────────
// From the roster graphic. id: short, unique, no spaces (used in BOX and SEASON_TOTALS below).
// Add number: and positions: [...] to anyone as you get them.
const ROSTER = [
  { id: 'luis-bueno',        name: 'Luis Bueno' },
  { id: 'alvaro-ascanio',    name: 'Alvaro Ascanio' },
  { id: 'george-castillo',   name: 'George Castillo' },
  { id: 'reynel-rodriguez',  name: 'Reynel Rodríguez' },
  { id: 'david-novelli',     name: 'David Novelli' },
  { id: 'edward-surinach',   name: 'Edward Surinach' },
  { id: 'manuel-contreras',  name: 'Manuel Contreras' },
  { id: 'raphael-gil',       name: 'Raphael Gil',       nickname: 'Raphy' },
  { id: 'albert-corniel',    name: 'Albert Corniel' },
  { id: 'jose-roa',          name: 'José Roa' },
  { id: 'mychal-lett',       name: 'Mychal Lett' },
  { id: 'alex-estevez',      name: 'Alex Estévez' },
  { id: 'diomar-daza',       name: 'Diomar Daza' },
  { id: 'paul-netane',       name: 'Paul Netane' },
  { id: 'kyle-mcmanus',      name: 'Kyle McManus' },
  { id: 'angel-vasquez',     name: 'Angel Vásquez' },
  { id: 'henry-matias',      name: 'Henry Matías' },
  { id: 'randy-rodriguez',   name: 'Randy Rodríguez' },
  { id: 'angel-corporan',    name: 'Angel Corporán' },
  { id: 'joshua-marquez',    name: 'Joshua Márquez' },
  { id: 'jose-barias',       name: 'José Barias' },
  { id: 'dennis-fernandez',  name: 'Dennis Fernández' },
  { id: 'richard-leon',      name: 'Richard León' },
  { id: 'enderson-jean',     name: 'Enderson Jean' },
  { id: 'joseph-gil',        name: 'Joseph Gil' },
];

// ─── SEASON TOTALS (from the "Lee Rd." tab of Player Stats.xlsx, through Nov 13) ──
// Use this when you only have season totals, not game-by-game box scores.
// The site adds these to anything in BOX below. g = games played (includes the
// 4 games credited to everyone for the Oct 23 and Nov 13 forfeits).
// Keys must be ROSTER ids. A key that isn't on the roster shows its `name` instead:
// these six are nicknames from the spreadsheet. When you know who they are, change the
// key to the roster id (e.g. 'rulay' → 'jose-roa') and delete the name: line.
const SEASON_TOTALS = {
  through: '2026-11-13',
  batting: {
    'reynel-rodriguez': { g: 13, ab: 26, h: 15, '3b': 2, hr: 0, '2b': 1, bb: 1, rbi: 3, r: 5 },
    'david-novelli':    { g: 10, ab: 17, h: 8,  '3b': 2, rbi: 2, r: 5 },
    'edward-surinach':  { g: 10, ab: 17, h: 10, '2b': 2, '3b': 2, hr: 1, rbi: 4, r: 6 },
    'manuel-contreras': { g: 10, ab: 15, h: 4,  '2b': 1, '3b': 1, rbi: 3, r: 3 },
    'raphael-gil':      { g: 10, ab: 16, h: 7,  '2b': 2, rbi: 3, r: 5 },
    'luis-bueno':       { g: 14, ab: 15, h: 6,  '2b': 2, bb: 7, rbi: 6, r: 5 },
    'albert-corniel':   { g: 11, ab: 21, h: 10, '2b': 2, '3b': 2, hr: 1, rbi: 7, r: 4 },
    'alvaro-ascanio':   { g: 14, ab: 20, h: 5,  bb: 1, rbi: 2, r: 2 },
    'rulay':            { name: 'Rulay', g: 12, ab: 17, h: 6, '2b': 1, '3b': 1, rbi: 5, r: 5 },
    'mychal-lett':      { g: 11, ab: 16, h: 6,  '2b': 3, '3b': 1, bb: 2, r: 2 },
    'george-castillo':  { g: 12, ab: 19, h: 10, '2b': 5, rbi: 3, r: 3 },
    'alex-estevez':     { g: 6,  ab: 4,  h: 1,  bb: 2, r: 2 },
    'diomar-daza':      { g: 6,  ab: 5,  h: 1,  rbi: 2 },
    'enderson-jean':    { g: 6,  ab: 4,  h: 3,  '3b': 1, rbi: 1 },
    'rj':               { name: 'RJ', g: 4 },
    'kyle-mcmanus':     { g: 6,  ab: 4,  h: 2 },
    'limbito':          { name: 'Limbito', g: 13, ab: 5, h: 2, bb: 2, r: 2 },
    'randy-rodriguez':  { g: 6,  ab: 6,  h: 4,  '2b': 1, r: 2 },
    'henry-matias':     { g: 4 },
    'choco':            { name: 'Choco', g: 4 },
    'macho':            { name: 'Macho', g: 4 },
    'joseph-gil':       { g: 4 },
    'jj':               { name: 'JJ', g: 4 },
    'dennis-fernandez': { g: 4 },
    'paul-netane':      { g: 4 },
  },
  pitching: {}
};

// ─── BOX SCORES ──────────────────────────────────────────────────────────────
// Keyed by game id. Batting order = order listed. Leave out any stat that's 0.
//   batting:  ab r h 2b 3b hr rbi bb so hbp sb sf
//   pitching: ip (e.g. "4.2" = 4⅔) h r er bb so hbp hr, dec: 'W' | 'L' | 'S'
//             Pitching is different: leave out what you DON'T KNOW (shows as —).
//             If it really was zero, write 0.
// Starting Dec 4, add a block per game here instead of updating SEASON_TOTALS
// (or keep updating SEASON_TOTALS only; just don't count the same game in both).
const BOX = {
  // '2026-12-04-g1': {
  //   batting: {
  //     'luis-bueno': { ab: 3, r: 1, h: 2, '2b': 1, rbi: 2, bb: 1 },
  //   },
  //   pitching: {
  //     'limbito': { ip: '7.0', h: 6, r: 5, er: 3, bb: 2, so: 4, dec: 'W' },
  //   }
  // },
};
