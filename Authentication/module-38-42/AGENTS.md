<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# practice-m7

Next.js 16.3.6 (App Router, Turbopack) + React 19 app named `nextjs-better-auth`; plain JavaScript, no TypeScript. Auth is Better Auth v1.7.x + MongoDB. No test suite, no CI, no lint/format/test task runner — verify with `npm run lint` then `npm run build`. `CLAUDE.md` is just `@AGENTS.md`; keep the managed `nextjs-agent-rules` block above intact (see the block itself; `next dev` re-adds/upserts it, content outside the markers is preserved).

Note: `README.md` is stock create-next-app boilerplate and is inaccurate — app dir is `src/app` (not `app`, page is `src/app/page.js`), npm + `package-lock.json`, no yarn/pnpm/bun. Trust `package.json` and `node_modules/next/dist/docs/`.

## Commands

- `npm run dev` — dev server (http://localhost:3000); `npm run build` — production build; `npm run start`; `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`, `eslint-config-next`, `.next/out/build` ignored). No format/test/typecheck scripts.
- `npm run build` succeeds without any env (verified). `src/lib/auth.js` constructs `new MongoClient(process.env.BETTER_AUTH_MONGO_URI || "mongodb://127.0.0.1:27017")` at module load — no explicit `connect()`. No live MongoDB needed for build; **MongoDB must be reachable at runtime** or session checks/auth fail (`mongod` binary is installed; nothing listens on 27017 by default). A real run should set `BETTER_AUTH_SECRET` (see warnings below).

## Environment

Local `.env` exists (not committed; no `.env.example`); no secrets committed. Next auto-loads `.env*`. Variables read by app code (`src/lib/auth.js`) and Better Auth:

- `BETTER_AUTH_MONGO_URI` — MongoDB connection string; if unset/empty, `src/lib/auth.js` falls back to `mongodb://127.0.0.1:27017`. DB name is hardcoded `nextJS-better-auth-social-db`, ignoring any path in the URI. Build doesn't need it; runtime auth does.
- `BETTER_AUTH_SECRET` — Better Auth session secret; falls back to `AUTH_SECRET`, else insecure default `better-auth-secret-12345678901234567890` and logs `BetterAuthError: You are using the default secret` (build still succeeds; don't rely on it).
- `BETTER_AUTH_URL` — base URL; if unset, warns `Base URL is not set...` and derives origin from request; OAuth callbacks/redirects may break. `basePath` defaults to `/api/auth`.
- Google social (optional): `BETTER_AUTH_GOOGLE_CLIENT_ID`, `BETTER_AUTH_GOOGLE_CLIENT_SECRET`.
- GitHub social (optional): `BETTER_AUTH_GITHUB_CLIENT_ID`, **`BETTER_AUTH_GITHUB_SECRET`** — note `SECRET`, not `BETTER_AUTH_GITHUB_CLIENT_SECRET`. Missing credentials only log `Social provider ... missing clientId or clientSecret`.
- `RESEND_API_KEY` — optional; password-reset email silently no-ops when unset (`if (!resend) return;`). Sender is hardcoded `Acme <onboarding@resend.dev>`. Email verification is commented out (`requireEmailVerification`, `sendVerificationEmail`); password reset sends `${url}` link via Resend.
- Never commit or print `.env` secrets.

## Architecture

- `src/app/` App Router. Alias `@/*` → `./src/*` (`jsconfig.json`). `reactCompiler: true` (`babel-plugin-react-compiler`, `next.config.mjs`); no other Next config. Styling: Tailwind CSS v4 via `@tailwindcss/postcss`, no Tailwind config file; `src/app/globals.css` `@import "tailwindcss"` + `@import "@heroui/styles"`; UI library HeroUI v3 `@heroui/react` (`Toast.Provider`, `Form`/`TextField`, etc.), icons `@gravity-ui/icons`; fonts Geist. Root layout renders `<Toast.Provider/>` + `<Navbar/>` + `<main>`.
- Auth server: `src/lib/auth.js` — `betterAuth({ emailAndPassword: { enabled: true, sendResetPassword }, socialProviders: { google, github }, database: mongodbAdapter(db, { client }) })`; MongoClient created at module load (URI `process.env.BETTER_AUTH_MONGO_URI || "mongodb://127.0.0.1:27017"`), no explicit `connect()`. Client: `src/lib/auth-client.js` `createAuthClient()` re-exporting `signIn, signUp, signOut, updateUser, requestPasswordReset, resetPassword, useSession`.
- API: `src/app/api/auth/[...all]/route.js` — `export const { POST, GET } = toNextJsHandler(auth)` at `/api/auth/*`.
- `src/proxy.js` — Next 16 renamed middleware→**proxy**; exports `proxy(request)` + `config.matcher`. Currently guards only `/dashboard` and `/profile`, redirecting unauthenticated users to `/sign-in` via `auth.api.getSession({ headers: await headers() })`. Other routes are public; auth-form routes are in route group `(auth)`.
- Route group `src/app/(auth)/` adds no URL segment: `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, `/profile`. `reset-password` reads `?token=`, client component `reset-password-form.jsx` uses `useSearchParams`, wrapped in `<Suspense>`. `/profile` is a protected client form calling `updateUser({ name })`. `/dashboard` is protected, content is a stub. `/forgot-password` calls `requestPasswordReset({ email, redirectTo: '/reset-password' })`; `resetPassword({ newPassword, token })`.
- Page composition `src/app/page.js` (`page.js`, not `.jsx`) renders its own `<main>` + `<nav>` inside layout's `<Navbar>` + `<main>`.

## Known rough edges (verified, not necessarily to preserve)

- `src/app/components/Navbar.jsx` profile link is `/src/app/(auth)/profile` (broken; should be `/profile`); it also links nonexistent `/services` and `/settings`. Landing page links `/about`, `/privacy`, `/terms` which don't exist. `Navbar` has `console.log('user session in Navbar', session)` noise; auth pages log form data. `reset-password` shows success toast without checking `resData`.
- Layout `metadata` title is stock "Create Next App". `/dashboard` body is `Dashing Page`.
