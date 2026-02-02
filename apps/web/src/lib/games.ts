export interface Game {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  tags: string[];
  url: string;
  embedType: 'internal' | 'iframe' | 'external';
  developer: string;
  releaseDate: string;
  viewCount: number;
  playCount: number;
  rating: number;
  ratingCount: number;
  isFeatured: boolean;
  isNew: boolean;
}

export const GAMES: Game[] = [
  {
    id: 'code-empire',
    slug: 'code-empire',
    title: 'Code Empire',
    description: 'Build your tech startup into a global empire! Hire developers, buy upgrades, and go public in this addictive idle game.',
    thumbnail: '/games/code-empire/thumbnail.png',
    category: 'idle',
    tags: ['idle', 'clicker', 'business', 'tech', 'startup'],
    url: '/play/code-empire',
    embedType: 'internal',
    developer: 'Lucas',
    releaseDate: '2024-01-30',
    viewCount: 1250,
    playCount: 890,
    rating: 4.5,
    ratingCount: 47,
    isFeatured: true,
    isNew: true,
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return GAMES.find(game => game.slug === slug);
}

export function getAllGames(): Game[] {
  return GAMES;
}

export function getGamesSortedByViews(): Game[] {
  return [...GAMES].sort((a, b) => b.viewCount - a.viewCount);
}

export function getFeaturedGames(): Game[] {
  return GAMES.filter(game => game.isFeatured);
}

export function getNewGames(): Game[] {
  return GAMES.filter(game => game.isNew);
}

export function incrementViewCount(slug: string): void {
  const game = GAMES.find(g => g.slug === slug);
  if (game) {
    game.viewCount++;
  }
}

export function incrementPlayCount(slug: string): void {
  const game = GAMES.find(g => g.slug === slug);
  if (game) {
    game.playCount++;
  }
}
