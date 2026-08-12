"use client";

import Link from "next/link";
import { useAuthStore } from "@/core/authstore";

export default function Home() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Discover what&apos;s happening near you
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              Meet people.
              <span className="block text-indigo-400">Join experiences.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              LocalMeet makes it simple to discover local events, connect with
              people, and let organizers know whether you&apos;re going.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              
             

              {isAuthenticated ? (
                <>
                 <Link
                href="/events"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
              >
                Explore Events
              </Link>
                <Link
                  href="/events/create"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Create an Event
                </Link>
                </>
              ) : (
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {isAuthenticated && user && (
            <div className="mb-12 rounded-2xl border border-indigo-100 bg-indigo-50 p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-600">
                    Welcome back
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {user.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Ready to discover your next meetup?
                  </p>
                </div>

                <Link
                  href="/events"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Browse Events
                </Link>
              </div>
            </div>
          )}

          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              How it works
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Everything you need for local meetups
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Create events, discover what others are organizing, and RSVP with
              just a few clicks.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              number="01"
              title="Discover Events"
              description="Browse local meetups and find events that match your interests."
            />

            <FeatureCard
              number="02"
              title="Create a Meetup"
              description="Have something in mind? Create your own event and invite the community."
            />

            <FeatureCard
              number="03"
              title="RSVP"
              description="Mark yourself as going, maybe, or declined and see who's attending."
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Ready to meet your community?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Explore events happening around you or create your own meetup today.
          </p>

          <div className="mt-7">
            {isAuthenticated && (
               <Link
              href="/events"
              className="inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              View All Events
            </Link>
            )}
            
          </div>
        </div>
      </section>
    </main>
  );
}

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
}

function FeatureCard({ number, title, description }: FeatureCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
        {number}
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}