"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useEvents } from "@/hooks/useevents";
import { useAuthStore } from "@/core/authstore";
import LoadingSpinner from "@/components/common/LoadingSpinner";

export default function EventsById() {
  const params = useParams();
  const router = useRouter();
  const eventId = Number(params.id);
  const user = useAuthStore((state) => state.user);

  const { event, loading, error, getEventById, deleteEvent } = useEvents();

  useEffect(() => {
    if (Number.isInteger(eventId) && eventId > 0) {
      getEventById(eventId);
    }
  }, [eventId, getEventById]);

 const handleDelete = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmed) {
    return;
  }

  try {
    await deleteEvent(eventId);

   
    router.replace("/events");
    router.refresh();
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to delete event";

    console.error("Delete event error:", error);
    window.alert(message);
  }
};

  if (loading) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4 py-16">
        <LoadingSpinner />
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            !
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Unable to load event
          </h1>

          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            type="button"
            onClick={() => router.push("/events")}
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Events
          </button>
        </div>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            !
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Event not found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            The event you&apos;re looking for doesn&apos;t exist.
          </p>

          <button
            type="button"
            onClick={() => router.push("/events")}
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Events
          </button>
        </div>
      </main>
    );
  }

  const startDate = new Date(event.startDateTime);
  const endDate = new Date(event.endDateTime);
  const isOwner = user?.id === event.createdBy;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="font-medium text-slate-500 transition hover:text-indigo-600"
            >
              Home
            </button>

            <span className="text-slate-300">/</span>

            <button
              type="button"
              onClick={() => router.push("/events")}
              className="font-medium text-slate-500 transition hover:text-indigo-600"
            >
              Events
            </button>

            <span className="text-slate-300">/</span>

            <span className="max-w-[160px] truncate font-semibold text-slate-900 sm:max-w-xs">
              {event.title}
            </span>
          </div>

          <button
            type="button"
            onClick={() => router.push("/events")}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
          >
            <span className="text-lg">←</span>
            All Events
          </button>
        </div>
      </nav>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
        >
          ← Go Back
        </button>

        {isOwner && (
          <div className="flex w-full gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => router.push(`/events/edit/${event.id}`)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:flex-none"
            >
              ✏️ Edit
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 shadow-sm transition hover:bg-red-50 sm:flex-none"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-6 py-10 sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
                Event
              </span>

              {isOwner && (
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur">
                  Your Event
                </span>
              )}
            </div>

            <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {event.title}
            </h1>

            <div className="mt-5 flex items-start gap-2 text-sm text-indigo-100">
              <span>📍</span>
              <span className="break-words">{event.location}</span>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                  📅
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Starts
                  </p>

                  <p className="mt-1 text-base font-bold text-slate-900">
                    {startDate.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <p className="text-sm text-slate-500">
                    {startDate.toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                  🏁
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Ends
                  </p>

                  <p className="mt-1 text-base font-bold text-slate-900">
                    {endDate.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <p className="text-sm text-slate-500">
                    {endDate.toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-slate-900">
              About this event
            </h2>

            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
              {event.description ||
                "No description has been provided for this event."}
            </p>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => router.push("/events")}
                className="w-full rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-550 sm:w-auto"
              >
                Browse Events
              </button>

              <button
                type="button"
                onClick={() => router.push(`/events/${event.id}/rsvp`)}
                className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 hover:shadow-md sm:w-auto"
              >
                RSVP to Event →
              </button>
            </div>
          </div>
        </div>
      </article>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => router.push("/events")}
          className="text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
        >
          ← Previous: Events
        </button>

        <button
          type="button"
          onClick={() => router.push(`/events/${event.id}/rsvp`)}
          className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
        >
          Continue to RSVP →
        </button>
      </div>
    </main>
  );
}