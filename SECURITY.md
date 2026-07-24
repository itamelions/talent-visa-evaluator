# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please **do not** open a public issue.

Email the project maintainers directly. We will respond as quickly as possible and work with you to assess and address the issue.

## API Key Security

This project uses third-party AI APIs (Claude, DeepSeek, OpenAI). Your API keys are:

- Stored in `.env` and never committed to the repository
- Only used server-side in `/api/evaluate` — never exposed to the client
- Never logged or stored in any database

Always ensure:
- `.env` is in your `.gitignore`
- You use `.env.example` as the public reference (no real keys)
- API keys have appropriate usage limits set in your provider dashboards

## Input Sanitization

The `/api/evaluate` endpoint applies:

- ANSI escape code stripping on AI responses
- Prompt injection detection on user-submitted answers
- Rate limiting per client IP
- Request body validation

User answers are wrapped in structured XML tags when sent to AI providers to
prevent prompt injection attacks.

## Dependencies

We use Dependabot/renovate-compatible version ranges. Keep dependencies updated:

```bash
npm audit
npm update
```

## Supported Versions

| Version | Supported |
|---|---|
| latest | ✅ |

Only the latest commit on `main` receives security fixes.
