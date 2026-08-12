import { apiClient } from "@/api/apiinterceptor";
import { RSVP } from "@/entities/rsvp";
import { RSVPStatus } from "@/entities/rsvpstatus";

const rsvpServices = {
  createOrUpdateRSVP: async (eventId: number, status: RSVPStatus) => {
    return apiClient<RSVP>(`/rsvp/events/${eventId}/rsvp`, {
      method: "PUT",
      body: JSON.stringify({
        status,
      }),
    });
  },

  getEventRSVPs: async (eventId: number) => {
    return apiClient<RSVP[]>(`/rsvp/events/${eventId}/rsvps`, {
      method: "GET",
    });
  },

  getUserRSVP: async (eventId: number) => {
    return apiClient<RSVP | null>(`/rsvp/events/${eventId}/rsvp`, {
      method: "GET",
    });
  },
};

export default rsvpServices;