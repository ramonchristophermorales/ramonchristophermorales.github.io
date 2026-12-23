// Scoring rules for the arcade version of the portfolio.
// Keys look like "quest:pim" — the part before the colon picks the points.
export const points = {
  start: 100,
  level: 50,
  quest: 150,
  stage: 50,
  skill: 10,
  review: 25,
  contact: 500,
} as const;

export const achievements = [
  { id: 'start', name: 'Player 1 ready', desc: 'Start from the title menu' },
  { id: 'quest', name: 'First quest', desc: 'Open a project' },
  { id: 'quests', name: 'Every quest read', desc: 'Open every project' },
  { id: 'bugs', name: 'Bug squasher', desc: 'Score 250+ in Bug Hunt' },
  { id: 'bugs2', name: 'Zero bugs in prod', desc: 'Score 600+ in Bug Hunt' },
  { id: 'career', name: 'Career mode', desc: 'Open every job' },
  { id: 'skills', name: 'Skill tree maxed', desc: 'Unlock every skill' },
  { id: 'explorer', name: 'Explorer', desc: 'Visit every section' },
  { id: 'hire', name: 'Final boss', desc: 'Get in touch' },
] as const;

// The visitor's rank: lowest score for each, in ascending order. Not job titles, so nobody reads them as Ramon's level.
export const ranks = [
  { min: 0, name: 'Recruit' },
  { min: 400, name: 'Scout' },
  { min: 1200, name: 'Explorer' },
  { min: 2000, name: 'Adventurer' },
  { min: 2800, name: 'Champion' },
  { min: 3600, name: 'Legend' },
] as const;

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
