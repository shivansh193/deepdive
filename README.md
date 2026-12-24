# DeepDive — Daily Knowledge Chain Game

A daily word-connection game where you chain concepts together. The more creative (yet valid) the connection, the higher the score. Like Wordle, but for knowledge and lateral thinking.

## How It Works

1. **Start with today's topic** — Every day has a new starting word, same for everyone
2. **Chain connected words** — Type a word that connects to the previous one
3. **AI judges the connection** — Scores from 1-15 based on creativity
4. **Don't break the chain** — If AI finds no real connection, game over

### Scoring

| Points | Tier | Description |
|--------|------|-------------|
| 1-3 | Direct | Synonym, subcategory, obvious connection |
| 4-6 | Medium | Same domain, clearly related concept |
| 7-10 | Creative | Cross-domain, lateral thinking |
| 11-15 | Brilliant | Surprising but defensible knowledge leap |

### Example Chain

**Computers** → Silicon (+2) → Sand (+5) → Beaches (+8) → Erosion (+12)

## Features

- **Daily Challenge** — Date-seeded starting word, same for everyone
- **AI-Judged Scoring** — GPT-4o-mini judges connections with explanations
- **Visual Chain** — Color-coded cards showing each link with connection scores
- **Free Play** — Practice with any starting word
- **Stats Tracking** — Current streak, best chain, average score
- **Share Card** — Copy a shareable summary of your chain
- **Dark Mode** — Full light/dark theme support
- **Mobile Responsive** — Works on all screen sizes
- **Fallback Mode** — Works without API key using domain-based heuristics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS + custom CSS
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-4o-mini (with intelligent fallback)
- **Storage**: localStorage for stats and game history
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Optional | For AI-powered connection judging. Works without it using fallback heuristics. |

## AI Usage

DeepDive uses AI (OpenAI GPT-4o-mini) to judge the connection between consecutive words in the chain. The AI:

- Evaluates whether a real, defensible connection exists between two concepts
- Scores the creativity of the connection (1-15 points)
- Provides a one-sentence explanation of the connection it found
- Determines if the chain should break (no valid connection)

The AI prompt encourages generosity — if any real connection exists, it's valid. The game rewards creative, cross-domain thinking over obvious associations.

When no API key is set, a domain-based fallback system categorizes words into knowledge domains (tech, nature, science, art, food, history, materials) and scores based on shared/different domains.

## Real-World Impact

DeepDive promotes:
- **Lateral thinking** — Players learn to find unexpected connections between concepts
- **Knowledge breadth** — Success requires knowing a little about a lot of domains
- **Daily learning habit** — The daily challenge format builds consistent engagement
- **Social learning** — Sharing chains exposes others to creative connections they hadn't considered

## Project Structure

```
src/
  app/
    layout.tsx          — Root layout with metadata
    page.tsx            — Main page with all views
    globals.css         — Full design system
    api/judge/route.ts  — AI connection judging endpoint
  components/
    GameBoard.tsx       — Main game component
    ChainLink.tsx       — Individual chain link card
    StatsPanel.tsx      — Player statistics
  lib/
    game.ts             — Game logic, scoring, storage
```

## License

MIT
