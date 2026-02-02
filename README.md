# Lucas's Vibe Games

Chill out with handcrafted idle & clicker games by Lucas. Good vibes only!

## 🎮 Features

- **Code Empire**: Build your tech startup into a global empire!
- More games coming soon!

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/lucas/lucas-vibe-games.git
cd lucas-vibe-games

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## 🌟 URL Structure

```
/                     # Homepage - Game listings
├── /play/code-empire  # Code Empire game
└── /about              # About Lucas
```

## 🎨 Design

- **Theme**: "Lucas's Vibe" - Chill, relaxing, good vibes only
- **Colors**: Cyan → Purple → Pink gradient
- **Dark mode**: Easy on the eyes for long gaming sessions
- **Responsive**: Mobile-first design

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand for game state management
- **Numbers**: decimal.js for big number calculations
- **Package Manager**: pnpm workspace

## 📱 Games

### Code Empire 🏢
- **Type**: Idle/Clicker
- **Theme**: Tech startup
- **Features**: 
  - 10 generators (intern → global network)
  - 15+ upgrades
  - Prestige/IPO system
  - Offline progress
  - Achievement system
  - Premium shop
  - Save/load functionality

## 🎯 Monetization

- **Revenue Target**: $30-50/day with 1,000 DAU
- **Methods**: 
  - Rewarded video ads (2x production boost)
  - Banner ads
  - Premium features (ad removal, time skips)
- **Platform**: Web (Vercel deployment ready)

## 📊 Development

```bash
pnpm dev              # Development server (port 3000)
pnpm build            # Production build
pnpm start            # Production preview
```

## 🚀 Deployment

```bash
# Deploy to Vercel
vercel --prod

# Environment variables needed:
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 🔧 Project Structure

```
lucas-vibe-games/
├── apps/web/              # Main portal application
│   ├── src/app/           # Next.js pages
│   ├── src/components/      # Reusable components
│   └── src/             # Utilities and types
└── packages/shared/         # Shared types and utilities
```

## 📄 License

MIT License - Feel free to learn from the code or contribute!

---

Good vibes only! ✨
