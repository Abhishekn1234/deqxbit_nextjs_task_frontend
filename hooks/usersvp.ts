"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import rsvpServices from "@/services/rsvp";
import { RSVPStatus } from "@/entities/rsvpstatus";

export function useRSVP(eventId?: number) {
  const queryClient = useQueryClient();


  const {
    data: myRSVP,
    isLoading: isUserLoading,
    error: userError,
  } = useQuery({
    queryKey: ["rsvp", "user", eventId],
    queryFn: () => rsvpServices.getUserRSVP(eventId!).then((res) => res.data),
    enabled: !!eventId,
  });

  const {
    data: eventRSVPs = [],
    isLoading: isEventRSVPsLoading,
    error: eventRSVPsError,
  } = useQuery({
    queryKey: ["rsvp", "event", eventId],
    queryFn: () => rsvpServices.getEventRSVPs(eventId!).then((res) => res.data),
    enabled: !!eventId,
  });

 
  const {
    mutateAsync: createOrUpdateRSVP,
    isPending: isMutationPending,
    error: mutationError,
  } = useMutation({
    mutationFn: ({ eventId, status }: { eventId: number; status: RSVPStatus }) =>
      rsvpServices.createOrUpdateRSVP(eventId, status),
    onSuccess: (response, variables) => {
      // Instantly update the cache or invalidate queries to refetch fresh data
      queryClient.setQueryData(["rsvp", "user", variables.eventId], response.data);
      queryClient.invalidateQueries({ queryKey: ["rsvp", "event", variables.eventId] });
    },
  });

  const loading = isUserLoading || isEventRSVPsLoading || isMutationPending;
  const error =
    (userError instanceof Error ? userError.message : null) ||
    (eventRSVPsError instanceof Error ? eventRSVPsError.message : null) ||
    (mutationError instanceof Error ? mutationError.message : null);

  return {
    myRSVP: myRSVP ?? null,
    eventRSVPs,
    loading,
    error,
    createOrUpdateRSVP: (id: number, status: RSVPStatus) =>
      createOrUpdateRSVP({ eventId: id, status }),
    getEventRSVPs: () => queryClient.ensureQueryData({
      queryKey: ["rsvp", "event", eventId],
      queryFn: () => rsvpServices.getEventRSVPs(eventId!).then((res) => res.data),
    }),
    getUserRSVP: () => queryClient.ensureQueryData({
      queryKey: ["rsvp", "user", eventId],
      queryFn: () => rsvpServices.getUserRSVP(eventId!).then((res) => res.data),
    }),
  };
}