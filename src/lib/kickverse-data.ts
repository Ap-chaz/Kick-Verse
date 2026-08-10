export type Player = {
  id: string;
  username: string;
  initials: string;
  points: number;
  played: number;
  rank: number;
  isYou?: boolean;
};

export const you = {
  username: "BrianKE_10",
  initials: "BK",
  bio: "Left-footed maestro. Nairobi. Never lost at home.",
  country: "Kenya",
  institution: "University of Nairobi",
  verified: true,
  nationalRank: 148,
  groupRank: 2,
  points: 34,
  matchesRemaining: 18,
  matchesTotal: 20,
  played: 62,
  wins: 41,
  losses: 21,
  goals: 173,
  balance: 1240,
};

export const winRate = Math.round((you.wins / you.played) * 100);

export const group: Player[] = [
  { id: "1", username: "ShadowStrikr", initials: "SS", points: 41, played: 12, rank: 1 },
  { id: "2", username: "BrianKE_10", initials: "BK", points: 34, played: 12, rank: 2, isYou: true },
  { id: "3", username: "MaxTheGaffer", initials: "MG", points: 30, played: 11, rank: 3 },
  { id: "4", username: "NrbFinisher", initials: "NF", points: 24, played: 12, rank: 4 },
  { id: "5", username: "KipTheWall", initials: "KW", points: 18, played: 10, rank: 5 },
  { id: "6", username: "ZeroChill254", initials: "ZC", points: 11, played: 9, rank: 6 },
];

export const national: Player[] = [
  { id: "n1", username: "MamboKing", initials: "MK", points: 96, played: 20, rank: 1 },
  { id: "n2", username: "SirWanjala", initials: "SW", points: 94, played: 20, rank: 2 },
  { id: "n3", username: "EldoretElite", initials: "EE", points: 91, played: 20, rank: 3 },
  { id: "n4", username: "CoastCrusher", initials: "CC", points: 88, played: 20, rank: 4 },
  { id: "n5", username: "NakuruNinja", initials: "NN", points: 85, played: 19, rank: 5 },
  { id: "n6", username: "ThikaTactician", initials: "TT", points: 83, played: 20, rank: 6 },
  { id: "n7", username: "KisumuKing", initials: "KK", points: 80, played: 19, rank: 7 },
  { id: "n8", username: "MeruMagician", initials: "MM", points: 78, played: 18, rank: 8 },
  { id: "n9", username: "GhostOf254", initials: "GO", points: 75, played: 20, rank: 9 },
  { id: "n10", username: "SonkoFC", initials: "SF", points: 72, played: 18, rank: 10 },
  { id: "n11", username: "BrianKE_10", initials: "BK", points: 34, played: 12, rank: 148, isYou: true },
];

export type League = {
  id: string;
  name: string;
  short: string;
  players: number;
  pool: number;
  fee: number;
  type: string;
  joined?: boolean;
};

export const leagues: League[] = [
  { id: "l1", name: "University of Nairobi", short: "UON", players: 214, pool: 12000, fee: 100, type: "University", joined: true },
  { id: "l2", name: "JKUAT Gaming Society", short: "JKU", players: 168, pool: 9500, fee: 80, type: "University" },
  { id: "l3", name: "Kenyatta University", short: "KU", players: 192, pool: 10500, fee: 100, type: "University" },
  { id: "l4", name: "Strathmore Esports", short: "STR", players: 121, pool: 7800, fee: 120, type: "University" },
  { id: "l5", name: "USIU Africa Arena", short: "USI", players: 96, pool: 6200, fee: 100, type: "University" },
  { id: "l6", name: "Safaricom Staff Cup", short: "SAF", players: 88, pool: 15000, fee: 200, type: "Company" },
  { id: "l7", name: "CITAM Youth League", short: "CYL", players: 64, pool: 3200, fee: 50, type: "Church" },
  { id: "l8", name: "Nairobi Gaming Club", short: "NGC", players: 143, pool: 8600, fee: 90, type: "Club" },
];

export const announcements = [
  { id: "a1", title: "Week 12 kicks off tonight", body: "Group draws are live. Play your first match before midnight.", tag: "League" },
  { id: "a2", title: "Sponsor rewards doubled", body: "Top 3 nationally now receive gear from our partner.", tag: "Rewards" },
  { id: "a3", title: "Screenshot rules updated", body: "Full-time scoreboard must be visible for verification.", tag: "Rules" },
];

export const notifications = [
  { id: "t1", type: "payment", title: "Payment confirmed", body: "KES 50 entry for Week 12 National League.", time: "2m ago" },
  { id: "t2", type: "verified", title: "Match verified", body: "Your 3-1 win vs NrbFinisher was approved.", time: "18m ago" },
  { id: "t3", type: "rank", title: "You moved up", body: "Group C-143: 3rd → 2nd place.", time: "1h ago" },
  { id: "t4", type: "prize", title: "Prize won", body: "KES 200 group prize credited last week.", time: "2d ago" },
  { id: "t5", type: "invite", title: "Institution invite", body: "Strathmore Esports invited you to their league.", time: "3d ago" },
  { id: "t6", type: "announce", title: "League announcement", body: "Week 12 fixtures released for all groups.", time: "4d ago" },
];

export const transactions = [
  { id: "x1", label: "Group prize — Week 11", amount: 200, kind: "prize", date: "Mon, 28 Jul" },
  { id: "x2", label: "Entry fee — Week 12", amount: -50, kind: "entry", date: "Mon, 4 Aug" },
  { id: "x3", label: "Extra matches (2)", amount: -10, kind: "entry", date: "Sun, 3 Aug" },
  { id: "x4", label: "M-Pesa deposit", amount: 500, kind: "deposit", date: "Sat, 2 Aug" },
  { id: "x5", label: "UON league entry", amount: -100, kind: "entry", date: "Fri, 1 Aug" },
  { id: "x6", label: "Withdrawal to M-Pesa", amount: -300, kind: "withdraw", date: "Thu, 31 Jul" },
];

export const matchHistory = [
  { id: "m1", opponent: "NrbFinisher", score: "3-1", result: "W", status: "Verified" },
  { id: "m2", opponent: "KipTheWall", score: "2-2", result: "D", status: "Verified" },
  { id: "m3", opponent: "ShadowStrikr", score: "0-2", result: "L", status: "Verified" },
  { id: "m4", opponent: "ZeroChill254", score: "4-0", result: "W", status: "Pending" },
  { id: "m5", opponent: "MaxTheGaffer", score: "1-0", result: "W", status: "Rejected" },
];

export const pointsHistory = [
  { week: "W6", points: 12, goals: 8 },
  { week: "W7", points: 18, goals: 11 },
  { week: "W8", points: 15, goals: 9 },
  { week: "W9", points: 24, goals: 14 },
  { week: "W10", points: 21, goals: 12 },
  { week: "W11", points: 30, goals: 17 },
  { week: "W12", points: 34, goals: 19 },
];

export const formSequence = ["W", "W", "L", "W", "D", "W", "W"] as const;

export const achievements = [
  { id: "ac1", name: "Hat-trick Hero", icon: "flame" },
  { id: "ac2", name: "Group Champion", icon: "trophy" },
  { id: "ac3", name: "Clean Sheet x10", icon: "shield" },
  { id: "ac4", name: "100 Goals", icon: "target" },
  { id: "ac5", name: "Week Streak", icon: "zap" },
  { id: "ac6", name: "Verified Pro", icon: "badge" },
];
