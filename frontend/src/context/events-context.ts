import { createContext } from "react";
import type { CampusEvent, EventFormData } from "../types/campus-event";

export interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

export const EventsContext = createContext<EventsContextValue | null>(null);
