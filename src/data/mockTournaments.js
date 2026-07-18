export const mockTournaments = [
  {
    id: "t1",
    name: "SmartArena Champions Cup 2026",
    sport: "Football",
    status: "Ongoing",
    startDate: "2026-07-10",
    endDate: "2026-07-30",
    teamsCount: 16,
    matchesScheduled: 32,
    matchesPlayed: 14,
    banner: "Champions Cup"
  },
  {
    id: "t2",
    name: "Elite Club Invitational",
    sport: "Basketball",
    status: "Upcoming",
    startDate: "2026-08-05",
    endDate: "2026-08-20",
    teamsCount: 8,
    matchesScheduled: 15,
    matchesPlayed: 0,
    banner: "Basketball Showcase"
  }
];

export const mockTeams = [
  { id: "tm1", name: "Titan FC", code: "TFC", logo: "🛡️", group: "Group A", rank: 1 },
  { id: "tm2", name: "Apex United", code: "APX", logo: "⚡", group: "Group A", rank: 2 },
  { id: "tm3", name: "Stellar Rangers", code: "STR", logo: "✨", group: "Group A", rank: 3 },
  { id: "tm4", name: "Vanguard FC", code: "VGD", logo: "🔥", group: "Group A", rank: 4 },
  { id: "tm5", name: "Nebula City", code: "NBL", logo: "🌌", group: "Group B", rank: 1 },
  { id: "tm6", name: "Zenith Rovers", code: "ZTR", logo: "⛰️", group: "Group B", rank: 2 }
];

export const mockReferees = [
  { id: "ref1", name: "Marcus Oliver", experience: "FIFA Elite", matches: 45, nationality: "UK" },
  { id: "ref2", name: "Sophia Martinez", experience: "FIFA Panel", matches: 38, nationality: "Spain" },
  { id: "ref3", name: "Kenji Sato", experience: "AFC Pro", matches: 52, nationality: "Japan" }
];

export const mockVenues = [
  { id: "vn1", name: "SmartArena Main Dome", capacity: 65000, location: "Sector 4, Metropia" },
  { id: "vn2", name: "SmartArena Grand Court", capacity: 22000, location: "Sector 4, Metropia" },
  { id: "vn3", name: "North Outdoor Field", capacity: 15000, location: "Sector 2, Metropia" }
];

export const mockFixtures = [
  {
    id: "f1",
    tournamentId: "t1",
    homeTeam: "Titan FC",
    awayTeam: "Apex United",
    venue: "SmartArena Main Dome",
    date: "2026-07-18",
    time: "18:30",
    status: "Live",
    round: "Group Stage"
  },
  {
    id: "f2",
    tournamentId: "t1",
    homeTeam: "Nebula City",
    awayTeam: "Zenith Rovers",
    venue: "SmartArena Main Dome",
    date: "2026-07-18",
    time: "21:00",
    status: "Scheduled",
    round: "Group Stage"
  },
  {
    id: "f3",
    tournamentId: "t1",
    homeTeam: "Stellar Rangers",
    awayTeam: "Vanguard FC",
    venue: "North Outdoor Field",
    date: "2026-07-19",
    time: "17:00",
    status: "Scheduled",
    round: "Group Stage"
  }
];
