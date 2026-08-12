"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useRSVP } from "@/hooks/usersvp";
import { RSVPStatus } from "@/entities/rsvpstatus";

export default function RSVPPage() {
  const params = useParams();
  const router = useRouter();

  // Next.js dynamic segment name matches the folder structure, e.g., [id] or [eventId]
  const eventId = Number(params.id || params.eventId);

  // Pass eventId to the hook so React Query knows which event to fetch
  const { myRSVP, loading, error, createOrUpdateRSVP } = useRSVP(eventId);

  const [selectedStatus, setSelectedStatus] = useState<RSVPStatus | "">("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  // Sync state when myRSVP loads/updates from React Query cache
  useEffect(() => {
    if (myRSVP?.status) {
      setSelectedStatus(myRSVP.status);
    }
  }, [myRSVP]);

  const handleSubmit = async () => {
    if (!selectedStatus) {
      return;
    }

    try {
      setSaving(true);
      setSuccess("");

      await createOrUpdateRSVP(eventId, selectedStatus as RSVPStatus);

      setSuccess("Your RSVP has been saved successfully.");

      setTimeout(() => {
        router.push(`/events/${eventId}`);
      }, 1000);
    } catch {
      setSuccess("");
    } finally {
      setSaving(false);
    }
  };

  if (!Number.isInteger(eventId) || eventId <= 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            !
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Invalid Event
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            The event ID is invalid.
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

  if (loading && !myRSVP) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-6 w-32 rounded bg-slate-200" />
          <div className="mt-6 h-10 w-72 rounded bg-slate-200" />
          <div className="mt-3 h-5 w-full max-w-lg rounded bg-slate-200" />

          <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <div className="h-6 w-40 rounded bg-slate-200" />

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="h-32 rounded-2xl bg-slate-200" />
              <div className="h-32 rounded-2xl bg-slate-200" />
              <div className="h-32 rounded-2xl bg-slate-200" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error && !myRSVP) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            !
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Unable to load RSVP
          </h1>

          <p className="mt-2 text-sm leading-6 text-red-600">{error}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => router.push(`/events/${eventId}`)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Event
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => router.push(`/events/${eventId}`)}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
      >
        ← Back to Event
      </button>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-6 py-10 sm:px-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

          <div className="relative">
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
              Event RSVP
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Are you joining?
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
              Let the organizer know whether you will be attending this event.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {myRSVP && (
            <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                Current RSVP
              </p>

              <p className="mt-1 text-sm font-semibold text-indigo-900">
                {String(myRSVP.status).replaceAll("_", " ")}
              </p>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Choose your response
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              You can change your response later.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setSelectedStatus("GOING" as RSVPStatus)}
            className={`rounded-2xl border p-5 text-left transition ${
              selectedStatus === ("GOING" as RSVPStatus)
                ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100"
                : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
            }`}
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
                selectedStatus === ("GOING" as RSVPStatus)
                  ? "bg-emerald-500 text-white"
                  : "bg-emerald-50 text-emerald-600"
              }`}
            >
              ✓
            </div>

            <h3 className="mt-4 font-bold text-slate-900">Attending</h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              I will be there.
            </p>
          </button>

            <button
              type="button"
              onClick={() => setSelectedStatus("MAYBE" as RSVPStatus)}
              className={`rounded-2xl border p-5 text-left transition ${
                selectedStatus === ("MAYBE" as RSVPStatus)
                  ? "border-amber-500 bg-amber-50 ring-2 ring-amber-100"
                  : "border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/50"
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
                  selectedStatus === ("MAYBE" as RSVPStatus)
                    ? "bg-amber-500 text-white"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                ?
              </div>

              <h3 className="mt-4 font-bold text-slate-900">Maybe</h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                I am not completely sure.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedStatus("DECLINED" as RSVPStatus)}
              className={`rounded-2xl border p-5 text-left transition ${
                selectedStatus === ("DECLINED" as RSVPStatus)
                  ? "border-red-500 bg-red-50 ring-2 ring-red-100"
                  : "border-slate-200 bg-white hover:border-red-300 hover:bg-red-50/50"
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
                  selectedStatus === ("DECLINED" as RSVPStatus)
                    ? "bg-red-500 text-white"
                    : "bg-red-50 text-red-600"
                }`}
              >
                ×
              </div>

              <h3 className="mt-4 font-bold text-slate-900">Not Attending</h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                I cannot attend this event.
              </p>
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              {success}
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => router.push(`/events/${eventId}`)}
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!selectedStatus || saving}
              onClick={handleSubmit}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : myRSVP ? "Update RSVP" : "Confirm RSVP"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}