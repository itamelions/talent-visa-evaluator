# Talent Visa Evaluator

An open-source AI-powered tool that simulates the UK Global Talent Visa endorsement process. Answer structured questions about your career and receive a dual-route evaluation (Exceptional Talent and Exceptional Promise) modelled on the actual Tech Nation and endorsing body criteria.

## Features

- **Dual-route evaluation** — assesses you against both Exceptional Talent and Exceptional Promise criteria, then recommends the stronger route
- **Multi-provider AI** — works with Claude, DeepSeek, or OpenAI (configurable via `EVAL_PROVIDER`)
- **Career profiling** — determines your appropriate career stage before assessment begins
- **Field-specific questions** — currently supports Digital Technology with extensible architecture for additional fields
- **Structured reports** — section scores, evidence gaps, endorsement likelihood, and actionable recommendations
- **PDF export** — download your full assessment report as a PDF
- **Privacy-first** — no sign-up, no accounts, no data stored

## Quick Start

```bash
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Copy `.env.example` to `.env` and configure:

| Variable | Description | Default |
|---|---|---|
| `EVAL_PROVIDER` | AI provider: `claude`, `deepseek`, or `openai` | `claude` |
| `EVAL_MODEL` | Override the default model | provider default |
| `ANTHROPIC_API_KEY` | Claude API key (required if using `claude`) | — |
| `DEEPSEEK_API_KEY` | DeepSeek API key (required if using `deepseek`) | — |
| `OPENAI_API_KEY` | OpenAI API key (required if using `openai`) | — |

You only need the key for the provider you set in `EVAL_PROVIDER`.

## How It Works

1. **Select your professional field** — determines which endorsing body and criteria apply
2. **Career profiling** — a short questionnaire establishes your career stage
3. **Structured assessment** — answer evidence-based questions about your achievements (leadership, innovation, recognition, impact)
4. **AI evaluation** — your answers are sent to the AI with a field-specific system prompt modelled on the endorsing body's published criteria
5. **Dual-route report** — receive scores across dimensions, specific evidence gaps, improvement recommendations, and a route recommendation

## Architecture

```
src/
├── app/
│   ├── api/evaluate/    # POST endpoint — sends answers to AI provider
│   ├── globals.css      # Tailwind v4 + design tokens
│   ├── layout.tsx        # Root layout (fonts, theme)
│   └── page.tsx          # Main SPA orchestrating all phases
├── components/
│   ├── phase-card.tsx    # Shared card wrapper with affix strip
│   ├── intro-screen.tsx
│   ├── field-selector.tsx
│   ├── profiling-screen.tsx
│   ├── questions-preview.tsx
│   ├── question-screen.tsx
│   ├── reviewing-screen.tsx
│   └── results-screen.tsx
├── fields/              # Field definitions (questions, scoring, prompts)
│   ├── _shared/          # Generic builder for new fields
│   ├── digital-technology/
│   ├── academia/
│   └── ...               # Extensible — add new fields here
├── lib/
│   ├── pdf-generator.ts  # PDF report export (jsPDF)
│   ├── profiling.ts      # Career profiling logic
│   ├── questions.ts      # Question loading utilities
│   ├── security.ts       # Input sanitization, rate limiting
│   └── system-prompt.ts  # Default evaluation prompt
└── types/                # Shared TypeScript types
```

## Adding a New Field

1. Create a directory under `src/fields/` (e.g., `src/fields/your-field/`)
2. Export these files:
   - `index.ts` — field definition (name, icon, endorsing body, questions, system prompt, scoring weights)
   - `metadata.ts` — field metadata
   - `system-prompt.ts` — AI system prompt specific to the endorsing body
   - `scoring.ts` — scoring criteria weights
3. Register in `src/fields/registry.ts`
4. Optionally add field-specific questions: `common-questions.ts`, `talent-questions.ts`, `promise-questions.ts`

See `src/fields/digital-technology/` and `src/fields/_shared/generic.ts` for examples.

## Tech Stack

- [Next.js 16](https://nextjs.org) with App Router
- [React 19](https://react.dev)
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [jsPDF](https://github.com/parallax/jsPDF) (PDF export)

## Disclaimer

This tool is for **informational purposes only**. It does not constitute legal immigration advice and is not affiliated with, endorsed by, or connected to UK Visas and Immigration, Tech Nation, or any other endorsing body. Always consult a qualified immigration adviser before submitting a real application.

## License

MIT — see [LICENSE](./LICENSE) for details.
