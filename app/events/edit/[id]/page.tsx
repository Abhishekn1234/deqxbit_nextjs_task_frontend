"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useEvents } from "@/hooks/useevents";
import { CreateEventData } from "@/entities/createeventdata";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { formatDateTime } from "@/components/utils/formatDateTime";

export default function EventsEdit() {
  const params = useParams();
  const router = useRouter();

  const eventId = Number(params.id);

  const { event, loading, error, getEventById, updateEvent } = useEvents();

  const [formData, setFormData] = useState<CreateEventData>({
    title: "",
    description: "",
    location: "",
    startDateTime: "",
    endDateTime: "",
  });

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const loadEvent = useCallback(async () => {
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return;
    }

    await getEventById(eventId);
  }, [eventId, getEventById]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  useEffect(() => {
    if (!event) {
      return;
    }

    

    setFormData({
      title: event.title,
      description: event.description || "",
      location: event.location,
      startDateTime: formatDateTime(event.startDateTime),
      endDateTime: formatDateTime(event.endDateTime),
    });
  }, [event]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const title = formData.title.trim();
  const description = formData.description?.trim();
  const location = formData.location.trim();

  if (!title) {
    setFormError("Title is required");
    return;
  }

  if (title.length < 3) {
    setFormError("Title must be at least 3 characters");
    return;
  }

  if (!location) {
    setFormError("Location is required");
    return;
  }

  if (!formData.startDateTime) {
    setFormError("Start date and time is required");
    return;
  }

  if (!formData.endDateTime) {
    setFormError("End date and time is required");
    return;
  }

  const startDate = new Date(formData.startDateTime);
  const endDate = new Date(formData.endDateTime);

  if (Number.isNaN(startDate.getTime())) {
    setFormError("Invalid start date and time");
    return;
  }

  if (Number.isNaN(endDate.getTime())) {
    setFormError("Invalid end date and time");
    return;
  }

  const currentDateTime = new Date();

  if (startDate < currentDateTime) {
    setFormError("Start date and time cannot be earlier than the current date and time");
    return;
  }

  if (endDate <= startDate) {
    setFormError("End date and time must be after start date and time");
    return;
  }

  try {
    setSaving(true);
    setFormError("");

    await updateEvent(eventId, {
      title,
      description,
      location,
      startDateTime: formData.startDateTime,
      endDateTime: formData.endDateTime,
    });

    router.push(`/events/${eventId}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update event";

    setFormError(message);
  } finally {
    setSaving(false);
  }
};

  if (loading && !event) {
    return <LoadingSpinner />;
  }

  if (error && !event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">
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
    return null;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => router.push(`/events/${eventId}`)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
        >
          <span className="text-lg">←</span>
          Back to Event
        </button>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-8 sm:px-10">
            <p className="text-sm font-medium text-indigo-100">
              Manage your event
            </p>

            <h1 className="mt-2 text-3xl font-bold text-white">Edit Event</h1>

            <p className="mt-2 text-sm text-indigo-100">
              Update the details of your event.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-10">
            {formError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {formError}
              </div>
            )}

            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Event Title
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                maxLength={100}
                placeholder="Enter event title"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                maxLength={1000}
                rows={5}
                placeholder="Describe your event..."
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />

              <p className="mt-1 text-right text-xs text-slate-400">
                {formData?.description?.length}/1000
              </p>
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                maxLength={255}
                placeholder="Enter event location"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="startDateTime"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Start Date & Time
                </label>

                <input
                  id="startDateTime"
                  name="startDateTime"
                  type="datetime-local"
                  value={formData.startDateTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="endDateTime"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  End Date & Time
                </label>

                <input
                  id="endDateTime"
                  name="endDateTime"
                  type="datetime-local"
                  value={formData.endDateTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => router.push(`/events/${eventId}`)}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Updating..." : "Update Event"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}