import type { Event } from "react-big-calendar";

export interface EventLike extends Event {
  _id?: number;
  notes?: string;
}
