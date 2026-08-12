"use client";

import { useCallback, useState } from "react";
import eventsServices from "@/services/events";
import { Event } from "@/entities/events";
import { CreateEventData } from "@/entities/createeventdata";
import { UpdateEventData } from "@/entities/updateeventdata";

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAllEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsServices.getAllEvents();
      setEvents(response.data);

      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to fetch events";

      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const getEventById = useCallback(async (id: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsServices.getEventById(id);
      setEvent(response.data);

      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to fetch event";

      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const createEvent = async (data: CreateEventData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsServices.createEvent(data);

      setEvents((currentEvents) => [response.data, ...currentEvents]);

      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to create event";

      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateEvent = async (id: number, data: UpdateEventData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsServices.updateEvent(id, data);

      setEvents((currentEvents) =>
        currentEvents.map((currentEvent) =>
          currentEvent.id === id ? response.data : currentEvent
        )
      );

      setEvent((currentEvent) =>
        currentEvent?.id === id ? response.data : currentEvent
      );

      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to update event";

      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteEvent = async (id: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsServices.deleteEvent(id);

      setEvents((currentEvents) =>
        currentEvents.filter((currentEvent) => currentEvent.id !== id)
      );

      // Clear currently selected event
      setEvent((currentEvent) =>
        currentEvent?.id === id ? null : currentEvent
      );

      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to delete event";

      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    events,
    event,
    loading,
    error,
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
  };
}