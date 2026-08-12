import { apiClient } from "@/api/apiinterceptor";
import { ApiResponse } from "@/entities/apiresponse";
import { Event } from "@/entities/events";
import { CreateEventData } from "@/entities/createeventdata";
import { UpdateEventData } from "@/entities/updateeventdata";

const eventsServices = {
  getAllEvents: async (): Promise<ApiResponse<Event[]>> => {
    return apiClient<Event[]>(
      "/events",
      {
        method: "GET",
      },
      true
    );
  },

  getEventById: async (id: number): Promise<ApiResponse<Event>> => {
    return apiClient<Event>(
      `/events/${id}`,
      {
        method: "GET",
      },
      true
    );
  },

  createEvent: async (data: CreateEventData): Promise<ApiResponse<Event>> => {
    return apiClient<Event>(
      "/events",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      true
    );
  },

  updateEvent: async (
    id: number,
    data: UpdateEventData
  ): Promise<ApiResponse<Event>> => {
    return apiClient<Event>(
      `/events/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(data),
      },
      true
    );
  },

  deleteEvent: async (id: number): Promise<ApiResponse<null>> => {
    return apiClient<null>(
      `/events/${id}`,
      {
        method: "DELETE",
      },
      true
    );
  },
};

export default eventsServices;