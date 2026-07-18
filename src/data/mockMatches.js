export const mockMatches = [
  {
    id: "m1",
    homeTeam: "Titan FC",
    homeLogo: "🛡️",
    awayTeam: "Apex United",
    awayLogo: "⚡",
    homeScore: 2,
    awayScore: 1,
    time: "74'",
    sport: "Football",
    status: "Live",
    attendance: 58420,
    possession: { home: 54, away: 46 },
    shots: { home: 12, away: 8 },
    fouls: { home: 6, away: 9 },
    yellowCards: { home: 1, away: 2 },
    redCards: { home: 0, away: 0 },
    lineups: {
      home: [
        { number: 1, name: "Henderson (GK)", rating: 7.2 },
        { number: 4, name: "Silva (D)", rating: 6.8 },
        { number: 5, name: "Kompany (D)", rating: 7.5 },
        { number: 8, name: "Kroos (M)", rating: 8.1 },
        { number: 10, name: "Messi (F)", rating: 8.8 },
        { number: 9, name: "Haaland (F)", rating: 7.9 }
      ],
      away: [
        { number: 12, name: "Alisson (GK)", rating: 6.5 },
        { number: 3, name: "Van Dijk (D)", rating: 7.1 },
        { number: 6, name: "De Jong (M)", rating: 7.0 },
        { number: 7, name: "Mbappe (F)", rating: 8.0 },
        { number: 11, name: "Salah (F)", rating: 7.4 },
        { number: 17, name: "De Bruyne (M)", rating: 8.3 }
      ]
    },
    timeline: [
      { minute: 12, team: "home", type: "Goal", player: "Haaland", detail: "Assisted by Kroos" },
      { minute: 34, team: "away", type: "Yellow Card", player: "Van Dijk", detail: "Tactical Foul" },
      { minute: 42, team: "away", type: "Goal", player: "Mbappe", detail: "Penalty Kick" },
      { minute: 58, team: "home", type: "Goal", player: "Messi", detail: "Direct Free Kick" },
      { minute: 65, team: "home", type: "Yellow Card", player: "Silva", detail: "Rough Tackle" },
      { minute: 71, team: "away", type: "Substitution", player: "Salah Out, Diaz In", detail: "Tactical Change" }
    ]
  }
];
