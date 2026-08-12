import { RSVPStatus } from "./rsvpstatus";

export interface RSVP {
id: number;
userId: number;
eventId: number;
status: RSVPStatus;
createdAt?: string;
updatedAt?: string;
}