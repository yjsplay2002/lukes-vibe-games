import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'code-empire',
    slug: 'code-empire',
    title: 'Code Empire',
    description: 'Build your tech startup into a global empire! Hire developers, buy upgrades, and go public in this addictive idle game.',
    thumbnail: '/games/code-empire/thumbnail.png',
    category: 'idle',
    tags: ['idle', 'clicker', 'business', 'tech', 'startup'],
    url: '/games/code-empire',
    embedType: 'internal',
    developer: 'Luke',
    releaseDate: '2024-01-30',
    viewCount: 0,
    playCount: 0,
    rating: 4.5,
    ratingCount: 0,
    isFeatured: true,
    isNew: true,
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return GAMES.find(game => game.slug === slug);
}

export function getGamesByCategory(category: string): Game[] {
  return GAMES.filter(game => game.category === category);
}

export function getFeaturedGames(): Game[] {
  return GAMES.filter(game => game.isFeatured);
}

export function getGamesSortedByViews(): Game[] {
  return [...GAMES].sort((a, b) => b.viewCount - a.viewCount);
}

export function getNewGames(): Game[] {
  return GAMES.filter(game => game.isNew);
}
