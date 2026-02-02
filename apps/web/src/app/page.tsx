import { GameCard } from '@/components/GameCard';
import { getGamesSortedByViews, getFeaturedGames } from '@/lib/games';
import Link from 'next/link';

export default function Home() {
  const games = getGamesSortedByViews();
  const featuredGames = getFeaturedGames();

  return (
    <div className="min-h-screen">
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-600/20 via-purple-600/20 to-transparent" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 
                             bg-clip-text text-transparent">
                Lucas&apos;s Vibe Games
              </span>
            </h1>
            <p className="text-base md:text-xl text-slate-300 mb-6 md:mb-8">
              Chill out with handcrafted idle & clicker games.
              <br />
              Good vibes only. Free to play in your browser.
            </p>
            <div className="flex flex-col sm:flex-wrap sm:flex-row justify-center gap-3 sm:gap-4">
              <Link
                href="#games"
                className="px-8 py-4 min-h-[44px] bg-gradient-to-r from-cyan-500 to-purple-500 
                         rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Start Vibing
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 min-h-[44px] bg-slate-800 border border-slate-700 
                         rounded-full font-semibold hover:bg-slate-700 transition-colors"
              >
                About Lucas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {featuredGames.length > 0 && (
        <section className="py-12 bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span className="text-violet-400">★</span> Featured
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGames.map((game) => (
                <GameCard
                  key={game.id}
                  slug={game.slug}
                  title={game.title}
                  description={game.description}
                  thumbnail={game.thumbnail}
                  category={game.category}
                  viewCount={game.viewCount}
                  playCount={game.playCount}
                  rating={game.rating}
                  isNew={game.isNew}
                  isFeatured={game.isFeatured}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="games" className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">All Games</h2>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Sorted by views</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </div>
          </div>

          {games.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎮</div>
              <h3 className="text-xl font-semibold mb-2">No games yet</h3>
              <p className="text-slate-400">Games will appear here soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((game) => (
                <GameCard
                  key={game.id}
                  slug={game.slug}
                  title={game.title}
                  description={game.description}
                  thumbnail={game.thumbnail}
                  category={game.category}
                  viewCount={game.viewCount}
                  playCount={game.playCount}
                  rating={game.rating}
                  isNew={game.isNew}
                  isFeatured={game.isFeatured}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">More Vibes Coming Soon ✨</h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Always cooking up new chill games. Stay tuned for more relaxing experiences!
          </p>
        </div>
      </section>
    </div>
  );
}
