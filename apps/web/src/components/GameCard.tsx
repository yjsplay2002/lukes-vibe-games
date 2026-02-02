import Link from 'next/link';

interface GameCardProps {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  viewCount: number;
  playCount: number;
  rating: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export function GameCard({
  slug,
  title,
  description,
  thumbnail,
  category,
  viewCount,
  playCount,
  rating,
  isNew,
  isFeatured,
}: GameCardProps) {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Link href={`/play/${slug}`} className="group block">
      <div className="relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 
                    hover:border-violet-500/50 active:border-violet-500/50 transition-all hover:shadow-lg hover:shadow-violet-500/10 active:shadow-lg active:shadow-violet-500/10
                    hover:-translate-y-1 active:scale-[0.98]">
        <div className="relative aspect-video bg-slate-700">
          <div className="absolute inset-0 flex items-center justify-center text-6xl">
            🎮
          </div>
          
          {(isNew || isFeatured) && (
            <div className="absolute top-2 left-2 flex gap-2">
              {isNew && (
                <span className="px-2 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                  NEW
                </span>
              )}
              {isFeatured && (
                <span className="px-2 py-1 bg-violet-500 text-white text-xs font-medium rounded-full">
                  FEATURED
                </span>
              )}
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent 
                        opacity-30 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex items-center justify-center">
            <span className="px-6 py-2 bg-violet-500 rounded-full font-medium 
                           transform translate-y-2 group-hover:translate-y-0 group-active:translate-y-0 transition-transform active:scale-95">
              Play Now
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg group-hover:text-violet-400 group-active:text-violet-400 transition-colors line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center gap-1 text-yellow-400 text-sm shrink-0">
              <span>★</span>
              <span>{rating.toFixed(1)}</span>
            </div>
          </div>

          <p className="text-sm text-slate-400 line-clamp-2 mb-3">
            {description}
          </p>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="px-2 py-1 bg-slate-700/50 rounded-full capitalize">
              {category}
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
                {formatNumber(viewCount)}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                </svg>
                {formatNumber(playCount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
