import Link from "next/link";

export default function Home() {
return (
<main className="min-h-screen bg-slate-950 text-white">
{/* Background */}
<div className="pointer-events-none fixed inset-0 overflow-hidden">
<div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />
<div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
<div className="absolute left-1/2 top-1/3 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-3xl" />
</div>

  {/* Navbar */}
  <nav className="relative border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-lg font-bold shadow-lg shadow-violet-500/20">
          ✦
        </div>

        <span className="text-lg font-bold tracking-tight">
          MyApp
        </span>
      </Link>

      {/* Navigation */}
      <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
        <Link
          href="/"
          className="text-white transition hover:text-violet-400"
        >
          Home
        </Link>

        <Link
          href="/dashboard"
          className="transition hover:text-white"
        >
          Dashboard
        </Link>

        <Link
          href="/about"
          className="transition hover:text-white"
        >
          About
        </Link>
      </div>

      {/* User */}
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-white">
            Welcome back
          </p>
          <p className="text-xs text-slate-500">
            Your account
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-violet-500/30 to-blue-500/30 text-sm font-semibold">
          U
        </div>
      </div>
    </div>
  </nav>

  {/* Hero */}
  <section className="relative">
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-6 py-20 lg:px-8">
      <div className="grid w-full items-center gap-16 lg:grid-cols-2">
        
        {/* Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />{`
            You're signed in`}
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Welcome to your{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              new experience.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Everything you need is right here. Explore your dashboard,
            manage your account, and get started with your next big idea.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:scale-[1.02] hover:shadow-violet-600/30"
            >
              Go to Dashboard
              <span className="ml-2">→</span>
            </Link>

            <Link
              href="/about"
              className="flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-7 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn more
            </Link>
          </div>

          {/* Small stats */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="mt-1 text-xs text-slate-500">
                Secure
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">24/7</p>
              <p className="mt-1 text-xs text-slate-500">
                Available
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">∞</p>
              <p className="mt-1 text-xs text-slate-500">
                Possibilities
              </p>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-10 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
            
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 pb-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>

              <div className="rounded-lg bg-white/5 px-4 py-1.5 text-xs text-slate-500">
                myapp.com
              </div>

              <div className="w-12" />
            </div>

            {/* Dashboard mockup */}
            <div className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="h-3 w-20 rounded bg-white/10" />
                  <div className="mt-2 h-6 w-40 rounded bg-white/10" />
                </div>

                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 h-8 w-8 rounded-lg bg-violet-500/20" />
                  <div className="h-4 w-14 rounded bg-white/10" />
                  <div className="mt-2 h-6 w-20 rounded bg-white/10" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 h-8 w-8 rounded-lg bg-blue-500/20" />
                  <div className="h-4 w-14 rounded bg-white/10" />
                  <div className="mt-2 h-6 w-20 rounded bg-white/10" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 h-8 w-8 rounded-lg bg-fuchsia-500/20" />
                  <div className="h-4 w-14 rounded bg-white/10" />
                  <div className="mt-2 h-6 w-20 rounded bg-white/10" />
                </div>
              </div>

              {/* Chart */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-3 w-24 rounded bg-white/10" />
                    <div className="mt-2 h-5 w-32 rounded bg-white/10" />
                  </div>

                  <div className="h-7 w-20 rounded-lg bg-violet-500/10" />
                </div>

                <div className="mt-6 flex h-32 items-end gap-2">
                  <div className="h-[35%] flex-1 rounded-t bg-violet-500/30" />
                  <div className="h-[50%] flex-1 rounded-t bg-violet-500/40" />
                  <div className="h-[42%] flex-1 rounded-t bg-violet-500/30" />
                  <div className="h-[70%] flex-1 rounded-t bg-violet-500/50" />
                  <div className="h-[58%] flex-1 rounded-t bg-blue-500/50" />
                  <div className="h-[85%] flex-1 rounded-t bg-blue-500/70" />
                  <div className="h-[72%] flex-1 rounded-t bg-violet-500/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating notification */}
          <div className="absolute -bottom-6 -left-8 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                ✓
              </div>

              <div>
                <p className="text-sm font-semibold">
                  All set!
                </p>
                <p className="text-xs text-slate-500">
                  Your account is ready
                </p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -right-5 -top-5 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-slate-300">
                Everything looks good
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Feature cards */}
  <section className="relative border-t border-white/10 bg-white/[0.02]">
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
          Everything you need
        </p>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Built for a better experience.
        </h2>

        <p className="mt-4 text-slate-400">
          Simple, fast, and designed to help you focus on what matters.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.05]">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-xl text-violet-400">
            ⚡
          </div>

          <h3 className="text-lg font-semibold">
            Fast & Simple
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Everything is designed to be quick, intuitive, and easy to
            use.
          </p>
        </div>

        <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
            🛡
          </div>

          <h3 className="text-lg font-semibold">
            Secure by default
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Your account and data are protected with modern
            authentication.
          </p>
        </div>

        <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-fuchsia-500/30 hover:bg-white/[0.05]">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-fuchsia-500/10 text-xl text-fuchsia-400">
            ✦
          </div>

          <h3 className="text-lg font-semibold">
            Made for you
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            A clean experience that gives you the tools you need without
            unnecessary complexity.
          </p>
        </div>
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="relative border-t border-white/10">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <p>© 2026 MyApp. All rights reserved.</p>

      <div className="flex gap-6">
        <Link
          href="/privacy"
          className="transition hover:text-white"
        >
          Privacy
        </Link>

        <Link
          href="/terms"
          className="transition hover:text-white"
        >
          Terms
        </Link>

        <Link
          href="/about"
          className="transition hover:text-white"
        >
          About
        </Link>
      </div>
    </div>
  </footer>
</main>


);
}