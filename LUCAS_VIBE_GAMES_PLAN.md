# Lucas's Vibe Games - 개인 게임 포트폴리오

## 1. 사이트 개요

### 컨셉
**"Lucas's Vibe Games"** - Lucas가 직접 제작한 chill한 게임들을 조회수 순으로 전시하는 게임 포트폴리오

### 브랜드 아이덴티티
- **슬로건**: "Good vibes only ✨"
- **분위기**: Chill, Relaxing, Laid-back
- **컬러**: Cyan → Purple → Pink 그라데이션

### 특징
- **단일 서버**: 모든 게임이 하나의 Next.js 앱에서 동작
- **자체 제작 게임만** 전시
- **조회수 순** 정렬로 인기 게임 강조
- **광고 기반** 수익화

---

## 2. 프로젝트 구조

### 통합된 구조 (단일 서버)
```
/Users/yujeongsang/GameProject/
├── apps/
│   └── web/                        # 메인 앱 (포털 + 게임)
│       └── src/
│           ├── app/
│           │   ├── page.tsx        # 홈 (게임 목록)
│           │   └── play/
│           │       └── code-empire/    # 게임 라우트
│           │           ├── page.tsx
│           │           └── _components/  # 게임 컴포넌트
│           ├── components/         # 포털 컴포넌트
│           ├── game/               # 게임 로직 (store, data, types)
│           └── lib/                # 유틸리티
│
├── packages/
│   └── shared/                     # 공유 타입
│
├── pnpm-workspace.yaml
├── package.json
└── LUKES_GAMES_PLAN.md
```

### 실행 명령어
```bash
# 개발 서버 (모든 게임 포함)
pnpm dev              # http://localhost:3000

# 빌드
pnpm build

# 프로덕션 실행
pnpm start
```

---

## 3. 라우트 구조

```
/                       # 홈 - 조회수 순 게임 목록
├── /play/code-empire   # Code Empire 게임
├── /play/dungeon-idle  # (예정) Dungeon Idle
├── /play/farm-tycoon   # (예정) Farm Tycoon
└── /about              # 개발자 소개
```

---

## 4. 새 게임 추가 방법

### 1. 게임 라우트 생성
```bash
mkdir -p apps/web/src/app/play/[game-name]/_components
```

### 2. 게임 컴포넌트 작성
```
apps/web/src/app/play/[game-name]/
├── page.tsx           # 게임 페이지
└── _components/       # 게임 전용 컴포넌트
    └── Game.tsx
```

### 3. 게임 데이터 등록
`apps/web/src/lib/games.ts`에 게임 정보 추가:
```typescript
{
  id: 'game-name',
  slug: 'game-name',
  title: 'Game Title',
  url: '/play/game-name',
  embedType: 'internal',
  // ...
}
```

---

## 5. 현재 게임 목록

| 게임 | 상태 | 경로 | 설명 |
|------|------|------|------|
| Code Empire | ✅ 완료 | /play/code-empire | 테크 스타트업 아이들 |
| Dungeon Idle | 🔜 예정 | /play/dungeon-idle | 던전 탐험 RPG |
| Farm Tycoon | 🔜 예정 | /play/farm-tycoon | 농장 경영 |

---

## 6. 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand (게임별)
- **Numbers**: decimal.js (큰 숫자 처리)
- **Deployment**: Vercel

---

## 7. 장점 (단일 서버)

| 이전 (분리 서버) | 현재 (단일 서버) |
|-----------------|-----------------|
| 각 게임별 별도 포트 | 단일 포트 (3000) |
| iframe 임베드 | 직접 라우트 렌더링 |
| 여러 번 빌드 필요 | 한 번 빌드 |
| 배포 복잡 | Vercel 단일 배포 |
| CORS 이슈 가능 | 없음 |

---

## 8. 배포

```bash
# Vercel CLI
vercel --prod

# 또는 GitHub 연동
# 1. GitHub에 push
# 2. Vercel에서 자동 배포
```

### 환경 변수
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX    # Google Analytics
NEXT_PUBLIC_SITE_URL=https://lukesgames.com
```

---

## 9. 수익화

| 위치 | 형식 | 예상 eCPM |
|------|------|-----------|
| 홈페이지 | 배너 (728x90) | $1-2 |
| 게임 내 | 리워드 비디오 | $15-25 |

**목표**: DAU 1,000명 → $30-50/day

---

## 요약

**Luke's Games**는 단일 Next.js 앱으로:
- 🎮 모든 게임을 `/play/[slug]` 라우트로 제공
- 📊 조회수 순 정렬
- 🚀 단일 빌드, 단일 배포
- 💰 광고 기반 수익화

현재 상태: **✅ 빌드 성공, 배포 준비 완료**
