import type { CampusEvent, Category, EventBody } from "../types/campus-event";
import { api } from "./client";

export interface EventQuery {
  search?: string;
  category?: Category | "";
}

export async function getEvents(query: EventQuery = {}): Promise<CampusEvent[]> {
  // Boş değerler isteğe eklenmez: /events?search=atölye&category=Seminer
  const params: Record<string, string> = {};
  if (query.search?.trim()) params.search = query.search.trim();
  if (query.category) params.category = query.category;

  const res = await api.get<CampusEvent[]>("/events", { params });
  return res.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const res = await api.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const res = await api.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(body: EventBody): Promise<CampusEvent> {
  const res = await api.post<CampusEvent>("/events", body);
  return res.data;
}

export async function updateEvent(id: string, body: EventBody): Promise<CampusEvent> {
  const res = await api.patch<CampusEvent>(`/events/${id}`, body);
  return res.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await api.delete(`/events/${id}`);
}
