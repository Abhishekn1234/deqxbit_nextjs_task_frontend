"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useEvents } from "@/hooks/useevents";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { formatDate } from "@/components/utils/formatdate";

export default function EventsList() {
  const { events, loading, error, getAllEvents } = useEvents();

  useEffect(() => {
    getAllEvents();
  }, [getAllEvents]);

 

  if (loading) {
    return (
      <section className="min-h-[60vh] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-[60vh] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[50vh] max-w-md items-center justify-center">
          <div className="w-full rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">
              !
            </div>

            <h2 className="mt-4 text-lg font-semibold text-red-900">
              Unable to load events
            </h2>

            <p className="mt-2 text-sm leading-6 text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => getAllEvents()}
              className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            LocalMeet
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Discover Events
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Find local meetups, connect with people, and join experiences
            happening around you.
          </p>
        </div>

        <Link
          href="/events/create"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          + Create Event
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
            📅
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">No events yet</h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            There are no meetups available right now. Create the first event and
            bring your community together.
          </p>

          <Link
            href="/events/create"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Create First Event
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-900">
                {events.length}
              </span>{" "}
              {events.length === 1 ? "event" : "events"} found
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="relative flex h-36 items-end overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 p-6">
                  <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
                  <div className="absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-white/10" />

                  <div className="relative">
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      Local Meetup
                    </span>

                    <p className="mt-2 text-sm font-medium text-indigo-100">
                      {formatDate(event.startDateTime)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="line-clamp-2 text-xl font-bold text-slate-900 transition group-hover:text-indigo-600">
                    {event.title}
                  </h2>

                  {event.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                      {event.description}
                    </p>
                  )}

                  <div className="mt-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        📍
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Location
                        </p>

                        <p className="mt-0.5 line-clamp-2 text-sm font-medium text-slate-700">
                          {event.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        🕐
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Ends
                        </p>

                        <p className="mt-0.5 text-sm font-medium text-slate-700">
                          {formatDate(event.endDateTime)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <Link
                      href={`/events/${event.id}`}
                      className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white"
                    >
                      View Event
                      <span className="ml-2 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}