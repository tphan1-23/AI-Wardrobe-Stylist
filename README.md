# AI Wardrobe Stylist (DressWell)

A web and phone app that digitizes your closet from photos, tags every garment with AI vision, and suggests a daily
outfit based on the weather, what is clean, and your personal style.

> Capstone project for CSCI 4397 / 6397 *Software Engineering with AI* (Fall 2026).
> Team: **Manuel Edwardo De La Rosa Modesto** (tech lead, AI logic) and **Thanh Phan** (product, auth, UI, plumbing).

## Try the app

### **[Open DressWell: ai-wardrobe-stylist-beta.vercel.app](https://ai-wardrobe-stylist-beta.vercel.app/)**

The finished app runs in your browser, with nothing to install. It is designed for a phone, so on a computer it appears
as a narrow column in the middle of the page.

1. Open the link in Chrome, Edge or Firefox.
2. Log in with email and password, using the demo account sent with our submission or your own new account. For a new
   account, open the link in the confirmation email (check your spam folder).
3. Follow the [five-minute tour](docs/TRY-IT.md#a-five-minute-tour). A new account starts with an empty closet, so add
   at least a top and a bottom (or a dress) and a pair of shoes to get an outfit.

You can also run it on your own computer or on an Android phone: see [docs/TRY-IT.md](docs/TRY-IT.md). For a
screen-by-screen explanation, see the [user guide](docs/user-guide.md).

## The problem

People wear a small fraction of what they own. Remembering what is clean, what matches, and what has not been worn
lately is hard, so mornings are slow and clothes sit unused.

## What it does

- **Add clothes from photos.** AI suggests a crop and the tags (type, colors, seasons, warmth); you review and correct
  them before saving.
- **Get a daily outfit.** A top, bottom and shoes, or a dress and shoes, chosen from the weather, what is clean, what
  you wore recently and your taste. A jacket or hoodie is added when it is cool or rainy. **New outfit** gives another.
- **Teach it your style.** A short quiz sets the starting point; thumbs up and down and **Style Swipe** refine it.
- **Manage your closet.** Mark clothes clean or dirty (wearing an outfit sends it to the laundry, except shoes, jackets
  and coats), keep favorites, and look back over the last 7 days.
- **Share if you want to.** Closets are personal; an optional household lets members view, but not change, each other's
  clothes.
- **Control your account.** Email sign-up with password reset, Google sign-in, and deletion of your account and data.

## How it is built

All free tier, with one documented exception (Gemini billing, decision D20).

- **App:** one Expo (React Native) + TypeScript codebase. The web build is hosted on Vercel; the same app runs on a
  phone through Expo Go.
- **Backend:** Supabase (Postgres with Row Level Security, Auth, private file Storage). There is no custom server.
- **Server logic:** Supabase Edge Functions (Deno) over pure, unit-tested TypeScript modules
  - `analyze-garment`: a Gemini vision model tags a photo
  - `generate-outfit`: rule-based scoring blended with a learned preference vector
  - `update-preferences`: turns thumbs up/down into preference updates
  - `delete-account`: removes a user's account and data
- **Security:** row-level security on every table, a private photo bucket, and database functions that only signed-in
  users can call (reviewed with Supabase's security advisor). Gemini and weather keys stay on the server.
- **Weather:** OpenWeatherMap
- **Tests / CI:** Vitest with an 80% coverage gate, `tsc` type check, GitHub Actions

```
Expo app (browser on Vercel, or phone) --> Supabase: Postgres + Auth + Storage
                                               '--> Edge Functions --> Gemini (tagging), OpenWeatherMap (weather)
```

More detail: [docs/architecture.md](docs/architecture.md) and [docs/api_endpoints.md](docs/api_endpoints.md).

## Repository layout

```
frontend/             Expo app (src/pages, components, hooks, services)
supabase/
  functions/          Edge functions; pure logic lives in _shared/
  migrations/         SQL schema, the source of truth for the database
tests/                Vitest unit tests for the shared logic and services
scripts/              Evaluation and end-to-end scripts (run against the real project)
eval/                 Hand-labelled data for measuring tagging accuracy
docs/                 Try-it guide, user guide, architecture, API, deployment and AI development
brain/                Team notes: decisions, work plan, AI tuning log
vercel.json           Web build and hosting settings
CLAUDE.md             Shared context file for AI coding agents
usedPrompts.md        AI audit log (Manuel); usedPrompts-thanh.md (Thanh)
```

## Developer setup

To only try the app, use the link above. These steps are for running your own copy with your own Supabase project.

**Requirements:** Node.js 22, a Supabase project, a Gemini API key, an OpenWeatherMap key, and a web browser or the
Expo Go app on a phone.

```bash
git clone https://github.com/tphan1-23/AI-Wardrobe-Stylist
cd AI-Wardrobe-Stylist
npm install                 # root: tests and type checking
cd frontend && npm install  # the app
```

1. **Configure.** Use `.env.example` as the list of variables (never commit real keys). The app reads
   `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` from `frontend/.env.local`. The edge functions need
   `GEMINI_API_KEY` and `OPENWEATHER_API_KEY` as Supabase secrets (`supabase secrets set ...`), never in the app.
2. **Database.** Apply the files in `supabase/migrations/` to your project in number order, `0001` to `0011` (SQL
   Editor, then `notify pgrst, 'reload schema';`).
3. **Deploy the functions.**
   `npx supabase functions deploy analyze-garment generate-outfit update-preferences delete-account --project-ref <ref>`
4. **Run the app.** From `frontend/`: `npx expo start --web` for a browser, or `npx expo start --tunnel -c` for a phone
   (on an iPhone, scan the QR code with the Camera; on Android, scan it in Expo Go). The tunnel is for a phone and
   laptop on different networks.

Hosting the web build, sign-in settings and rollback are covered in [docs/deployment.md](docs/deployment.md).

## Testing

```bash
npm run typecheck        # TypeScript, no emit
npm test                 # unit tests
npm run test:coverage    # unit tests with the 80% coverage gate (what CI runs)
```

779 unit tests, 100% of lines and functions on the measured code (the CI gate is 80%). Unit tests mock Gemini and the
weather API. Screens have no automated tests in this repository.

Other scripts: `scripts/e2e.ts` (AI path) and `scripts/e2e-household.ts` (household sharing and security rules) check
the **real deployed project** with throwaway accounts and clean up after themselves; their last recorded passes were
38 of 38 and 34 of 34 on 2026-11-06. `scripts/eval-tagging.ts` measures tagging accuracy against
`eval/tagging-labels.json` (`--strict` for first-choice labels only).

## How we use AI to build this

AI is part of how this project is built *and* part of the product:

- **Building:** Claude Code is our main development tool, used both in **VS Code** and in the **terminal**. A shared
  context file ([CLAUDE.md](CLAUDE.md)) and shared notes ([brain/](brain/)) keep every session aligned.
- **In the product:** Gemini tags garment photos; the outfit engine is deterministic, tested code, not a language model.
- **Accountability:** AI changes are verified (tests, mutation checks, real-project runs) and reviewed by a teammate.
  Each of us keeps a personal audit log of prompts, results and failures.

Full write-up: **[docs/ai-development.md](docs/ai-development.md)**.

## Documentation index

| Document | What it covers |
|---|---|
| [docs/TRY-IT.md](docs/TRY-IT.md) | How to try the app: browser, your computer, or Android |
| [docs/user-guide.md](docs/user-guide.md) | How to use the app, screen by screen |
| [docs/ai-development.md](docs/ai-development.md) | How we use AI tools to develop the app |
| [docs/architecture.md](docs/architecture.md) | System design, data model, core flows |
| [docs/api_endpoints.md](docs/api_endpoints.md) | Edge function requests, responses and errors, RPCs, access rules |
| [docs/deployment.md](docs/deployment.md) | Configuration, migrations, deploys, checks, rollback, safety rules |
| [brain/Work Plan.md](brain/Work%20Plan.md) | Status, roadmap, runbooks |
| [brain/AI Wardrobe - Requirements & Decisions.md](brain/AI%20Wardrobe%20-%20Requirements%20%26%20Decisions.md) | Decision log |
| [brain/AI Logic Ownership.md](brain/AI%20Logic%20Ownership.md) | AI evaluation and tuning log with metrics |
| [usedPrompts.md](usedPrompts.md), [usedPrompts-thanh.md](usedPrompts-thanh.md) | Individual AI audit logs |

## License

Course project; no license has been chosen yet.
