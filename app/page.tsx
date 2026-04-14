import WaitlistForm from './components/WaitlistForm';

export default function Home() {
  return (
    <>
      {/* ── Navigation ────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-semibold text-slate-900 text-lg">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-white text-xs font-bold">
              B
            </span>
            Beacon
          </a>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hidden sm:inline hover:text-slate-900 transition-colors">
              Features
            </a>
            <a href="#waitlist" className="hidden sm:inline hover:text-slate-900 transition-colors">
              Early access
            </a>
            {/* External link to PreLaunch Waitlist — the tool powering this waitlist */}
            <a
              href="https://prelaunchwaitlist.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-500 px-4 py-1.5 text-white font-medium hover:bg-brand-600 transition-colors"
            >
              Get started free
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* ── Hero ────────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-5xl px-6 py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <span className="inline-block rounded-full bg-brand-50 px-4 py-1 text-sm font-medium text-brand-700 mb-6">
              Currently in early access
            </span>

            <h1 className="text-balance text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl leading-tight mb-6">
              Know the moment
              <br className="hidden sm:block" />
              something breaks
            </h1>

            <p className="text-balance text-xl text-slate-500 mb-10 leading-relaxed">
              Beacon gives your indie SaaS a beautiful, hosted status page with real-time incident
              alerts — so your users always know what&#39;s happening, not guessing.
            </p>

            {/*
              PreLaunch Waitlist embed.
              WaitlistForm loads the SDK via Next.js <Script strategy="afterInteractive">
              and calls PLW.init() via the onLoad prop.
              Replace YOUR_PROJECT_ID in app/components/WaitlistForm.tsx.
              Docs: https://prelaunchwaitlist.com/docs/embed/#platform-nextjs
            */}
            <WaitlistForm />
          </div>
        </section>

        {/* ── Social proof bar ────────────────────────────────────────── */}
        <div className="border-y border-slate-100 bg-slate-50 py-6">
          <p className="text-center text-sm text-slate-500">
            Trusted by indie makers building the next generation of tools
          </p>
        </div>

        {/* ── Features ────────────────────────────────────────────────── */}
        <section id="features" className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-slate-900 mb-4">
            Everything a small team needs
          </h2>
          <p className="text-center text-lg text-slate-500 mb-14 max-w-xl mx-auto">
            Status pages used to require DevOps know-how and a dedicated server. Beacon changes
            that.
          </p>

          <div className="grid gap-8 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 text-xl">
                ⚡
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Real-time alerts</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                The moment an incident is posted, your subscribers get notified — no polling, no
                delay. Keep users informed before they open a support ticket.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 text-xl">
                🎨
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Fully branded pages</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Custom domain, your logo, your colours. Visitors never see our branding — just a
                clean, professional status page that matches your product.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 text-xl">
                🔧
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Zero infrastructure</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                No servers to manage, no cron jobs to babysit. Beacon is fully hosted so you can
                ship faster and focus on building your actual product.
              </p>
            </div>
          </div>
        </section>

        {/* ── Final CTA ───────────────────────────────────────────────── */}
        <section className="bg-brand-500 py-20 text-white text-center">
          <div className="mx-auto max-w-2xl px-6">
            <h2 className="text-3xl font-bold mb-4">Be first through the door</h2>
            <p className="text-brand-100 text-lg mb-8">
              We&#39;re rolling out access in waves. Get on the list now and you&#39;ll be among
              the first to flip the switch.
            </p>
            <a
              href="#waitlist"
              className="inline-block rounded-xl bg-white px-8 py-3 font-semibold text-brand-600 hover:bg-brand-50 transition-colors shadow-sm"
            >
              Grab your spot →
            </a>
          </div>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-100 py-10">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <span>© 2026 Beacon. All rights reserved.</span>
          <span>
            Waitlist powered by{' '}
            <a
              href="https://prelaunchwaitlist.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-600 transition-colors"
            >
              PreLaunch Waitlist
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
