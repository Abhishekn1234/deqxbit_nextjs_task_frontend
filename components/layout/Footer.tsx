import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
                LM
              </div>

              <span className="text-xl font-bold text-white">LocalMeet</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              Discover local meetups, connect with people around you, and create
              experiences that bring your community together.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex h-9 items-center rounded-full border border-slate-800 bg-slate-900 px-4 text-xs text-slate-400">
                Discover
              </span>

              <span className="inline-flex h-9 items-center rounded-full border border-slate-800 bg-slate-900 px-4 text-xs text-slate-400">
                Connect
              </span>

              <span className="inline-flex h-9 items-center rounded-full border border-slate-800 bg-slate-900 px-4 text-xs text-slate-400">
                Meet
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Explore</h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/events"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Browse Events
                </Link>
              </li>

              <li>
                <Link
                  href="/events/create"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Create Event
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © 2026 LocalMeet. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">Built for local communities.</p>
        </div>
      </div>
    </footer>
  );
}