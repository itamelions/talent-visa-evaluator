# Contributing to Talent Visa Evaluator

Thanks for your interest in contributing. Here's how to get started.

## Setup

```bash
git clone <repo-url>
cd talent-visa-evaluator
npm install
cp .env.example .env
# Add at least one API key to .env
npm run dev
```

## Development workflow

1. Create a branch for your change: `git checkout -b feature/your-feature`
2. Make your changes
3. Run `npm run build` to verify TypeScript and build pass
4. Open a pull request

## What to work on

- **Add a new field** — each endorsing body (Royal Society, British Academy, Arts Council England, etc.) has its own criteria. See `src/fields/` and the README for instructions.
- **Improve system prompts** — prompts live in `src/lib/system-prompt.ts` and `src/fields/*/system-prompt.ts`. Better prompts produce better evaluations.
- **Questions** — improve the structured question sets in each field's question files.
- **UI polish** — the design system lives in `src/app/globals.css` and the components are in `src/components/`.

## Code style

- TypeScript everywhere — no implicit `any`
- Tailwind CSS v4 for styling (CSS-based config, no `tailwind.config.js`)
- Design tokens: `ink` (#14161F), `paper` (#F6F5F1), `surface` (#FFF), `cobalt` (#2B4FC7), `line` (rgba(20,22,31,0.09))
- Fonts: Fraunces (serif headings), IBM Plex Sans (body), IBM Plex Mono (labels/buttons)
- All bordered elements use `rounded-[4px]`
- Buttons: primary → `bg-ink text-paper hover:bg-cobalt`, ghost → `border-line text-ink/60`

## Security

- Never commit API keys — they belong in `.env` (see `.env.example`)
- The `/api/evaluate` endpoint includes input sanitization and rate limiting
- All AI API calls use dedicated API routes (no client-side API key exposure)

## Code of Conduct

This project follows the [Contributor Covenant](./CODE_OF_CONDUCT.md). Please read it before participating.
