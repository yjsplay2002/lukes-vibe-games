export interface Game {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  category: GameCategory;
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

export type GameCategory = 
  | 'idle'
  | 'clicker' 
  | 'incremental'
  | 'rpg'
  | 'tycoon'
  | 'merge'
  | 'puzzle'
  | 'adventure';

export interface GameStats {
  totalViews: number;
  totalPlays: number;
  averagePlayTime: number;
  lastPlayed?: Date;
}

export interface UserProgress {
  userId: string;
  gameId: string;
  saveData: Record<string, unknown>;
  playTime: number;
  lastPlayed: Date;
  achievements: string[];
}
